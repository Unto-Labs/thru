import {
  PERP_FUNDING_RATE_TICK,
  perpFundingEnabled,
  perpFundingIntervals,
  perpFundingRoundRate,
  perpFundingRoundsPerYear,
  perpNextFundingRoundNs,
  type PerpFunding,
  type PerpMarket,
} from "@thru/programs/perp";
import type { Funding, Market, Seat } from "./schemas";

/* Funding as the indexer publishes it: the market's on-chain funding state
   (Lighter's model) plus the values a reader
   would otherwise derive. Rates are integer ticks of 1e-6 per funding
   round (the market's funding_round_ns, default an hour); a positive rate
   means longs pay shorts. */

/** The market's funding state with its derived rates, on the market's
    funding round and sample intervals (perpFundingIntervals);
    premiumMultiplier 0 reads as disabled. */
export function fundingView(market: Pick<PerpMarket, "funding" | "fundingRoundNs" | "fundingSampleNs">): Funding {
  const { funding } = market;
  const { roundNs, sampleNs } = perpFundingIntervals(market);
  const enabled = perpFundingEnabled({ funding });
  return {
    enabled,
    index: String(funding.index),
    balance: String(funding.balance),
    rateTicks: String(funding.rate),
    annualizedRateTicks: String(funding.rate * perpFundingRoundsPerYear(market)),
    premiumSum: String(funding.premiumSum),
    sampleCount: funding.sampleCount,
    estimatedRateTicks: enabled ? String(perpFundingRoundRate(funding.premiumSum, funding, roundNs, sampleNs)) : "0",
    lastRoundNs: String(funding.lastRoundNs),
    lastSampleNs: String(funding.lastSampleNs),
    nextRoundNs: enabled ? String(perpNextFundingRoundNs(market)) : null,
    roundNs: String(roundNs),
    sampleNs: String(sampleNs),
    interestRate: funding.interestRate,
    clampSmall: funding.clampSmall,
    clampBig: funding.clampBig,
    premiumMultiplier: funding.premiumMultiplier,
    impactNotional: String(funding.impactNotional),
  };
}

/** Back to the SDK's funding state (sdkMarket). */
export function sdkFunding(f: Funding): PerpFunding {
  return {
    index: BigInt(f.index),
    balance: BigInt(f.balance),
    rate: BigInt(f.rateTicks),
    premiumSum: BigInt(f.premiumSum),
    sampleCount: f.sampleCount,
    lastRoundNs: BigInt(f.lastRoundNs),
    lastSampleNs: BigInt(f.lastSampleNs),
    interestRate: f.interestRate,
    clampSmall: f.clampSmall,
    clampBig: f.clampBig,
    premiumMultiplier: f.premiumMultiplier,
    impactNotional: BigInt(f.impactNotional),
  };
}

function floorDiv(a: bigint, b: bigint): bigint {
  const q = a / b;
  return a % b !== 0n && a < 0n !== b < 0n ? q - 1n : q;
}

export interface ObservedFundingPayment {
  /** Funding (quote atoms) paid to the seat (negative: the seat paid). */
  amount: bigint;
  /** Loss charges settled in the same settlement, quote
      atoms (negative: charged).  amount + lossCharge is what the seat's
      balance moved. */
  lossCharge: bigint;
  /** The position and entry notional did not change between the two
      observations, the observed carry is the one this payment implies, and
      both snapshots split into funding index and loss offset without
      ambiguity.  Otherwise the seat may have traded across a round (or a
      loss charge) in between, and the amounts are estimates (a matching
      carry alone proves nothing: whole credits leave it zero at any
      position). */
  exact: boolean;
}

type Side = "long" | "short" | null;
const sideOf = (s: Seat): Side => (BigInt(s.longLots) > 0n ? "long" : BigInt(s.shortLots) > 0n ? "short" : null);
const offsetOf = (m: Market | null | undefined, side: Side): bigint =>
  !m || side === null ? 0n : BigInt(side === "long" ? m.risk.lossOffsetLong : m.risk.lossOffsetShort);

/* A side's loss offset at a seat's settlement, and whether the
   observations prove it.  An offset only grows away from 0, so it was 0 at
   any settlement before an observation where it is 0, and it was v at any
   settlement between two observations where it is v.  A snapshot matching
   an observed side index proves nothing on its own: a funding move and an
   offset move can cancel. */
function offsetAt(
  later: Market | null | undefined,
  earlier: Market | null | undefined,
  side: Side,
): { offset: bigint; known: boolean } {
  const offset = offsetOf(later, side);
  return { offset, known: offset === 0n || (!!earlier && offsetOf(earlier, side) === offset) };
}
const fundingIndex = (m: Market | null | undefined) => (m ? BigInt(m.funding.index) : 0n);
/* No funding round ran between two observations: a round always moves
   lastRoundNs to its block time, and only a round moves the index. */
const noRoundBetween = (a: Market | null | undefined, b: Market | null | undefined) =>
  !!a && !!b && fundingIndex(a) === fundingIndex(b) && a.funding.lastRoundNs === b.funding.lastRoundNs;

/** Funding and loss charges a seat settled between two observations of it,
    from the change of its funding snapshot.  Settlement is lazy (the
    program settles a seat before it reads it), so payments are only
    visible this way: the program pays floor((carry - lots * (s' - s)) / 1e6)
    where a snapshot s is the funding index plus the seat's side's loss
    offset at its settlement.  The two are split with the markets observed with the seats,
    and a side change's re-snap (it moves the snapshot by the offset
    difference, paying nothing) is taken out.  The position used is the
    earlier observation's; a trade across a round in between makes the
    amounts approximate (`exact` false).  Null when nothing settled or
    either observation predates funding (no snapshot), or the seat changed
    hands; a side change is always read, as its re-snap can restore the
    earlier snapshot. */
export function observedFundingPayment(
  previous: Seat,
  next: Seat,
  markets: { previous?: Market | null; next?: Market | null } = {},
): ObservedFundingPayment | null {
  if (previous.authority !== next.authority) return null;
  if (previous.fundingSnapshot === null || next.fundingSnapshot === null) return null;
  if (previous.fundingCarry === null || next.fundingCarry === null) return null;
  const from = BigInt(previous.fundingSnapshot),
    to = BigInt(next.fundingSnapshot);
  const lots = BigInt(previous.longLots) - BigInt(previous.shortLots);
  const held = sideOf(previous),
    now = sideOf(next);
  /* An unchanged snapshot on the same side settled nothing; across a side
     change the re-snap can land it back on its old value after a payment. */
  if (from === to && held === now) return null;
  /* The earlier settlement was at or before the earlier observation (the
     later one bounds it when the earlier market is missing); the later one
     was between the two observations, where the seat settled on its old
     side and (a side change) re-snapped onto the new one at the same state.
     With no funding round in between, the later settlement's index is the
     observed one, so its snapshot gives the new side's offset exactly. */
  const earlier = markets.previous ?? markets.next;
  const before = offsetAt(earlier, undefined, held);
  const fixedIndex = !!markets.next && noRoundBetween(markets.previous, markets.next);
  const after = fixedIndex
    ? { offset: to - fundingIndex(markets.next), known: true }
    : offsetAt(markets.next, markets.previous, now);
  const settled = held === now ? after : offsetAt(markets.next, markets.previous, held);
  const fundingDelta = to - after.offset - (from - before.offset);
  const lossDelta = settled.offset - before.offset;
  const carry = BigInt(previous.fundingCarry);
  const credit = carry - lots * (fundingDelta + lossDelta);
  const total = floorDiv(credit, PERP_FUNDING_RATE_TICK);
  const amount = floorDiv(carry - lots * fundingDelta, PERP_FUNDING_RATE_TICK);
  const unchanged =
    previous.longLots === next.longLots &&
    previous.shortLots === next.shortLots &&
    previous.entryNotionalAtoms === next.entryNotionalAtoms;
  return {
    amount,
    lossCharge: total - amount,
    exact:
      unchanged &&
      before.known &&
      after.known &&
      settled.known &&
      credit - total * PERP_FUNDING_RATE_TICK === BigInt(next.fundingCarry),
  };
}
