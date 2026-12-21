/* The realtime contract: the channels the realtime gateway serves, the route
   that gives each channel's first copy, and every message the worker writes
   for them (the relay publishes them unchanged).  README.md "Realtime" has
   the rules a subscriber follows. */
import { z } from "zod";
import {
  address,
  uint,
  revision,
  epoch,
  marketSchema,
  oracleSchema,
  eventSchema,
  candleSchema,
  seatSchema,
  orderSchema,
  tokenSchema,
  marginAccountSchema,
  fundingPaymentSchema,
  networkSchema,
  type Seat,
  type Order,
  type Token,
  type MarginAccount,
  type CrossAccount,
  type HistoryEvent,
  type FundingPayment,
} from "./schemas";

/** The channel types.  Each is one gateway namespace, named with the
    product's prefix (CHANNEL_PREFIX): a channel is `perps_<type>:<key>`,
    e.g. `perps_book:<market>`; the key is a market address, an owner
    address or STATUS_KEY. */
export const namespaces = ["market", "price", "book", "trades", "candles", "account", "status"] as const;
export type Namespace = (typeof namespaces)[number];
/** The product's prefix on every gateway namespace.  One gateway serves a
    network; perps, spot and token each have their own namespaces there
    (`perps_*`, `spot_*`, `token_*`), each fed by exactly one relaying
    indexer, so their status and account channels never collide. */
export const CHANNEL_PREFIX = "perps_";
/** The gateway namespace of each channel type (`perps_market`, ...). */
export const gatewayNamespace = (namespace: Namespace) => `${CHANNEL_PREFIX}${namespace}`;
/** The status channel's only key: `perps_status:network`. */
export const STATUS_KEY = "network";
/** Levels per side in the indexer's book: the book channel's changes are
    those of this window, so its first copy is the book at this depth. */
export const BOOK_DEPTH = 200;

/** What keys each channel type, and the routes that give its first copy.
    Every route answers `{ data, meta }`; `meta.asOfSeq` is the batch the copy
    reflects and `meta.epoch` the dataset it belongs to.  The account channel's
    first copy comes from four routes, each with its own batch: see
    accountFirstCopy. */
export const channels = {
  market: { key: "market", firstCopy: ["/v1/markets/{market}"], carries: "the market's settings and status: margin, fees, funding, risk (loss offsets, bad debt, insurance), flags" },
  price: { key: "market", firstCopy: ["/v1/markets/{market}/snapshot"], carries: "the market's price source observation and its mark" },
  book: { key: "market", firstCopy: [`/v1/markets/{market}/book?depth=${BOOK_DEPTH}`], carries: "the price levels that changed, with the batch of the previous change" },
  trades: { key: "market", firstCopy: ["/v1/markets/{market}/trades"], carries: "each fill (order_filled events in source order)" },
  /* {from} and {to}: the window the subscriber shows, unix seconds (the
     route bounds it); a message replaces the candle at its bucketStart. */
  candles: { key: "market", firstCopy: ["/v1/markets/{market}/candles?series=trade&resolution=1m&from={from}&to={to}"], carries: "the updated one-minute trade candles" },
  account: {
    key: "owner",
    firstCopy: ["/v1/owners/{owner}", "/v1/owners/{owner}/orders", "/v1/owners/{owner}/history", "/v1/owners/{owner}/funding"],
    carries: "the owner's seats, orders, history events, funding settlements, wallet tokens and margin accounts that changed",
  },
  status: { key: "network", firstCopy: ["/v1/network"], carries: "source heights and chain time: on a change of epoch or chain, else a heartbeat every 5 s" },
} as const satisfies Record<Namespace, { key: "market" | "owner" | "network"; firstCopy: readonly string[]; carries: string }>;

/** Which account route's copy each account change kind applies on top of: a
    change applies when its message's batch is after that route's
    `meta.asOfSeq`.  Orders also come with the owner route (`selectedOrders`,
    the owner's first 100, `ordersTruncated` false when that is all), whose
    batch is then the one to use. */
export const accountFirstCopy = {
  seat: "/v1/owners/{owner}",
  seat_removed: "/v1/owners/{owner}",
  token: "/v1/owners/{owner}",
  margin: "/v1/owners/{owner}",
  order: "/v1/owners/{owner}/orders",
  order_removed: "/v1/owners/{owner}/orders",
  event: "/v1/owners/{owner}/history",
  funding: "/v1/owners/{owner}/funding",
  funding_removed: "/v1/owners/{owner}/funding",
} as const satisfies Record<AccountChange["kind"], (typeof channels.account.firstCopy)[number]>;

export function channelName(namespace: Namespace, key: string): string {
  return `${gatewayNamespace(namespace)}:${key}`;
}
export function parseChannel(channel: string): { namespace: Namespace; key: string } {
  const at = channel.indexOf(":");
  const namespace = channel.slice(CHANNEL_PREFIX.length, at) as Namespace;
  if (at < 0 || !channel.startsWith(CHANNEL_PREFIX) || !namespaces.includes(namespace) || at === channel.length - 1)
    throw new Error(`Not a realtime channel: ${channel}`);
  return { namespace, key: channel.slice(at + 1) };
}

/* Every message: the dataset epoch and the batch it was committed in.  One
   batch number runs across every channel. */
const stamp = { epoch, batch: revision };

export const marketMessageSchema = z.object({ ...stamp, market: marketSchema });
/** `markAtoms` is the mark at the observation; it expires as the first copy
    route's does (valuation(): after the observation's lastUpdateNs plus the
    market's maxMarkAgeNs, else the feed's maxStalenessNs). */
export const priceMessageSchema = z.object({ ...stamp, oracle: oracleSchema.nullable(), markAtoms: uint.nullable() });
/** A level's new state: [side, priceTicks, lots, orderCount]; lots is the
    level's new total and "0" removes it. */
export const bookChangeSchema = z.tuple([z.enum(["buy", "sell"]), uint, uint, z.number().int().min(0)]);
/** `previous`: the batch of the book's previous change ("0": an empty book).
    Apply only on a book whose revision is `previous`. */
export const bookMessageSchema = z.object({ ...stamp, previous: revision, changes: z.array(bookChangeSchema).min(1).max(4 * BOOK_DEPTH) });
export const tradesMessageSchema = z.object({ ...stamp, trades: z.array(eventSchema).min(1) });
export const candlesMessageSchema = z.object({ ...stamp, candles: z.array(candleSchema).min(1) });
/** One change of an owner's state.  Upserts carry the whole new value; the
    keys are seat (market, seatIndex), order (market, orderId), event eventId,
    funding (market, seatIndex, slot), token address, margin address. */
export const accountChangeSchema = z.discriminatedUnion("kind", [
  /** A seat the owner holds, after the batch (balance, position, funding
      snapshot, open order totals, builder approval). */
  z.object({ kind: z.literal("seat"), seat: seatSchema }),
  /** The owner no longer holds this seat (closed, or the index changed hands). */
  z.object({ kind: z.literal("seat_removed"), market: address, seatIndex: z.number().int() }),
  /** An order placed or changed (partly filled, modified). */
  z.object({ kind: z.literal("order"), order: orderSchema }),
  /** An order left the book (filled, cancelled, expired or removed). */
  z.object({ kind: z.literal("order_removed"), market: address, orderId: uint }),
  /** A history event the owner took part in: fills, liquidations, deposits,
      withdrawals, fees, margin moves.  Sent again, with the same eventId,
      when its participants grow (a fee or insurance event whose seat owner
      became known later). */
  z.object({ kind: z.literal("event"), event: eventSchema }),
  /** A funding settlement observed on one of the owner's seats. */
  z.object({ kind: z.literal("funding"), payment: fundingPaymentSchema }),
  /** A funding settlement withdrawn: it compared two lifetimes of a seat
      that closed and reopened for the same owner, which the indexer learned
      only later. */
  z.object({ kind: z.literal("funding_removed"), market: address, seatIndex: z.number().int(), slot: uint }),
  /** A wallet token account's balance, status or freeze state changed. */
  z.object({ kind: z.literal("token"), token: tokenSchema }),
  /** A margin account's links changed. */
  z.object({ kind: z.literal("margin"), account: marginAccountSchema }),
]);
/** The owner's changes in one batch, in the order to apply them. */
export const accountMessageSchema = z.object({ ...stamp, changes: z.array(accountChangeSchema).min(1) });
export const statusMessageSchema = z.object({ ...stamp, network: networkSchema });

/** Each namespace's message. */
export const messageSchemas = {
  market: marketMessageSchema,
  price: priceMessageSchema,
  book: bookMessageSchema,
  trades: tradesMessageSchema,
  candles: candlesMessageSchema,
  account: accountMessageSchema,
  status: statusMessageSchema,
} as const satisfies Record<Namespace, z.ZodType>;
export type MarketMessage = z.infer<typeof marketMessageSchema>;
export type PriceMessage = z.infer<typeof priceMessageSchema>;
export type BookChange = z.infer<typeof bookChangeSchema>;
export type BookMessage = z.infer<typeof bookMessageSchema>;
export type TradesMessage = z.infer<typeof tradesMessageSchema>;
export type CandlesMessage = z.infer<typeof candlesMessageSchema>;
export type AccountChange = z.infer<typeof accountChangeSchema>;
export type AccountMessage = z.infer<typeof accountMessageSchema>;
export type StatusMessage = z.infer<typeof statusMessageSchema>;
export type RealtimeMessage = { [N in Namespace]: z.infer<(typeof messageSchemas)[N]> }[Namespace];

/** A message as the worker writes it into the batch table (one entry of
    indexer_outbox.payload.messages): the relay publishes `payload` to
    channel `topic:key`.  At most one per channel per batch.  The worker
    checks this envelope on every write; the payload's full schema
    (messageSchemas[topic]) is checked by the tests. */
export const outboxMessageSchema = z.object({
  topic: z.enum(namespaces),
  key: z.string().min(1).max(64),
  operation: z.literal("publish"),
  revision,
  payload: z.looseObject(stamp),
});
export type OutboxMessage = z.infer<typeof outboxMessageSchema>;
export function outboxMessage<N extends Namespace>(topic: N, key: string, payload: z.infer<(typeof messageSchemas)[N]>): OutboxMessage {
  return { topic, key, operation: "publish", revision: payload.batch, payload };
}

/* Books ********************************************************************/

/** A level as the book channel keeps it. */
export type BookLevel = { side: "buy" | "sell"; priceTicks: string; lots: string; orderCount: number };
export type BookLevels = { bids: BookLevel[]; asks: BookLevel[] };
const levelKey = (l: { side: string; priceTicks: string }) => `${l.side} ${l.priceTicks}`;
/** The changes that turn `previous` into `next` (both sides' levels as the
    book route lists them); empty when no level changed. */
export function diffBook(previous: BookLevels, next: BookLevels): BookChange[] {
  const before = new Map([...previous.bids, ...previous.asks].map((l) => [levelKey(l), l]));
  const changes: BookChange[] = [];
  for (const l of [...next.bids, ...next.asks]) {
    const old = before.get(levelKey(l));
    before.delete(levelKey(l));
    if (!old || old.lots !== l.lots || old.orderCount !== l.orderCount) changes.push([l.side, l.priceTicks, l.lots, l.orderCount]);
  }
  for (const l of before.values()) changes.push([l.side, l.priceTicks, "0", 0]);
  return changes;
}
/** `book` with `changes` applied: bids best (highest) first, asks lowest first. */
export function applyBookChanges(book: BookLevels, changes: readonly BookChange[]): BookLevels {
  const levels = new Map([...book.bids, ...book.asks].map((l) => [levelKey(l), l]));
  for (const [side, priceTicks, lots, orderCount] of changes) {
    const key = levelKey({ side, priceTicks });
    if (lots === "0") levels.delete(key);
    else levels.set(key, { side, priceTicks, lots, orderCount });
  }
  const order = (a: BookLevel, b: BookLevel) => (BigInt(a.priceTicks) < BigInt(b.priceTicks) ? -1 : BigInt(a.priceTicks) > BigInt(b.priceTicks) ? 1 : 0);
  const all = [...levels.values()];
  return {
    bids: all.filter((l) => l.side === "buy").sort((a, b) => order(b, a)),
    asks: all.filter((l) => l.side === "sell").sort(order),
  };
}
/** The channel's view of a first copy's levels (the route adds atoms). */
export function bookLevels(book: { bids: BookLevel[]; asks: BookLevel[] }): BookLevels {
  const view = ({ side, priceTicks, lots, orderCount }: BookLevel) => ({ side, priceTicks, lots, orderCount });
  return { bids: book.bids.map(view), asks: book.asks.map(view) };
}

/** The book route's fields from the channel's levels: atoms (priceTicks x
    tickSize, lots x lotSize), the best prices, the spread and the mid. */
export function bookView(levels: BookLevels, tickSize: bigint | string, lotSize: bigint | string) {
  const tick = BigInt(tickSize), lot = BigInt(lotSize);
  const level = ({ side, priceTicks, lots, orderCount }: BookLevel) => ({
    side,
    priceTicks,
    priceAtoms: String(BigInt(priceTicks) * tick),
    lots,
    baseAtoms: String(BigInt(lots) * lot),
    orderCount,
  });
  const best = (l: BookLevel | undefined) => (l ? BigInt(l.priceTicks) * tick : null);
  const bid = best(levels.bids[0]), ask = best(levels.asks[0]);
  const both = bid !== null && ask !== null;
  return {
    bids: levels.bids.map(level),
    asks: levels.asks.map(level),
    bestBidAtoms: bid === null ? null : String(bid),
    bestAskAtoms: ask === null ? null : String(ask),
    spreadAtoms: both ? String(ask - bid) : null,
    mid: both ? { numerator: String(ask + bid), denominator: "2" } : null,
  };
}

/* Accounts *****************************************************************/

/** An owner's state as the account channel keeps it, keyed as the changes
    are (see accountChangeSchema). */
export type AccountState = {
  seats: Map<string, Seat>;
  orders: Map<string, Order>;
  events: Map<string, HistoryEvent>;
  funding: Map<string, FundingPayment>;
  tokens: Map<string, Token>;
  margins: Map<string, MarginAccount>;
};
export const emptyAccount = (): AccountState => ({
  seats: new Map(),
  orders: new Map(),
  events: new Map(),
  funding: new Map(),
  tokens: new Map(),
  margins: new Map(),
});
export const seatKey = (s: { market: string; seatIndex: number }) => `${s.market}:${s.seatIndex}`;
export const orderKey = (o: { market: string; orderId: string }) => `${o.market}:${o.orderId}`;
export const fundingKey = (f: { market: string; seatIndex: number; slot: string }) => `${f.market}:${f.seatIndex}:${f.slot}`;
/** The margin account a first copy lists valued (the owner route's
    `marginAccounts`), as the account channel's `margin` change carries it. */
export function marginAccountOf(account: CrossAccount): MarginAccount {
  return marginAccountSchema.parse(account);
}
/** Applies one account message's changes, in order, to `state`. */
export function applyAccountChanges(state: AccountState, changes: readonly AccountChange[]): AccountState {
  for (const c of changes)
    switch (c.kind) {
      case "seat": state.seats.set(seatKey(c.seat), c.seat); break;
      case "seat_removed": state.seats.delete(seatKey(c)); break;
      case "order": state.orders.set(orderKey(c.order), c.order); break;
      case "order_removed": state.orders.delete(orderKey(c)); break;
      case "event": state.events.set(c.event.eventId, c.event); break;
      case "funding": state.funding.set(fundingKey(c.payment), c.payment); break;
      case "funding_removed": state.funding.delete(fundingKey(c)); break;
      case "token": state.tokens.set(c.token.address, c.token); break;
      case "margin": state.margins.set(c.account.address, c.account); break;
    }
  return state;
}
