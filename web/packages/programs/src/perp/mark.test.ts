import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  MarkInitInstruction,
  PERP_ACCOUNT_TYPE_MARK,
  PERP_ACCOUNT_TYPE_MARKET,
  PERP_SEAT_ARENA_ENTRIES_OFFSET,
  PERP_EVENT_MARK,
  PERP_MARK_ACCOUNT_SIZE,
  PERP_MARK_FLAG_FALLBACK_SETTLE,
  PERP_MARK_PHASE_BLENDING,
  PERP_MARK_PHASE_SETTLED,
  PERP_MARK_PHASE_SETTLING,
  PERP_MARK_SOURCE_DATED,
  PERP_MARK_SOURCE_EMA_BOOK,
  PerpInstruction,
  PerpProgramAccount,
  createPerpGraduationAnnounceInstruction,
  createPerpGraduationCrankInstruction,
  createPerpMarkCrankInstruction,
  createPerpMarkInitInstruction,
  createPerpMarkTightenInstruction,
  createPerpMarketSeedInstruction,
  createPerpSettleSeatInstruction,
  getMarkSource,
  parsePerpEvent,
  parsePerpMarkAccount,
  parsePerpMarketAccount,
  perpExpiryStatus,
  perpGraduationStatus,
  perpMarkAlphaQ32,
  perpMarkBasisRate,
  perpMarkBasisStepQ32,
  perpMarkBasisUpdate,
  perpMarkSettleHaircut,
  perpMarkSettlementDue,
  PERP_MARK_LIMITS,
  perpMarkBlend,
  perpMarkCrank,
  perpMarkEmaUpdate,
  perpMarkRead,
  perpMarkSettlementFix,
  perpMarkSettlementLatePx,
  perpMarkResolveBadDebtProblem,
  perpMarkCapAtoms,
  perpMarkMoveAtoms,
  perpMarkStep,
  perpMarkTermsProblem,
  perpMarketUsesMarkAccount,
  type PerpMarkState,
} from './index';

/* Mark sources: the SDK's exact port of utils/mark.h replayed against the
   program (a LiteVM trace), and the new accounts, instructions and event
   decoded through the ABI-generated reader. */

/* The program's LiteVM mark trace; test_mark.c reads and rewrites it here. */
const FIXTURE = resolve(__dirname, 'fixtures/mark_replay.json');

type TraceState = Record<string, string | number>;
interface TraceRun {
  name: string;
  markSource: number;
  flags: number;
  moveCapBps: number;
  basisCapBps: number;
  basisRateBps: number;
  emaWindowNs: string;
  bandMin: string;
  bandMax: string;
  blendStartNs: string;
  blendWindowNs: string;
  settleAtNs: string;
  settleWindowNs: string;
  reduceOnlyNs: string;
  priceCap: string;
  start: TraceState;
  steps: Array<{ nowNs: string; impactBid: string; impactAsk: string; oracleMark: string | null; out: TraceState }>;
}

function stateFrom(run: TraceRun, s: TraceState): PerpMarkState {
  const b = (k: string) => BigInt(s[k] as string);
  return {
    markSource: run.markSource,
    phase: s.phase as number,
    flags: run.flags,
    moveCapBps: run.moveCapBps,
    basisCapBps: run.basisCapBps,
    basisRateBps: run.basisRateBps,
    market: '',
    creator: '',
    origin: new Uint8Array(32),
    feed: '',
    emaWindowNs: BigInt(run.emaWindowNs),
    impactNotional: 1n,
    bandMin: BigInt(run.bandMin),
    bandMax: BigInt(run.bandMax),
    mark: b('mark'),
    ema: b('ema'),
    emaFrac: b('emaFrac'),
    stableRangeBps: 0,
    basis: b('basis'),
    basisFrac: b('basisFrac'),
    lastUpdateNs: b('lastUpdateNs'),
    lastSampleNs: b('lastSampleNs'),
    index: b('index'),
    minNoticeNs: 0n,
    blendWindowNs: BigInt(run.blendWindowNs),
    stableNs: 0n,
    guardNs: 0n,
    conversionAtNs: 0n,
    feedLiveSinceNs: 0n,
    feedSeenNs: 0n,
    feedLo: 0n,
    feedHi: 0n,
    blendStartNs: BigInt(run.blendStartNs),
    targetMarkNum: 1n,
    targetMarkDen: 1n,
    targetExponent: 0,
    settleAtNs: BigInt(run.settleAtNs),
    settleWindowNs: BigInt(run.settleWindowNs),
    reduceOnlyNs: BigInt(run.reduceOnlyNs),
    twapSum: (b('twapSumHi') << 64n) | b('twapSumLo'),
    twapDtNs: b('twapDtNs'),
    twapLastNs: b('twapLastNs'),
    twapLastPx: b('twapLastPx'),
    settlePrice: b('settlePrice'),
    settledSeats: 0n,
    settleShortLots: 0n,
    settleCursor: 0,
    settleProfit: 0n,
    settleHaircut: 0n,
  };
}

/* The max mark age of the recorded runs (120 s). */
const MAX_AGE = 120_000_000_000n;

const COMPARED = ['mark', 'ema', 'emaFrac', 'basis', 'basisFrac', 'index', 'lastUpdateNs', 'lastSampleNs', 'twapSum', 'twapDtNs', 'twapLastNs', 'twapLastPx', 'settlePrice', 'phase'] as const;

function pick(s: PerpMarkState) {
  return Object.fromEntries(COMPARED.map((k) => [k, s[k]]));
}

describe('mark math: replay of the program (LiteVM trace)', () => {
  const trace = JSON.parse(readFileSync(FIXTURE, 'utf8')) as { runs: Array<TraceRun | Record<string, string>> };
  const runs = trace.runs.filter((r): r is TraceRun => 'steps' in r);

  it('covers the EMA, the blend, sparse cranks and the dated basis and TWAP', () => {
    expect(runs.map((r) => r.name)).toEqual(['ema_book crank', 'ema_book blend', 'ema_book sparse blend', 'dated']);
    /* The sparse blend: three cranks 110 s apart, each more than one cap
       (the move cap is per minute since the last update). */
    expect(runs.every((r) => r.steps.length > (r.name === 'ema_book sparse blend' ? 2 : 30))).toBe(true);
  });

  for (const run of runs) {
    it(`reproduces every crank of "${run.name}" to the atom`, () => {
      let state = stateFrom(run, run.start);
      if (run.name === 'ema_book blend') expect(state.phase).toBe(PERP_MARK_PHASE_BLENDING);
      for (const step of run.steps) {
        state = perpMarkCrank(state, {
          nowNs: BigInt(step.nowNs),
          impactBid: BigInt(step.impactBid),
          impactAsk: BigInt(step.impactAsk),
          oracleMark: step.oracleMark === null ? undefined : BigInt(step.oracleMark),
          priceCap: BigInt(run.priceCap),
          maxMarkAgeNs: MAX_AGE,
        });
        expect(pick(state)).toEqual(pick(stateFrom(run, step.out)));
      }
    });
  }

  it('fixes the same settlement price as the program', () => {
    const dated = runs.find((r) => r.name === 'dated')!;
    const settlement = trace.runs.find((r) => (r as { name: string }).name === 'dated settlement') as Record<string, string>;
    const last = stateFrom(dated, dated.steps[dated.steps.length - 1]!.out);
    const fixed = perpMarkSettlementFix(last, BigInt(settlement.nowNs), BigInt(settlement.openInterestLots), MAX_AGE)!;
    expect(fixed.phase).toBe(PERP_MARK_PHASE_SETTLING);
    expect(fixed.settlePrice).toBe(BigInt(settlement.settlePrice));
    expect(fixed.twapDtNs).toBe(BigInt(settlement.twapDtNs));
    expect(perpExpiryStatus(fixed, BigInt(settlement.nowNs))).toMatchObject({ state: 'settling', settlementFixed: true, settlementPrice: 203n });
  });
});

describe('mark math: reference values (test_mark.c "Mark math")', () => {
  const W = 300_000_000_000n;
  it('matches the C unit values', () => {
    expect(perpMarkAlphaQ32(W, W)).toBe(1n << 31n);
    expect(perpMarkStep(1000n, 2000n, perpMarkCapAtoms(1000n, 100))).toBe(1010n);
    /* The move cap per minute since the last update: a minute at least,
       an hour at most, at least one atom. */
    const S = 1_000_000_000n;
    expect([perpMarkMoveAtoms(1000n, 100, 0n), perpMarkMoveAtoms(1000n, 100, 60n * S), perpMarkMoveAtoms(1000n, 100, 90n * S)]).toEqual([10n, 10n, 15n]);
    expect([perpMarkMoveAtoms(1000n, 100, 3600n * S), perpMarkMoveAtoms(1000n, 100, 7200n * S)]).toEqual([600n, 600n]);
    expect([perpMarkMoveAtoms(50n, 100, 0n), perpMarkMoveAtoms(50n, 100, 600n * S)]).toEqual([1n, 5n]);
    expect(perpMarkMoveAtoms((1n << 64n) - 1n, PERP_MARK_LIMITS.moveCapMaxBps, 3600n * S)).toBe((1n << 64n) - 1n);
    expect([perpMarkStep(1000n, 2000n, perpMarkMoveAtoms(1000n, 100, 150n * S)), perpMarkStep(1000n, 0n, perpMarkMoveAtoms(1000n, 100, 150n * S))]).toEqual([1025n, 975n]);
    expect(perpMarkBlend(200n, 100n, 5n, 10n)).toBe(150n);
    expect(perpMarkEmaUpdate(1000n, 0n, 900n, W, W, 10000, 1n, 10000n)).toEqual([950n, 0n]);
    expect(perpMarkEmaUpdate(950n, 0n, 5000n, W, W, 100, 1n, 10000n)).toEqual([959n, 0n]);
    expect(perpMarkBasisUpdate(0n, 0n, -100n, W, W, 1000n)).toEqual([-50n, 0n]);
    expect(perpMarkBasisUpdate(-50n, 0n, -100n, W, W, 60n)).toEqual([-60n, 0n]);
    /* The rate step: 5 bps of 20000 a minute = 10 atoms; 9 minutes count
       as the window (5). */
    const M = 60_000_000_000n;
    expect(perpMarkBasisStepQ32(20000n, 5, M, W)).toBe(10n << 32n);
    expect(perpMarkBasisStepQ32(20000n, 5, 9n * M, W)).toBe(50n << 32n);
    expect(perpMarkBasisUpdate(0n, 0n, 1000n, 9n * M, W, 5000n, perpMarkBasisStepQ32(20000n, 5, 9n * M, W))).toEqual([50n, 0n]);
    expect(perpMarkBasisUpdate(50n, 0n, -1000n, M, W, 5000n, perpMarkBasisStepQ32(20000n, 5, M, W))).toEqual([40n, 0n]);
    expect(perpMarkBasisRate({ basisRateBps: 0 })).toBe(PERP_MARK_LIMITS.basisRateDefaultBps);
  });

  it('values a winner\'s settlement haircut as the program does', () => {
    expect(perpMarkSettleHaircut(100n, 50n, 200n)).toBe(25n);
    expect(perpMarkSettleHaircut(1n, 1n, 3n)).toBe(1n);
    expect(perpMarkSettleHaircut(100n, 500n, 200n)).toBe(100n);
    expect(perpMarkSettleHaircut(100n, 0n, 200n)).toBe(0n);
  });

  it('fixes a settlement price only from a reading within the max mark age', () => {
    const dated = (JSON.parse(readFileSync(FIXTURE, 'utf8')) as { runs: TraceRun[] }).runs.find((r) => r.name === 'dated')!;
    const s = stateFrom(dated, dated.steps[dated.steps.length - 1]!.out);
    const stale = { ...s, twapLastNs: s.settleAtNs - MAX_AGE - 1n };
    expect(() => perpMarkSettlementFix(stale, s.settleAtNs, 0n, MAX_AGE)).toThrow(/max mark age/);
    /* latePx (an ema_book market's EMA) stands for the window after the sample went stale. */
    const late = perpMarkSettlementFix({ ...stale, twapSum: 0n, twapDtNs: 0n, twapLastNs: s.settleAtNs - s.settleWindowNs - MAX_AGE }, s.settleAtNs, 0n, MAX_AGE, 300n)!;
    expect(late.settlePrice).toBe(300n);
    expect(perpMarkSettlementDue(s, s.settleAtNs - 1n)).toBe(false);
    /* After settleAt + max age without such a reading: the fresh part of the
       window alone, whenever the fix is sent (here none: the held sample). */
    const gap = { ...stale, twapSum: 0n, twapDtNs: 0n, twapLastNs: s.settleAtNs - s.settleWindowNs - MAX_AGE, twapLastPx: 200n };
    expect(perpMarkSettlementFix(gap, s.settleAtNs + MAX_AGE + 1n, 0n, MAX_AGE)!.settlePrice).toBe(200n);
    expect(perpMarkSettlementFix(gap, s.settleAtNs + 3_600_000_000_000n, 0n, MAX_AGE)!.settlePrice).toBe(200n);
  });

  it('fixes a dated price from the account alone, never the reading the cranker sends (test_mark_review.c held reading / late price)', () => {
    const dated = (JSON.parse(readFileSync(FIXTURE, 'utf8')) as { runs: TraceRun[] }).runs.find((r) => r.name === 'dated')!;
    const s = stateFrom(dated, dated.steps[dated.steps.length - 1]!.out);
    const gap = { ...s, twapSum: 0n, twapDtNs: 0n, twapLastNs: s.settleAtNs - s.settleWindowNs - MAX_AGE, twapLastPx: 200n };
    expect(perpMarkSettlementLatePx(gap, MAX_AGE)).toBe(0n);
    const crank = (nowNs: bigint, oracleMark?: bigint) =>
      perpMarkCrank(gap, { nowNs, impactBid: 0n, impactAsk: 0n, oracleMark, priceCap: 1_000_000n, maxMarkAgeNs: MAX_AGE });
    /* Within settleAt + max age a crank with a print (300 just after expiry)
       fixes nothing, as settle_seat. */
    expect(() => crank(s.settleAtNs + 1n, 300n)).toThrow(/max mark age/);
    expect(() => crank(s.settleAtNs + 1n)).toThrow(/max mark age/);
    /* After it, every print and none fix the fresh part (200). */
    for (const px of [undefined, 300n, 400n]) expect(crank(s.settleAtNs + MAX_AGE + 1n, px).settlePrice).toBe(200n);
    expect(perpMarkSettlementFix(gap, s.settleAtNs + MAX_AGE + 1n, 0n, MAX_AGE, perpMarkSettlementLatePx(gap, MAX_AGE))!.settlePrice).toBe(200n);
    /* An ema_book market's EMA stands for its stale tail, through either entry point. */
    const ema = { ...gap, markSource: PERP_MARK_SOURCE_EMA_BOOK, flags: PERP_MARK_FLAG_FALLBACK_SETTLE, ema: 250n };
    expect(perpMarkSettlementLatePx(ema, MAX_AGE)).toBe(250n);
    expect(perpMarkSettlementLatePx({ ...ema, twapLastNs: s.settleAtNs }, MAX_AGE)).toBe(0n);
  });

  it('refuses resolve_bad_debt from expiry until settled (test_mark_review.c resolver waits)', () => {
    const dated = (JSON.parse(readFileSync(FIXTURE, 'utf8')) as { runs: TraceRun[] }).runs.find((r) => r.name === 'dated')!;
    const s = stateFrom(dated, dated.steps[dated.steps.length - 1]!.out);
    expect(perpMarkResolveBadDebtProblem(s, s.settleAtNs - 1n)).toBeNull();
    expect(perpMarkResolveBadDebtProblem(s, s.settleAtNs)).toMatch(/settling/);
    expect(perpMarkResolveBadDebtProblem({ ...s, phase: PERP_MARK_PHASE_SETTLING }, s.settleAtNs - 1n)).toMatch(/settling/);
    expect(perpMarkResolveBadDebtProblem({ ...s, phase: PERP_MARK_PHASE_SETTLED }, s.settleAtNs + 1n)).toBeNull();
  });

  it('reads stale, expired and fresh marks as the program does', () => {
    const run = (JSON.parse(readFileSync(FIXTURE, 'utf8')) as { runs: TraceRun[] }).runs[0]!;
    const s = stateFrom(run, run.start);
    const market = { maxMarkAgeNs: 120_000_000_000n, priceCap: 2000n };
    expect(perpMarkRead(s, market, s.lastUpdateNs + 1n)).toEqual({ mark: 202n });
    expect(perpMarkRead(s, market, s.lastUpdateNs + 120_000_000_001n)).toEqual({ error: 'stale' });
    const fallback = { ...s, flags: PERP_MARK_FLAG_FALLBACK_SETTLE, settleAtNs: s.lastUpdateNs + 10n, settleWindowNs: 5n };
    expect(perpMarkRead(fallback, market, s.lastUpdateNs + 10n)).toEqual({ error: 'expired' });
  });

  it('checks terms against the program limits', () => {
    const base = {
      markSource: PERP_MARK_SOURCE_EMA_BOOK, flags: 0, moveCapBps: 100, basisCapBps: 0, emaWindowNs: W, impactNotional: 1n,
      bandMin: 100n, bandMax: 1000n, ema: 200n, minNoticeNs: 600_000_000_000n, blendWindowNs: W, stableNs: 60_000_000_000n,
      stableRangeBps: 0, guardNs: 0n, settleAtNs: 0n, settleWindowNs: 0n, reduceOnlyNs: 0n, maxMarkAgeNs: 120_000_000_000n,
      initialMarginBps: 4000, priceCap: 2000n, nowNs: 0n,
    };
    expect(perpMarkTermsProblem(base)).toBeNull();
    expect(perpMarkTermsProblem({ ...base, initialMarginBps: 1000 })).toMatch(/3333/);
    expect(perpMarkTermsProblem({ ...base, moveCapBps: 501 })).toMatch(/move cap/);
    expect(perpMarkTermsProblem({ ...base, markSource: PERP_MARK_SOURCE_DATED })).toMatch(/expiry/);
    expect(perpMarkTermsProblem({ ...base, markSource: PERP_MARK_SOURCE_DATED, settleAtNs: 10n * W, settleWindowNs: W, reduceOnlyNs: W, basisCapBps: 1000 })).toBeNull();
    expect(perpMarkTermsProblem({ ...base, markSource: PERP_MARK_SOURCE_DATED, settleAtNs: 10n * W, settleWindowNs: W, reduceOnlyNs: W - 1n, basisCapBps: 1000 })).toMatch(/cover the settlement window/);
  });
});

/* ABI decode ------------------------------------------------------------- */

const MARKET = '0x' + 'aa'.repeat(32);

function markAccountBytes(): Uint8Array {
  const d = new Uint8Array(PERP_MARK_ACCOUNT_SIZE);
  const v = new DataView(d.buffer);
  d[0] = PERP_ACCOUNT_TYPE_MARK;
  d[1] = PERP_MARK_SOURCE_EMA_BOOK;
  d[2] = PERP_MARK_PHASE_BLENDING;
  d[3] = 1;
  v.setUint16(4, 100, true);
  d.fill(0xaa, 8, 40);
  d.fill(0x1a, 72, 104);
  v.setBigUint64(136, 300_000_000_000n, true); /* ema_window_ns */
  v.setBigUint64(168, 205n, true); /* mark */
  v.setBigUint64(176, 210n, true); /* ema */
  v.setUint32(184, 7, true); /* ema_frac */
  v.setBigInt64(192, -3n, true); /* basis */
  v.setBigUint64(264, 1_000n, true); /* conversion_at_ns */
  v.setBigUint64(232, 600_000_000_000n, true); /* min_notice_ns */
  v.setBigUint64(240, 300_000_000_000n, true); /* blend_window_ns */
  v.setBigUint64(304, 2_000n, true); /* blend_start_ns */
  v.setBigUint64(336, 9_999n, true); /* settle_at_ns */
  v.setBigUint64(400, 203n, true); /* settle_price */
  v.setBigUint64(416, 4n, true); /* settle_short_lots */
  return d;
}

describe('mark ABI: accounts', () => {
  it('decodes a mark account through the ABI reader and the SDK parser', () => {
    const bytes = markAccountBytes();
    const root = PerpProgramAccount.from_array(bytes)!;
    expect(root.get_account_type()).toBe(PERP_ACCOUNT_TYPE_MARK);
    const view = root.payload().asMarkV1()!;
    expect(view.get_mark()).toBe(205n);
    expect(view.get_settle_short_lots()).toBe(4n);
    const ms = parsePerpMarkAccount(bytes);
    expect(ms).toMatchObject({ markSource: 1, phase: 2, flags: 1, moveCapBps: 100, mark: 205n, ema: 210n, emaFrac: 7n, basis: -3n,
      conversionAtNs: 1_000n, blendStartNs: 2_000n, settleAtNs: 9_999n, settlePrice: 203n, settleShortLots: 4n });
    expect(ms.origin.every((b) => b === 0x1a)).toBe(true);
    expect(perpGraduationStatus(ms, 2_000n + 150_000_000_000n)).toMatchObject({ phase: 'blending', oracleWeightBps: 5000 });
  });

  it('decodes a market header: mark source at byte 319', () => {
    const bytes = new Uint8Array(PERP_SEAT_ARENA_ENTRIES_OFFSET);
    const v = new DataView(bytes.buffer);
    bytes[0] = PERP_ACCOUNT_TYPE_MARKET;
    v.setBigUint64(8, 97n, true); /* lot */
    v.setBigUint64(16, 2n, true); /* tick */
    v.setBigUint64(32, 2000n, true); /* price cap */
    v.setBigUint64(40, 1000n, true); /* max position */
    v.setBigUint64(256, 1n, true);
    v.setBigUint64(264, 1n, true);
    v.setUint32(272, 4000, true);
    v.setUint32(276, 2000, true);
    v.setBigUint64(288, 120_000_000_000n, true);
    bytes[319] = PERP_MARK_SOURCE_DATED;
    const root = PerpProgramAccount.from_array(bytes)!;
    expect(root.payload().asMarketV1()!.get_market().get_mark_source()).toBe(PERP_MARK_SOURCE_DATED);
    const market = parsePerpMarketAccount(bytes);
    expect(market.markSource).toBe(PERP_MARK_SOURCE_DATED);
    expect(getMarkSource(market)).toBe('dated');
    expect(perpMarketUsesMarkAccount(market)).toBe(true);
  });
});

const ctx = { getAccountIndex: (b: Uint8Array) => b[0]! } as never;
const key = (n: number) => new Uint8Array(32).fill(n);

describe('mark ABI: instructions', () => {
  it('builds and decodes every mark instruction', async () => {
    const origin = new Uint8Array(32).fill(7);
    const init = await createPerpMarkInitInstruction({
      marketRecordIndex: 1, markSource: PERP_MARK_SOURCE_EMA_BOOK, flags: 3, markAccountBytes: key(9), moveCapBps: 50,
      maxMarkAgeNs: 120n, emaWindowNs: 300n, impactNotional: 5n, bandMin: 1n, bandMax: 9n, initialMark: 4n, minNoticeNs: 600n,
      blendWindowNs: 300n, stableNs: 60n, guardNs: 30n, settleAtNs: 1_000n, settleWindowNs: 300n, stableRangeBps: 25, origin,
      stateProof: Uint8Array.of(1, 2, 3),
    })(ctx);
    const ix = PerpInstruction.from_array(init)!;
    expect(ix.get_discriminant()).toBe(0x2c);
    const mi = ix.payload().asMarkInit() as MarkInitInstruction;
    expect([mi.get_mark_source(), mi.get_flags(), mi.get_mark_account_idx(), mi.get_move_cap_bps(), mi.get_proof_sz()]).toEqual([1, 3, 9, 50, 3]);
    expect([mi.get_settle_at_ns(), mi.get_initial_mark(), mi.get_stable_range_bps()]).toEqual([1_000n, 4n, 25]);
    expect(init.length).toBe(160 + 3);

    const crank = PerpInstruction.from_array(await createPerpMarkCrankInstruction({ marketRecordIndex: 1, feedAccountBytes: key(5) })(ctx))!;
    expect(crank.payload().asMarkCrank()!.get_feed_account_idx()).toBe(5);
    const ann = PerpInstruction.from_array(await createPerpGraduationAnnounceInstruction({ marketRecordIndex: 1, targetFeedAccountBytes: key(6),
      targetExponent: -8, conversionAtNs: 77n, targetMarkNum: 3n, targetMarkDen: 4n })(ctx))!;
    const a = ann.payload().asGraduationAnnounce()!;
    expect([a.get_target_feed_account_idx(), a.get_target_exponent(), a.get_conversion_at_ns(), a.get_target_mark_den()]).toEqual([6, -8, 77n, 4n]);
    const g = PerpInstruction.from_array(await createPerpGraduationCrankInstruction({ marketRecordIndex: 2, targetFeedAccountBytes: key(6) })(ctx))!;
    expect(g.payload().asGraduationCrank()!.get_market_record_idx()).toBe(2);
    const st = PerpInstruction.from_array(await createPerpSettleSeatInstruction({ marketRecordIndex: 1, targetSeatIndex: 42 })(ctx))!;
    expect(st.payload().asSettleSeat()!.get_target_seat_idx()).toBe(42);
    const t = PerpInstruction.from_array(await createPerpMarkTightenInstruction({ marketRecordIndex: 1, moveCapBps: 20, basisCapBps: 0,
      stableRangeBps: 5, blendWindowNs: 1n, minNoticeNs: 2n, stableNs: 3n, reduceOnlyNs: 4n })(ctx))!;
    expect(t.payload().asMarkTighten()!.get_reduce_only_ns()).toBe(4n);
    const seed = await createPerpMarketSeedInstruction({ marketRecordIndex: 1, fromAccountBytes: key(3), insuranceAmount: 10n, budgetAmount: 2n, origin })(ctx);
    const sd = PerpInstruction.from_array(seed)!.payload().asMarketSeed()!;
    expect([sd.get_from_account_idx(), sd.get_insurance_amount(), sd.get_budget_amount()]).toEqual([3, 10n, 2n]);
    expect(seed.length).toBe(56);
    expect(() => createPerpMarketSeedInstruction({ marketRecordIndex: 1, fromAccountBytes: key(3), insuranceAmount: 0n })).toThrow();
  });
});

describe('mark ABI: events', () => {
  it('decodes the MARK event (22) through parsePerpEvent', () => {
    const d = new Uint8Array(8 + 8 + 128 + 64);
    const v = new DataView(d.buffer);
    v.setBigUint64(0, BigInt(PERP_EVENT_MARK), true);
    d[8] = 6; /* settle_seat */
    d[9] = PERP_MARK_SOURCE_DATED;
    d[10] = PERP_MARK_PHASE_SETTLING;
    d[11] = 1;
    v.setUint32(12, 42, true);
    d.fill(0xaa, 16, 48);
    d.fill(0x1a, 112, 144);
    v.setBigUint64(144, 203n, true); /* mark */
    v.setBigUint64(168, 9_999n, true); /* time */
    v.setBigUint64(176, 3n, true); /* amount: lots */
    v.setBigInt64(192, -51n, true); /* pnl */
    const e = parsePerpEvent(d);
    expect(e.variant).toBe('mark');
    if (e.variant !== 'mark') return;
    expect([e.kind, e.markSource, e.phase, e.side, e.seatIndex, e.mark, e.timeNs, e.amount, e.pnl]).toEqual(
      ['settle_seat', 2, 4, 1, 42, 203n, 9_999n, 3n, -51n]);
    expect(e.origin.every((b) => b === 0x1a)).toBe(true);
    expect(e.market).not.toBe(MARKET);
  });
});
