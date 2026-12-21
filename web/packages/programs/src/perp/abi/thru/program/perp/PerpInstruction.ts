/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
  __TnVariantSelectorResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCreateVariantSelector,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnMaybeCallBuilder,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnTagEquals,
  __tnToBigInt,
  __tnU64,
  __tnU64Op,
  __tnValidateIrTree,
} from "./types.runtime";
import {
  CreateOrderEntryInstruction,
} from "./CreateOrderEntryInstruction";
import {
  ExchangeConfigSetInstruction,
} from "./ExchangeConfigSetInstruction";
import {
  ExchangeInitializeInstruction,
} from "./ExchangeInitializeInstruction";
import {
  ExchangeRecoverAdminInstruction,
} from "./ExchangeRecoverAdminInstruction";
import {
  ExchangeSetAdminInstruction,
} from "./ExchangeSetAdminInstruction";
import {
  ExchangeSetStatusInstruction,
} from "./ExchangeSetStatusInstruction";
import {
  FeeClaimInstruction,
} from "./FeeClaimInstruction";
import {
  FundingUpdateInstruction,
} from "./FundingUpdateInstruction";
import {
  GraduationAnnounceInstruction,
} from "./GraduationAnnounceInstruction";
import {
  GraduationCrankInstruction,
} from "./GraduationCrankInstruction";
import {
  InsuranceDepositInstruction,
} from "./InsuranceDepositInstruction";
import {
  LiquidateInstruction,
} from "./LiquidateInstruction";
import {
  MarginAccountCreateInstruction,
} from "./MarginAccountCreateInstruction";
import {
  MarginLinkInstruction,
} from "./MarginLinkInstruction";
import {
  MarginRecordInstruction,
} from "./MarginRecordInstruction";
import {
  MarginTransferInstruction,
} from "./MarginTransferInstruction";
import {
  MarkCrankInstruction,
} from "./MarkCrankInstruction";
import {
  MarkTightenInstruction,
} from "./MarkTightenInstruction";
import {
  MarketAuthorityAcceptInstruction,
} from "./MarketAuthorityAcceptInstruction";
import {
  MarketConfigApplyInstruction,
} from "./MarketConfigApplyInstruction";
import {
  MarketConfigCancelInstruction,
} from "./MarketConfigCancelInstruction";
import {
  MarketCreateInstruction,
} from "./MarketCreateInstruction";
import {
  MarketRecordInstruction,
} from "./MarketRecordInstruction";
import {
  MarketSetExchangeStatusInstruction,
} from "./MarketSetExchangeStatusInstruction";
import {
  MarketSetFeesInstruction,
} from "./MarketSetFeesInstruction";
import {
  MarketSetStatusInstruction,
} from "./MarketSetStatusInstruction";
import {
  MarketSetVaultInstruction,
} from "./MarketSetVaultInstruction";
import {
  ModifyOrderEntryInstruction,
} from "./ModifyOrderEntryInstruction";
import {
  PlatformAdminAcceptInstruction,
} from "./PlatformAdminAcceptInstruction";
import {
  PlatformAdminProposeInstruction,
} from "./PlatformAdminProposeInstruction";
import {
  PlatformBoundsSetInstruction,
} from "./PlatformBoundsSetInstruction";
import {
  PlatformConfigActivateInstruction,
} from "./PlatformConfigActivateInstruction";
import {
  PlatformFeeClaimInstruction,
} from "./PlatformFeeClaimInstruction";
import {
  PlatformMarketBindInstruction,
} from "./PlatformMarketBindInstruction";
import {
  ResolveBadDebtInstruction,
} from "./ResolveBadDebtInstruction";
import {
  SeatCloseInstruction,
} from "./SeatCloseInstruction";
import {
  SeatCreateInstruction,
} from "./SeatCreateInstruction";
import {
  SeatSetBuilderApprovalInstruction,
} from "./SeatSetBuilderApprovalInstruction";
import {
  SeatSetFeeReceiverInstruction,
} from "./SeatSetFeeReceiverInstruction";
import {
  SettleFundingInstruction,
} from "./SettleFundingInstruction";
import {
  SettleSeatInstruction,
} from "./SettleSeatInstruction";
import {
  TokenTransferInstruction,
} from "./TokenTransferInstruction";
import {
  MarkInitInstruction,
} from "./MarkInitInstruction";
import {
  MarketAuthorityProposeInstruction,
} from "./MarketAuthorityProposeInstruction";
import {
  MarketConfigProposeInstruction,
} from "./MarketConfigProposeInstruction";
import {
  MarketSeedInstruction,
} from "./MarketSeedInstruction";
import {
  PlatformConfigInitInstruction,
} from "./PlatformConfigInitInstruction";
import {
  PlatformConfigSetInstruction,
} from "./PlatformConfigSetInstruction";

/* ----- TYPE DEFINITION FOR PerpInstruction ----- */

const __tn_ir_PerpInstruction = {
  typeName: "PerpInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class PerpInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): PerpInstruction_payload_Inner {
    return new PerpInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["discriminant"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 0)) descriptor = { name: "market_record", tag: 0, payloadSize: 31 };
      if (__tnTagEquals(tag, 1)) descriptor = { name: "seat_create", tag: 1, payloadSize: 7 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "token_deposit", tag: 2, payloadSize: 23 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "token_withdraw", tag: 3, payloadSize: 23 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "create_order_entry", tag: 4, payloadSize: null };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "modify_order_entry", tag: 5, payloadSize: null };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "market_set_status", tag: 8, payloadSize: 7 };
      if (__tnTagEquals(tag, 9)) descriptor = { name: "market_create", tag: 9, payloadSize: null };
      if (__tnTagEquals(tag, 11)) descriptor = { name: "exchange_initialize", tag: 11, payloadSize: null };
      if (__tnTagEquals(tag, 12)) descriptor = { name: "exchange_set_status", tag: 12, payloadSize: 7 };
      if (__tnTagEquals(tag, 13)) descriptor = { name: "exchange_set_admin", tag: 13, payloadSize: 7 };
      if (__tnTagEquals(tag, 14)) descriptor = { name: "exchange_recover_admin", tag: 14, payloadSize: 15 };
      if (__tnTagEquals(tag, 15)) descriptor = { name: "market_set_exchange_status", tag: 15, payloadSize: 7 };
      if (__tnTagEquals(tag, 16)) descriptor = { name: "liquidate", tag: 16, payloadSize: 7 };
      if (__tnTagEquals(tag, 18)) descriptor = { name: "funding_update", tag: 18, payloadSize: 7 };
      if (__tnTagEquals(tag, 20)) descriptor = { name: "settle_funding", tag: 20, payloadSize: 7 };
      if (__tnTagEquals(tag, 21)) descriptor = { name: "margin_account_create", tag: 21, payloadSize: null };
      if (__tnTagEquals(tag, 22)) descriptor = { name: "margin_record", tag: 22, payloadSize: null };
      if (__tnTagEquals(tag, 23)) descriptor = { name: "margin_link", tag: 23, payloadSize: 7 };
      if (__tnTagEquals(tag, 24)) descriptor = { name: "margin_unlink", tag: 24, payloadSize: 7 };
      if (__tnTagEquals(tag, 25)) descriptor = { name: "margin_transfer", tag: 25, payloadSize: 15 };
      if (__tnTagEquals(tag, 26)) descriptor = { name: "market_set_vault", tag: 26, payloadSize: 7 };
      if (__tnTagEquals(tag, 29)) descriptor = { name: "fee_claim", tag: 29, payloadSize: 15 };
      if (__tnTagEquals(tag, 30)) descriptor = { name: "insurance_deposit", tag: 30, payloadSize: 15 };
      if (__tnTagEquals(tag, 31)) descriptor = { name: "seat_set_fee_receiver", tag: 31, payloadSize: 7 };
      if (__tnTagEquals(tag, 32)) descriptor = { name: "seat_set_builder_approval", tag: 32, payloadSize: 7 };
      if (__tnTagEquals(tag, 33)) descriptor = { name: "resolve_bad_debt", tag: 33, payloadSize: 7 };
      if (__tnTagEquals(tag, 35)) descriptor = { name: "platform_config_init", tag: 35, payloadSize: null };
      if (__tnTagEquals(tag, 36)) descriptor = { name: "platform_config_set", tag: 36, payloadSize: 39 };
      if (__tnTagEquals(tag, 37)) descriptor = { name: "platform_config_activate", tag: 37, payloadSize: 7 };
      if (__tnTagEquals(tag, 38)) descriptor = { name: "platform_admin_propose", tag: 38, payloadSize: 7 };
      if (__tnTagEquals(tag, 39)) descriptor = { name: "platform_admin_accept", tag: 39, payloadSize: 7 };
      if (__tnTagEquals(tag, 40)) descriptor = { name: "platform_fee_claim", tag: 40, payloadSize: 15 };
      if (__tnTagEquals(tag, 41)) descriptor = { name: "platform_market_bind", tag: 41, payloadSize: 7 };
      if (__tnTagEquals(tag, 42)) descriptor = { name: "market_set_fees", tag: 42, payloadSize: 23 };
      if (__tnTagEquals(tag, 44)) descriptor = { name: "mark_init", tag: 44, payloadSize: null };
      if (__tnTagEquals(tag, 45)) descriptor = { name: "mark_crank", tag: 45, payloadSize: 7 };
      if (__tnTagEquals(tag, 46)) descriptor = { name: "graduation_announce", tag: 46, payloadSize: 31 };
      if (__tnTagEquals(tag, 47)) descriptor = { name: "graduation_crank", tag: 47, payloadSize: 7 };
      if (__tnTagEquals(tag, 48)) descriptor = { name: "settle_seat", tag: 48, payloadSize: 7 };
      if (__tnTagEquals(tag, 49)) descriptor = { name: "mark_tighten", tag: 49, payloadSize: 47 };
      if (__tnTagEquals(tag, 50)) descriptor = { name: "market_seed", tag: 50, payloadSize: 55 };
      if (__tnTagEquals(tag, 51)) descriptor = { name: "market_config_propose", tag: 51, payloadSize: null };
      if (__tnTagEquals(tag, 52)) descriptor = { name: "market_config_apply", tag: 52, payloadSize: 7 };
      if (__tnTagEquals(tag, 53)) descriptor = { name: "market_config_cancel", tag: 53, payloadSize: 7 };
      if (__tnTagEquals(tag, 54)) descriptor = { name: "exchange_config_set", tag: 54, payloadSize: 23 };
      if (__tnTagEquals(tag, 55)) descriptor = { name: "platform_bounds_set", tag: 55, payloadSize: 23 };
      if (__tnTagEquals(tag, 56)) descriptor = { name: "market_authority_propose", tag: 56, payloadSize: 39 };
      if (__tnTagEquals(tag, 57)) descriptor = { name: "market_authority_accept", tag: 57, payloadSize: 7 };
      if (__tnTagEquals(tag, 58)) descriptor = { name: "seat_close", tag: 58, payloadSize: 7 };
    }
    return new PerpInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asMarketRecord(): MarketRecordInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return MarketRecordInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatCreate(): SeatCreateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return SeatCreateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenDeposit(): TokenTransferInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return TokenTransferInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenWithdraw(): TokenTransferInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return TokenTransferInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateOrderEntry(): CreateOrderEntryInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return CreateOrderEntryInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asModifyOrderEntry(): ModifyOrderEntryInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return ModifyOrderEntryInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSetStatus(): MarketSetStatusInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return MarketSetStatusInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketCreate(): MarketCreateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 9)) return null;
    return MarketCreateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeInitialize(): ExchangeInitializeInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 11)) return null;
    return ExchangeInitializeInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeSetStatus(): ExchangeSetStatusInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 12)) return null;
    return ExchangeSetStatusInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeSetAdmin(): ExchangeSetAdminInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 13)) return null;
    return ExchangeSetAdminInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeRecoverAdmin(): ExchangeRecoverAdminInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 14)) return null;
    return ExchangeRecoverAdminInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSetExchangeStatus(): MarketSetExchangeStatusInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 15)) return null;
    return MarketSetExchangeStatusInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asLiquidate(): LiquidateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 16)) return null;
    return LiquidateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFundingUpdate(): FundingUpdateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18)) return null;
    return FundingUpdateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSettleFunding(): SettleFundingInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 20)) return null;
    return SettleFundingInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginAccountCreate(): MarginAccountCreateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 21)) return null;
    return MarginAccountCreateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginRecord(): MarginRecordInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 22)) return null;
    return MarginRecordInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginLink(): MarginLinkInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 23)) return null;
    return MarginLinkInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginUnlink(): MarginLinkInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 24)) return null;
    return MarginLinkInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginTransfer(): MarginTransferInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 25)) return null;
    return MarginTransferInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSetVault(): MarketSetVaultInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 26)) return null;
    return MarketSetVaultInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeeClaim(): FeeClaimInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 29)) return null;
    return FeeClaimInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInsuranceDeposit(): InsuranceDepositInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 30)) return null;
    return InsuranceDepositInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatSetFeeReceiver(): SeatSetFeeReceiverInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 31)) return null;
    return SeatSetFeeReceiverInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatSetBuilderApproval(): SeatSetBuilderApprovalInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 32)) return null;
    return SeatSetBuilderApprovalInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asResolveBadDebt(): ResolveBadDebtInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 33)) return null;
    return ResolveBadDebtInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformConfigInit(): PlatformConfigInitInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 35)) return null;
    return PlatformConfigInitInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformConfigSet(): PlatformConfigSetInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 36)) return null;
    return PlatformConfigSetInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformConfigActivate(): PlatformConfigActivateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 37)) return null;
    return PlatformConfigActivateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformAdminPropose(): PlatformAdminProposeInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 38)) return null;
    return PlatformAdminProposeInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformAdminAccept(): PlatformAdminAcceptInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 39)) return null;
    return PlatformAdminAcceptInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformFeeClaim(): PlatformFeeClaimInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 40)) return null;
    return PlatformFeeClaimInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformMarketBind(): PlatformMarketBindInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 41)) return null;
    return PlatformMarketBindInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSetFees(): MarketSetFeesInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 42)) return null;
    return MarketSetFeesInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkInit(): MarkInitInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 44)) return null;
    return MarkInitInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkCrank(): MarkCrankInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 45)) return null;
    return MarkCrankInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asGraduationAnnounce(): GraduationAnnounceInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 46)) return null;
    return GraduationAnnounceInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asGraduationCrank(): GraduationCrankInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 47)) return null;
    return GraduationCrankInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSettleSeat(): SettleSeatInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 48)) return null;
    return SettleSeatInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkTighten(): MarkTightenInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 49)) return null;
    return MarkTightenInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSeed(): MarketSeedInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 50)) return null;
    return MarketSeedInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketConfigPropose(): MarketConfigProposeInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 51)) return null;
    return MarketConfigProposeInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketConfigApply(): MarketConfigApplyInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 52)) return null;
    return MarketConfigApplyInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketConfigCancel(): MarketConfigCancelInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 53)) return null;
    return MarketConfigCancelInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeConfigSet(): ExchangeConfigSetInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 54)) return null;
    return ExchangeConfigSetInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformBoundsSet(): PlatformBoundsSetInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 55)) return null;
    return PlatformBoundsSetInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketAuthorityPropose(): MarketAuthorityProposeInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 56)) return null;
    return MarketAuthorityProposeInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketAuthorityAccept(): MarketAuthorityAcceptInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 57)) return null;
    return MarketAuthorityAcceptInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatClose(): SeatCloseInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 58)) return null;
    return SeatCloseInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class PerpInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: PerpInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: PerpInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = PerpInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("PerpInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: PerpInstruction.Params, fieldContext?: Record<string, number | bigint> }): PerpInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PerpInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = PerpInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("PerpInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new PerpInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): PerpInstruction.Params {
    return this.__tnParams;
  }

  static builder(): PerpInstructionBuilder {
    return new PerpInstructionBuilder();
  }

  static fromBuilder(builder: PerpInstructionBuilder): PerpInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return PerpInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "market_record",
      tag: 0,
      payloadSize: 31,
      payloadType: "PerpInstruction::payload::market_record",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketRecordInstruction),
    },
    {
      name: "seat_create",
      tag: 1,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::seat_create",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SeatCreateInstruction),
    },
    {
      name: "token_deposit",
      tag: 2,
      payloadSize: 23,
      payloadType: "PerpInstruction::payload::token_deposit",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TokenTransferInstruction),
    },
    {
      name: "token_withdraw",
      tag: 3,
      payloadSize: 23,
      payloadType: "PerpInstruction::payload::token_withdraw",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TokenTransferInstruction),
    },
    {
      name: "create_order_entry",
      tag: 4,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::create_order_entry",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateOrderEntryInstruction),
    },
    {
      name: "modify_order_entry",
      tag: 5,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::modify_order_entry",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ModifyOrderEntryInstruction),
    },
    {
      name: "market_set_status",
      tag: 8,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::market_set_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSetStatusInstruction),
    },
    {
      name: "market_create",
      tag: 9,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::market_create",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketCreateInstruction),
    },
    {
      name: "exchange_initialize",
      tag: 11,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::exchange_initialize",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeInitializeInstruction),
    },
    {
      name: "exchange_set_status",
      tag: 12,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::exchange_set_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeSetStatusInstruction),
    },
    {
      name: "exchange_set_admin",
      tag: 13,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::exchange_set_admin",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeSetAdminInstruction),
    },
    {
      name: "exchange_recover_admin",
      tag: 14,
      payloadSize: 15,
      payloadType: "PerpInstruction::payload::exchange_recover_admin",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeRecoverAdminInstruction),
    },
    {
      name: "market_set_exchange_status",
      tag: 15,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::market_set_exchange_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSetExchangeStatusInstruction),
    },
    {
      name: "liquidate",
      tag: 16,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::liquidate",
      createPayloadBuilder: () => __tnMaybeCallBuilder(LiquidateInstruction),
    },
    {
      name: "funding_update",
      tag: 18,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::funding_update",
      createPayloadBuilder: () => __tnMaybeCallBuilder(FundingUpdateInstruction),
    },
    {
      name: "settle_funding",
      tag: 20,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::settle_funding",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SettleFundingInstruction),
    },
    {
      name: "margin_account_create",
      tag: 21,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::margin_account_create",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarginAccountCreateInstruction),
    },
    {
      name: "margin_record",
      tag: 22,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::margin_record",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_link",
      tag: 23,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::margin_link",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarginLinkInstruction),
    },
    {
      name: "margin_unlink",
      tag: 24,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::margin_unlink",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarginLinkInstruction),
    },
    {
      name: "margin_transfer",
      tag: 25,
      payloadSize: 15,
      payloadType: "PerpInstruction::payload::margin_transfer",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarginTransferInstruction),
    },
    {
      name: "market_set_vault",
      tag: 26,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::market_set_vault",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSetVaultInstruction),
    },
    {
      name: "fee_claim",
      tag: 29,
      payloadSize: 15,
      payloadType: "PerpInstruction::payload::fee_claim",
      createPayloadBuilder: () => __tnMaybeCallBuilder(FeeClaimInstruction),
    },
    {
      name: "insurance_deposit",
      tag: 30,
      payloadSize: 15,
      payloadType: "PerpInstruction::payload::insurance_deposit",
      createPayloadBuilder: () => __tnMaybeCallBuilder(InsuranceDepositInstruction),
    },
    {
      name: "seat_set_fee_receiver",
      tag: 31,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::seat_set_fee_receiver",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SeatSetFeeReceiverInstruction),
    },
    {
      name: "seat_set_builder_approval",
      tag: 32,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::seat_set_builder_approval",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SeatSetBuilderApprovalInstruction),
    },
    {
      name: "resolve_bad_debt",
      tag: 33,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::resolve_bad_debt",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ResolveBadDebtInstruction),
    },
    {
      name: "platform_config_init",
      tag: 35,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::platform_config_init",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformConfigInitInstruction),
    },
    {
      name: "platform_config_set",
      tag: 36,
      payloadSize: 39,
      payloadType: "PerpInstruction::payload::platform_config_set",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformConfigSetInstruction),
    },
    {
      name: "platform_config_activate",
      tag: 37,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::platform_config_activate",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformConfigActivateInstruction),
    },
    {
      name: "platform_admin_propose",
      tag: 38,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::platform_admin_propose",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformAdminProposeInstruction),
    },
    {
      name: "platform_admin_accept",
      tag: 39,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::platform_admin_accept",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformAdminAcceptInstruction),
    },
    {
      name: "platform_fee_claim",
      tag: 40,
      payloadSize: 15,
      payloadType: "PerpInstruction::payload::platform_fee_claim",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformFeeClaimInstruction),
    },
    {
      name: "platform_market_bind",
      tag: 41,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::platform_market_bind",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformMarketBindInstruction),
    },
    {
      name: "market_set_fees",
      tag: 42,
      payloadSize: 23,
      payloadType: "PerpInstruction::payload::market_set_fees",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSetFeesInstruction),
    },
    {
      name: "mark_init",
      tag: 44,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::mark_init",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarkInitInstruction),
    },
    {
      name: "mark_crank",
      tag: 45,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::mark_crank",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarkCrankInstruction),
    },
    {
      name: "graduation_announce",
      tag: 46,
      payloadSize: 31,
      payloadType: "PerpInstruction::payload::graduation_announce",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GraduationAnnounceInstruction),
    },
    {
      name: "graduation_crank",
      tag: 47,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::graduation_crank",
      createPayloadBuilder: () => __tnMaybeCallBuilder(GraduationCrankInstruction),
    },
    {
      name: "settle_seat",
      tag: 48,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::settle_seat",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SettleSeatInstruction),
    },
    {
      name: "mark_tighten",
      tag: 49,
      payloadSize: 47,
      payloadType: "PerpInstruction::payload::mark_tighten",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarkTightenInstruction),
    },
    {
      name: "market_seed",
      tag: 50,
      payloadSize: 55,
      payloadType: "PerpInstruction::payload::market_seed",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSeedInstruction),
    },
    {
      name: "market_config_propose",
      tag: 51,
      payloadSize: null,
      payloadType: "PerpInstruction::payload::market_config_propose",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketConfigProposeInstruction),
    },
    {
      name: "market_config_apply",
      tag: 52,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::market_config_apply",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketConfigApplyInstruction),
    },
    {
      name: "market_config_cancel",
      tag: 53,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::market_config_cancel",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketConfigCancelInstruction),
    },
    {
      name: "exchange_config_set",
      tag: 54,
      payloadSize: 23,
      payloadType: "PerpInstruction::payload::exchange_config_set",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeConfigSetInstruction),
    },
    {
      name: "platform_bounds_set",
      tag: 55,
      payloadSize: 23,
      payloadType: "PerpInstruction::payload::platform_bounds_set",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformBoundsSetInstruction),
    },
    {
      name: "market_authority_propose",
      tag: 56,
      payloadSize: 39,
      payloadType: "PerpInstruction::payload::market_authority_propose",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketAuthorityProposeInstruction),
    },
    {
      name: "market_authority_accept",
      tag: 57,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::market_authority_accept",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketAuthorityAcceptInstruction),
    },
    {
      name: "seat_close",
      tag: 58,
      payloadSize: 7,
      payloadType: "PerpInstruction::payload::seat_close",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SeatCloseInstruction),
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_payload_payload_size: bigint | null = null;
    let __tnFieldValue_discriminant: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_discriminant = view.getUint8(__tnCursorMutable);
    __tnFieldValue_discriminant = __tnRead_discriminant;
    __tnCursorMutable += 1;
    const __tnEnumTagValue_payload = __tnFieldValue_discriminant;
    if (__tnEnumTagValue_payload === null) return null;
    let __tnEnumSize_payload = 0;
    switch (__tnToBigInt(__tnEnumTagValue_payload)) {
      case 0n: break;
      case 1n: break;
      case 2n: break;
      case 3n: break;
      case 4n: break;
      case 5n: break;
      case 8n: break;
      case 9n: break;
      case 11n: break;
      case 12n: break;
      case 13n: break;
      case 14n: break;
      case 15n: break;
      case 16n: break;
      case 18n: break;
      case 20n: break;
      case 21n: break;
      case 22n: break;
      case 23n: break;
      case 24n: break;
      case 25n: break;
      case 26n: break;
      case 29n: break;
      case 30n: break;
      case 31n: break;
      case 32n: break;
      case 33n: break;
      case 35n: break;
      case 36n: break;
      case 37n: break;
      case 38n: break;
      case 39n: break;
      case 40n: break;
      case 41n: break;
      case 42n: break;
      case 44n: break;
      case 45n: break;
      case 46n: break;
      case 47n: break;
      case 48n: break;
      case 49n: break;
      case 50n: break;
      case 51n: break;
      case 52n: break;
      case 53n: break;
      case 54n: break;
      case 55n: break;
      case 56n: break;
      case 57n: break;
      case 58n: break;
      default: return null;
    }
    if (__tnCursorMutable > __tnLength) return null;
    __tnEnumSize_payload = __tnLength - __tnCursorMutable;
    __tnCursorMutable = __tnLength;
    __tnParamSeq_payload_payload_size = __tnToBigInt(__tnEnumSize_payload);
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_payload_payload_size === null) return null;
    params["payload_payload_size"] = __tnParamSeq_payload_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: PerpInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_discriminant = __tnToBigInt(view.getUint8(0));
    const __tnLayout = PerpInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = PerpInstruction.Params.fromValues({
      payload_discriminant: __tnParam_payload_discriminant,
      payload_payload_size: __tnParamSeq_payload_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_discriminant(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_discriminant(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get discriminant(): number {
    return this.get_discriminant();
  }

  set discriminant(value: number) {
    this.set_discriminant(value);
  }

  payloadVariant(): typeof PerpInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_discriminant();
    return PerpInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): PerpInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("PerpInstruction: unknown payload variant");
    const offset = PerpInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("PerpInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return PerpInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PerpInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PerpInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_discriminant: number | bigint, payload_payload_size: number | bigint): bigint {
    const params = PerpInstruction.Params.fromValues({
      payload_discriminant: payload_discriminant,
      payload_payload_size: payload_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: PerpInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.discriminant"] = params.payload_discriminant;
    record["payload.payload_size"] = params.payload_payload_size;
    return record;
  }

  static footprintIrFromParams(params: PerpInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: PerpInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PerpInstruction');
    return __tnBigIntToNumber(irResult, 'PerpInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): number {
    const params = PerpInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: PerpInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: PerpInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: PerpInstruction.Params } {
    if (!buffer || buffer.length === undefined) {
      return { ok: false, code: "tn.invalid_buffer" };
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      params = extracted.params;
    } else {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      const supplied = params as unknown as Record<string, bigint>;
      for (const [key, value] of Object.entries(extracted.params as unknown as Record<string, bigint>)) {
        if (supplied[key] === undefined || __tnToBigInt(supplied[key]) !== __tnToBigInt(value)) return { ok: false, code: "tn.param_mismatch" };
      }
    }
    const __tnParamsRec = this.__tnPackParams(params);
    const irResult = this.__tnValidateInternal(buffer, __tnParamsRec);
    if (!irResult.ok) {
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PerpInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PerpInstruction::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 1 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 0n: t3 = 31; break;
  case 1n: t3 = 7; break;
  case 2n: t3 = 23; break;
  case 3n: t3 = 23; break;
  case 4n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s4 = c;
if (c + 1 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av7 = v; const ao8 = c;
if (c + 5 > b.length) return null; c += 5;
if (c + 8 > b.length) return null; const x9 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x10 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x11 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
const n12 = __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x5, 6n), 1n), 16n); if (n12 === null || n12 < 0n) return null;
if (BigInt(c) + n12 * 1n > BigInt(b.length)) return null; c += Number(n12 * 1n);
void s4;
return c; })(b.subarray(c)); break;
  case 5n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s13 = c;
if (c + 1 > b.length) return null; const x14 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x15 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x16 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 4 > b.length) return null; const x17 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x18 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x19 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
const n20 = __tnU64Op("add", __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x14, 1n), 1n), 16n), __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x14, 2n), 1n), 8n)); if (n20 === null || n20 < 0n) return null;
if (BigInt(c) + n20 * 1n > BigInt(b.length)) return null; c += Number(n20 * 1n);
void s13;
return c; })(b.subarray(c)); break;
  case 8n: t3 = 7; break;
  case 9n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s21 = c;
if (c + 1 > b.length) return null; const x22 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x23 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x24 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x25 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x26 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x27 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x28 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x29 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 2 > b.length) return null; const x30 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x31 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x32 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x33 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x34 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x35 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x36 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x37 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x38 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x39 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x40 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 2 > b.length) return null; const x41 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x42 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x43 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x44 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x45 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x46 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x47 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x48 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x49 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x50 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const n51 = x36; if (n51 === null || n51 < 0n) return null;
if (BigInt(c) + n51 * 1n > BigInt(b.length)) return null; c += Number(n51 * 1n);
const n52 = x37; if (n52 === null || n52 < 0n) return null;
if (BigInt(c) + n52 * 1n > BigInt(b.length)) return null; c += Number(n52 * 1n);
const n53 = x38; if (n53 === null || n53 < 0n) return null;
if (BigInt(c) + n53 * 1n > BigInt(b.length)) return null; c += Number(n53 * 1n);
const n54 = x39; if (n54 === null || n54 < 0n) return null;
if (BigInt(c) + n54 * 1n > BigInt(b.length)) return null; c += Number(n54 * 1n);
const n55 = x40; if (n55 === null || n55 < 0n) return null;
if (BigInt(c) + n55 * 1n > BigInt(b.length)) return null; c += Number(n55 * 1n);
void s21;
return c; })(b.subarray(c)); break;
  case 11n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s56 = c;
if (c + 1 > b.length) return null; const x57 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x58 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x59 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x60 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x61 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x62 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x63 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n64 = x63; if (n64 === null || n64 < 0n) return null;
if (BigInt(c) + n64 * 1n > BigInt(b.length)) return null; c += Number(n64 * 1n);
void s56;
return c; })(b.subarray(c)); break;
  case 12n: t3 = 7; break;
  case 13n: t3 = 7; break;
  case 14n: t3 = 15; break;
  case 15n: t3 = 7; break;
  case 16n: t3 = 7; break;
  case 18n: t3 = 7; break;
  case 20n: t3 = 7; break;
  case 21n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s65 = c;
if (c + 1 > b.length) return null; const x66 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x67 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x68 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x69 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x70 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x71 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n72 = x71; if (n72 === null || n72 < 0n) return null;
if (BigInt(c) + n72 * 1n > BigInt(b.length)) return null; c += Number(n72 * 1n);
void s65;
return c; })(b.subarray(c)); break;
  case 22n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s73 = c;
if (c + 1 > b.length) return null; const x74 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x75 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 1 > b.length) return null; const x76 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x77 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x78 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const n79 = x76; if (n79 === null || n79 < 0n) return null;
if (BigInt(c) + n79 * 4n > BigInt(b.length)) return null; c += Number(n79 * 4n);
const n80 = __tnU64Op("mul", __tnU64Op("and", x76, 1n), 4n); if (n80 === null || n80 < 0n) return null;
if (BigInt(c) + n80 * 1n > BigInt(b.length)) return null; c += Number(n80 * 1n);
void s73;
return c; })(b.subarray(c)); break;
  case 23n: t3 = 7; break;
  case 24n: t3 = 7; break;
  case 25n: t3 = 15; break;
  case 26n: t3 = 7; break;
  case 29n: t3 = 15; break;
  case 30n: t3 = 15; break;
  case 31n: t3 = 7; break;
  case 32n: t3 = 7; break;
  case 33n: t3 = 7; break;
  case 35n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s81 = c;
if (c + 1 > b.length) return null; const x82 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x83 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x84 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x85 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x86 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x87 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x88 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const s89 = c;
if (c + 4 > b.length) return null; const x90 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x91 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x92 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x93 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x94 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x95 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x96 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
void s89;
const n97 = x88; if (n97 === null || n97 < 0n) return null;
if (BigInt(c) + n97 * 1n > BigInt(b.length)) return null; c += Number(n97 * 1n);
void s81;
return c; })(b.subarray(c)); break;
  case 36n: t3 = 39; break;
  case 37n: t3 = 7; break;
  case 38n: t3 = 7; break;
  case 39n: t3 = 7; break;
  case 40n: t3 = 15; break;
  case 41n: t3 = 7; break;
  case 42n: t3 = 23; break;
  case 44n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s98 = c;
if (c + 1 > b.length) return null; const x99 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x100 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x101 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x102 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x103 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x104 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x105 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x106 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x107 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x108 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x109 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x110 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x111 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x112 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x113 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x114 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x115 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x116 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x117 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x118 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x119 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x120 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x121 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const s122 = c;
const av123 = v; const ao124 = c;
if (c + 32 > b.length) return null; c += 32;
void s122;
const n125 = x106; if (n125 === null || n125 < 0n) return null;
if (BigInt(c) + n125 * 1n > BigInt(b.length)) return null; c += Number(n125 * 1n);
void s98;
return c; })(b.subarray(c)); break;
  case 45n: t3 = 7; break;
  case 46n: t3 = 31; break;
  case 47n: t3 = 7; break;
  case 48n: t3 = 7; break;
  case 49n: t3 = 47; break;
  case 50n: t3 = 55; break;
  case 51n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s126 = c;
if (c + 1 > b.length) return null; const x127 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x128 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x129 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x130 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x131 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x132 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x133 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x134 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const s135 = c;
if (c + 4 > b.length) return null; const x136 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x137 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x138 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x139 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x140 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x141 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x142 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x143 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x144 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x145 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x146 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x147 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x148 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x149 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s150 = c;
const av151 = v; const ao152 = c;
if (c + 32 > b.length) return null; c += 32;
void s150;
if (c + 8 > b.length) return null; const x153 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x154 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x155 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x156 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x157 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x158 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 2 > b.length) return null; const x159 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x160 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x161 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x162 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x163 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x164 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
void s135;
const n165 = x134; if (n165 === null || n165 < 0n) return null;
if (BigInt(c) + n165 * 1n > BigInt(b.length)) return null; c += Number(n165 * 1n);
void s126;
return c; })(b.subarray(c)); break;
  case 52n: t3 = 7; break;
  case 53n: t3 = 7; break;
  case 54n: t3 = 23; break;
  case 55n: t3 = 23; break;
  case 56n: t3 = 39; break;
  case 57n: t3 = 7; break;
  case 58n: t3 = 7; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: PerpInstruction.Params }): PerpInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const derived = this.__tnExtractParams(view, buffer);
      if (!derived) return null;
      params = derived.params;
    }
    const validation = this.validate(buffer, { params });
    if (!validation.ok) {
      return null;
    }
    const cached = validation.params ?? params;
    const state = new PerpInstruction(buffer, cached);
    return state;
  }


}

export namespace PerpInstruction {
  export type Params = {
    /** ABI path: payload.discriminant */
    readonly payload_discriminant: bigint;
    /** ABI path: payload.payload_size */
    readonly payload_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    payload_discriminant: "payload.discriminant",
    payload_payload_size: "payload.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): Params {
      return {
        payload_discriminant: __tnToBigInt(input.payload_discriminant),
        payload_payload_size: __tnToBigInt(input.payload_payload_size),
      };
    },
    fromBuilder(source: { dynamicParams(): Params } | { params: Params } | Params): Params {
      if ((source as { dynamicParams?: () => Params }).dynamicParams) {
        return (source as { dynamicParams(): Params }).dynamicParams();
      }
      if ((source as { params?: Params }).params) {
        return (source as { params: Params }).params;
      }
      return source as Params;
    }
  };

  export function params(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class PerpInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_discriminant: number | null = null;
  private __tnPayload_payload: { descriptor: typeof PerpInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: PerpInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: PerpInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<PerpInstructionBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(1);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_discriminant(value: number): void {
    this.__tnField_discriminant = value;
    this.__tnInvalidate();
  }

  set_discriminant(value: number): this {
    this.__tnAssign_discriminant(value);
    return this;
  }

  payload(): __TnVariantSelectorResult<PerpInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, PerpInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_discriminant(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("PerpInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PerpInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = PerpInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("PerpInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PerpInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = PerpInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("PerpInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): PerpInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = PerpInstruction.from_array(buffer, { params });
    if (!view) throw new Error("PerpInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): PerpInstruction {
    return this.finish();
  }

  dynamicParams(): PerpInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): PerpInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = PerpInstruction.Params.fromValues({
      payload_discriminant: (() => { if (this.__tnField_discriminant === null) throw new Error("PerpInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_discriminant); })(),
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("PerpInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_discriminant === null) throw new Error("PerpInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PerpInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_discriminant);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: PerpInstruction.Params): void {
    const result = PerpInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ PerpInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("PerpInstruction", (params) => PerpInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PerpInstruction", (buffer, params) => PerpInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PerpInstruction", (buffer) => { const result = PerpInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
