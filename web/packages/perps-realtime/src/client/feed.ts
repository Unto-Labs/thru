/* A realtime channel kept equal to a fresh first copy: subscribe, load the
   first copy from the HTTP API (holding the publications that arrive
   meanwhile), drop what the copy already reflects, apply the rest in batch
   order.  Load the first copy again on a gap (a book message whose
   `previous` is not the book's revision), a resubscribe that did not recover
   every missed publication, or a new dataset epoch. */
import { z } from "zod";
import {
  envelope,
  marketSchema,
  bookSchema,
  snapshotSchema,
  historySchema,
  candlesSchema,
  networkSchema,
  ownerSchema,
  orderSchema,
  pageSchema,
  fundingPaymentSchema,
  type Market,
  type Oracle,
  type HistoryEvent,
  type Candle,
  type Meta,
  sortKeys,
} from "../schemas";
import {
  channels,
  channelName,
  messageSchemas,
  accountFirstCopy,
  applyBookChanges,
  applyAccountChanges,
  bookLevels,
  marginAccountOf,
  seatKey,
  orderKey,
  fundingKey,
  BOOK_DEPTH,
  STATUS_KEY,
  type Namespace,
  type BookLevels,
  type AccountState,
  type MarketMessage,
  type PriceMessage,
  type StatusMessage,
  type BookMessage,
  type TradesMessage,
  type CandlesMessage,
  type AccountMessage,
} from "../realtime";
import type { RealtimeTransport } from "./transport";

type Network = z.infer<typeof networkSchema>;

/** GETs an API path (`/v1/...`) and answers the JSON body; throws on an
    HTTP error. */
export type Fetch = (path: string, signal: AbortSignal) => Promise<unknown>;

/** A first copy: its state, the dataset it belongs to and the batch it
    reflects (`meta.asOfSeq`). */
export type Copy<S> = { state: S; epoch: string; batch: string };
/** `apply` answers GAP when the message does not follow the state. */
export const GAP = Symbol("gap");
type Stamped = { epoch: string; batch: string };

/** How to keep one channel: its first copy and how a message changes it. */
export interface ChannelSpec<S, M extends Stamped = Stamped> {
  namespace: Namespace;
  key: string;
  load(fetch: Fetch, signal: AbortSignal): Promise<Copy<S>>;
  apply(state: S, message: M): S | typeof GAP;
}

export interface FeedView<S> {
  /** The channel's state: null until its first copy loads. */
  state: S | null;
  epoch: string | null;
  /** The last batch the state reflects. */
  batch: string | null;
  /** Subscribed: publications arrive. */
  live: boolean;
  /** The last first-copy load failed (it is retried). */
  error: string | null;
}

/** The first copy loads this long after subscribing at the latest: a
    gateway that does not answer delays the copy no further, and the
    subscription then confirming loads it again. */
const SUBSCRIBE_WAIT_MS = 2000;
const retryMs = (failures: number) => Math.min(30000, 1000 * 2 ** failures) * (0.75 + Math.random() / 2);
const after = (a: string, b: string) => BigInt(a) > BigInt(b);

interface FeedHost {
  fetch: Fetch;
  transport: RealtimeTransport;
  /** A first copy of `epoch` loaded on `feed`: false when it belongs to
      an older dataset than the other feeds' (load it again later). */
  copied(feed: Feed<any>, epoch: string): boolean;
  released(feed: Feed<any>): void;
}

export class Feed<S, M extends Stamped = Stamped> {
  view: FeedView<S> = { state: null, epoch: null, batch: null, live: false, error: null };
  readonly channel: string;
  /** Holders (RealtimeClient hands out one feed per channel). */
  refs = 0;
  private listeners = new Set<() => void>();
  /** Publications held while a first copy loads; null otherwise. */
  private held: M[] | null = null;
  private loading?: AbortController;
  private everLive = false;
  /** Listeners are told once after held publications are replayed. */
  private quiet = false;
  private failures = 0;
  private reloads: number[] = [];
  private timer?: ReturnType<typeof setTimeout>;
  private unsubscribe?: () => void;
  constructor(
    readonly spec: ChannelSpec<S, M>,
    private host: FeedHost,
  ) {
    this.channel = channelName(spec.namespace, spec.key);
  }
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  };
  /** Drops this holder's interest; the last one closes the feed. */
  release() {
    if (--this.refs > 0) return;
    this.close();
    this.host.released(this);
  }
  open() {
    this.unsubscribe = this.host.transport.subscribe(this.channel, {
      subscribed: (recovered) => {
        this.set({ live: true });
        if (!(recovered && this.everLive)) this.reload();
        this.everLive = true;
      },
      publication: (data) => this.receive(data),
      interrupted: () => this.set({ live: false }),
    });
    this.timer = setTimeout(() => {
      if (!this.view.state && !this.loading) this.reload();
    }, SUBSCRIBE_WAIT_MS);
  }
  /** Loads the first copy again, keeping the state until it lands and
      holding the publications that arrive meanwhile. */
  reload() {
    clearTimeout(this.timer);
    this.loading?.abort();
    const abort = (this.loading = new AbortController());
    this.held ??= [];
    this.spec.load(this.host.fetch, abort.signal).then(
      (copy) => {
        if (abort !== this.loading) return;
        if (!this.host.copied(this, copy.epoch)) return this.failed(abort, "First copy of an older dataset");
        this.loading = undefined;
        this.failures = 0;
        const held = this.held!;
        this.held = null;
        this.quiet = true;
        this.set({ state: copy.state, epoch: copy.epoch, batch: copy.batch, error: null });
        for (const m of held) this.receive(m);
        this.quiet = false;
        this.set({});
      },
      (error) => this.failed(abort, error instanceof Error ? error.message : String(error)),
    );
  }
  /** A first copy failed to load: retried with backoff, publications still held. */
  private failed(abort: AbortController, error: string) {
    if (abort !== this.loading) return;
    this.set({ error });
    this.timer = setTimeout(() => this.reload(), retryMs(this.failures++));
  }
  /** A new dataset: drop the state and load it again. */
  reset() {
    this.set({ state: null, epoch: null, batch: null });
    this.reload();
  }
  /** Reloads on a gap, at most three times in ten seconds right away (a
      persistent mismatch then reloads every five seconds). */
  private reloadSoon() {
    const now = Date.now();
    this.reloads = this.reloads.filter((t) => now - t < 10000);
    this.reloads.push(now);
    if (this.reloads.length <= 3) return this.reload();
    this.held ??= [];
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.reload(), 5000);
  }
  private receive(data: unknown) {
    if (this.held) {
      this.held.push(data as M);
      return;
    }
    const { state, epoch, batch } = this.view;
    if (state === null) return;
    const parsed = messageSchemas[this.spec.namespace].safeParse(data);
    if (!parsed.success) {
      this.set({ error: `Unexpected ${this.spec.namespace} message: ${parsed.error.message}` });
      return this.reloadSoon();
    }
    const m = parsed.data as unknown as M;
    if (after(epoch!, m.epoch)) return;
    if (after(m.epoch, epoch!)) return this.reload();
    if (!after(m.batch, batch!)) return;
    const next = this.spec.apply(state, m);
    if (next === GAP) return this.reloadSoon();
    this.set({ state: next, batch: m.batch });
  }
  private set(patch: Partial<FeedView<S>>) {
    this.view = { ...this.view, ...patch };
    if (!this.quiet) for (const fn of this.listeners) fn();
  }
  close() {
    clearTimeout(this.timer);
    this.loading?.abort();
    this.loading = undefined;
    this.held = null;
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.listeners.clear();
  }
}

/* Channel specs ************************************************************/

/** A first-copy read gives up after this long (and is retried). */
const READ_TIMEOUT_MS = 15000;
async function read<T extends z.ZodType>(fetch: Fetch, path: string, schema: T, signal: AbortSignal) {
  const body = await fetch(path, AbortSignal.any([signal, AbortSignal.timeout(READ_TIMEOUT_MS)]));
  return envelope(schema).parse(body) as { data: z.infer<T>; meta: Meta };
}
const copy = <S>(meta: Meta, state: S): Copy<S> => ({ state, epoch: meta.epoch, batch: meta.asOfSeq });
const enc = encodeURIComponent;

export type PriceState = { oracle: Oracle | null; markAtoms: string | null };
/** The book channel's levels and the batch of the book's last change. */
export type BookState = BookLevels & { revision: string };
/** Fills kept per market, newest first. */
export const TRADES_KEPT = 60;
/** One-minute trade candles kept per market, oldest first. */
export const CANDLES_KEPT = 180;

export const marketSpec = (market: string): ChannelSpec<Market, MarketMessage> => ({
  namespace: "market",
  key: market,
  load: async (fetch, signal) => {
    const r = await read(fetch, `/v1/markets/${enc(market)}`, marketSchema, signal);
    return copy(r.meta, r.data);
  },
  apply: (_state, m) => m.market,
});

export const priceSpec = (market: string): ChannelSpec<PriceState, PriceMessage> => ({
  namespace: "price",
  key: market,
  load: async (fetch, signal) => {
    const r = await read(fetch, `/v1/markets/${enc(market)}/snapshot?depth=1`, snapshotSchema, signal);
    return copy(r.meta, { oracle: r.data.oracle, markAtoms: r.data.markAtoms });
  },
  apply: (_state, m) => ({ oracle: m.oracle, markAtoms: m.markAtoms }),
});

export const bookSpec = (market: string): ChannelSpec<BookState, BookMessage> => ({
  namespace: "book",
  key: market,
  load: async (fetch, signal) => {
    const r = await read(fetch, `/v1/markets/${enc(market)}/book?depth=${BOOK_DEPTH}`, bookSchema, signal);
    return copy(r.meta, { ...bookLevels(r.data), revision: r.data.revision });
  },
  apply: (state, m) =>
    m.previous !== state.revision ? GAP : { ...applyBookChanges(state, m.changes), revision: m.batch },
});

export const tradesSpec = (market: string): ChannelSpec<HistoryEvent[], TradesMessage> => ({
  namespace: "trades",
  key: market,
  load: async (fetch, signal) => {
    const r = await read(fetch, `/v1/markets/${enc(market)}/trades?limit=${TRADES_KEPT}`, historySchema, signal);
    return copy(r.meta, r.data.items);
  },
  apply: (state, m) => {
    const fresh = [...m.trades].reverse();
    const ids = new Set(fresh.map((t) => t.eventId));
    return [...fresh, ...state.filter((t) => !ids.has(t.eventId))].slice(0, TRADES_KEPT);
  },
});

export const candlesSpec = (market: string): ChannelSpec<Candle[], CandlesMessage> => ({
  namespace: "candles",
  key: market,
  load: async (fetch, signal) => {
    const to = Math.floor(Date.now() / 60000) * 60 + 60;
    const r = await read(
      fetch,
      `/v1/markets/${enc(market)}/candles?series=trade&resolution=1m&from=${to - CANDLES_KEPT * 60}&to=${to}`,
      candlesSchema,
      signal,
    );
    return copy(r.meta, r.data.items);
  },
  apply: (state, m) => {
    const minute = m.candles.filter((c) => c.series === "trade" && c.resolutionSeconds === 60);
    const buckets = new Set(minute.map((c) => c.bucketStart));
    const all = [...state.filter((c) => !buckets.has(c.bucketStart)), ...minute].sort((a, b) => a.bucketStart - b.bucketStart);
    /* The window the first copy reads: the last CANDLES_KEPT minutes. */
    const from = (all.at(-1)?.bucketStart ?? 0) - (CANDLES_KEPT - 1) * 60;
    return all.filter((c) => c.bucketStart >= from);
  },
});

export const statusSpec = (): ChannelSpec<Network, StatusMessage> => ({
  namespace: "status",
  key: STATUS_KEY,
  load: async (fetch, signal) => {
    const r = await read(fetch, "/v1/network", networkSchema, signal);
    return copy(r.meta, r.data);
  },
  apply: (_state, m) => m.network,
});

/* Accounts: the first copy comes from up to four routes, each at its own
   batch, so each change applies only past the batch of the route that
   holds its kind (accountFirstCopy). */
type AccountRoute = (typeof channels.account.firstCopy)[number];
/** An owner's state, with the batch each route's first copy reflects and
    the owner route's own first copy (`meta`, `marginAccountsTruncated`).
    `seatsTruncated` / `ordersTruncated`: the owner holds more seats or open
    orders than the first copy read (ACCOUNT_ROWS), so those maps are partial;
    read the routes' further pages for the rest. */
export type AccountView = AccountState & {
  cuts: Record<AccountRoute, string>;
  meta: Meta;
  marginAccountsTruncated: boolean;
  seatsTruncated: boolean;
  ordersTruncated: boolean;
};
/** Rows each account first copy reads. */
export const ACCOUNT_ROWS = 200;
const ordersPage = pageSchema(orderSchema);
/** `rows` cut to the newest ACCOUNT_ROWS by `key` (unchanged when within). */
function newest<T>(rows: Map<string, T>, key: (row: T) => string): Map<string, T> {
  if (rows.size <= ACCOUNT_ROWS) return rows;
  return new Map([...rows].sort(([, a], [, b]) => (key(a) < key(b) ? 1 : -1)).slice(0, ACCOUNT_ROWS));
}
/** The map each account change kind writes. */
const mapOf = {
  seat: "seats",
  seat_removed: "seats",
  order: "orders",
  order_removed: "orders",
  event: "events",
  funding: "funding",
  funding_removed: "funding",
  token: "tokens",
  margin: "margins",
} as const satisfies Record<keyof typeof accountFirstCopy, keyof AccountState>;

export const accountSpec = (owner: string): ChannelSpec<AccountView, AccountMessage> => ({
  namespace: "account",
  key: owner,
  load: async (fetch, signal) => {
    const at = `/v1/owners/${enc(owner)}`;
    const [o, history, funding] = await Promise.all([
      read(fetch, `${at}?limit=${ACCOUNT_ROWS}`, ownerSchema, signal),
      read(fetch, `${at}/history?limit=${ACCOUNT_ROWS}`, historySchema, signal),
      read(fetch, `${at}/funding?limit=${ACCOUNT_ROWS}`, pageSchema(fundingPaymentSchema), signal),
    ]);
    /* The owner route carries the first 100 orders: read the orders route
       only when there are more. */
    const orders = o.data.ordersTruncated
      ? await read(fetch, `${at}/orders?limit=${ACCOUNT_ROWS}`, ordersPage, signal)
      : { data: { items: o.data.selectedOrders, nextCursor: null }, meta: o.meta };
    const metas: Record<AccountRoute, Meta> = {
      "/v1/owners/{owner}": o.meta,
      "/v1/owners/{owner}/orders": orders.meta,
      "/v1/owners/{owner}/history": history.meta,
      "/v1/owners/{owner}/funding": funding.meta,
    };
    if (Object.values(metas).some((m) => m.epoch !== o.meta.epoch)) throw new Error("Account first copies of different datasets");
    const cuts = Object.fromEntries(Object.entries(metas).map(([k, m]) => [k, m.asOfSeq])) as Record<AccountRoute, string>;
    const batch = Object.values(cuts).reduce((a, b) => (after(a, b) ? b : a));
    const state: AccountView = {
      seats: new Map(o.data.items.map((i) => [seatKey(i.seat), i.seat])),
      orders: new Map(orders.data.items.map((x) => [orderKey(x), x])),
      events: new Map(history.data.items.map((e) => [e.eventId, e])),
      funding: new Map(funding.data.items.map((f) => [fundingKey(f), f])),
      tokens: new Map(o.data.collateralAccounts.map((t) => [t.address, t])),
      margins: new Map(o.data.marginAccounts.map((a) => [a.address, marginAccountOf(a)])),
      cuts,
      meta: o.meta,
      marginAccountsTruncated: o.data.marginAccountsTruncated,
      seatsTruncated: o.data.nextCursor !== null,
      ordersTruncated: orders.data.nextCursor !== null,
    };
    return { state, epoch: o.meta.epoch, batch };
  },
  apply: (state, m) => {
    const batch = BigInt(m.batch);
    const changes = m.changes.filter((c) => batch > BigInt(state.cuts[accountFirstCopy[c.kind]]));
    if (!changes.length) return state;
    /* A new map for each kind of state the changes touch. */
    const next: AccountView = { ...state };
    for (const kind of new Set(changes.map((c) => mapOf[c.kind]))) next[kind] = new Map(state[kind] as Map<string, never>);
    applyAccountChanges(next, changes);
    /* History and funding keep the newest ACCOUNT_ROWS, as their first copies. */
    next.events = newest(next.events, sortKeys.history);
    next.funding = newest(next.funding, sortKeys.funding);
    return next;
  },
});

/* The client ***************************************************************/

/** Hands out one feed per channel (shared by its holders: release() each
    one taken) and keeps every feed on one dataset: a first copy of a newer
    epoch drops every other feed's state and loads it again. */
export class RealtimeClient {
  epoch: string | null = null;
  private feeds = new Map<string, Feed<any, any>>();
  private epochListeners = new Set<(epoch: string) => void>();
  private host: FeedHost;
  constructor(fetch: Fetch, transport: RealtimeTransport) {
    this.host = {
      fetch,
      transport,
      copied: (feed, epoch) => this.copied(feed, epoch),
      released: (feed) => this.feeds.delete(feed.channel),
    };
  }
  market = (market: string) => this.open(marketSpec(market));
  price = (market: string) => this.open(priceSpec(market));
  book = (market: string) => this.open(bookSpec(market));
  trades = (market: string) => this.open(tradesSpec(market));
  candles = (market: string) => this.open(candlesSpec(market));
  account = (owner: string) => this.open(accountSpec(owner));
  status = () => this.open(statusSpec());
  /** The feed of `spec`'s channel, opened on first use. */
  open<S, M extends Stamped>(spec: ChannelSpec<S, M>): Feed<S, M> {
    const name = channelName(spec.namespace, spec.key);
    let feed = this.feeds.get(name) as Feed<S, M> | undefined;
    if (!feed) {
      feed = new Feed(spec, this.host);
      this.feeds.set(name, feed);
      feed.open();
    }
    feed.refs++;
    return feed;
  }
  /** Called with the new epoch after a dataset reset. */
  onEpoch(fn: (epoch: string) => void) {
    this.epochListeners.add(fn);
    return () => void this.epochListeners.delete(fn);
  }
  /** Loads every first copy again (e.g. after the browser was offline). */
  reloadAll() {
    for (const feed of this.feeds.values()) feed.reload();
  }
  private copied(feed: Feed<any>, epoch: string): boolean {
    if (this.epoch === null || this.epoch === epoch) {
      this.epoch = epoch;
      return true;
    }
    /* A copy of an older dataset (a server not yet reset): the feed loads it again. */
    if (after(this.epoch, epoch)) return false;
    this.epoch = epoch;
    for (const other of this.feeds.values()) if (other !== feed) other.reset();
    for (const fn of this.epochListeners) fn(epoch);
    return true;
  }
  close() {
    for (const feed of this.feeds.values()) feed.close();
    this.feeds.clear();
    this.epochListeners.clear();
  }
}
