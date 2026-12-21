import { PERP_STATUS_FLAG_WITHDRAWALS_FROZEN, type PerpMarket, type PerpMarketRisk } from "@thru/programs/perp";
import type { MarketRisk } from "./schemas";

/* The loss waterfall's market state as the indexer publishes it: a
   deficit is covered by fees, then insurance within its epoch budget, then a capped per-lot
   charge on the open positions of the charged side, carried by the side
   loss offsets; what is left stays in badDebt and freezes withdrawals. */

/** The market's risk state. */
export function riskView(risk: PerpMarketRisk): MarketRisk {
  return {
    socializeCapBps: risk.socializeCapBps,
    ifEpochBudgetBps: risk.ifEpochBudgetBps,
    bankruptLiqRewardBps: risk.bankruptLiqRewardBps,
    feeBalance: String(risk.feeBalance),
    insuranceBalance: String(risk.insuranceBalance),
    epochId: risk.epochId,
    epochIfDrawn: String(risk.epochIfDrawn),
    epochSocTicks: String(risk.epochSocTicks),
    badDebtBoth: String(risk.badDebtBoth),
    lossOffsetLong: String(risk.lossOffsetLong),
    lossOffsetShort: String(risk.lossOffsetShort),
    ifLiqCapBps: risk.ifLiqCapBps,
  };
}

/** Back to the SDK's risk state (sdkMarket). */
export function sdkRisk(r: MarketRisk): PerpMarketRisk {
  return {
    socializeCapBps: r.socializeCapBps,
    ifEpochBudgetBps: r.ifEpochBudgetBps,
    bankruptLiqRewardBps: r.bankruptLiqRewardBps,
    feeBalance: BigInt(r.feeBalance),
    insuranceBalance: BigInt(r.insuranceBalance),
    epochId: r.epochId,
    epochIfDrawn: BigInt(r.epochIfDrawn),
    epochSocTicks: BigInt(r.epochSocTicks),
    badDebtBoth: BigInt(r.badDebtBoth),
    lossOffsetLong: BigInt(r.lossOffsetLong),
    lossOffsetShort: BigInt(r.lossOffsetShort),
    ifLiqCapBps: r.ifLiqCapBps,
  };
}

/** The flag the program adds to a market's status while it owes:
    outstanding bad debt freezes withdrawals (market_frozen). */
export function withdrawalsFrozenByDebt(m: Pick<PerpMarket, "badDebt">): number {
  return m.badDebt !== 0n ? PERP_STATUS_FLAG_WITHDRAWALS_FROZEN : 0;
}
