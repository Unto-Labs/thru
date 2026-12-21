import { Pubkey } from '@thru/sdk';
import {
  concatPerpInstructions,
  createPerpExchangeSetStatusInstruction,
  createPerpFeeClaimInstruction,
  createPerpFundingUpdateInstruction,
  createPerpInsuranceDepositInstruction,
  createPerpLiquidateInstruction,
  createPerpMarginAccountCreateInstruction,
  createPerpMarginLinkInstruction,
  createPerpMarginRecordInstruction,
  createPerpMarginTransferInstruction,
  createPerpMarginUnlinkInstruction,
  createPerpMarketRecordInstruction,
  createPerpMarketSetFeesInstruction,
  createPerpPlatformAdminAcceptInstruction,
  createPerpPlatformAdminProposeInstruction,
  createPerpPlatformConfigActivateInstruction,
  createPerpPlatformConfigInitInstruction,
  createPerpPlatformConfigSetInstruction,
  createPerpPlatformFeeClaimInstruction,
  createPerpPlatformMarketBindInstruction,
  createPerpMarketSetStatusInstruction,
  createPerpMarketSetVaultInstruction,
  createPerpModifyOrderEntryInstruction,
  createPerpOrderEntryInstruction,
  createPerpResolveBadDebtInstruction,
  createPerpSeatCreateInstruction,
  createPerpSeatCloseInstruction,
  createPerpSeatSetBuilderApprovalInstruction,
  createPerpSeatSetFeeReceiverInstruction,
  createPerpSettleFundingInstruction,
  createPerpTokenDepositInstruction,
  createPerpTokenWithdrawInstruction,
  createPerpGraduationAnnounceInstruction,
  createPerpGraduationCrankInstruction,
  createPerpMarkCrankInstruction,
  createPerpMarkInitInstruction,
  createPerpMarkTightenInstruction,
  createPerpMarketSeedInstruction,
  createPerpSettleSeatInstruction,
  createPerpExchangeConfigSetInstruction,
  createPerpMarketAuthorityAcceptInstruction,
  createPerpMarketAuthorityProposeInstruction,
  createPerpMarketConfigApplyInstruction,
  createPerpMarketConfigCancelInstruction,
  createPerpMarketConfigProposeInstruction,
  createPerpPlatformBoundsSetInstruction,
  type InstructionData,
  type PerpConfigBounds,
  type PerpConfigBundle,
  type PerpOrderSide,
  type PerpOrderType,
  type PerpPlatformParams,
} from '../index';

/* Perp instructions as plain data.

   A transaction builder returns the instructions it wants as these specs:
   JSON-serialisable (addresses as strings, u64 values as decimal strings,
   byte strings as hex), independent of where the accounts land in the
   final transaction.  encodePerpInstructions turns them into the
   program's bytes once the signer has fixed the account order (a keypair
   signer and a wallet order the same accounts differently), through the
   createPerp*Instruction encoders. */

/** A u64 as a decimal string. */
export type PerpU64 = string;

/** PerpPlatformParams with the timelock as a decimal string (ns). */
export type PerpPlatformParamsSpec = Omit<PerpPlatformParams, 'timelockNs'> & { timelockNs: PerpU64 };

export function perpPlatformParamsToSpec(params: PerpPlatformParams): PerpPlatformParamsSpec {
  return { ...params, timelockNs: params.timelockNs.toString() };
}

export function perpPlatformParamsFromSpec(spec: PerpPlatformParamsSpec): PerpPlatformParams {
  return { ...spec, timelockNs: u64(spec.timelockNs, 'timelockNs') };
}

/** PerpConfigBounds with the timelock as a decimal string (ns). */
export type PerpConfigBoundsSpec = Omit<PerpConfigBounds, 'timelockNs'> & { timelockNs: PerpU64 };

export function perpConfigBoundsToSpec(bounds: PerpConfigBounds): PerpConfigBoundsSpec {
  return { timelockNs: bounds.timelockNs.toString(), oracleBandBps: bounds.oracleBandBps, minImBps: bounds.minImBps };
}

export function perpConfigBoundsFromSpec(spec: PerpConfigBoundsSpec): PerpConfigBounds {
  return { timelockNs: u64(spec.timelockNs, 'timelockNs'), oracleBandBps: spec.oracleBandBps, minImBps: spec.minImBps };
}

/** PerpConfigBundle with its u64 fields as decimal strings. */
export interface PerpConfigBundleSpec {
  present: number;
  initialMarginBps: number;
  maintenanceMarginBps: number;
  liquidationFeeBps: number;
  mmRampNs: PerpU64;
  maxPositionLots: PerpU64;
  maxOpenInterestLots: PerpU64;
  funding: { interestRate: number; clampSmall: number; clampBig: number; premiumMultiplier: number; impactNotional: PerpU64 };
  fundingRoundNs: PerpU64;
  fundingSampleNs: PerpU64;
  oracleFeed: string;
  markNum: PerpU64;
  markDen: PerpU64;
  oracleExponent: number;
  maxMarkAgeNs: PerpU64;
  priceCap: PerpU64;
  socializeCapBps: number;
  ifEpochBudgetBps: number;
  bankruptLiqRewardBps: number;
  ifLiqCapBps: number;
  crossUpnlHaircutBps: number;
  /** SEATS (absent in specs written before the family: 0). */
  maxOrdersPerSeat?: number;
}

export function perpConfigBundleToSpec(b: PerpConfigBundle): PerpConfigBundleSpec {
  return {
    ...b,
    mmRampNs: b.mmRampNs.toString(),
    maxPositionLots: b.maxPositionLots.toString(),
    maxOpenInterestLots: b.maxOpenInterestLots.toString(),
    funding: { ...b.funding, impactNotional: b.funding.impactNotional.toString() },
    fundingRoundNs: b.fundingRoundNs.toString(),
    fundingSampleNs: b.fundingSampleNs.toString(),
    markNum: b.markNum.toString(),
    markDen: b.markDen.toString(),
    maxMarkAgeNs: b.maxMarkAgeNs.toString(),
    priceCap: b.priceCap.toString(),
  };
}

export function perpConfigBundleFromSpec(spec: PerpConfigBundleSpec): PerpConfigBundle {
  return {
    ...spec,
    mmRampNs: u64(spec.mmRampNs, 'mmRampNs'),
    maxPositionLots: u64(spec.maxPositionLots, 'maxPositionLots'),
    maxOpenInterestLots: u64(spec.maxOpenInterestLots, 'maxOpenInterestLots'),
    funding: { ...spec.funding, impactNotional: u64(spec.funding.impactNotional, 'funding.impactNotional') },
    fundingRoundNs: u64(spec.fundingRoundNs, 'fundingRoundNs'),
    fundingSampleNs: u64(spec.fundingSampleNs, 'fundingSampleNs'),
    markNum: u64(spec.markNum, 'markNum'),
    markDen: u64(spec.markDen, 'markDen'),
    maxMarkAgeNs: u64(spec.maxMarkAgeNs, 'maxMarkAgeNs'),
    priceCap: u64(spec.priceCap, 'priceCap'),
    maxOrdersPerSeat: spec.maxOrdersPerSeat ?? 0,
  };
}

export type PerpInstructionSpec =
  | {
      ix: 'market_record';
      marketRecordIndex: number;
      seatArena: string;
      orderArena: string;
      bidsCbook: string;
      asksCbook: string;
      exchangeMeta: string;
      seatAuthority?: string;
      seatIndex?: number;
      tokenProgram?: string;
      quoteVault?: string;
      marketAuthority?: string;
      oracleFeed?: string;
      /** Builder code: the fee seat paid and its rate, ppm; needs the seat. */
      builderSeatIndex?: number;
      builderFeePpm?: number;
      /** The platform config (bound markets' fills and fee changes, platform claims and binds). */
      platformConfig?: string;
    }
  | {
      ix: 'seat_create';
      marketRecordIndex: number;
      seatAuthority: string;
      /** A market with a seat bond: the wallet it comes from and the market's vault. */
      from?: string;
      to?: string;
    }
  | { ix: 'seat_close'; marketRecordIndex: number; /** The market's vault. */ from: string; /** The wallet paid the seat's collateral. */ to: string }
  | { ix: 'token_deposit' | 'token_withdraw'; marketRecordIndex: number; tokenProgram: string; from: string; to: string; amount: PerpU64 }
  | {
      ix: 'create_order_entry';
      marketRecordIndex: number;
      side: PerpOrderSide;
      orderType: PerpOrderType;
      price: PerpU64;
      quantity: PerpU64;
      expirationTime?: PerpU64;
      /** 16 bytes, hex. */
      clientId?: string;
    }
  | {
      ix: 'modify_order_entry';
      marketRecordIndex: number;
      orderEntryIndex: number;
      /** 0 cancels. */
      quantity: PerpU64;
      expirationTime: PerpU64;
      orderId?: PerpU64;
      clientId?: string;
      failIfOutOfRange?: boolean;
    }
  | { ix: 'liquidate'; marketRecordIndex: number; targetSeatIndex: number }
  | { ix: 'funding_update'; marketRecordIndex: number }
  | { ix: 'settle_funding'; marketRecordIndex: number; targetSeatIndex: number }
  | { ix: 'market_set_status'; marketRecordIndex: number; statusFlags: number }
  | { ix: 'market_set_vault'; marketRecordIndex: number; exchangeAdmin: string; newVault: string; /** seat arena of a market on newVault */ donorArena: string }
  | {
      ix: 'market_set_fees';
      marketRecordIndex: number;
      takerFeePpm: number;
      /** Signed: < 0 a rebate, > 0 the maker pays. */
      makerFeePpm: number;
      builderFeeCapPpm: number;
      feeInsuranceSharePpm: number;
      liqInsuranceSharePpm: number;
    }
  | { ix: 'fee_claim'; marketRecordIndex: number; amount: PerpU64 }
  | { ix: 'platform_config_init'; platformConfig: string; programMeta: string; authority: string; admin: string; params: PerpPlatformParamsSpec; /** hex */ proof: string }
  | { ix: 'platform_config_set'; platformConfig: string; admin: string; params: PerpPlatformParamsSpec }
  | { ix: 'platform_config_activate'; platformConfig: string }
  | { ix: 'platform_admin_propose'; platformConfig: string; admin: string; newAdmin: string }
  | { ix: 'platform_admin_accept'; platformConfig: string; newAdmin: string }
  | { ix: 'platform_fee_claim'; marketRecordIndex: number; admin: string; amount: PerpU64 }
  | { ix: 'platform_market_bind'; marketRecordIndex: number; admin: string; /** 0 or absent: create the admin's seat. */ adminSeatIndex?: number }
  | { ix: 'seat_set_fee_receiver'; marketRecordIndex: number }
  | { ix: 'seat_set_builder_approval'; marketRecordIndex: number; builderSeatIndex: number; maxFeePpm: number }
  | { ix: 'insurance_deposit'; marketRecordIndex: number; amount: PerpU64 }
  | { ix: 'resolve_bad_debt'; marketRecordIndex: number }
  | { ix: 'exchange_set_status'; exchangeMeta: string; exchangeAdmin: string; statusFlags: number }
  | { ix: 'margin_account_create'; owner: string; marginAccount: string; vault: string; accountId: number; /** hex */ proof: string }
  | {
      ix: 'margin_record';
      marginRecordIndex: number;
      marginAccount: string;
      exchangeMeta: string;
      /** Every link of the account, in link order. */
      entries: Array<{ seatArena: string; oracleFeed?: string }>;
    }
  | { ix: 'margin_link' | 'margin_unlink'; marginRecordIndex: number; marketRecordIndex: number }
  | { ix: 'margin_transfer'; marginRecordIndex: number; fromLink: number; toLink: number; owner: string; amount: PerpU64 }
  | { ix: 'mark_init'; marketRecordIndex: number; markAccount: string; terms: PerpMarkTermsSpec; /** hex */ proof: string }
  | { ix: 'mark_crank'; marketRecordIndex: number; feed?: string }
  | { ix: 'graduation_announce'; marketRecordIndex: number; targetFeed: string; targetExponent: number; conversionAtNs: PerpU64; targetMarkNum: PerpU64; targetMarkDen: PerpU64 }
  | { ix: 'graduation_crank'; marketRecordIndex: number; targetFeed: string; /** The config account, when the graduation carries a bundle. */ config?: string }
  | { ix: 'settle_seat'; marketRecordIndex: number; targetSeatIndex: number }
  | {
      ix: 'mark_tighten';
      marketRecordIndex: number;
      moveCapBps: number;
      basisCapBps: number;
      stableRangeBps: number;
      blendWindowNs: PerpU64;
      minNoticeNs: PerpU64;
      stableNs: PerpU64;
      reduceOnlyNs: PerpU64;
    }
  | { ix: 'market_seed'; marketRecordIndex: number; from: string; insuranceAmount: PerpU64; budgetAmount?: PerpU64; /** hex, 32 bytes */ origin?: string }
  | {
      ix: 'market_config_propose';
      marketRecordIndex: number;
      /** The market authority or the venue admin. */
      signer: string;
      /** The market's config account (needed when the bundle is stored). */
      config?: string;
      /** ORACLE: the bundle's feed. */
      feed?: string;
      /** PERP_CONFIG_PROPOSE_FLAG_*. */
      flags?: number;
      bundle: PerpConfigBundleSpec;
      /** hex: the config account's creation proof, when it does not exist. */
      proof?: string;
    }
  | { ix: 'market_config_apply'; marketRecordIndex: number; config: string; /** ORACLE: the bundle's feed. */ feed?: string }
  | { ix: 'market_config_cancel'; marketRecordIndex: number; signer: string; config: string }
  | { ix: 'exchange_config_set'; exchangeMeta: string; exchangeAdmin: string; bounds: PerpConfigBoundsSpec }
  | { ix: 'platform_bounds_set'; platformConfig: string; admin: string; bounds: PerpConfigBoundsSpec }
  | { ix: 'market_authority_propose'; marketRecordIndex: number; signer: string; /** The proposed authority (the system address cancels). */ newAuthority: string }
  | { ix: 'market_authority_accept'; marketRecordIndex: number; newAuthority: string };

export type PerpInstructionName = PerpInstructionSpec['ix'];

/** mark_init terms with u64 fields as decimal strings (PerpMarkTerms). */
export interface PerpMarkTermsSpec {
  markSource: number;
  flags?: number;
  moveCapBps: number;
  basisCapBps?: number;
  maxMarkAgeNs: PerpU64;
  emaWindowNs?: PerpU64;
  impactNotional?: PerpU64;
  bandMin?: PerpU64;
  bandMax?: PerpU64;
  initialMark?: PerpU64;
  minNoticeNs?: PerpU64;
  blendWindowNs?: PerpU64;
  stableNs?: PerpU64;
  guardNs?: PerpU64;
  stableRangeBps?: number;
  settleAtNs?: PerpU64;
  settleWindowNs?: PerpU64;
  reduceOnlyNs?: PerpU64;
  /** 32 bytes, hex */
  origin?: string;
}

const key = (address: string) => Pubkey.from(address).toBytes();
const optionalKey = (address: string | undefined) => (address ? key(address) : undefined);
const u64 = (value: PerpU64, label: string): bigint => {
  if (!/^\d+$/.test(value)) throw new Error(`${label} must be a non-negative integer string, got ${JSON.stringify(value)}`);
  return BigInt(value);
};

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.startsWith('0x') ? hex.slice(2) : hex;
  if (clean.length % 2 || /[^0-9a-f]/i.test(clean)) throw new Error('expected a hex string');
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** One spec as the program's instruction encoder. */
export function encodePerpInstruction(spec: PerpInstructionSpec): InstructionData {
  switch (spec.ix) {
    case 'market_record':
      return createPerpMarketRecordInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        seatArenaAccountBytes: key(spec.seatArena),
        orderArenaAccountBytes: key(spec.orderArena),
        bidsCbookAccountBytes: key(spec.bidsCbook),
        asksCbookAccountBytes: key(spec.asksCbook),
        exchangeMetaAccountBytes: key(spec.exchangeMeta),
        seatAuthorityAccountBytes: optionalKey(spec.seatAuthority),
        seatIndex: spec.seatIndex,
        tokenProgramAccountBytes: optionalKey(spec.tokenProgram),
        quoteVaultAccountBytes: optionalKey(spec.quoteVault),
        marketAuthorityAccountBytes: optionalKey(spec.marketAuthority),
        oracleFeedAccountBytes: optionalKey(spec.oracleFeed),
        builderSeatIndex: spec.builderSeatIndex,
        builderFeePpm: spec.builderFeePpm,
        platformConfigAccountBytes: optionalKey(spec.platformConfig),
      });
    case 'seat_create':
      return createPerpSeatCreateInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        seatAuthorityAccountBytes: key(spec.seatAuthority),
        fromAccountBytes: optionalKey(spec.from),
        toAccountBytes: optionalKey(spec.to),
      });
    case 'seat_close':
      return createPerpSeatCloseInstruction({ marketRecordIndex: spec.marketRecordIndex, fromAccountBytes: key(spec.from), toAccountBytes: key(spec.to) });
    case 'token_deposit':
    case 'token_withdraw': {
      const args = {
        marketRecordIndex: spec.marketRecordIndex,
        tokenProgramAccountBytes: key(spec.tokenProgram),
        fromAccountBytes: key(spec.from),
        toAccountBytes: key(spec.to),
        amount: u64(spec.amount, 'amount'),
      };
      return spec.ix === 'token_deposit' ? createPerpTokenDepositInstruction(args) : createPerpTokenWithdrawInstruction(args);
    }
    case 'create_order_entry':
      return createPerpOrderEntryInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        side: spec.side,
        orderType: spec.orderType,
        price: u64(spec.price, 'price'),
        quantity: u64(spec.quantity, 'quantity'),
        expirationTime: spec.expirationTime === undefined ? undefined : u64(spec.expirationTime, 'expirationTime'),
        clientId: spec.clientId ? hexToBytes(spec.clientId) : undefined,
      });
    case 'modify_order_entry':
      /* A cancel is a modify to quantity 0 (createPerpCancelOrderInstruction). */
      return createPerpModifyOrderEntryInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        orderEntryIndex: spec.orderEntryIndex,
        quantity: u64(spec.quantity, 'quantity'),
        expirationTime: u64(spec.expirationTime, 'expirationTime'),
        orderId: spec.orderId === undefined ? undefined : u64(spec.orderId, 'orderId'),
        clientId: spec.clientId ? hexToBytes(spec.clientId) : undefined,
        failIfOutOfRange: spec.failIfOutOfRange,
      });
    case 'mark_init': {
      const t = spec.terms;
      const o = (v: PerpU64 | undefined, name: string) => (v === undefined ? undefined : u64(v, name));
      return createPerpMarkInitInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        markAccountBytes: key(spec.markAccount),
        stateProof: hexToBytes(spec.proof),
        markSource: t.markSource,
        flags: t.flags,
        moveCapBps: t.moveCapBps,
        basisCapBps: t.basisCapBps,
        maxMarkAgeNs: u64(t.maxMarkAgeNs, 'maxMarkAgeNs'),
        emaWindowNs: o(t.emaWindowNs, 'emaWindowNs'),
        impactNotional: o(t.impactNotional, 'impactNotional'),
        bandMin: o(t.bandMin, 'bandMin'),
        bandMax: o(t.bandMax, 'bandMax'),
        initialMark: o(t.initialMark, 'initialMark'),
        minNoticeNs: o(t.minNoticeNs, 'minNoticeNs'),
        blendWindowNs: o(t.blendWindowNs, 'blendWindowNs'),
        stableNs: o(t.stableNs, 'stableNs'),
        guardNs: o(t.guardNs, 'guardNs'),
        stableRangeBps: t.stableRangeBps,
        settleAtNs: o(t.settleAtNs, 'settleAtNs'),
        settleWindowNs: o(t.settleWindowNs, 'settleWindowNs'),
        reduceOnlyNs: o(t.reduceOnlyNs, 'reduceOnlyNs'),
        origin: t.origin ? hexToBytes(t.origin) : undefined,
      });
    }
    case 'mark_crank':
      return createPerpMarkCrankInstruction({ marketRecordIndex: spec.marketRecordIndex, feedAccountBytes: optionalKey(spec.feed) });
    case 'graduation_announce':
      return createPerpGraduationAnnounceInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        targetFeedAccountBytes: key(spec.targetFeed),
        targetExponent: spec.targetExponent,
        conversionAtNs: u64(spec.conversionAtNs, 'conversionAtNs'),
        targetMarkNum: u64(spec.targetMarkNum, 'targetMarkNum'),
        targetMarkDen: u64(spec.targetMarkDen, 'targetMarkDen'),
      });
    case 'graduation_crank':
      return createPerpGraduationCrankInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        targetFeedAccountBytes: key(spec.targetFeed),
        configAccountBytes: optionalKey(spec.config),
      });
    case 'market_config_propose':
      return createPerpMarketConfigProposeInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        signerAccountBytes: key(spec.signer),
        configAccountBytes: optionalKey(spec.config),
        oracleFeedAccountBytes: optionalKey(spec.feed),
        flags: spec.flags,
        bundle: perpConfigBundleFromSpec(spec.bundle),
        stateProof: spec.proof ? hexToBytes(spec.proof) : undefined,
      });
    case 'market_config_apply':
      return createPerpMarketConfigApplyInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        configAccountBytes: key(spec.config),
        oracleFeedAccountBytes: optionalKey(spec.feed),
      });
    case 'market_config_cancel':
      return createPerpMarketConfigCancelInstruction({ marketRecordIndex: spec.marketRecordIndex, signerAccountBytes: key(spec.signer), configAccountBytes: key(spec.config) });
    case 'exchange_config_set':
      return createPerpExchangeConfigSetInstruction({
        exchangeMetaAccountBytes: key(spec.exchangeMeta),
        exchangeAdminAccountBytes: key(spec.exchangeAdmin),
        bounds: perpConfigBoundsFromSpec(spec.bounds),
      });
    case 'platform_bounds_set':
      return createPerpPlatformBoundsSetInstruction({
        platformConfigAccountBytes: key(spec.platformConfig),
        adminAccountBytes: key(spec.admin),
        bounds: perpConfigBoundsFromSpec(spec.bounds),
      });
    case 'market_authority_propose':
      return createPerpMarketAuthorityProposeInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        signerAccountBytes: key(spec.signer),
        newAuthority: key(spec.newAuthority),
      });
    case 'market_authority_accept':
      return createPerpMarketAuthorityAcceptInstruction({ marketRecordIndex: spec.marketRecordIndex, newAuthorityAccountBytes: key(spec.newAuthority) });
    case 'settle_seat':
      return createPerpSettleSeatInstruction({ marketRecordIndex: spec.marketRecordIndex, targetSeatIndex: spec.targetSeatIndex });
    case 'mark_tighten':
      return createPerpMarkTightenInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        moveCapBps: spec.moveCapBps,
        basisCapBps: spec.basisCapBps,
        stableRangeBps: spec.stableRangeBps,
        blendWindowNs: u64(spec.blendWindowNs, 'blendWindowNs'),
        minNoticeNs: u64(spec.minNoticeNs, 'minNoticeNs'),
        stableNs: u64(spec.stableNs, 'stableNs'),
        reduceOnlyNs: u64(spec.reduceOnlyNs, 'reduceOnlyNs'),
      });
    case 'market_seed':
      return createPerpMarketSeedInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        fromAccountBytes: key(spec.from),
        insuranceAmount: u64(spec.insuranceAmount, 'insuranceAmount'),
        budgetAmount: spec.budgetAmount === undefined ? undefined : u64(spec.budgetAmount, 'budgetAmount'),
        origin: spec.origin ? hexToBytes(spec.origin) : undefined,
      });
    case 'liquidate':
      return createPerpLiquidateInstruction({ marketRecordIndex: spec.marketRecordIndex, targetSeatIndex: spec.targetSeatIndex });
    case 'funding_update':
      return createPerpFundingUpdateInstruction({ marketRecordIndex: spec.marketRecordIndex });
    case 'settle_funding':
      return createPerpSettleFundingInstruction({ marketRecordIndex: spec.marketRecordIndex, targetSeatIndex: spec.targetSeatIndex });
    case 'market_set_status':
      return createPerpMarketSetStatusInstruction({ marketRecordIndex: spec.marketRecordIndex, statusFlags: spec.statusFlags });
    case 'market_set_vault':
      return createPerpMarketSetVaultInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        exchangeAdminAccountBytes: key(spec.exchangeAdmin),
        newVaultAccountBytes: key(spec.newVault),
        donorArenaAccountBytes: key(spec.donorArena),
      });
    case 'market_set_fees':
      return createPerpMarketSetFeesInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        takerFeePpm: spec.takerFeePpm,
        makerFeePpm: spec.makerFeePpm,
        builderFeeCapPpm: spec.builderFeeCapPpm,
        feeInsuranceSharePpm: spec.feeInsuranceSharePpm,
        liqInsuranceSharePpm: spec.liqInsuranceSharePpm,
      });
    case 'fee_claim':
      return createPerpFeeClaimInstruction({ marketRecordIndex: spec.marketRecordIndex, amount: u64(spec.amount, 'amount') });
    case 'platform_config_init':
      return createPerpPlatformConfigInitInstruction({
        platformConfigAccountBytes: key(spec.platformConfig),
        programMetaAccountBytes: key(spec.programMeta),
        authorityAccountBytes: key(spec.authority),
        adminAccountBytes: key(spec.admin),
        params: perpPlatformParamsFromSpec(spec.params),
        stateProof: hexToBytes(spec.proof),
      });
    case 'platform_config_set':
      return createPerpPlatformConfigSetInstruction({
        platformConfigAccountBytes: key(spec.platformConfig),
        adminAccountBytes: key(spec.admin),
        params: perpPlatformParamsFromSpec(spec.params),
      });
    case 'platform_config_activate':
      return createPerpPlatformConfigActivateInstruction({ platformConfigAccountBytes: key(spec.platformConfig) });
    case 'platform_admin_propose':
      return createPerpPlatformAdminProposeInstruction({
        platformConfigAccountBytes: key(spec.platformConfig),
        adminAccountBytes: key(spec.admin),
        newAdminAccountBytes: key(spec.newAdmin),
      });
    case 'platform_admin_accept':
      return createPerpPlatformAdminAcceptInstruction({ platformConfigAccountBytes: key(spec.platformConfig), newAdminAccountBytes: key(spec.newAdmin) });
    case 'platform_fee_claim':
      return createPerpPlatformFeeClaimInstruction({ marketRecordIndex: spec.marketRecordIndex, adminAccountBytes: key(spec.admin), amount: u64(spec.amount, 'amount') });
    case 'platform_market_bind':
      return createPerpPlatformMarketBindInstruction({ marketRecordIndex: spec.marketRecordIndex, adminAccountBytes: key(spec.admin), adminSeatIndex: spec.adminSeatIndex ?? 0 });
    case 'seat_set_fee_receiver':
      return createPerpSeatSetFeeReceiverInstruction({ marketRecordIndex: spec.marketRecordIndex });
    case 'seat_set_builder_approval':
      return createPerpSeatSetBuilderApprovalInstruction({
        marketRecordIndex: spec.marketRecordIndex,
        builderSeatIndex: spec.builderSeatIndex,
        maxFeePpm: spec.maxFeePpm,
      });
    case 'insurance_deposit':
      return createPerpInsuranceDepositInstruction({ marketRecordIndex: spec.marketRecordIndex, amount: u64(spec.amount, 'amount') });
    case 'resolve_bad_debt':
      return createPerpResolveBadDebtInstruction({ marketRecordIndex: spec.marketRecordIndex });
    case 'exchange_set_status':
      return createPerpExchangeSetStatusInstruction({
        exchangeMetaAccountBytes: key(spec.exchangeMeta),
        exchangeAdminAccountBytes: key(spec.exchangeAdmin),
        statusFlags: spec.statusFlags,
      });
    case 'margin_account_create':
      return createPerpMarginAccountCreateInstruction({
        ownerAccountBytes: key(spec.owner),
        marginAccountBytes: key(spec.marginAccount),
        vaultAccountBytes: key(spec.vault),
        accountId: spec.accountId,
        proof: hexToBytes(spec.proof),
      });
    case 'margin_record':
      return createPerpMarginRecordInstruction({
        marginRecordIndex: spec.marginRecordIndex,
        marginAccountBytes: key(spec.marginAccount),
        exchangeMetaAccountBytes: key(spec.exchangeMeta),
        entries: spec.entries.map((entry) => ({ seatArenaAccountBytes: key(entry.seatArena), oracleFeedAccountBytes: optionalKey(entry.oracleFeed) })),
      });
    case 'margin_link':
      return createPerpMarginLinkInstruction({ marginRecordIndex: spec.marginRecordIndex, marketRecordIndex: spec.marketRecordIndex });
    case 'margin_unlink':
      return createPerpMarginUnlinkInstruction({ marginRecordIndex: spec.marginRecordIndex, marketRecordIndex: spec.marketRecordIndex });
    case 'margin_transfer':
      return createPerpMarginTransferInstruction({
        marginRecordIndex: spec.marginRecordIndex,
        fromLink: spec.fromLink,
        toLink: spec.toLink,
        ownerAccountBytes: key(spec.owner),
        amount: u64(spec.amount, 'amount'),
      });
    default: {
      const unknown: never = spec;
      throw new Error(`unknown perp instruction ${(unknown as { ix?: string }).ix}`);
    }
  }
}

/** The specs, in order, as one instruction payload (the perp entrypoint
    runs concatenated instructions). */
export function encodePerpInstructions(specs: readonly PerpInstructionSpec[]): InstructionData {
  return concatPerpInstructions(...specs.map(encodePerpInstruction));
}
