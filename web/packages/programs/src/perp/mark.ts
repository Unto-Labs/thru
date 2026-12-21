/* Mark sources: the exact integer math of
   the program's utils/mark.h, so a client previews the program's
   published mark, graduation and settlement to the atom.  Pure: no I/O. */

export const PERP_MARK_SOURCE_ORACLE = 0;
export const PERP_MARK_SOURCE_EMA_BOOK = 1;
export const PERP_MARK_SOURCE_DATED = 2;
/** Reserved for the AMM-priced source; refused by the program. */
export const PERP_MARK_SOURCE_AMM_TWAP = 3;
export const PERP_MARK_SOURCE_NAMES = ['oracle', 'ema_book', 'dated', 'amm_twap'] as const;
export type PerpMarkSourceName = (typeof PERP_MARK_SOURCE_NAMES)[number];

export const PERP_MARK_PHASE_LIVE = 0;
export const PERP_MARK_PHASE_ANNOUNCED = 1;
export const PERP_MARK_PHASE_BLENDING = 2;
export const PERP_MARK_PHASE_GRADUATED = 3;
export const PERP_MARK_PHASE_SETTLING = 4;
export const PERP_MARK_PHASE_SETTLED = 5;
export const PERP_MARK_PHASE_NAMES = ['live', 'announced', 'blending', 'graduated', 'settling', 'settled'] as const;
export type PerpMarkPhaseName = (typeof PERP_MARK_PHASE_NAMES)[number];

export const PERP_MARK_FLAG_GUARD_REDUCE_ONLY = 1;
export const PERP_MARK_FLAG_FALLBACK_SETTLE = 2;

export const PERP_MARK_SEED_PREFIX = 'perp_mark';
export const PERP_MARK_ACCOUNT_SIZE = 440;

/** Program limits on the terms; a venue may only choose stricter ones. */
export const PERP_MARK_LIMITS = {
  emaWindowMinNs: 300_000_000_000n,
  emaWindowMaxNs: 2_592_000_000_000_000n,
  /** The move cap is bps of the mark per minute since the last update,
      counting at least a minute (one cap per update) and at most an hour. */
  moveCapMaxBps: 500,
  moveUnitNs: 60_000_000_000n,
  moveDtMaxNs: 3_600_000_000_000n,
  basisCapMaxBps: 5000,
  /** dated: the basis moves at most this many bps of the index per minute
      (0 at mark_init takes the default). */
  basisRateDefaultBps: 5,
  basisRateMaxBps: 100,
  noticeMinNs: 600_000_000_000n,
  blendMinNs: 300_000_000_000n,
  blendMaxNs: 604_800_000_000_000n,
  stableMinNs: 60_000_000_000n,
  settleWindowMinNs: 300_000_000_000n,
  maxAgeMaxNs: 3_600_000_000_000n,
  emaMinInitialMarginBps: 3333,
  dtMaxNs: 31_536_000_000_000_000n,
} as const;

const Q32 = 1n << 32n;
const BPS = 10_000n;
const U64_MAX = (1n << 64n) - 1n;

/** Seats the settlement scan values per settle_seat. */
export const PERP_MARK_SETTLE_SCAN_SEATS = 1024;
/** settleCursor once the settlement scan is complete. */
export const PERP_MARK_SCAN_DONE = 0xffff_ffff;

/** The mark account (utils/mark.h mark_state_t), parsed. */
export interface PerpMarkState {
  markSource: number;
  phase: number;
  flags: number;
  moveCapBps: number;
  basisCapBps: number;
  /** dated: the largest basis change per minute, bps of the index (0: the default). */
  basisRateBps: number;
  market: string;
  creator: string;
  origin: Uint8Array;
  feed: string;
  emaWindowNs: bigint;
  impactNotional: bigint;
  bandMin: bigint;
  bandMax: bigint;
  mark: bigint;
  ema: bigint;
  emaFrac: bigint;
  stableRangeBps: number;
  basis: bigint;
  basisFrac: bigint;
  lastUpdateNs: bigint;
  lastSampleNs: bigint;
  index: bigint;
  minNoticeNs: bigint;
  blendWindowNs: bigint;
  stableNs: bigint;
  guardNs: bigint;
  conversionAtNs: bigint;
  feedLiveSinceNs: bigint;
  feedSeenNs: bigint;
  feedLo: bigint;
  feedHi: bigint;
  blendStartNs: bigint;
  targetMarkNum: bigint;
  targetMarkDen: bigint;
  targetExponent: number;
  settleAtNs: bigint;
  settleWindowNs: bigint;
  reduceOnlyNs: bigint;
  twapSum: bigint;
  twapDtNs: bigint;
  twapLastNs: bigint;
  twapLastPx: bigint;
  settlePrice: bigint;
  settledSeats: bigint;
  settleShortLots: bigint;
  /** The settlement scan: 0 none, n the next seat, PERP_MARK_SCAN_DONE. */
  settleCursor: number;
  /** The winners' settlement profit the scan found. */
  settleProfit: bigint;
  /** During the scan the shortfalls found; then what the winners' haircut
      covers (what insurance cannot). */
  settleHaircut: bigint;
}

/** dt / ( dt + window ) in 2^-32 units, dt clamped to a year. */
export function perpMarkAlphaQ32(dt: bigint, window: bigint): bigint {
  const d = dt > PERP_MARK_LIMITS.dtMaxNs ? PERP_MARK_LIMITS.dtMaxNs : dt;
  return (d << 32n) / (d + window);
}

/** The largest step from price: max( 1, floor( price * capBps / 1e4 ) ). */
export function perpMarkCapAtoms(price: bigint, capBps: number | bigint): bigint {
  const cap = (price * BigInt(capBps)) / BPS;
  return cap > 0n ? cap : 1n;
}

/** The most the published mark may move from price in an update dtNs
    after the previous one (mark_move_atoms): capBps of price per minute of
    dtNs, dtNs counted as at least a minute (one cap) and at most an hour;
    at least 1. */
export function perpMarkMoveAtoms(price: bigint, capBps: number | bigint, dtNs: bigint): bigint {
  const { moveUnitNs, moveDtMaxNs } = PERP_MARK_LIMITS;
  const d = dtNs < moveUnitNs ? moveUnitNs : dtNs < moveDtMaxNs ? dtNs : moveDtMaxNs;
  const cap = (price * BigInt(capBps) * d) / (BPS * moveUnitNs);
  if (cap <= 0n) return 1n;
  return cap > U64_MAX ? U64_MAX : cap;
}

/** old moved toward target by at most cap atoms (the published mark:
    perpMarkMoveAtoms; a TWAP sample: perpMarkCapAtoms; old 0: target). */
export function perpMarkStep(old: bigint, target: bigint, cap: bigint): bigint {
  if (old === 0n) return target;
  if (target > old) return target - old > cap ? old + cap : target;
  return old - target > cap ? old - cap : target;
}

/* C integer division truncates toward zero. */
function divTrunc(a: bigint, b: bigint): bigint {
  return a / b; /* BigInt division truncates toward zero, as C does */
}

/** One EMA update (mark_ema_update): returns the new [ema, frac]. */
export function perpMarkEmaUpdate(
  ema: bigint,
  frac: bigint,
  sample: bigint,
  dt: bigint,
  window: bigint,
  capBps: number | bigint,
  bandMin: bigint,
  bandMax: bigint,
): [bigint, bigint] {
  const cur = (ema << 32n) | frac;
  const diff = (sample << 32n) - cur;
  let delta = divTrunc(diff * perpMarkAlphaQ32(dt, window), Q32);
  const cap = perpMarkCapAtoms(ema, capBps) << 32n;
  if (delta > cap) delta = cap;
  if (delta < -cap) delta = -cap;
  let next = cur + delta;
  if (next < bandMin << 32n) next = bandMin << 32n;
  if (next > bandMax << 32n) next = bandMax << 32n;
  return [next >> 32n, next & (Q32 - 1n)];
}

/** The dated basis rate in bps of the index per minute (0: the default). */
export function perpMarkBasisRate(ms: Pick<PerpMarkState, 'basisRateBps'>): number {
  return ms.basisRateBps || PERP_MARK_LIMITS.basisRateDefaultBps;
}

/** The most the basis may move in one update, in 2^-32 atoms
    (mark_basis_step_q32): index * rateBps / 10000 per minute of dt, dt
    capped at the EMA window and counted in whole milliseconds. */
export function perpMarkBasisStepQ32(index: bigint, rateBps: number | bigint, dt: bigint, window: bigint): bigint {
  const d = (dt < window ? dt : window) / 1_000_000n;
  const perMin = ((index * BigInt(rateBps)) << 32n) / BPS;
  return (perMin * d) / 60_000n;
}

/** One basis update (mark_basis_update): returns the new [basis, frac],
    frac the fraction above the floor.  stepQ32 (perpMarkBasisStepQ32)
    caps the step; without it the step is not capped. */
export function perpMarkBasisUpdate(
  basis: bigint,
  frac: bigint,
  sample: bigint,
  dt: bigint,
  window: bigint,
  cap: bigint,
  stepQ32?: bigint,
): [bigint, bigint] {
  const cur = basis * Q32 + frac;
  const diff = sample * Q32 - cur;
  let delta = divTrunc(diff * perpMarkAlphaQ32(dt, window), Q32);
  if (stepQ32 !== undefined) {
    if (delta > stepQ32) delta = stepQ32;
    if (delta < -stepQ32) delta = -stepQ32;
  }
  let next = cur + delta;
  if (next > cap * Q32) next = cap * Q32;
  if (next < -cap * Q32) next = -cap * Q32;
  const q = next >= 0n ? next / Q32 : -((-next + (Q32 - 1n)) / Q32);
  return [q, next - q * Q32];
}

/** ( (w - e) * a + e * b ) / w with e = min( elapsed, w ). */
export function perpMarkBlend(a: bigint, b: bigint, elapsed: bigint, w: bigint): bigint {
  const e = elapsed < w ? elapsed : w;
  return (a * (w - e) + b * e) / w;
}

function clampPrice(v: bigint, priceCap: bigint): bigint {
  if (v < 1n) return 1n;
  return v > priceCap ? priceCap : v;
}

function twapWindowStart(ms: PerpMarkState): bigint {
  return ms.settleAtNs > ms.settleWindowNs ? ms.settleAtNs - ms.settleWindowNs : 0n;
}

/** The settlement TWAP so far (the held sample, then fallback, when the
    window has seen no time). */
export function perpMarkTwapRunning(ms: Pick<PerpMarkState, 'twapSum' | 'twapDtNs' | 'twapLastPx'>, fallback: bigint): bigint {
  if (ms.twapDtNs > 0n) return ms.twapSum / ms.twapDtNs;
  return ms.twapLastPx > 0n ? ms.twapLastPx : fallback;
}

function twapAccrue(ms: PerpMarkState, until: bigint): PerpMarkState {
  if (ms.twapLastPx === 0n) return ms;
  const ws = twapWindowStart(ms);
  const from = ms.twapLastNs > ws ? ms.twapLastNs : ws;
  const to = until < ms.settleAtNs ? until : ms.settleAtNs;
  if (to <= from) return ms;
  return { ...ms, twapSum: ms.twapSum + ms.twapLastPx * (to - from), twapDtNs: ms.twapDtNs + (to - from) };
}

function twapSample(ms: PerpMarkState, px: bigint, now: bigint): PerpMarkState {
  const a = twapAccrue(ms, now);
  return { ...a, twapLastPx: perpMarkStep(a.twapLastPx, px, perpMarkCapAtoms(a.twapLastPx, a.moveCapBps)), twapLastNs: now };
}

/** Settlement applies to the market (dated; ema_book with the fallback
    flag while no blend started). */
export function perpMarkSettlementApplies(ms: Pick<PerpMarkState, 'settleAtNs' | 'markSource' | 'flags' | 'phase'>): boolean {
  if (ms.settleAtNs === 0n) return false;
  if (ms.markSource === PERP_MARK_SOURCE_DATED) return true;
  return (
    ms.markSource === PERP_MARK_SOURCE_EMA_BOOK &&
    (ms.flags & PERP_MARK_FLAG_FALLBACK_SETTLE) !== 0 &&
    [PERP_MARK_PHASE_LIVE, PERP_MARK_PHASE_ANNOUNCED, PERP_MARK_PHASE_SETTLING, PERP_MARK_PHASE_SETTLED].includes(ms.phase)
  );
}

/** No trading: expired or settling. */
export function perpMarkExpired(ms: PerpMarkState, nowNs: bigint): boolean {
  if (ms.phase === PERP_MARK_PHASE_SETTLING || ms.phase === PERP_MARK_PHASE_SETTLED) return true;
  return perpMarkSettlementApplies(ms) && nowNs >= ms.settleAtNs;
}

/** Why resolve_bad_debt is refused (MARK_PHASE) on a market with this
    mark account now, or null: from expiry until every position is closed
    the settlement's own waterfall covers the shortfall, so the generic
    resolver waits (it would pay the same shortfall from fees again). */
export function perpMarkResolveBadDebtProblem(ms: PerpMarkState, nowNs: bigint): string | null {
  return perpMarkSettlementPending(ms, nowNs) ? 'the market is settling at expiry: resolve_bad_debt waits until every seat is settled' : null;
}

/** The settlement time has passed (or the price is fixed) and not every
    position is closed: withdrawals wait (mark_settlement_pending). */
export function perpMarkSettlementPending(ms: PerpMarkState, nowNs: bigint): boolean {
  if (ms.phase === PERP_MARK_PHASE_SETTLED) return false;
  if (ms.phase === PERP_MARK_PHASE_SETTLING) return true;
  return perpMarkSettlementApplies(ms) && nowNs >= ms.settleAtNs;
}

/** Orders may only reduce positions now. */
export function perpMarkReduceOnly(ms: PerpMarkState, nowNs: bigint): boolean {
  if (perpMarkSettlementApplies(ms) && ms.reduceOnlyNs > 0n && nowNs + ms.reduceOnlyNs >= ms.settleAtNs) return true;
  return (
    ms.markSource === PERP_MARK_SOURCE_EMA_BOOK &&
    ms.phase === PERP_MARK_PHASE_ANNOUNCED &&
    (ms.flags & PERP_MARK_FLAG_GUARD_REDUCE_ONLY) !== 0 &&
    nowNs + ms.guardNs >= ms.conversionAtNs &&
    nowNs < ms.conversionAtNs
  );
}

/** The dated mark target at now (mark_dated_target). */
export function perpMarkDatedTarget(ms: PerpMarkState, index: bigint, nowNs: bigint, priceCap: bigint): bigint {
  const ws = twapWindowStart(ms);
  const w = ms.settleWindowNs;
  const e = nowNs <= ws ? 0n : nowNs - ws < w ? nowNs - ws : w;
  const base = e > 0n ? perpMarkBlend(index, perpMarkTwapRunning(ms, index), e, w) : index;
  const basis = divTrunc(ms.basis * (w - e), w);
  return clampPrice(base + basis, priceCap);
}

/** The inputs of one mark_crank. */
export interface PerpMarkCrankInput {
  nowNs: bigint;
  /** The book's impact bid and ask at impactNotional (0: the side cannot fill it). */
  impactBid: bigint;
  impactAsk: bigint;
  /** dated: the index mark; ema_book while blending: the target oracle mark.
      Never used to fix a settlement price. */
  oracleMark?: bigint;
  priceCap: bigint;
  /** The market's max_mark_age_ns: the settlement price needs a sample this
      fresh at settleAtNs (perpMarkSettlementFix). */
  maxMarkAgeNs: bigint;
  /** open interest at the call (fixes settle_short_lots when it fixes the price). */
  openInterestLots?: bigint;
}

/** The mark account after one mark_crank, exactly as the program writes it
    (the same block time twice changes nothing).  Throws where the program
    refuses (settling, a missing oracle mark). */
export function perpMarkCrank(ms: PerpMarkState, input: PerpMarkCrankInput): PerpMarkState {
  if (ms.phase === PERP_MARK_PHASE_SETTLING || ms.phase === PERP_MARK_PHASE_SETTLED) throw new Error('mark account is settling');
  if (perpMarkSettlementDue(ms, input.nowNs)) {
    /* The price comes from the account alone, never a reading the caller
       sends (perpMarkSettlementLatePx), the same as settle_seat. */
    const late = perpMarkSettlementLatePx(ms, input.maxMarkAgeNs);
    return perpMarkSettlementFix(ms, input.nowNs, input.openInterestLots ?? 0n, input.maxMarkAgeNs, late)!;
  }
  if (input.nowNs <= ms.lastUpdateNs) return ms;
  /* No book sample in a reduce-only window (its depth is not executable). */
  const mid = input.impactBid > 0n && input.impactAsk > 0n && !perpMarkReduceOnly(ms, input.nowNs) ? (input.impactBid + input.impactAsk) / 2n : 0n;
  const dt = input.nowNs - ms.lastSampleNs;
  let s: PerpMarkState = { ...ms };
  let target: bigint;
  if (s.markSource === PERP_MARK_SOURCE_EMA_BOOK) {
    if (mid > 0n) {
      const [ema, frac] = perpMarkEmaUpdate(s.ema, s.emaFrac, mid, dt, s.emaWindowNs, s.moveCapBps, s.bandMin, s.bandMax);
      s = { ...s, ema, emaFrac: frac, lastSampleNs: input.nowNs };
    }
    if (perpMarkSettlementApplies(s)) s = twapSample(s, s.ema, input.nowNs);
    target = s.ema;
    if (s.phase === PERP_MARK_PHASE_BLENDING) {
      if (input.oracleMark === undefined) throw new Error('blending needs the target oracle mark');
      s = { ...s, index: input.oracleMark };
      target = perpMarkBlend(s.ema, input.oracleMark, input.nowNs - s.blendStartNs, s.blendWindowNs);
    }
  } else if (s.markSource === PERP_MARK_SOURCE_DATED) {
    if (input.oracleMark === undefined) throw new Error('a dated crank needs the index mark');
    const index = input.oracleMark;
    if (mid > 0n) {
      const [basis, frac] = perpMarkBasisUpdate(
        s.basis,
        s.basisFrac,
        mid - index,
        dt,
        s.emaWindowNs,
        perpMarkCapAtoms(index, s.basisCapBps),
        perpMarkBasisStepQ32(index, perpMarkBasisRate(s), dt, s.emaWindowNs),
      );
      s = { ...s, basis, basisFrac: frac, lastSampleNs: input.nowNs };
    }
    /* The cap follows the current index on every crank (mark_basis_clamp). */
    const cap = perpMarkCapAtoms(index, s.basisCapBps);
    if (s.basis >= cap) s = { ...s, basis: cap, basisFrac: 0n };
    else if (s.basis < -cap) s = { ...s, basis: -cap, basisFrac: 0n };
    s = { ...s, index };
    s = twapSample(s, index, input.nowNs);
    target = perpMarkDatedTarget(s, index, input.nowNs, input.priceCap);
    s = { ...s, ema: clampPrice(index + s.basis, input.priceCap) };
  } else {
    throw new Error('the market has no mark account');
  }
  return { ...s, mark: perpMarkStep(s.mark, target, perpMarkMoveAtoms(s.mark, s.moveCapBps, input.nowNs - ms.lastUpdateNs)), lastUpdateNs: input.nowNs };
}

/** The settlement price can be fixed now (mark_settlement_due). */
export function perpMarkSettlementDue(ms: PerpMarkState, nowNs: bigint): boolean {
  return ms.phase !== PERP_MARK_PHASE_SETTLING && ms.phase !== PERP_MARK_PHASE_SETTLED && perpMarkSettlementApplies(ms) && nowNs >= ms.settleAtNs;
}

/** The last TWAP sample is within maxAgeNs of settleAtNs
    (mark_settlement_fresh). */
export function perpMarkSettlementFresh(ms: Pick<PerpMarkState, 'twapLastNs' | 'settleAtNs'>, maxAgeNs: bigint): boolean {
  if (ms.twapLastNs === 0n) return false;
  return ms.twapLastNs >= ms.settleAtNs || ms.settleAtNs - ms.twapLastNs <= maxAgeNs;
}

/** The latePx every entry point (mark_crank and settle_seat) passes to
    perpMarkSettlementFix (mark_settlement_late_px): 0 while the last sample
    is fresh and for a dated market, an ema_book market's EMA otherwise. */
export function perpMarkSettlementLatePx(ms: Pick<PerpMarkState, 'twapLastNs' | 'settleAtNs' | 'markSource' | 'ema'>, maxAgeNs: bigint): bigint {
  return !perpMarkSettlementFresh(ms, maxAgeNs) && ms.markSource !== PERP_MARK_SOURCE_DATED ? ms.ema : 0n;
}

/** The account after the settlement price is fixed, or null when it is not
    due (mark_settlement_fix).  With a last sample older than maxAgeNs at
    settleAtNs, it counts only while fresh and latePx
    (perpMarkSettlementLatePx: an ema_book market's EMA; 0 for a dated
    market) stands for the rest of the window.
    Without latePx (0) it throws until settleAtNs + maxAgeNs, as the program
    refuses (ORACLE_STALE); after that the price is the TWAP of the fresh
    part of the window alone (the held sample when it is empty). */
export function perpMarkSettlementFix(
  ms: PerpMarkState,
  nowNs: bigint,
  openInterestLots: bigint,
  maxAgeNs: bigint,
  latePx = 0n,
): PerpMarkState | null {
  if (!perpMarkSettlementDue(ms, nowNs)) return null;
  let s = ms;
  let trimmed = false;
  if (!perpMarkSettlementFresh(s, maxAgeNs)) {
    if (latePx === 0n && nowNs - s.settleAtNs <= maxAgeNs) throw new Error('the settlement needs a reading within the max mark age');
    if (s.twapLastNs !== 0n) {
      const freshUntil = s.twapLastNs + maxAgeNs;
      s = { ...twapAccrue(s, freshUntil), twapLastNs: freshUntil };
    }
    if (latePx !== 0n) s = { ...s, twapLastPx: latePx };
    else trimmed = true; /* the stale tail does not count */
  }
  const a = { ...(trimmed ? s : twapAccrue(s, s.settleAtNs)), twapLastNs: s.settleAtNs };
  const price = perpMarkTwapRunning(a, a.mark);
  return { ...a, settlePrice: price > 0n ? price : 1n, settleShortLots: openInterestLots, phase: PERP_MARK_PHASE_SETTLING };
}

/** What a winner closing with profit pays towards the shortfall the
    winners cover (mark_settle_haircut): profit * min( haircut, total ) /
    total rounded up, at most profit (haircut = settleHaircut, total =
    settleProfit). */
export function perpMarkSettleHaircut(profit: bigint, haircut: bigint, total: bigint): bigint {
  if (profit <= 0n || haircut <= 0n || total <= 0n) return 0n;
  const cover = haircut < total ? haircut : total;
  const h = (profit * cover + total - 1n) / total;
  return h < profit ? h : profit;
}

/** The published mark a reader gets now, or why it gets none. */
export function perpMarkRead(
  ms: PerpMarkState,
  market: { maxMarkAgeNs: bigint; priceCap: bigint },
  nowNs: bigint,
): { mark: bigint } | { error: 'expired' | 'stale' } {
  if (perpMarkExpired(ms, nowNs)) return { error: 'expired' };
  if (ms.mark === 0n || ms.lastUpdateNs > nowNs || nowNs - ms.lastUpdateNs > market.maxMarkAgeNs) return { error: 'stale' };
  return { mark: ms.mark < market.priceCap ? ms.mark : market.priceCap };
}

/** Graduation status for a UI: what happens next and when. */
export interface PerpGraduationStatus {
  phase: PerpMarkPhaseName;
  conversionAtNs: bigint | null;
  /** The guard (reduce-only) window start, when the guard is on. */
  guardFromNs: bigint | null;
  /** The earliest the blend can start given the observations so far. */
  blendEarliestNs: bigint | null;
  blendStartNs: bigint | null;
  blendEndNs: bigint | null;
  /** Blend weight of the oracle now, in bps. */
  oracleWeightBps: number;
  reduceOnly: boolean;
  fallbackAtNs: bigint | null;
}

export function perpGraduationStatus(ms: PerpMarkState, nowNs: bigint): PerpGraduationStatus {
  const announced = ms.conversionAtNs > 0n ? ms.conversionAtNs : null;
  const guardOn = (ms.flags & PERP_MARK_FLAG_GUARD_REDUCE_ONLY) !== 0 && ms.guardNs > 0n;
  const blending = ms.phase === PERP_MARK_PHASE_BLENDING;
  const e = blending ? (nowNs - ms.blendStartNs < ms.blendWindowNs ? nowNs - ms.blendStartNs : ms.blendWindowNs) : 0n;
  let earliest: bigint | null = null;
  if (ms.phase === PERP_MARK_PHASE_ANNOUNCED && announced !== null) {
    const stable = ms.feedLiveSinceNs > 0n ? ms.feedLiveSinceNs + ms.stableNs : nowNs + ms.stableNs;
    earliest = stable > announced ? stable : announced;
  }
  return {
    phase: PERP_MARK_PHASE_NAMES[ms.phase] ?? 'live',
    conversionAtNs: announced,
    guardFromNs: announced !== null && guardOn ? announced - ms.guardNs : null,
    blendEarliestNs: earliest,
    blendStartNs: ms.blendStartNs > 0n ? ms.blendStartNs : null,
    blendEndNs: ms.blendStartNs > 0n ? ms.blendStartNs + ms.blendWindowNs : null,
    oracleWeightBps: ms.phase === PERP_MARK_PHASE_GRADUATED ? 10_000 : blending && ms.blendWindowNs > 0n ? Number((e * BPS) / ms.blendWindowNs) : 0,
    reduceOnly: perpMarkReduceOnly(ms, nowNs),
    fallbackAtNs: ms.markSource === PERP_MARK_SOURCE_EMA_BOOK && (ms.flags & PERP_MARK_FLAG_FALLBACK_SETTLE) !== 0 ? ms.settleAtNs : null,
  };
}

/** Expiry status of a dated market (or an ema_book fallback) for a UI. */
export interface PerpExpiryStatus {
  expiryNs: bigint;
  reduceOnlyFromNs: bigint | null;
  twapWindowStartNs: bigint;
  /** 'trading', 'reduce_only', 'expired' (price not fixed yet), 'settling', 'settled' */
  state: 'trading' | 'reduce_only' | 'expired' | 'settling' | 'settled';
  /** The settlement price once fixed, else the running TWAP (0 before the window). */
  settlementPrice: bigint;
  settlementFixed: boolean;
}

export function perpExpiryStatus(ms: PerpMarkState, nowNs: bigint): PerpExpiryStatus | null {
  if (!perpMarkSettlementApplies(ms)) return null;
  const fixed = ms.phase === PERP_MARK_PHASE_SETTLING || ms.phase === PERP_MARK_PHASE_SETTLED;
  let state: PerpExpiryStatus['state'] = 'trading';
  if (ms.phase === PERP_MARK_PHASE_SETTLED) state = 'settled';
  else if (fixed) state = 'settling';
  else if (nowNs >= ms.settleAtNs) state = 'expired';
  else if (perpMarkReduceOnly(ms, nowNs)) state = 'reduce_only';
  return {
    expiryNs: ms.settleAtNs,
    reduceOnlyFromNs: ms.reduceOnlyNs > 0n ? ms.settleAtNs - ms.reduceOnlyNs : null,
    twapWindowStartNs: twapWindowStart(ms),
    state,
    settlementPrice: fixed ? ms.settlePrice : ms.twapDtNs > 0n ? ms.twapSum / ms.twapDtNs : 0n,
    settlementFixed: fixed,
  };
}

/** Why mark_init terms would be refused (mark_terms_valid and the
    instruction's own checks), or null. */
export function perpMarkTermsProblem(
  t: Pick<
    PerpMarkState,
    | 'markSource' | 'flags' | 'moveCapBps' | 'basisCapBps' | 'emaWindowNs' | 'impactNotional' | 'bandMin' | 'bandMax' | 'ema'
    | 'minNoticeNs' | 'blendWindowNs' | 'stableNs' | 'stableRangeBps' | 'guardNs' | 'settleAtNs' | 'settleWindowNs' | 'reduceOnlyNs'
  > & { maxMarkAgeNs: bigint; initialMarginBps: number; priceCap: bigint; nowNs: bigint; basisRateBps?: number },
): string | null {
  const L = PERP_MARK_LIMITS;
  if (t.flags & ~3) return 'unknown flags';
  if (t.moveCapBps < 1 || t.moveCapBps > L.moveCapMaxBps) return `move cap must be 1..${L.moveCapMaxBps} bps`;
  if (t.markSource === PERP_MARK_SOURCE_ORACLE) return null;
  if (t.markSource !== PERP_MARK_SOURCE_EMA_BOOK && t.markSource !== PERP_MARK_SOURCE_DATED) return 'unknown or reserved mark source';
  if (t.maxMarkAgeNs <= 0n || t.maxMarkAgeNs > L.maxAgeMaxNs) return 'max mark age must be 1 ns .. 1 h';
  if (t.emaWindowNs < L.emaWindowMinNs || t.emaWindowNs > L.emaWindowMaxNs) return 'EMA window must be 5 min .. 30 days';
  if (t.impactNotional <= 0n) return 'impact notional must be positive';
  if (t.settleAtNs > 0n) {
    if (t.settleAtNs <= t.nowNs) return 'settlement time must be in the future';
    if (t.settleWindowNs < L.settleWindowMinNs || t.settleWindowNs >= t.settleAtNs) return 'settlement window must be >= 5 min';
    if (t.reduceOnlyNs >= t.settleAtNs) return 'reduce-only window too long';
    if (t.reduceOnlyNs < t.settleWindowNs) return 'the reduce-only window must cover the settlement window';
  }
  if (t.markSource === PERP_MARK_SOURCE_EMA_BOOK) {
    if (t.initialMarginBps < L.emaMinInitialMarginBps) return 'ema_book markets need initial margin >= 3333 bps (<= 3x)';
    if (t.bandMin <= 0n || t.bandMin > t.bandMax || t.bandMax > t.priceCap) return 'band must be 0 < min <= max <= price cap';
    if (t.ema < t.bandMin || t.ema > t.bandMax) return 'initial mark outside the band';
    if (t.minNoticeNs < L.noticeMinNs) return 'minimum notice must be >= 10 min';
    if (t.blendWindowNs < L.blendMinNs || t.blendWindowNs > L.blendMaxNs) return 'blend window must be 5 min .. 7 days';
    if (t.stableNs < L.stableMinNs) return 'stable time must be >= 1 min';
    if (t.stableRangeBps > 10_000) return 'stable range above 10000 bps';
    if (t.guardNs > t.minNoticeNs) return 'guard longer than the minimum notice';
    if ((t.flags & PERP_MARK_FLAG_FALLBACK_SETTLE) !== 0 && t.settleAtNs === 0n) return 'fallback settle needs a date';
    return null;
  }
  if (t.settleAtNs === 0n) return 'a dated market needs an expiry';
  if (t.flags !== 0) return 'dated markets take no flags';
  if (t.basisCapBps < 1 || t.basisCapBps > L.basisCapMaxBps) return `basis cap must be 1..${L.basisCapMaxBps} bps`;
  if ((t.basisRateBps ?? 0) > L.basisRateMaxBps) return `basis rate must be 1..${L.basisRateMaxBps} bps a minute (0: the default)`;
  return null;
}
