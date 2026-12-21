import type { PerpBuilderApproval, PerpMarketFees, PerpOrderBuilder, PerpSeatEntry } from "@thru/programs/perp";
import type { BuilderApproval, MarketFees, OrderBuilder, Seat } from "./schemas";

/* Trading fees and builder codes as the indexer publishes them: rates
   are ppm of filled notional; a taker
   pays the taker fee and its record's builder fee, a maker pays the signed
   maker fee (< 0 a rebate out of the taker fee) and its order's builder
   when its seat approves that builder.  Every rate 0 charges nothing. */

/** The market's fee rates. */
export function feesView(fees: PerpMarketFees): MarketFees {
  return {
    takerFeePpm: fees.takerFeePpm,
    makerFeePpm: fees.makerFeePpm,
    builderFeeCapPpm: fees.builderFeeCapPpm,
    feeInsuranceSharePpm: fees.feeInsuranceSharePpm,
    liqInsuranceSharePpm: fees.liqInsuranceSharePpm,
    pendingTakerFeePpm: fees.pendingTakerFeePpm,
    pendingBuilderFeeCapPpm: fees.pendingBuilderFeeCapPpm,
    pendingActivationNs: String(fees.pendingActivationNs),
    pendingMakerFeePpm: fees.pendingMakerFeePpm,
    pendingMaker: fees.pendingMaker,
    platformBound: fees.platformBound,
    platformFeeBalance: String(fees.platformFeeBalance),
  };
}

/** Back to the SDK's fee rates (sdkMarket). */
export function sdkFees(f: MarketFees): PerpMarketFees {
  return { ...f, pendingActivationNs: BigInt(f.pendingActivationNs), platformFeeBalance: BigInt(f.platformFeeBalance) };
}

/** A seat's builder approval; null when it approves none. */
export function builderApprovalView(approval: PerpBuilderApproval | undefined): BuilderApproval | null {
  return approval ? { builderSeatIndex: approval.builderSeatIndex, maxFeePpm: approval.maxFeePpm } : null;
}

/** A resting order's builder code; null when it carries none. */
export function orderBuilderView(builder: PerpOrderBuilder | undefined): OrderBuilder | null {
  return builder ? { builderSeatIndex: builder.builderSeatIndex, feePpm: builder.feePpm } : null;
}

/** Back to the SDK seat's fee fields (sdkSeat): set only when present. */
export function sdkSeatFees(s: Partial<Pick<Seat, "feeReceiver" | "builderApproval">>): Pick<PerpSeatEntry, "feeReceiver" | "builderApproval"> {
  return {
    ...(s.feeReceiver ? { feeReceiver: true } : {}),
    ...(s.builderApproval ? { builderApproval: { ...s.builderApproval } } : {}),
  };
}
