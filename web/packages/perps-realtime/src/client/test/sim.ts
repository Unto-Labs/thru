/* A simulated indexer for the realtime tests: it changes a market, its
   book, trades, candles, price, the network and one owner's account batch
   by batch, publishes each batch's messages as the worker would (built
   from the contract fixtures), and serves every first-copy route from the
   same state at the current batch. */
import { readFileSync } from "node:fs";
import {
  diffBook,
  channelName,
  STATUS_KEY,
  bookView,
  emptyAccount,
  applyAccountChanges,
  seatKey,
  type BookLevels,
  type AccountChange,
  type AccountState,
} from "../../realtime";
import type { Candle, HistoryEvent, Market, Meta, Oracle, networkSchema } from "../../schemas";
import type { z } from "zod";
import type { ChannelHandlers, RealtimeTransport } from "../transport";
import { seatValuation } from "../portfolio";
import {
  TRADES_KEPT,
  marketSpec,
  priceSpec,
  bookSpec,
  tradesSpec,
  candlesSpec,
  statusSpec,
  accountSpec,
  type ChannelSpec,
  type Feed,
} from "../feed";
type Network = z.infer<typeof networkSchema>;

const fixture = (name: string): any[] =>
  JSON.parse(readFileSync(new URL(`../../../fixtures/messages/${name}.json`, import.meta.url), "utf8"));
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

export const MARKET: Market = fixture("market")[0].market;
export const ORACLE: Oracle = fixture("price")[0].oracle;
export const NETWORK: Network = fixture("status")[0].network;
const accountFixture = fixture("account")[0].changes as any[];
const SEAT = accountFixture.find((c) => c.kind === "seat").seat;
const ORDER = accountFixture.find((c) => c.kind === "order").order;
const EVENT = accountFixture.find((c) => c.kind === "event").event;
const FUNDING = accountFixture.find((c) => c.kind === "funding").payment;
const TOKEN = accountFixture.find((c) => c.kind === "token").token;
const MARGIN = accountFixture.find((c) => c.kind === "margin").account;
const CANDLE: Candle = fixture("candles")[0].candles[0];
export const OWNER: string = SEAT.authority;
/** The oracle's observation time: values are computed at it. */
export const NOW_NS = BigInt(ORACLE.lastUpdateNs) + 1000000000n;

/** A small deterministic generator (mulberry32). */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A published message: its channel and data. */
export type Published = { channel: string; data: any };

export class Sim {
  epoch = "1";
  batch = 100;
  market: Market = clone(MARKET);
  oracle: Oracle = clone(ORACLE);
  network: Network = clone(NETWORK);
  book: BookLevels;
  bookRevision: string;
  trades: HistoryEvent[] = [];
  candles: Candle[] = [];
  account: AccountState = emptyAccount();
  /** Every message published, in order. */
  log: Published[] = [];
  /** Requests served, by path without the query. */
  requests: string[] = [];
  /** While set, every request waits for it before reading the state. */
  gate: Promise<void> | null = null;
  private random: () => number;
  private nextOrder = 1;
  constructor(seed = 1) {
    this.random = rng(seed);
    const levels = (side: "buy" | "sell", from: number) =>
      Array.from({ length: 10 }, (_, i) => ({ side, priceTicks: String(from + (side === "buy" ? -i : i)), lots: String(1 + i), orderCount: 1 }));
    this.book = { bids: levels("buy", 86000), asks: levels("sell", 86001) };
    this.bookRevision = String(this.batch);
    applyAccountChanges(this.account, [
      { kind: "seat", seat: { ...SEAT, revision: String(this.batch) } },
      { kind: "token", token: TOKEN },
      { kind: "margin", account: { ...MARGIN, links: [{ market: MARKET.address, seatIndex: SEAT.seatIndex }] } },
    ]);
  }
  private int(n: number) {
    return Math.floor(this.random() * n);
  }
  meta(): Meta {
    return { schemaVersion: 2, epoch: this.epoch, consistency: "observed", asOfSeq: String(this.batch), serverTimeMs: 0, catalogCoverage: "partial", components: {} };
  }
  /** Commits one batch and returns its messages (also appended to log). */
  step(): Published[] {
    const batch = String(++this.batch);
    const stamp = { epoch: this.epoch, batch };
    const out: Published[] = [];
    const m = MARKET.address;
    /* Book: one to three levels change. */
    const before = clone(this.book);
    for (let i = this.int(3) + 1; i > 0; i--) {
      const side: "buy" | "sell" = this.random() < 0.5 ? "buy" : "sell";
      const price = side === "buy" ? 85990 + this.int(11) : 86001 + this.int(11);
      const lots = this.random() < 0.3 ? 0 : 1 + this.int(50);
      const levels = side === "buy" ? this.book.bids : this.book.asks;
      const rest = levels.filter((l) => l.priceTicks !== String(price));
      const next = lots ? [...rest, { side, priceTicks: String(price), lots: String(lots), orderCount: 1 + this.int(3) }] : rest;
      next.sort((a, b) => (side === "buy" ? Number(b.priceTicks) - Number(a.priceTicks) : Number(a.priceTicks) - Number(b.priceTicks)));
      if (side === "buy") this.book.bids = next;
      else this.book.asks = next;
    }
    const changes = diffBook(before, this.book);
    if (changes.length) {
      out.push({ channel: channelName("book", m), data: { ...stamp, previous: this.bookRevision, changes } });
      this.bookRevision = batch;
    }
    /* A fill every other batch, with its candle and the owner's event. */
    const acc: AccountChange[] = [];
    if (this.random() < 0.5) {
      const fill = { ...clone(EVENT), eventId: `${EVENT.signature}:${batch}`, slot: batch, market: m };
      this.trades = [fill, ...this.trades].slice(0, TRADES_KEPT);
      out.push({ channel: channelName("trades", m), data: { ...stamp, trades: [fill] } });
      const bucketStart = CANDLE.bucketStart + 60 * Math.floor(this.batch / 7);
      const old = this.candles.find((c) => c.bucketStart === bucketStart);
      const candle: Candle = { ...CANDLE, bucketStart, count: String(Number(old?.count ?? 0) + 1), revision: batch };
      this.candles = [...this.candles.filter((c) => c.bucketStart !== bucketStart), candle];
      out.push({ channel: channelName("candles", m), data: { ...stamp, candles: [candle] } });
      acc.push({ kind: "event", event: fill });
    }
    /* Price every third batch. */
    if (this.batch % 3 === 0) {
      this.oracle = { ...this.oracle, price: String(8600000000 + this.int(2000000)), seq: batch };
      out.push({ channel: channelName("price", m), data: { ...stamp, oracle: this.oracle, markAtoms: String(BigInt(this.oracle.price) / 100n) } });
    }
    /* Market state every fifth. */
    if (this.batch % 5 === 0) {
      this.market = { ...this.market, openInterestLots: String(this.int(1000)) };
      out.push({ channel: channelName("market", m), data: { ...stamp, market: this.market } });
    }
    /* The owner: the seat moves, orders come and go, funding settles. */
    const seat = this.account.seats.get(seatKey(SEAT))!;
    if (this.random() < 0.6)
      acc.push({ kind: "seat", seat: { ...seat, collateralAtoms: String(BigInt(seat.collateralAtoms) + BigInt(this.int(1000)) - 500n), longLots: String(this.int(5)), revision: batch } });
    if (this.random() < 0.4) acc.push({ kind: "order", order: { ...ORDER, authority: OWNER, seatIndex: SEAT.seatIndex, orderId: String(this.nextOrder++), revision: batch } });
    const open = [...this.account.orders.values()];
    if (open.length && this.random() < 0.3) acc.push({ kind: "order_removed", market: m, orderId: open[this.int(open.length)].orderId });
    if (this.random() < 0.2) acc.push({ kind: "funding", payment: { ...FUNDING, authority: OWNER, slot: batch } });
    if (this.random() < 0.1) acc.push({ kind: "token", token: { ...TOKEN, amountAtoms: String(this.int(1e6)) } });
    if (acc.length) {
      applyAccountChanges(this.account, acc);
      out.push({ channel: channelName("account", OWNER), data: { ...stamp, changes: acc } });
    }
    this.network = { ...this.network, finalized: String(BigInt(this.network.finalized) + 1n) };
    out.push({ channel: channelName("status", STATUS_KEY), data: { ...stamp, network: this.network } });
    this.log.push(...out);
    return out;
  }
  /** A dataset reset: a new epoch, batches restarting. */
  resetEpoch() {
    this.epoch = String(Number(this.epoch) + 1);
    this.batch = 10;
    this.bookRevision = "10";
    this.trades = [];
    this.candles = [];
    this.market = { ...this.market, openInterestLots: "7" };
  }
  private snapshot() {
    const book = this.bookRoute(1);
    return { source: { coveredThroughSlot: "1", lastSourceContactAtMs: 0 }, market: this.market, book, oracle: this.oracle, markAtoms: String(BigInt(this.oracle.price) / 100n), riskRevision: String(this.batch) };
  }
  private bookRoute(depth: number) {
    const header = { levelCount: 0, bestLevelIndex: 0, bestPriceInTicks: "0" };
    const levels = { bids: this.book.bids.slice(0, depth), asks: this.book.asks.slice(0, depth) };
    return { ...bookView(levels, this.market.tickSize, this.market.lotSize), depth, revision: this.bookRevision, cbooks: { slot: "1", bids: header, asks: header } };
  }
  /** Serves a first-copy route at the current batch. */
  fetch = async (path: string): Promise<unknown> => {
    if (this.gate) await this.gate;
    const [route, query = ""] = path.split("?");
    this.requests.push(route);
    const q = new URLSearchParams(query);
    const m = MARKET.address;
    const coverage = { state: "partial", fromMs: null, throughMs: null, gaps: [], quality: "observed" };
    const data = (() => {
      switch (route) {
        case `/v1/markets/${m}`:
          return this.market;
        case `/v1/markets/${m}/snapshot`:
          return this.snapshot();
        case `/v1/markets/${m}/book`:
          return this.bookRoute(Number(q.get("depth") ?? 40));
        case `/v1/markets/${m}/trades`:
          return { items: this.trades, nextCursor: null, coverage };
        case `/v1/markets/${m}/candles`:
          return { items: this.candles, coverage };
        case `/v1/markets/${m}/risk`:
          return { items: [], nextCursor: null, complete: true, revision: String(this.batch) };
        case "/v1/network":
          return this.network;
        case "/v1/bootstrap":
          return { catalog: [this.market], snapshot: this.snapshot(), trades: this.trades, candles: this.candles, coverage };
        case `/v1/owners/${OWNER}`: {
          const a = this.account;
          return {
            items: [...a.seats.values()].map((seat) => ({
              seat,
              market: this.market,
              oracle: this.oracle,
              valuation: seatValuation(seat, this.market, { oracle: this.oracle, markAtoms: null }, NOW_NS),
            })),
            nextCursor: null,
            marginAccounts: [...a.margins.values()].map((x) => ({
              ...x,
              links: x.links.map((l) => ({ ...l, symbol: null, indexed: true, markAtoms: null, signedPositionLots: "0", collateralAtoms: "0", unrealizedPnlAtoms: null, equityAtoms: null, haircutAtoms: null, initialMarginAtoms: null, maintenanceMarginAtoms: null, freeCollateralAtoms: null, crossUpnlHaircutBps: 0, frozen: false })),
              ...Object.fromEntries(["reason", "validUntilMs", "collateralAtoms", "equityAtoms", "initialMarginAtoms", "maintenanceMarginAtoms", "freeCollateralAtoms", "withdrawableAtoms", "marginRatioBps", "liquidatable", "bankruptFlat", "hasPosition"].map((k) => [k, null])),
            })),
            marginAccountsTruncated: false,
            collateralAccounts: [...a.tokens.values()],
            selectedOrders: [...a.orders.values()].slice(0, 100),
            ordersTruncated: a.orders.size > 100,
            walletCoverage: "unknown",
            completePortfolio: false,
            totalsByMint: [],
          };
        }
        case `/v1/owners/${OWNER}/orders`:
          return { items: [...this.account.orders.values()].sort((x, y) => Number(x.orderId) - Number(y.orderId)), nextCursor: null };
        case `/v1/owners/${OWNER}/history`:
          return { items: [...this.account.events.values()].reverse(), nextCursor: null, coverage };
        case `/v1/owners/${OWNER}/funding`:
          return { items: [...this.account.funding.values()].reverse(), nextCursor: null };
      }
      throw new Error(`HTTP 404 ${path}`);
    })();
    return clone({ data, meta: this.meta() });
  };
}

/** A transport the test drives: confirm, publish, interrupt per channel. */
export class FakeTransport implements RealtimeTransport {
  subs = new Map<string, ChannelHandlers>();
  closed = false;
  subscribe(channel: string, handlers: ChannelHandlers) {
    this.subs.set(channel, handlers);
    return () => void (this.subs.get(channel) === handlers && this.subs.delete(channel));
  }
  close() {
    this.closed = true;
  }
  confirmAll(recovered = false) {
    for (const h of this.subs.values()) h.subscribed(recovered);
  }
  interruptAll() {
    for (const h of this.subs.values()) h.interrupted();
  }
  deliver(messages: Published[]) {
    for (const { channel, data } of messages) this.subs.get(channel)?.publication(clone(data));
  }
}

export async function flush() {
  for (let i = 0; i < 50; i++) await new Promise<void>((r) => setImmediate(r));
}


/** Every channel of the simulated market and owner. */
export const specs = (): ChannelSpec<any, any>[] => {
  const m = MARKET.address;
  return [marketSpec(m), priceSpec(m), bookSpec(m), tradesSpec(m), candlesSpec(m), statusSpec(), accountSpec(OWNER)];
};
/** A feed state without an account's bookkeeping of its first copy. */
export const strip = (state: any) => {
  if (state && typeof state === "object" && "cuts" in state) {
    const { cuts: _c, meta: _m, ...rest } = state;
    return rest;
  }
  return state;
};
export const states = (feeds: Feed<any, any>[]) => feeds.map((f) => strip(f.view.state));
/** What a fresh first load of each channel gives now. */
export async function fresh(sim: Sim) {
  const out = [];
  for (const s of specs()) out.push(strip((await s.load(sim.fetch, new AbortController().signal)).state));
  return out;
}
