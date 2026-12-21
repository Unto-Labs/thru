/* Seat valuation: the program's margin maths on a seat at a mark.  The
   indexer stores it for the routes; a realtime subscriber computes it from
   the account, market and price channels with this same function. */
import {
  perpMarkFromFeed,
  perpUnrealizedPnl,
  perpEquity,
  perpPositionInitialMargin,
  perpOrderInitialMargin,
  perpInitialMargin,
  perpMaintenanceMargin,
  perpFreeCollateral,
  perpWithdrawable,
  perpLiquidationPrice,
  perpBankruptcyPrice,
  perpLeverageBps,
  perpAverageEntryPrice,
  perpIsLiquidatable,
  perpSettleFunding,
  perpMarketAt,
  perpMarketUsesMarkAccount,
  PERP_STATUS_FLAG_PAUSED,
  PERP_STATUS_FLAG_WITHDRAWALS_FROZEN,
  type PerpMarket,
  type PerpSeatEntry,
} from "@thru/programs/perp";
import type { Oracle, Valuation } from "./schemas";
import { withdrawalsFrozenByDebt } from "./risk";

/* Every margin value is computed on the seat as the program would see it:
   settled to the market's funding index first (perpSettleFunding, a no-op
   without funding). The program settles before each margin read.

   A cross seat's numbers are its share of its margin account (free margin
   with the market's haircut); whether it can withdraw or be liquidated is
   an account-level fact (crossAccountView), so those per-seat values are
   null, and liquidatable false so /risk never lists it for an isolated
   liquidation.  An isolated seat withdraws nothing while its market is
   paused or frozen for withdrawals (`effectiveFlags`, which under the loss
   waterfall include the freeze of outstanding bad debt).  Maintenance
   margin is the one in effect at nowNs (perpMarketAt: an MM increase
   ramps in), as every margin and liquidation check of the program reads it. */
export function valuation(
  stored: PerpMarket,
  raw: PerpSeatEntry,
  oracle: Oracle | null,
  market: string,
  revision: string,
  nowNs: bigint,
  effectiveFlags: number = stored.statusFlags | stored.exchangeStatusFlags | withdrawalsFrozenByDebt(stored),
): Valuation {
  return seatValuation(perpMarketAt(stored, nowNs), raw, oracle, market, revision, nowNs, effectiveFlags);
}

/** Whether an observation gives the market a mark at nowNs (`reason` null),
    and until when (ms; null without an observation): for the market's
    maxMarkAgeNs after the observation's update (0: the feed's
    maxStalenessNs), from a feed its expected program owns, never from the
    future.  valuation() and every reader of a stored mark use it. */
export function markWindow(
  market: { maxMarkAgeNs: bigint | string },
  oracle: Oracle | null | undefined,
  nowNs: bigint,
): { reason: string | null; validUntilMs: number | null } {
  if (!oracle) return { reason: "Oracle unavailable", validUntilMs: null };
  const age = BigInt(market.maxMarkAgeNs) || BigInt(oracle.maxStalenessNs);
  const until = BigInt(oracle.lastUpdateNs) + age;
  const reason = !oracle.ownerMatches
    ? "Oracle owner mismatch"
    : nowNs < BigInt(oracle.lastUpdateNs)
      ? "Oracle timestamp is in the future"
      : nowNs > until
        ? "Oracle expired"
        : null;
  return { reason, validUntilMs: Number(until / 1000000n) };
}

/** valuation of a seat on `m`, the market as the program reads it at nowNs
    (perpMarketAt), built once for all its seats. */
export function seatValuation(
  m: PerpMarket,
  raw: PerpSeatEntry,
  oracle: Oracle | null,
  market: string,
  revision: string,
  nowNs: bigint,
  effectiveFlags: number,
): Valuation {
  const frozen = (effectiveFlags & (PERP_STATUS_FLAG_PAUSED | PERP_STATUS_FLAG_WITHDRAWALS_FROZEN)) !== 0;
  const settlement = perpSettleFunding(m, raw);
  const s = settlement.seat;
  const cross = s.cross === true;
  const window = markWindow(m, oracle, nowNs);
  let mark: bigint | null = null,
    reason = window.reason;
  const until = window.validUntilMs;
  if (oracle && !reason) try {
    mark = perpMarketUsesMarkAccount(m)
      ? (BigInt(oracle.price) < m.priceCap ? BigInt(oracle.price) : m.priceCap)
      : perpMarkFromFeed(
      {
        kind: "price",
        price: BigInt(oracle.price),
        exponent: oracle.exponent,
        maxVarianceBps: 0,
        common: {
          maxStalenessNs: BigInt(oracle.maxStalenessNs),
          lastUpdateNs: BigInt(oracle.lastUpdateNs),
          adminAddress: oracle.owner,
          reporterAddress: oracle.owner,
          feedName: oracle.feedName,
        },
      },
      m,
    );
  } catch (e) {
    reason = e instanceof Error ? e.message : String(e);
  }
  const str = (n: bigint | null) => (n === null ? null : String(n));
  const compute = (fn: () => bigint | null) =>
    mark === null ? null : str(fn());
  return {
    market,
    seatIndex: s.seatIndex,
    authority: s.seatAuthority,
    seatRevision: revision,
    oracleRevision: oracle?.slot ?? "0",
    validUntilMs: until,
    reason,
    markAtoms: str(mark),
    signedPositionLots: String(s.longLots - s.shortLots),
    averageEntryPriceAtoms: str(perpAverageEntryPrice(m, s)),
    unrealizedPnlAtoms: compute(() => perpUnrealizedPnl(m, s, mark!)),
    equityAtoms: compute(() => perpEquity(m, s, mark!)),
    positionInitialMarginAtoms: compute(() =>
      perpPositionInitialMargin(m, s, mark!),
    ),
    orderInitialMarginAtoms: compute(() => perpOrderInitialMargin(m, s)),
    initialMarginAtoms: compute(() => perpInitialMargin(m, s, mark!)),
    maintenanceMarginAtoms: compute(() => perpMaintenanceMargin(m, s, mark!)),
    freeCollateralAtoms: compute(() => perpFreeCollateral(m, s, mark!)),
    withdrawableAtoms: cross ? null : compute(() => (frozen ? 0n : perpWithdrawable(m, s, mark!))),
    liquidationPriceAtoms: cross ? null : compute(() => perpLiquidationPrice(m, s)),
    bankruptcyPriceAtoms: cross ? null : compute(() => perpBankruptcyPrice(m, s)),
    leverageBps: compute(() => perpLeverageBps(m, s, mark!)),
    /* A mark-account market's liquidation rule also depends on its phase
       (blend-safe liquidation, expiry), which the observation does not
       carry: not reported. */
    liquidatable: mark === null || perpMarketUsesMarkAccount(m) ? null : cross ? false : perpIsLiquidatable(m, s, mark),
    pendingFundingAtoms: String(settlement.paid),
  };
}
