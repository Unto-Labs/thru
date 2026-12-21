/* Values that depend on the price, computed in the browser: an owner's
   seats valued with the indexer's own maths (valuation, crossAccountView)
   from the account channel and the market and price channels of every
   market the owner holds. */
import type { Market, Seat, MarginAccount, CrossAccount, Valuation } from "../schemas";
import { sdkMarket, sdkSeat } from "../sdk";
import { valuation, markWindow } from "../valuation";
import { crossAccountView } from "../cross";
import { seatKey } from "../realtime";
import type { AccountView, Feed, PriceState, RealtimeClient } from "./feed";

/** A seat's valuation at `nowNs`, as the indexer computes it. */
export function seatValuation(seat: Seat, market: Market, price: PriceState, nowNs: bigint): Valuation {
  return valuation(sdkMarket(market), sdkSeat(seat), price.oracle, market.address, seat.revision, nowNs, market.effectiveFlags);
}

/** When the market's mark from `price` stops being valid (ms); null
    without an observation. */
export function markValidUntil(market: Market, price: PriceState): number | null {
  return markWindow(market, price.oracle, 0n).validUntilMs;
}

/** The mark at `nowNs`: null when the observation is missing, from another
    owner, from the future or expired. */
export function currentMark(market: Market, price: PriceState, nowNs: bigint): string | null {
  return markWindow(market, price.oracle, nowNs).reason === null ? price.markAtoms : null;
}

/** A margin account valued across its links at `nowNs`. */
export function marginAccountView(
  account: MarginAccount,
  seats: ReadonlyMap<string, Seat>,
  market: (address: string) => { market: Market; price: PriceState } | null,
  nowNs: bigint,
): CrossAccount {
  return crossAccountView(
    account,
    account.links.map((l) => {
      const m = market(l.market);
      return {
        market: m?.market ?? null,
        seat: seats.get(seatKey(l)) ?? null,
        markAtoms: m ? currentMark(m.market, m.price, nowNs) : null,
        validUntilMs: m ? markValidUntil(m.market, m.price) : null,
      };
    }),
    nowNs,
  );
}

/** An owner's account with the market and price feeds of every market it
    holds a seat in or links from a margin account, opened and released as
    the account changes. */
export class Portfolio {
  readonly account: Feed<AccountView>;
  private markets = new Map<string, { market: Feed<Market>; price: Feed<PriceState>; off: () => void }>();
  private listeners = new Set<() => void>();
  private off: () => void;
  constructor(
    private rt: RealtimeClient,
    readonly owner: string,
  ) {
    this.account = rt.account(owner);
    this.off = this.account.subscribe(() => {
      this.follow();
      this.emit();
    });
    /* The account feed may be shared and already loaded. */
    this.follow();
  }
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  };
  private emit() {
    for (const fn of this.listeners) fn();
  }
  /** The markets the account holds. */
  held(): string[] {
    const a = this.account.view.state;
    if (!a) return [];
    const held = new Set<string>();
    for (const s of a.seats.values()) held.add(s.market);
    for (const m of a.margins.values()) for (const l of m.links) held.add(l.market);
    return [...held];
  }
  private follow() {
    const held = new Set(this.held());
    for (const m of held)
      if (!this.markets.has(m)) {
        const market = this.rt.market(m),
          price = this.rt.price(m);
        const a = market.subscribe(() => this.emit()),
          b = price.subscribe(() => this.emit());
        this.markets.set(m, { market, price, off: () => (a(), b()) });
      }
    for (const m of this.markets.keys()) if (!held.has(m)) this.drop(m);
  }
  private drop(address: string) {
    const f = this.markets.get(address)!;
    f.off();
    f.market.release();
    f.price.release();
    this.markets.delete(address);
  }
  /** The market's state and price, once both first copies loaded. */
  market = (address: string): { market: Market; price: PriceState } | null => {
    const f = this.markets.get(address);
    const market = f?.market.view.state,
      price = f?.price.view.state;
    return market && price ? { market, price } : null;
  };
  /** Every seat (of `market` when given) with its market and its
      valuation at `nowNs` (both null until the market's first copies load). */
  seats(nowNs: bigint, market?: string): Array<{ seat: Seat; market: Market | null; price: PriceState | null; valuation: Valuation | null }> {
    const a = this.account.view.state;
    if (!a) return [];
    return [...a.seats.values()]
      .filter((seat) => market === undefined || seat.market === market)
      .map((seat) => {
        const m = this.market(seat.market);
        return { seat, market: m?.market ?? null, price: m?.price ?? null, valuation: m ? seatValuation(seat, m.market, m.price, nowNs) : null };
      });
  }
  /** Every margin account valued at `nowNs`. */
  marginAccounts(nowNs: bigint): CrossAccount[] {
    const a = this.account.view.state;
    if (!a) return [];
    return [...a.margins.values()].map((m) => marginAccountView(m, a.seats, this.market, nowNs));
  }
  /** Subscribed to the account and every held market's channels. */
  live(): boolean {
    return this.account.view.live && [...this.markets.values()].every((f) => f.market.view.live && f.price.view.live);
  }
  release() {
    this.off();
    for (const m of [...this.markets.keys()]) this.drop(m);
    this.account.release();
    this.listeners.clear();
  }
}
