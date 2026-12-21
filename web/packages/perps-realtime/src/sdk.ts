import type { PerpMarket, PerpSeatEntry } from "@thru/programs/perp";
import type { Market, Seat } from "./schemas";
import { sdkFunding } from "./funding";
import { sdkRisk } from "./risk";
import { sdkFees, sdkSeatFees } from "./fees";

/* Compact DTOs back into the SDK's margin inputs (no arena data), shared by
   the projector and the app so both run the same margin kernel. */

export function sdkMarket(m: Market): PerpMarket {
  return {
    statusFlags: m.statusFlags,
    exchangeStatusFlags: m.exchangeStatusFlags,
    lotSize: BigInt(m.lotSize),
    tickSize: BigInt(m.tickSize),
    nextOrderId: BigInt(m.nextOrderId),
    priceCap: BigInt(m.priceCap),
    maxPositionLots: BigInt(m.maxPositionLots),
    openInterestLots: BigInt(m.openInterestLots),
    badDebt: BigInt(m.badDebt),
    orderArena: m.orderArena,
    bidsCbook: m.bidsCbook,
    asksCbook: m.asksCbook,
    quoteVault: m.quoteVault,
    marketAuthority: m.marketAuthority,
    oracleFeed: m.oracleFeed,
    markNum: BigInt(m.markNum),
    markDen: BigInt(m.markDen),
    initialMarginBps: m.initialMarginBps,
    maintenanceMarginBps: m.maintenanceMarginBps,
    liquidationFeeBps: m.liquidationFeeBps,
    oracleExponent: m.oracleExponent,
    maxMarkAgeNs: BigInt(m.maxMarkAgeNs),
    markSource: m.markSource,
    funding: sdkFunding(m.funding),
    crossUpnlHaircutBps: m.crossUpnlHaircutBps,
    /* Seats settle against their side's index (funding index plus the
       side's loss offset): without the risk state every settlement would
       miss the loss charges. */
    risk: sdkRisk(m.risk),
    /* Fee rates: a taker's capacity and fee quotes read them. */
    fees: sdkFees(m.fees),
    mmRampFromBps: m.mmRampFromBps,
    mmRampStartNs: BigInt(m.mmRampStartNs),
    mmRampEndNs: BigInt(m.mmRampEndNs),
    configFlags: m.configFlags,
    maxOpenInterestLots: BigInt(m.maxOpenInterestLots),
    positionBoundLots: BigInt(m.positionBoundLots),
    fundingRoundNs: BigInt(m.fundingRoundNs),
    fundingSampleNs: BigInt(m.fundingSampleNs),
    oracleCooldownUntilNs: BigInt(m.oracleCooldownUntilNs),
    pendingAuthority: m.pendingAuthority,
    pendingAuthorityProposer: m.pendingAuthorityProposer,
    seatBond: BigInt(m.seatBond),
    seatBondBalance: BigInt(m.seatBondBalance),
    maxOrdersPerSeat: m.maxOrdersPerSeat,
    fundingForfeit: BigInt(m.fundingForfeit),
  };
}

export function sdkSeat(s: Seat): PerpSeatEntry {
  return {
    seatIndex: s.seatIndex,
    seatAuthority: s.authority,
    quantityQuote: BigInt(s.collateralAtoms),
    cross: s.cross,
    longLots: BigInt(s.longLots),
    shortLots: BigInt(s.shortLots),
    openBidLots: BigInt(s.openBidLots),
    openAskLots: BigInt(s.openAskLots),
    entryNotional: BigInt(s.entryNotionalAtoms),
    openBidNotional: BigInt(s.openBidNotionalAtoms),
    openAskNotional: BigInt(s.openAskNotionalAtoms),
    headOrderEntryIndex: s.headOrderEntryIndex,
    ...(s.fundingSnapshot !== null ? { fundingSnapshot: BigInt(s.fundingSnapshot) } : {}),
    ...(s.fundingCarry !== null ? { fundingCarry: s.fundingCarry } : {}),
    ...sdkSeatFees(s),
    openOrders: s.openOrders,
    ...(s.bonded ? { bonded: true } : {}),
  };
}
