import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  namespaces,
  channels,
  messageSchemas,
  accountChangeSchema,
  bookMessageSchema,
  outboxMessage,
  outboxMessageSchema,
  channelName,
  parseChannel,
  diffBook,
  applyBookChanges,
  applyAccountChanges,
  emptyAccount,
  seatKey,
  orderKey,
  fundingKey,
  STATUS_KEY,
  accountFirstCopy,
  marginAccountOf,
  type BookLevel,
  type BookLevels,
  type Namespace,
} from "./realtime.js";

const fixture = (ns: Namespace): any[] =>
  JSON.parse(readFileSync(new URL(`../fixtures/messages/${ns}.json`, import.meta.url), "utf8"));

describe("realtime channels", () => {
  it("gives every channel type a key, first copy routes and a message schema", () => {
    expect(Object.keys(channels).sort()).toEqual([...namespaces].sort());
    expect(Object.keys(messageSchemas).sort()).toEqual([...namespaces].sort());
    for (const ns of namespaces) {
      expect(channels[ns].firstCopy.length).toBeGreaterThan(0);
      for (const route of channels[ns].firstCopy) expect(route).toMatch(/^\/v1\//);
    }
  });
  it("names channels <namespace>:<key> and parses them back", () => {
    const market = fixture("market")[0].market.address;
    expect(channelName("book", market)).toBe(`perps_book:${market}`);
    expect(channelName("status", STATUS_KEY)).toBe("perps_status:network");
    expect(parseChannel(`perps_book:${market}`)).toEqual({ namespace: "book", key: market });
    expect(parseChannel(channelName("status", STATUS_KEY))).toEqual({ namespace: "status", key: "network" });
    for (const bad of ["book", "perps_book:", `book:${market}`, "spot_book:x", "perps_holders:x", "nope:x", ":x"]) expect(() => parseChannel(bad)).toThrow();
  });
});

describe("realtime messages", () => {
  it("round-trips a fixture of every channel type through JSON, each with its epoch and batch", () => {
    for (const ns of namespaces) {
      const messages = fixture(ns);
      expect(messages.length).toBeGreaterThan(0);
      for (const m of messages) {
        const parsed = messageSchemas[ns].parse(m);
        expect(parsed).toEqual(m);
        expect(messageSchemas[ns].parse(JSON.parse(JSON.stringify(parsed)))).toEqual(m);
        expect(parsed.epoch).toMatch(/^[1-9]\d*$/);
        expect(parsed.batch).toMatch(/^(0|[1-9]\d*)$/);
      }
    }
  });
  it("has an account fixture for every account change kind", () => {
    const kinds = new Set(fixture("account").flatMap((m) => m.changes.map((c: any) => c.kind)));
    const all = accountChangeSchema.options.map((o) => o.shape.kind.value);
    expect([...kinds].sort()).toEqual([...all].sort());
    expect(all.sort()).toEqual(["event", "funding", "funding_removed", "margin", "order", "order_removed", "seat", "seat_removed", "token"]);
  });
  it("refuses messages without their stamp, an unknown change kind or a negative size", () => {
    const [account] = fixture("account");
    const [book] = fixture("book");
    expect(() => messageSchemas.account.parse({ ...account, batch: undefined })).toThrow();
    expect(() => messageSchemas.account.parse({ ...account, epoch: "0" })).toThrow();
    expect(() => messageSchemas.account.parse({ ...account, changes: [{ kind: "reload" }] })).toThrow();
    expect(() => messageSchemas.account.parse({ ...account, changes: [] })).toThrow();
    expect(() => bookMessageSchema.parse({ ...book, previous: undefined })).toThrow();
    expect(() => bookMessageSchema.parse({ ...book, changes: [["buy", "10", "-1", 0]] })).toThrow();
    expect(() => bookMessageSchema.parse({ ...book, changes: [["bid", "10", "1", 1]] })).toThrow();
  });
  it("wraps a message for the batch table: topic, key, the batch as revision, the message as payload", () => {
    for (const ns of namespaces)
      for (const m of fixture(ns)) {
        const out = outboxMessage(ns, "key", m);
        expect(outboxMessageSchema.parse(out)).toEqual({ topic: ns, key: "key", operation: "publish", revision: m.batch, payload: m });
      }
    expect(() => outboxMessageSchema.parse({ topic: "owner", key: "k", operation: "publish", revision: "1", payload: { epoch: "1", batch: "1" } })).toThrow();
    expect(() => outboxMessageSchema.parse({ topic: "book", key: "k", operation: "invalidate", revision: "1", payload: { epoch: "1", batch: "1" } })).toThrow();
  });
});

/* A deterministic generator (xorshift) for the book property. */
function rng(seed: number) {
  let x = seed || 1;
  return (n: number) => {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    return Math.abs(x) % n;
  };
}
function randomBook(next: (n: number) => number): BookLevels {
  const side = (s: "buy" | "sell", from: number): BookLevel[] => {
    const prices = new Set<number>();
    const count = next(12);
    while (prices.size < count) prices.add(from + next(30));
    return [...prices].map((p) => ({ side: s, priceTicks: String(p), lots: String(1 + next(5)), orderCount: 1 + next(3) }));
  };
  return applyBookChanges({ bids: [], asks: [] }, [...side("buy", 100), ...side("sell", 130)].map((l) => [l.side, l.priceTicks, l.lots, l.orderCount]));
}

describe("book changes", () => {
  it("rebuild the next book from the previous one, whatever the two books", () => {
    const next = rng(7);
    for (let i = 0; i < 500; i++) {
      const a = randomBook(next), b = randomBook(next);
      const changes = diffBook(a, b);
      expect(applyBookChanges(a, changes)).toEqual(b);
      expect(diffBook(b, b)).toEqual([]);
      /* Sizes are absolute: applying the same changes twice changes nothing more. */
      expect(applyBookChanges(applyBookChanges(a, changes), changes)).toEqual(b);
    }
  });
  it("remove a level at size 0 and keep bids highest first, asks lowest first", () => {
    const book = applyBookChanges({ bids: [], asks: [] }, [["buy", "9", "1", 1], ["buy", "11", "2", 1], ["sell", "15", "1", 1], ["sell", "12", "4", 2]]);
    expect(book.bids.map((l) => l.priceTicks)).toEqual(["11", "9"]);
    expect(book.asks.map((l) => l.priceTicks)).toEqual(["12", "15"]);
    expect(applyBookChanges(book, [["buy", "11", "0", 0]]).bids.map((l) => l.priceTicks)).toEqual(["9"]);
    expect(diffBook(book, { ...book, asks: book.asks.slice(1) })).toEqual([["sell", "12", "0", 0]]);
    /* An order count change alone is a change. */
    expect(diffBook(book, { ...book, bids: [{ ...book.bids[0], orderCount: 5 }, book.bids[1]] })).toEqual([["buy", "11", "2", 5]]);
  });
});

describe("account first copies", () => {
  it("name an account route for every change kind", () => {
    const kinds = accountChangeSchema.options.map((o) => o.shape.kind.value);
    expect(Object.keys(accountFirstCopy).sort()).toEqual([...kinds].sort());
    for (const route of Object.values(accountFirstCopy)) expect(channels.account.firstCopy).toContain(route);
  });
  it("turn a valued margin account back into the account a margin change carries", () => {
    const [message] = fixture("account");
    const { account } = message.changes.find((c: any) => c.kind === "margin");
    const valued = {
      ...account,
      links: account.links.map((l: any) => ({ ...l, symbol: "X", indexed: true, markAtoms: "1", signedPositionLots: "0", collateralAtoms: "5" })),
      reason: null, validUntilMs: null, collateralAtoms: "5", equityAtoms: "5", marginRatioBps: null, liquidatable: false,
    };
    expect(marginAccountOf(valued)).toEqual(account);
  });
});

describe("account changes", () => {
  it("upsert and remove by key, and applying a message twice changes nothing more", () => {
    const [message] = fixture("account");
    const parsed = messageSchemas.account.parse(message);
    const once = applyAccountChanges(emptyAccount(), parsed.changes);
    const twice = applyAccountChanges(applyAccountChanges(emptyAccount(), parsed.changes), parsed.changes);
    expect(twice).toEqual(once);
    const seat = parsed.changes.find((c) => c.kind === "seat")!;
    const removed = parsed.changes.find((c) => c.kind === "seat_removed")!;
    expect(once.seats.has(seatKey((seat as any).seat))).toBe(true);
    expect(once.seats.has(seatKey(removed as any))).toBe(false);
    /* The order was added, then removed in the same message. */
    expect(once.orders.size).toBe(0);
    expect(once.events.size).toBe(1);
    expect(once.funding.size).toBe(1);
    expect(once.tokens.size).toBe(1);
    expect(once.margins.size).toBe(1);
    const order = parsed.changes.find((c) => c.kind === "order")!;
    expect(applyAccountChanges(emptyAccount(), [order]).orders.has(orderKey((order as any).order))).toBe(true);
  });
  it("remove a withdrawn funding settlement by its key", () => {
    const [first, withdrawn] = fixture("account").map((m) => messageSchemas.account.parse(m));
    const state = applyAccountChanges(emptyAccount(), first.changes);
    const payment = (first.changes.find((c) => c.kind === "funding") as any).payment;
    expect(state.funding.has(fundingKey(payment))).toBe(true);
    applyAccountChanges(state, withdrawn.changes);
    expect(state.funding.size).toBe(0);
  });
});
