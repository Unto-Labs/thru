/* The perps read API's data model: what its routes answer and what the
   realtime messages carry. */
import { z } from "zod";
import { decodeAddress, decodeSignature, encodeAddress, encodeSignature } from "@thru/sdk/helpers";
/** A checksummed Thru address. */
export const address = z
  .string()
  .refine((v) => {
    if (!/^ta[A-Za-z0-9_-]{44}$/.test(v)) return false;
    try {
      return encodeAddress(decodeAddress(v)) === v;
    } catch {
      return false;
    }
  }, { message: "Invalid Thru address" })
  .meta({ id: "ThruAddress", description: "A checksummed Thru address", example: "taAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEB" });
export const signatureSchema = z
  .string()
  .regex(/^ts[A-Za-z0-9_-]{88}$/)
  .refine((v) => {
    try {
      return encodeSignature(decodeSignature(v)) === v;
    } catch {
      return false;
    }
  }, "Invalid signature");
export const uint = z
  .string()
  .regex(/^(0|[1-9]\d*)$/)
  .max(20)
  .refine((v) => BigInt(v) <= (1n << 64n) - 1n, "u64 overflow");
export const integer = z
  .string()
  .regex(/^(0|-?[1-9]\d*)$/)
  .max(79);
export const revision = z
  .string()
  .regex(/^(0|[1-9]\d*)$/)
  .max(19);
export const freshnessSchema = z.object({
  state: z.enum(["ready", "catching_up", "stale", "unknown", "unsupported"]),
  revision: revision.nullable(),
  coveredThroughSlot: uint.nullable(),
  lastChangedAtMs: z.number().int().nullable(),
  lastSourceContactAtMs: z.number().int().nullable(),
  projectedAtMs: z.number().int().nullable(),
  validUntilMs: z.number().int().nullable(),
  reason: z.string().nullable(),
});
/* `epoch` names the dataset: it changes only when the worker resets the data
   (new chain, program or market set, a rewind, an operator request). Clients
   drop every view when it changes; cursors of another epoch are refused. */
export const epoch = z.string().regex(/^[1-9][0-9]{0,19}$/);
export const metaSchema = z.object({
  schemaVersion: z.literal(2),
  epoch,
  consistency: z.literal("observed"),
  asOfSeq: revision,
  serverTimeMs: z.number().int(),
  catalogCoverage: z.literal("partial"),
  components: z.record(z.string(), freshnessSchema),
});
export const capabilities = {
  layout: "M2",
  margin: "supported",
  liquidation: "supported",
  funding: "supported",
  crossMargin: "supported",
  insurance: "supported",
  ADL: "unsupported",
  managerFees: "unsupported",
  realizedPnl: "unsupported",
} as const;
/* A market's funding state (see funding.ts). Rates are ticks of 1e-6 per
   funding round (roundNs, default an hour); positive rates mean longs pay
   shorts. */
export const fundingSchema = z.object({
  enabled: z.boolean(),
  /** Cumulative funding per lot, quote atoms * 1e6. */
  index: integer,
  /** Net quote atoms collected by settlements and not yet paid out. */
  balance: integer,
  /** Per-round rate of the last round. */
  rateTicks: integer,
  /** rateTicks times the rounds in a 365 day year. */
  annualizedRateTicks: integer,
  /** Premium samples of the current round. */
  premiumSum: integer,
  sampleCount: z.number().int(),
  /** Rate the next round would apply from the samples so far. */
  estimatedRateTicks: integer,
  lastRoundNs: uint,
  lastSampleNs: uint,
  /** The next round boundary (a multiple of roundNs), the earliest the
      next round can run. */
  nextRoundNs: uint.nullable(),
  /** The funding round and premium sample intervals in effect (the
      market's fundingRoundNs / fundingSampleNs, 0 read as an hour / a
      minute). */
  roundNs: uint,
  sampleNs: uint,
  interestRate: z.number().int(),
  clampSmall: z.number().int(),
  clampBig: z.number().int(),
  premiumMultiplier: z.number().int(),
  impactNotional: uint,
});
/* A market's loss waterfall state (see risk.ts): what
   covers a deficit (fees, then insurance within its epoch budget, then a
   capped per-lot charge on open positions) and what is left owed. */
export const marketRiskSchema = z.object({
  /** Per-lot loss charge cap per 8 hour epoch, bps of a lot's notional at
      the mark (0: nothing is socialized). */
  socializeCapBps: z.number().int(),
  /** Insurance draws per epoch, bps of the epoch's opening balance (0: no cap). */
  ifEpochBudgetBps: z.number().int(),
  /** Paid from insurance to the liquidator of an isolated seat beyond its
      bankruptcy price, bps of the notional at the mark. */
  bankruptLiqRewardBps: z.number().int(),
  /** Fees held for losses (0 until the program collects fees). */
  feeBalance: uint,
  insuranceBalance: uint,
  /** The 8 hour epoch of the last draw or charge. */
  epochId: z.number().int(),
  /** Insurance drawn in that epoch. */
  epochIfDrawn: uint,
  /** Per-lot loss charge in that epoch, quote atoms * 1e6. */
  epochSocTicks: uint,
  /** Part of badDebt charged to both sides (the rest is charged to longs). */
  badDebtBoth: uint,
  /** Cumulative per-lot loss charges, quote atoms * 1e6, added to the
      funding index for longs (>= 0) and for shorts (<= 0): a seat settles
      against the funding index plus its side's offset. */
  lossOffsetLong: integer,
  lossOffsetShort: integer,
  /** Insurance one waterfall run (a liquidation) may draw, bps of the
      balance (0: no cap). */
  ifLiqCapBps: z.number().int(),
});
/* A market's trading fee rates (see fees.ts), ppm of
   filled notional.  An increase of the taker fee, the maker fee or the
   builder cap is pending until pendingActivationNs; the rate in effect at a
   time is the pending one once due (perpEffectiveFeeRates). */
export const marketFeesSchema = z.object({
  /** Charged to the taker: ceil(N * rate / 1e6) per order instruction, N
      its cumulative filled notional. */
  takerFeePpm: z.number().int(),
  /** The signed maker fee: < 0 a rebate of floor(n * -rate / 1e6) per fill
      out of the taker fee, > 0 the maker pays ceil(n * rate / 1e6). */
  makerFeePpm: z.number().int(),
  /** The highest rate a builder code can charge. */
  builderFeeCapPpm: z.number().int(),
  /** Share of the protocol's fees (taker fees - rebates) sent to insurance. */
  feeInsuranceSharePpm: z.number().int(),
  /** Share of each liquidation fee sent to insurance. */
  liqInsuranceSharePpm: z.number().int(),
  /** Pending increases (0: none) and when they take effect (0: none pending). */
  pendingTakerFeePpm: z.number().int(),
  pendingBuilderFeeCapPpm: z.number().int(),
  pendingActivationNs: uint,
  /** A pending maker fee raise (valid when pendingMaker). */
  pendingMakerFeePpm: z.number().int(),
  pendingMaker: z.boolean(),
  /** The market pays platform fees on top of its own (platform_market_bind). */
  platformBound: z.boolean(),
  /** Platform fees the market holds for the platform admin. */
  platformFeeBalance: uint,
});
/** A seat's approval of one builder to charge its resting orders as maker. */
export const builderApprovalSchema = z.object({
  /** The builder's fee seat. */
  builderSeatIndex: z.number().int(),
  maxFeePpm: z.number().int(),
});
/** The builder code a resting order was posted with: a maker fill pays the
    builder min(feePpm, the seat's approval for it, the market's cap). */
export const orderBuilderSchema = z.object({
  builderSeatIndex: z.number().int(),
  feePpm: z.number().int(),
});
export const marketSchema = z.object({
  address,
  symbol: z.string(),
  baseSymbol: z.string(),
  quoteSymbol: z.string(),
  baseDecimals: z.number().int().min(0).max(18),
  quoteDecimals: z.number().int().min(0).max(18),
  indexFxRate: z.string(),
  metadataProvenance: z.literal("deployment"),
  quoteMint: address,
  orderArena: address,
  bidsCbook: address,
  asksCbook: address,
  quoteVault: address,
  marketAuthority: address,
  exchangeMeta: address,
  perpProgram: address,
  tokenProgram: address,
  oracleFeed: address,
  lotSize: uint,
  tickSize: uint,
  priceCap: uint,
  maxPositionLots: uint,
  openInterestLots: uint,
  /** Quote the vault is short of what the seats are owed, not yet resolved
      by the loss waterfall: withdrawals are frozen while it is nonzero. */
  badDebt: uint,
  nextOrderId: uint,
  markNum: uint,
  markDen: uint,
  oracleExponent: z.number().int(),
  maxMarkAgeNs: uint,
  /** Mark source (0 oracle, 1 ema_book, 2 dated). For
      1 and 2 `oracleFeed` is the market's mark account and the oracle
      observations carry its published mark. */
  markSource: z.number().int().min(0).max(255),
  initialMarginBps: z.number().int(),
  maintenanceMarginBps: z.number().int(),
  liquidationFeeBps: z.number().int(),
  statusFlags: z.number().int(),
  exchangeStatusFlags: z.number().int(),
  effectiveFlags: z.number().int(),
  funding: fundingSchema,
  /** Share of a cross seat's positive unrealized PnL left out of initial
      margin, bps (0: counted in full). */
  crossUpnlHaircutBps: z.number().int().min(0).max(10000),
  risk: marketRiskSchema,
  fees: marketFeesSchema,
  /* Market config (config bundles and the authority transfer; zero is the
     default of each). */
  /** The maintenance margin an MM increase ramps in from, bps: between
      mmRampStartNs and mmRampEndNs the margin in effect moves linearly
      from it to maintenanceMarginBps (perpMarketMmBps). */
  mmRampFromBps: z.number().int(),
  mmRampStartNs: uint,
  /** 0: no ramp, maintenanceMarginBps applies. */
  mmRampEndNs: uint,
  /** PERP_MARKET_CONFIG_FLAG_*. */
  configFlags: z.number().int(),
  /** Market-wide cap on the (long) open interest, lots (0: none). */
  maxOpenInterestLots: uint,
  /** The largest maxPositionLots ever set, when above it (0:
      maxPositionLots): notional bounds use it (perpMarketPositionBoundLots). */
  positionBoundLots: uint,
  /** The funding round and premium sample intervals (0: an hour, a
      minute; perpFundingIntervals). */
  fundingRoundNs: uint,
  fundingSampleNs: uint,
  /** Reduce-only until then after an emergency oracle switch
      (perpMarketOracleCooldown). */
  oracleCooldownUntilNs: uint,
  /** The proposed market authority (market_authority_propose); null when none. */
  pendingAuthority: address.nullable(),
  /** Who proposed pendingAuthority (accept needs it still to hold its
      role); null when nothing is pending or in rows projected before the field. */
  pendingAuthorityProposer: address.nullable().default(null),
  /** Quote atoms seat_create pays as a bond (0: none; fixed at market
      creation): not collateral, refunded by seat_close. Absent in rows
      projected before the field (0). */
  seatBond: uint.default("0"),
  /** The bonds of the market's bonded seats, held in its vault. Absent in
      rows projected before the field (0). */
  seatBondBalance: uint.default("0"),
  /** Resting orders one seat may hold. Absent in rows projected before the
      field: the program's default, 256. */
  maxOrdersPerSeat: z.number().int().default(256),
  /** Closed seats' sub-atom funding carry, rate ticks (seat_close): part
      of the funding balance no seat holds. Absent in older rows (0). */
  fundingForfeit: uint.default("0"),
  capabilities: z.object({
    layout: z.literal("M2"),
    margin: z.literal("supported"),
    liquidation: z.literal("supported"),
    funding: z.literal("supported"),
    crossMargin: z.literal("supported"),
    insurance: z.literal("supported"),
    ADL: z.literal("unsupported"),
    managerFees: z.literal("unsupported"),
    realizedPnl: z.literal("unsupported"),
  }),
});
export const levelSchema = z.object({
  side: z.enum(["buy", "sell"]),
  priceTicks: uint,
  priceAtoms: integer,
  lots: integer,
  baseAtoms: integer,
  orderCount: z.number().int(),
});
/** A cbook account's header, raw: `levelCount` level slots in the ring, the
    ring index of the best level, and that level's price in cbook ticks (bids
    count down from the maximum price, so a bid's price is max - this).
    PERP_CBOOK_EMPTY_PRICE_IN_TICKS when the side is empty. */
export const cbookHeaderSchema = z.object({
  levelCount: z.number().int(),
  bestLevelIndex: z.number().int(),
  bestPriceInTicks: uint,
});
export const cbooksSchema = z.object({
  /** The source slot both headers were read at. */
  slot: uint,
  bids: cbookHeaderSchema,
  asks: cbookHeaderSchema,
});
export const bookSchema = z.object({
  bids: z.array(levelSchema),
  asks: z.array(levelSchema),
  depth: z.number().int(),
  revision,
  bestBidAtoms: integer.nullable(),
  bestAskAtoms: integer.nullable(),
  spreadAtoms: integer.nullable(),
  mid: z.object({ numerator: integer, denominator: integer }).nullable(),
  /** Both cbook accounts' headers at the book's source cut. */
  cbooks: cbooksSchema,
});
export const seatSchema = z.object({
  market: address,
  seatIndex: z.number().int(),
  authority: address,
  /** Signed: a cross seat's balance can go negative while another linked
      seat of its margin account holds the matching surplus. */
  collateralAtoms: integer,
  /** Linked into a margin account (see crossAccountSchema). */
  cross: z.boolean(),
  longLots: uint,
  shortLots: uint,
  openBidLots: uint,
  openAskLots: uint,
  entryNotionalAtoms: integer,
  openBidNotionalAtoms: integer,
  openAskNotionalAtoms: integer,
  headOrderEntryIndex: z.number().int(),
  /** The index the seat last settled against: the market's funding index,
      plus its side's loss offset. */
  fundingSnapshot: integer.nullable(),
  /** Sub-atom funding credit, [0, 1e6). */
  fundingCarry: z.number().int().nullable(),
  /** Funding settled to the seat since the indexer observed it (positive:
      received), from snapshot changes; loss charges settled with it are not
      funding and are left out (see observedFundingPayment). */
  fundingSettledAtoms: integer,
  /** A builder's fee seat: builders are paid into it and it never trades. */
  feeReceiver: z.boolean(),
  /** The builder the seat lets charge its resting orders; null when none. */
  builderApproval: builderApprovalSchema.nullable(),
  /** Resting orders the seat holds (at most the market's maxOrdersPerSeat). */
  openOrders: z.number().int().default(0),
  /** The seat paid its market's seat bond (refunded by seat_close). */
  bonded: z.boolean().default(false),
  /** The SEAT_ASSIGNED event that opened this seat's lifetime (seat_close
      frees an index for reuse), as the event lane had it at the cut; null
      when history has none (a seat assigned before the indexer's first
      slot). */
  assignmentEventId: z.string().nullable().default(null),
  /** The first cut that saw this seat's lifetime (the owner at this
      index); null in rows from before the field. */
  observedSince: uint.nullable().default(null),
  revision,
});
export const orderSchema = z.object({
  market: address,
  orderId: uint,
  entryIndex: z.number().int(),
  seatIndex: z.number().int(),
  authority: address,
  side: z.enum(["buy", "sell"]),
  priceTicks: uint,
  priceAtoms: integer,
  lots: uint,
  baseAtoms: integer,
  clientIdHex: z.string(),
  expirationNs: integer,
  /** Ring index of the order's cbook level. */
  levelIndex: z.number().int(),
  /** Null when the order carries no builder code. */
  builder: orderBuilderSchema.nullable(),
  revision,
});
/** Whether a resting order has expired, as the program decides: an
    expiry e >= 0 is a time (ns) and has passed when e <= nowNs; e < 0 is
    a slot (-e) and has passed when that slot is reached (unknown without
    `slot`: not expired). */
export function orderExpired(order: { expirationNs: string }, nowNs: bigint, slot?: bigint): boolean {
  const e = BigInt(order.expirationNs);
  return e >= 0n ? e <= nowNs : slot !== undefined && -slot <= e;
}
export const oracleSchema = z.object({
  address,
  owner: address,
  expectedOwner: address,
  ownerMatches: z.boolean(),
  feedName: z.string(),
  price: integer,
  exponent: z.number().int(),
  lastUpdateNs: uint,
  maxStalenessNs: uint,
  slot: uint,
  seq: uint,
  observedAtMs: z.number().int(),
});
export const valuationSchema = z.object({
  market: address,
  seatIndex: z.number().int(),
  authority: address,
  seatRevision: revision,
  oracleRevision: revision,
  validUntilMs: z.number().int().nullable(),
  reason: z.string().nullable(),
  markAtoms: uint.nullable(),
  signedPositionLots: integer,
  averageEntryPriceAtoms: integer.nullable(),
  unrealizedPnlAtoms: integer.nullable(),
  equityAtoms: integer.nullable(),
  positionInitialMarginAtoms: integer.nullable(),
  orderInitialMarginAtoms: integer.nullable(),
  initialMarginAtoms: integer.nullable(),
  maintenanceMarginAtoms: integer.nullable(),
  freeCollateralAtoms: integer.nullable(),
  withdrawableAtoms: uint.nullable(),
  liquidationPriceAtoms: integer.nullable(),
  bankruptcyPriceAtoms: integer.nullable(),
  leverageBps: integer.nullable(),
  liquidatable: z.boolean().nullable(),
  /** What the next settlement pays the seat (negative: charges it): funding
      and loss charges, which one
      settlement pays together.  Every margin value above is computed on the
      settled seat. */
  pendingFundingAtoms: integer.nullable(),
});
export const snapshotSchema = z.object({
  source: z.object({
    coveredThroughSlot: uint,
    lastSourceContactAtMs: z.number().int(),
  }),
  market: marketSchema,
  book: bookSchema,
  oracle: oracleSchema.nullable(),
  markAtoms: uint.nullable(),
  riskRevision: revision,
});
export const tokenSchema = z.object({
  address,
  owner: address,
  quoteMint: address,
  status: z.enum(["present", "absent", "unknown"]),
  amountAtoms: uint.nullable(),
  frozen: z.boolean().nullable(),
  slot: uint.nullable(),
  observedAtMs: z.number().int(),
  state: z.enum(["ready", "stale", "unknown"]),
});
export const historyCoverage = {
  state: "partial",
  fromMs: null,
  throughMs: null,
  gaps: [],
  quality: "observed",
} as const;
export const eventSchema = z.object({
  eventId: z.string().max(256),
  signature: z.string(),
  slot: uint,
  transactionPosition: z.number().int(),
  callIndex: z.number().int(),
  eventOrdinal: z.number().int(),
  chainTimeNs: uint.nullable(),
  market: address.nullable(),
  type: z.string(),
  participants: z.array(address),
  values: z.record(z.string(), z.union([z.string(), z.number()])),
});
export const candleSchema = z.object({
  series: z.enum(["trade", "index", "mark"]),
  resolutionSeconds: z.number().int(),
  bucketStart: z.number().int(),
  open: integer,
  high: integer,
  low: integer,
  close: integer,
  baseVolumeAtoms: integer,
  quoteVolumeAtoms: integer,
  count: integer,
  revision,
  quality: z.literal("observed"),
  synthetic: z.literal(false),
});
export function envelope<T extends z.ZodType>(data: T) {
  return z.object({ data, meta: metaSchema });
}
export const snapshotResponse = envelope(snapshotSchema);
/* One funding round (FundingRound event) of a market. */
export const fundingRoundSchema = z.object({
  eventId: z.string().max(256),
  signature: z.string(),
  slot: uint,
  roundNs: uint,
  rateTicks: integer,
  premiumSum: integer,
  sampleCount: z.number().int(),
  indexPriceAtoms: integer,
  fundingIndex: integer,
});
/* A funding settlement observed on one seat (see observedFundingPayment). */
export const fundingPaymentSchema = z.object({
  market: address,
  seatIndex: z.number().int(),
  authority: address,
  slot: uint,
  observedAtMs: z.number().int(),
  fromIndex: integer,
  toIndex: integer,
  signedPositionLots: integer,
  /** Funding paid to the seat (negative: the seat paid). */
  amountAtoms: integer,
  /** Loss charges settled with it (negative: charged);
      amountAtoms + lossChargeAtoms is what the seat's balance moved. */
  lossChargeAtoms: integer.default("0"),
  exact: z.boolean(),
  /** The earlier cut's slot (the payment settled between it and `slot`);
      absent in rows recorded before the field. */
  fromSlot: uint.optional(),
});
export type Funding = z.infer<typeof fundingSchema>;
export type MarketRisk = z.infer<typeof marketRiskSchema>;
export type MarketFees = z.infer<typeof marketFeesSchema>;
export type BuilderApproval = z.infer<typeof builderApprovalSchema>;
export type OrderBuilder = z.infer<typeof orderBuilderSchema>;
export type FundingRound = z.infer<typeof fundingRoundSchema>;
export type FundingPayment = z.infer<typeof fundingPaymentSchema>;
export type Freshness = z.infer<typeof freshnessSchema>;
export type Meta = z.infer<typeof metaSchema>;
export type Market = z.infer<typeof marketSchema>;
export type Book = z.infer<typeof bookSchema>;
export type Seat = z.infer<typeof seatSchema>;
export type Order = z.infer<typeof orderSchema>;
export type Oracle = z.infer<typeof oracleSchema>;
export type Valuation = z.infer<typeof valuationSchema>;
export type Snapshot = z.infer<typeof snapshotSchema>;
export type Token = z.infer<typeof tokenSchema>;
export type HistoryEvent = z.infer<typeof eventSchema>;
export type Candle = z.infer<typeof candleSchema>;
export type Envelope<T> = { data: T; meta: Meta };
export function exactJson(value: unknown): string {
  return JSON.stringify(value, (_, v) =>
    typeof v === "bigint"
      ? v.toString()
      : v instanceof Uint8Array
        ? Array.from(v)
        : v,
  );
}
export function component(
  now: number,
  slot: string | null,
  rev: string | null,
  contact: number | null,
  reason: string | null = null,
  validUntilMs: number | null = null,
): Freshness {
  return {
    state:
      contact === null
        ? "unknown"
        : reason ||
            now - contact > 5000 ||
            (validUntilMs !== null && now > validUntilMs)
          ? "stale"
          : "ready",
    revision: rev,
    coveredThroughSlot: slot,
    lastChangedAtMs: null,
    lastSourceContactAtMs: contact,
    projectedAtMs: null,
    validUntilMs,
    reason:
      reason ??
      (contact !== null && now - contact > 5000
        ? "Source contact delayed"
        : validUntilMs !== null && now > validUntilMs
          ? "Oracle expired"
          : null),
  };
}

export const coverageSchema = z.object({
  state: z.enum(["complete", "partial", "backfilling", "unavailable"]),
  fromMs: z.number().nullable(),
  throughMs: z.number().nullable(),
  gaps: z.array(
    z.object({ fromMs: z.number(), throughMs: z.number(), reason: z.string() }),
  ),
  quality: z.enum(["complete", "observed", "sampled"]),
});
export const networkSchema = z.object({
  chainId: z.number().int(),
  finalized: uint,
  locallyExecuted: uint,
  clusterExecuted: uint,
  chainTimeNs: uint,
  observedAtMs: z.number().int(),
});
/** The order each paged list is in, as a sortable string (its cursor's
    key): an owner's seats and orders by market then index or id, funding
    settlements by slot (newest first), history by position on chain. */
export const sortKeys = {
  seat: (s: { market: string; seatIndex: number }) => `${s.market}:${String(s.seatIndex).padStart(10, "0")}`,
  order: (o: { market: string; orderId: string }) => `${o.market}:${o.orderId.padStart(20, "0")}`,
  funding: (f: { slot: string; market: string; seatIndex: number }) =>
    `${f.slot.padStart(20, "0")}:${f.market}:${String(f.seatIndex).padStart(10, "0")}`,
  history: (e: { slot: string; transactionPosition: number; callIndex: number; eventOrdinal: number }) =>
    e.slot.padStart(20, "0") +
    String(e.transactionPosition).padStart(10, "0") +
    String(e.callIndex).padStart(10, "0") +
    String(e.eventOrdinal).padStart(10, "0"),
};
export const pageSchema = <T extends z.ZodType>(item: T) =>
  z.object({ items: z.array(item), nextCursor: z.string().nullable() });
export const portfolioEntrySchema = z.object({
  seat: seatSchema,
  valuation: valuationSchema,
  market: marketSchema,
  oracle: oracleSchema.nullable(),
});
/* Cross margin. A margin account links
   one seat per market, every market on the account's quote vault; the
   account's numbers are sums over the linked seats (crossAccountView). */
export const marginAccountSchema = z.object({
  address,
  accountId: z.number().int(),
  owner: address,
  /** The quote vault every linked market uses. */
  vault: address,
  /** Linked seats in the account's link order. */
  links: z.array(z.object({ market: address, seatIndex: z.number().int() })).max(8),
  slot: uint,
  revision,
});
/* One linked seat's share of its account, valued on the funding-settled seat. */
export const crossLinkSchema = z.object({
  market: address,
  symbol: z.string().nullable(),
  seatIndex: z.number().int(),
  /** The seat is indexed and carries the cross bit. */
  indexed: z.boolean(),
  markAtoms: uint.nullable(),
  signedPositionLots: integer,
  collateralAtoms: integer,
  unrealizedPnlAtoms: integer.nullable(),
  equityAtoms: integer.nullable(),
  /** Positive unrealized PnL left out of initial margin (the market's haircut). */
  haircutAtoms: integer.nullable(),
  initialMarginAtoms: integer.nullable(),
  maintenanceMarginAtoms: integer.nullable(),
  /** The seat's contribution to the account's free margin (signed). */
  freeCollateralAtoms: integer.nullable(),
  crossUpnlHaircutBps: z.number().int(),
  /** Paused or frozen for withdrawals: the account cannot withdraw. */
  frozen: z.boolean(),
});
/* A margin account valued across its linked markets. The totals are null
   (with a reason) when a market with exposure has no current mark or a link
   is not indexed; collateral is always known. */
export const crossAccountSchema = marginAccountSchema.extend({
  links: z.array(crossLinkSchema).max(8),
  reason: z.string().nullable(),
  /** Earliest validity end of the marks used. */
  validUntilMs: z.number().int().nullable(),
  /** Sum of the linked seats' signed balances in the shared vault; null
      while a link is not indexed. */
  collateralAtoms: integer.nullable(),
  equityAtoms: integer.nullable(),
  initialMarginAtoms: integer.nullable(),
  maintenanceMarginAtoms: integer.nullable(),
  freeCollateralAtoms: integer.nullable(),
  withdrawableAtoms: uint.nullable(),
  /** Maintenance margin over equity, bps: liquidatable at 10000 and above
      with a position; null when equity is not positive. */
  marginRatioBps: integer.nullable(),
  liquidatable: z.boolean().nullable(),
  /** Flat everywhere with a negative balance: the next liquidation writes
      it off. Null, like hasPosition, while a link is not indexed. */
  bankruptFlat: z.boolean().nullable(),
  hasPosition: z.boolean().nullable(),
});
/* Markets that share one quote vault: the groups an account can cross-margin. */
export const vaultGroupSchema = z.object({
  vault: address,
  quoteMint: address,
  markets: z.array(
    z.object({ address, symbol: z.string(), crossUpnlHaircutBps: z.number().int() }),
  ),
});
export const ownerSchema = pageSchema(portfolioEntrySchema).extend({
  /** The owner's margin accounts valued across all their linked markets,
      whatever market the page is filtered to. */
  marginAccounts: z.array(crossAccountSchema),
  /** More margin accounts exist than marginAccounts lists; /margin pages them all. */
  marginAccountsTruncated: z.boolean(),
  collateralAccounts: z.array(tokenSchema),
  selectedOrders: z.array(orderSchema),
  ordersTruncated: z.boolean(),
  walletCoverage: z.literal("unknown"),
  completePortfolio: z.literal(false),
  /** Seat collateral summed per quote mint. */
  totalsByMint: z.array(
    z.object({
      quoteMint: address,
      collateralAtoms: integer,
    }),
  ),
});
export const bootstrapSchema = z.object({
  catalog: z.array(marketSchema),
  snapshot: snapshotSchema.nullable(),
  trades: z.array(eventSchema),
  candles: z.array(candleSchema),
  coverage: coverageSchema,
});
export const historySchema = pageSchema(eventSchema).extend({
  coverage: coverageSchema,
});
export const fundingHistorySchema = pageSchema(fundingRoundSchema).extend({
  coverage: coverageSchema,
});
export const candlesSchema = z.object({
  items: z.array(candleSchema),
  coverage: coverageSchema,
  reason: z.string().optional(),
});
export const riskSchema = pageSchema(z.object({ seat: seatSchema, valuation: valuationSchema })).extend({
  complete: z.boolean(),
  revision,
});
export const transactionSchema = z.object({
  signature: z.string(),
  chain: z.literal("unknown"),
  slot: uint.nullable(),
  components: z.record(z.string(), z.enum(["unknown", "pending", "indexed"])),
  indexedAtSeq: revision.nullable(),
  failureCode: z.string().nullable(),
  /** Its indexed events in execution order (at most 256). */
  events: z.array(eventSchema).max(256),
});
export type OwnerSnapshot = z.infer<typeof ownerSchema>;
export type Bootstrap = z.infer<typeof bootstrapSchema>;
export type HistoryPage = z.infer<typeof historySchema>;
export type MarginAccount = z.infer<typeof marginAccountSchema>;
export type CrossLink = z.infer<typeof crossLinkSchema>;
export type CrossAccount = z.infer<typeof crossAccountSchema>;
export type VaultGroup = z.infer<typeof vaultGroupSchema>;
