import {
  PERP_STATUS_FLAG_PAUSED,
  PERP_STATUS_FLAG_WITHDRAWALS_FROZEN,
  perpCrossIsLiquidatable,
  perpCrossTotals,
  perpCrossWithdrawable,
  perpEquity,
  perpFreeCollateral,
  perpInitialMargin,
  perpMaintenanceMargin,
  perpMarginEquity,
  perpMarketAt,
  perpSeatHasExposure,
  perpSettleFunding,
  perpUnrealizedPnl,
  type PerpCrossMarket,
  type PerpMarginSeat,
} from "@thru/programs/perp";
import type { CrossAccount, CrossLink, MarginAccount, Market, Seat, VaultGroup } from "./schemas";
import { sdkMarket, sdkSeat } from "./sdk";

/* Account-level cross margin over a margin account's linked seats, as the
   program computes it (mirrored by perpCrossTotals): every
   seat settled to its market's funding index, valued at its market's mark,
   with the market's haircut on positive unrealized PnL for initial margin
   and the maintenance margin in effect at nowNs (perpMarketAt: an MM
   increase ramps in).  Shared by the API (read time, at the served marks)
   and its tests. */

/** One link's inputs, in the account's link order: the market and seat as
    indexed (null when not indexed) and the market's current mark (null when
    the oracle is stale or missing). */
export type CrossLinkInput = {
  market: Market | null;
  seat: Seat | null;
  markAtoms: string | null;
  /** When the mark stops being valid; null without one. */
  validUntilMs: number | null;
  /** The slot of the market's projection the seat comes from. Linked seats
      cut at different slots can count one transfer twice or not at all, so
      the account waits until they agree. Optional for callers that read
      every link at one cut. */
  cut?: string | null;
};

const FROZEN = PERP_STATUS_FLAG_PAUSED | PERP_STATUS_FLAG_WITHDRAWALS_FROZEN;
const str = (n: bigint | null) => (n === null ? null : String(n));

export function crossAccountView(
  account: MarginAccount,
  inputs: CrossLinkInput[],
  nowNs: bigint = BigInt(Date.now()) * 1_000_000n,
): CrossAccount {
  if (inputs.length !== account.links.length) throw new Error("One input per margin account link");
  let reason: string | null = null;
  let validUntilMs: number | null = null;
  let collateral = 0n,
    hasPosition = false,
    frozen = false,
    missing = false;
  const valued: Array<{ market: PerpCrossMarket; seat: PerpMarginSeat; mark?: bigint }> = [];
  const links = account.links.map((link, i): CrossLink => {
    const { market, seat, markAtoms } = inputs[i]!;
    const empty: CrossLink = {
      market: link.market,
      symbol: market?.symbol ?? null,
      seatIndex: link.seatIndex,
      indexed: false,
      markAtoms: null,
      signedPositionLots: "0",
      collateralAtoms: "0",
      unrealizedPnlAtoms: null,
      equityAtoms: null,
      haircutAtoms: null,
      initialMarginAtoms: null,
      maintenanceMarginAtoms: null,
      freeCollateralAtoms: null,
      crossUpnlHaircutBps: market?.crossUpnlHaircutBps ?? 0,
      frozen: market ? (market.effectiveFlags & FROZEN) !== 0 : false,
    };
    /* The link's seat must be the owner's cross seat on the account's vault:
       anything else means the projection has not caught up with the link. */
    if (
      !market ||
      !seat ||
      market.address !== link.market ||
      seat.seatIndex !== link.seatIndex ||
      seat.cross !== true ||
      seat.authority !== account.owner ||
      market.quoteVault !== account.vault
    ) {
      reason ??= `Linked seat ${link.seatIndex} on ${market?.symbol ?? link.market} is not indexed yet`;
      missing = true;
      return empty;
    }
    const stored = sdkMarket(market);
    const m = perpMarketAt(stored, nowNs);
    const s = perpSettleFunding(m, sdkSeat(seat)).seat;
    collateral += s.quantityQuote;
    frozen ||= empty.frozen;
    if (s.longLots + s.shortLots > 0n) hasPosition = true;
    const base: CrossLink = {
      ...empty,
      indexed: true,
      markAtoms,
      signedPositionLots: String(s.longLots - s.shortLots),
      collateralAtoms: String(s.quantityQuote),
    };
    const exposed = perpSeatHasExposure(s);
    if (markAtoms === null && exposed) {
      reason ??= `${market.symbol}: no current mark`;
      return base;
    }
    /* A flat seat's terms do not depend on the mark (the program reads none). */
    const mark = markAtoms === null ? undefined : BigInt(markAtoms);
    const at = mark ?? 0n;
    if (exposed && inputs[i]!.validUntilMs !== null)
      validUntilMs = validUntilMs === null ? inputs[i]!.validUntilMs : Math.min(validUntilMs, inputs[i]!.validUntilMs!);
    valued.push({ market: m, seat: s, mark });
    const equity = perpEquity(m, s, at);
    return {
      ...base,
      unrealizedPnlAtoms: String(perpUnrealizedPnl(m, s, at)),
      equityAtoms: String(equity),
      haircutAtoms: String(equity - perpMarginEquity(m, s, at)),
      initialMarginAtoms: String(perpInitialMargin(m, s, at)),
      maintenanceMarginAtoms: String(perpMaintenanceMargin(m, s, at)),
      freeCollateralAtoms: String(perpFreeCollateral(m, s, at)),
    };
  });
  const cuts = new Set(inputs.filter((x, i) => links[i]!.indexed && x.cut != null).map((x) => x.cut));
  if (cuts.size > 1) {
    reason ??= "Linked markets are between updates";
    missing = true;
  }
  const totals = reason === null ? perpCrossTotals(valued) : null;
  const initial = totals === null ? null : links.reduce((n, l) => n + BigInt(l.initialMarginAtoms!), 0n);
  return {
    ...account,
    links,
    reason,
    validUntilMs,
    /* A link not indexed yet hides its balance and position: the sums
       over the known links alone would misstate the account. A stale mark
       hides only the totals that need it. */
    collateralAtoms: missing ? null : String(collateral),
    equityAtoms: str(totals?.equity ?? null),
    initialMarginAtoms: str(initial),
    maintenanceMarginAtoms: str(totals?.maintenance ?? null),
    freeCollateralAtoms: str(totals?.free ?? null),
    /* Withdrawals are refused while any linked market is paused or frozen. */
    withdrawableAtoms: totals === null ? null : frozen ? "0" : String(perpCrossWithdrawable(totals)),
    marginRatioBps:
      totals === null || totals.equity <= 0n ? null : String((totals.maintenance * 10000n) / totals.equity),
    liquidatable: totals === null ? null : perpCrossIsLiquidatable(totals),
    bankruptFlat: missing ? null : !hasPosition && collateral < 0n,
    hasPosition: missing ? null : hasPosition,
  };
}

/** Markets grouped by quote vault, in market order; a group with more than
    one market can be cross-margined together. */
export function vaultGroups(markets: Market[]): VaultGroup[] {
  const groups = new Map<string, VaultGroup>();
  for (const m of markets) {
    const group = groups.get(m.quoteVault) ?? { vault: m.quoteVault, quoteMint: m.quoteMint, markets: [] };
    group.markets.push({ address: m.address, symbol: m.symbol, crossUpnlHaircutBps: m.crossUpnlHaircutBps });
    groups.set(m.quoteVault, group);
  }
  return [...groups.values()];
}
