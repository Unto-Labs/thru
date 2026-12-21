import { describe, it, expect } from "vitest";
import { bookView, markWindow, orderExpired, sortKeys } from "./index.js";

describe("bookView", () => {
  it("adds atoms, best prices, spread and mid to the channel's levels", () => {
    const view = bookView(
      { bids: [{ side: "buy", priceTicks: "11", lots: "2", orderCount: 1 }, { side: "buy", priceTicks: "9", lots: "1", orderCount: 3 }], asks: [{ side: "sell", priceTicks: "12", lots: "4", orderCount: 2 }] },
      10n,
      "1000",
    );
    expect(view.bids[0]).toEqual({ side: "buy", priceTicks: "11", priceAtoms: "110", lots: "2", baseAtoms: "2000", orderCount: 1 });
    expect(view).toMatchObject({ bestBidAtoms: "110", bestAskAtoms: "120", spreadAtoms: "10", mid: { numerator: "230", denominator: "2" } });
    expect(bookView({ bids: [], asks: view.asks.map(({ side, priceTicks, lots, orderCount }) => ({ side, priceTicks, lots, orderCount })) }, 10n, 1n))
      .toMatchObject({ bestBidAtoms: null, bestAskAtoms: "120", spreadAtoms: null, mid: null });
  });
});

describe("markWindow", () => {
  const oracle = { ownerMatches: true, lastUpdateNs: "1000000000", maxStalenessNs: "5000000000" } as any;
  it("gives a mark from the update for the market's age, else the feed's staleness", () => {
    expect(markWindow({ maxMarkAgeNs: "0" }, oracle, 6_000_000_000n)).toEqual({ reason: null, validUntilMs: 6000 });
    expect(markWindow({ maxMarkAgeNs: "0" }, oracle, 6_000_000_001n)).toEqual({ reason: "Oracle expired", validUntilMs: 6000 });
    expect(markWindow({ maxMarkAgeNs: 2_000_000_000n }, oracle, 3_500_000_000n)).toEqual({ reason: "Oracle expired", validUntilMs: 3000 });
  });
  it("gives none without an observation, from another owner or from the future", () => {
    expect(markWindow({ maxMarkAgeNs: "0" }, null, 0n)).toEqual({ reason: "Oracle unavailable", validUntilMs: null });
    expect(markWindow({ maxMarkAgeNs: "0" }, { ...oracle, ownerMatches: false }, 2_000_000_000n).reason).toBe("Oracle owner mismatch");
    expect(markWindow({ maxMarkAgeNs: "0" }, oracle, 999_999_999n).reason).toBe("Oracle timestamp is in the future");
  });
});

describe("orderExpired", () => {
  it("reads a non-negative expiry as a time and a negative one as a slot, as the program does", () => {
    expect(orderExpired({ expirationNs: "100" }, 99n)).toBe(false);
    expect(orderExpired({ expirationNs: "100" }, 100n)).toBe(true);
    expect(orderExpired({ expirationNs: "0" }, 1n)).toBe(true);
    expect(orderExpired({ expirationNs: "-50" }, 10n ** 30n)).toBe(false);
    expect(orderExpired({ expirationNs: "-50" }, 0n, 49n)).toBe(false);
    expect(orderExpired({ expirationNs: "-50" }, 0n, 50n)).toBe(true);
  });
});

describe("sortKeys", () => {
  it("sort as the routes list: numeric order within a market, history by position", () => {
    const seats = [{ market: "m", seatIndex: 10 }, { market: "m", seatIndex: 9 }].map(sortKeys.seat).sort();
    expect(seats).toEqual(["m:0000000009", "m:0000000010"]);
    expect(sortKeys.order({ market: "m", orderId: "18446744073709551615" }) > sortKeys.order({ market: "m", orderId: "999" })).toBe(true);
    expect(sortKeys.funding({ slot: "1000", market: "m", seatIndex: 1 }) > sortKeys.funding({ slot: "999", market: "z", seatIndex: 9 })).toBe(true);
    const at = (slot: string, transactionPosition: number, callIndex = 0, eventOrdinal = 0) => sortKeys.history({ slot, transactionPosition, callIndex, eventOrdinal });
    expect([at("10", 2), at("9", 30), at("10", 1, 5)].sort()).toEqual([at("9", 30), at("10", 1, 5), at("10", 2)]);
  });
});
