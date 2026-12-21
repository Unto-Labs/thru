/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

import type {
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnBuilderValidateOrThrow,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnToBigInt,
  __tnValidateIrTree,
} from "./types.runtime";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR MarketAccountPayload ----- */

const __tn_ir_MarketAccountPayload = {
  typeName: "MarketAccountPayload",
  root: { op: "const", value: 767n }
} as const;

export class MarketAccountPayload {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketAccountPayload {
    if (!buffer || buffer.length === undefined) throw new Error("MarketAccountPayload.__tnCreateView requires a Uint8Array");
    return new MarketAccountPayload(new Uint8Array(buffer));
  }

  static builder(): MarketAccountPayloadBuilder {
    return new MarketAccountPayloadBuilder();
  }

  static fromBuilder(builder: MarketAccountPayloadBuilder): MarketAccountPayload | null {
    const buffer = builder.build();
    return MarketAccountPayload.from_array(buffer);
  }

  get_status_flags(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_status_flags(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get status_flags(): number {
    return this.get_status_flags();
  }

  set status_flags(value: number) {
    this.set_status_flags(value);
  }

  get_exchange_status_flags(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_exchange_status_flags(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get exchange_status_flags(): number {
    return this.get_exchange_status_flags();
  }

  set exchange_status_flags(value: number) {
    this.set_exchange_status_flags(value);
  }

  get_risk_flags(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_risk_flags(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get risk_flags(): number {
    return this.get_risk_flags();
  }

  set risk_flags(value: number) {
    this.set_risk_flags(value);
  }

  get_socialize_cap_bps(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_socialize_cap_bps(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get socialize_cap_bps(): number {
    return this.get_socialize_cap_bps();
  }

  set socialize_cap_bps(value: number) {
    this.set_socialize_cap_bps(value);
  }

  get_if_epoch_budget_bps(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_if_epoch_budget_bps(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get if_epoch_budget_bps(): number {
    return this.get_if_epoch_budget_bps();
  }

  set if_epoch_budget_bps(value: number) {
    this.set_if_epoch_budget_bps(value);
  }

  get_lot_size(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_lot_size(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get lot_size(): bigint {
    return this.get_lot_size();
  }

  set lot_size(value: bigint) {
    this.set_lot_size(value);
  }

  get_tick_size(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_tick_size(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get tick_size(): bigint {
    return this.get_tick_size();
  }

  set tick_size(value: bigint) {
    this.set_tick_size(value);
  }

  get_next_order_id(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_next_order_id(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get next_order_id(): bigint {
    return this.get_next_order_id();
  }

  set next_order_id(value: bigint) {
    this.set_next_order_id(value);
  }

  get_price_cap(): bigint {
    const offset = 31;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price_cap(value: bigint): void {
    const offset = 31;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price_cap(): bigint {
    return this.get_price_cap();
  }

  set price_cap(value: bigint) {
    this.set_price_cap(value);
  }

  get_max_position_lots(): bigint {
    const offset = 39;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_position_lots(value: bigint): void {
    const offset = 39;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_position_lots(): bigint {
    return this.get_max_position_lots();
  }

  set max_position_lots(value: bigint) {
    this.set_max_position_lots(value);
  }

  get_open_interest_lots(): bigint {
    const offset = 47;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_open_interest_lots(value: bigint): void {
    const offset = 47;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get open_interest_lots(): bigint {
    return this.get_open_interest_lots();
  }

  set open_interest_lots(value: bigint) {
    this.set_open_interest_lots(value);
  }

  get_bad_debt(): bigint {
    const offset = 55;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_bad_debt(value: bigint): void {
    const offset = 55;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get bad_debt(): bigint {
    return this.get_bad_debt();
  }

  set bad_debt(value: bigint) {
    this.set_bad_debt(value);
  }

  get_order_entry_pubkey(): Pubkey {
    const offset = 63;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_order_entry_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 63;
    this.buffer.set(sourceBytes, offset);
  }

  get order_entry_pubkey(): Pubkey {
    return this.get_order_entry_pubkey();
  }

  set order_entry_pubkey(value: Pubkey) {
    this.set_order_entry_pubkey(value);
  }

  get_bids_cbook_pubkey(): Pubkey {
    const offset = 95;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_bids_cbook_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 95;
    this.buffer.set(sourceBytes, offset);
  }

  get bids_cbook_pubkey(): Pubkey {
    return this.get_bids_cbook_pubkey();
  }

  set bids_cbook_pubkey(value: Pubkey) {
    this.set_bids_cbook_pubkey(value);
  }

  get_asks_cbook_pubkey(): Pubkey {
    const offset = 127;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_asks_cbook_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 127;
    this.buffer.set(sourceBytes, offset);
  }

  get asks_cbook_pubkey(): Pubkey {
    return this.get_asks_cbook_pubkey();
  }

  set asks_cbook_pubkey(value: Pubkey) {
    this.set_asks_cbook_pubkey(value);
  }

  get_quote_vault_pubkey(): Pubkey {
    const offset = 159;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_quote_vault_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 159;
    this.buffer.set(sourceBytes, offset);
  }

  get quote_vault_pubkey(): Pubkey {
    return this.get_quote_vault_pubkey();
  }

  set quote_vault_pubkey(value: Pubkey) {
    this.set_quote_vault_pubkey(value);
  }

  get_market_authority_pubkey(): Pubkey {
    const offset = 191;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market_authority_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 191;
    this.buffer.set(sourceBytes, offset);
  }

  get market_authority_pubkey(): Pubkey {
    return this.get_market_authority_pubkey();
  }

  set market_authority_pubkey(value: Pubkey) {
    this.set_market_authority_pubkey(value);
  }

  get_oracle_feed_pubkey(): Pubkey {
    const offset = 223;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_oracle_feed_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 223;
    this.buffer.set(sourceBytes, offset);
  }

  get oracle_feed_pubkey(): Pubkey {
    return this.get_oracle_feed_pubkey();
  }

  set oracle_feed_pubkey(value: Pubkey) {
    this.set_oracle_feed_pubkey(value);
  }

  get_mark_num(): bigint {
    const offset = 255;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_num(value: bigint): void {
    const offset = 255;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_num(): bigint {
    return this.get_mark_num();
  }

  set mark_num(value: bigint) {
    this.set_mark_num(value);
  }

  get_mark_den(): bigint {
    const offset = 263;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_den(value: bigint): void {
    const offset = 263;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_den(): bigint {
    return this.get_mark_den();
  }

  set mark_den(value: bigint) {
    this.set_mark_den(value);
  }

  get_initial_margin_bps(): number {
    const offset = 271;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_initial_margin_bps(value: number): void {
    const offset = 271;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get initial_margin_bps(): number {
    return this.get_initial_margin_bps();
  }

  set initial_margin_bps(value: number) {
    this.set_initial_margin_bps(value);
  }

  get_maintenance_margin_bps(): number {
    const offset = 275;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_maintenance_margin_bps(value: number): void {
    const offset = 275;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get maintenance_margin_bps(): number {
    return this.get_maintenance_margin_bps();
  }

  set maintenance_margin_bps(value: number) {
    this.set_maintenance_margin_bps(value);
  }

  get_liquidation_fee_bps(): number {
    const offset = 279;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_liquidation_fee_bps(value: number): void {
    const offset = 279;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get liquidation_fee_bps(): number {
    return this.get_liquidation_fee_bps();
  }

  set liquidation_fee_bps(value: number) {
    this.set_liquidation_fee_bps(value);
  }

  get_oracle_exponent(): number {
    const offset = 283;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_oracle_exponent(value: number): void {
    const offset = 283;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get oracle_exponent(): number {
    return this.get_oracle_exponent();
  }

  set oracle_exponent(value: number) {
    this.set_oracle_exponent(value);
  }

  get_max_mark_age_ns(): bigint {
    const offset = 287;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_mark_age_ns(value: bigint): void {
    const offset = 287;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_mark_age_ns(): bigint {
    return this.get_max_mark_age_ns();
  }

  set max_mark_age_ns(value: bigint) {
    this.set_max_mark_age_ns(value);
  }

  get_taker_fee_ppm(): number {
    const offset = 295;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_taker_fee_ppm(value: number): void {
    const offset = 295;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get taker_fee_ppm(): number {
    return this.get_taker_fee_ppm();
  }

  set taker_fee_ppm(value: number) {
    this.set_taker_fee_ppm(value);
  }

  get_maker_fee_ppm(): number {
    const offset = 299;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_maker_fee_ppm(value: number): void {
    const offset = 299;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get maker_fee_ppm(): number {
    return this.get_maker_fee_ppm();
  }

  set maker_fee_ppm(value: number) {
    this.set_maker_fee_ppm(value);
  }

  get_builder_fee_cap_ppm(): number {
    const offset = 303;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_builder_fee_cap_ppm(value: number): void {
    const offset = 303;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get builder_fee_cap_ppm(): number {
    return this.get_builder_fee_cap_ppm();
  }

  set builder_fee_cap_ppm(value: number) {
    this.set_builder_fee_cap_ppm(value);
  }

  get_fee_insurance_share_ppm(): number {
    const offset = 307;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_fee_insurance_share_ppm(value: number): void {
    const offset = 307;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get fee_insurance_share_ppm(): number {
    return this.get_fee_insurance_share_ppm();
  }

  set fee_insurance_share_ppm(value: number) {
    this.set_fee_insurance_share_ppm(value);
  }

  get_liq_insurance_share_ppm(): number {
    const offset = 311;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_liq_insurance_share_ppm(value: number): void {
    const offset = 311;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get liq_insurance_share_ppm(): number {
    return this.get_liq_insurance_share_ppm();
  }

  set liq_insurance_share_ppm(value: number) {
    this.set_liq_insurance_share_ppm(value);
  }

  get_bankrupt_liq_reward_bps(): number {
    const offset = 315;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_bankrupt_liq_reward_bps(value: number): void {
    const offset = 315;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get bankrupt_liq_reward_bps(): number {
    return this.get_bankrupt_liq_reward_bps();
  }

  set bankrupt_liq_reward_bps(value: number) {
    this.set_bankrupt_liq_reward_bps(value);
  }

  get_fee_flags(): number {
    const offset = 317;
    return this.view.getUint8(offset);
  }

  set_fee_flags(value: number): void {
    const offset = 317;
    this.view.setUint8(offset, value);
  }

  get fee_flags(): number {
    return this.get_fee_flags();
  }

  set fee_flags(value: number) {
    this.set_fee_flags(value);
  }

  get_mark_source(): number {
    const offset = 318;
    return this.view.getUint8(offset);
  }

  set_mark_source(value: number): void {
    const offset = 318;
    this.view.setUint8(offset, value);
  }

  get mark_source(): number {
    return this.get_mark_source();
  }

  set mark_source(value: number) {
    this.set_mark_source(value);
  }

  get_funding_index_lo(): bigint {
    const offset = 319;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_index_lo(value: bigint): void {
    const offset = 319;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_index_lo(): bigint {
    return this.get_funding_index_lo();
  }

  set funding_index_lo(value: bigint) {
    this.set_funding_index_lo(value);
  }

  get_funding_index_hi(): bigint {
    const offset = 327;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_index_hi(value: bigint): void {
    const offset = 327;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_index_hi(): bigint {
    return this.get_funding_index_hi();
  }

  set funding_index_hi(value: bigint) {
    this.set_funding_index_hi(value);
  }

  get_funding_balance(): bigint {
    const offset = 335;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_funding_balance(value: bigint): void {
    const offset = 335;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get funding_balance(): bigint {
    return this.get_funding_balance();
  }

  set funding_balance(value: bigint) {
    this.set_funding_balance(value);
  }

  get_funding_last_round_ns(): bigint {
    const offset = 343;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_last_round_ns(value: bigint): void {
    const offset = 343;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_last_round_ns(): bigint {
    return this.get_funding_last_round_ns();
  }

  set funding_last_round_ns(value: bigint) {
    this.set_funding_last_round_ns(value);
  }

  get_funding_last_sample_ns(): bigint {
    const offset = 351;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_last_sample_ns(value: bigint): void {
    const offset = 351;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_last_sample_ns(): bigint {
    return this.get_funding_last_sample_ns();
  }

  set funding_last_sample_ns(value: bigint) {
    this.set_funding_last_sample_ns(value);
  }

  get_funding_premium_sum(): bigint {
    const offset = 359;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_funding_premium_sum(value: bigint): void {
    const offset = 359;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get funding_premium_sum(): bigint {
    return this.get_funding_premium_sum();
  }

  set funding_premium_sum(value: bigint) {
    this.set_funding_premium_sum(value);
  }

  get_funding_impact_notional(): bigint {
    const offset = 367;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_impact_notional(value: bigint): void {
    const offset = 367;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_impact_notional(): bigint {
    return this.get_funding_impact_notional();
  }

  set funding_impact_notional(value: bigint) {
    this.set_funding_impact_notional(value);
  }

  get_funding_rate(): bigint {
    const offset = 375;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_funding_rate(value: bigint): void {
    const offset = 375;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get funding_rate(): bigint {
    return this.get_funding_rate();
  }

  set funding_rate(value: bigint) {
    this.set_funding_rate(value);
  }

  get_funding_interest_rate(): number {
    const offset = 383;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_interest_rate(value: number): void {
    const offset = 383;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_interest_rate(): number {
    return this.get_funding_interest_rate();
  }

  set funding_interest_rate(value: number) {
    this.set_funding_interest_rate(value);
  }

  get_funding_clamp_small(): number {
    const offset = 387;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_clamp_small(value: number): void {
    const offset = 387;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_clamp_small(): number {
    return this.get_funding_clamp_small();
  }

  set funding_clamp_small(value: number) {
    this.set_funding_clamp_small(value);
  }

  get_funding_clamp_big(): number {
    const offset = 391;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_clamp_big(value: number): void {
    const offset = 391;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_clamp_big(): number {
    return this.get_funding_clamp_big();
  }

  set funding_clamp_big(value: number) {
    this.set_funding_clamp_big(value);
  }

  get_funding_premium_multiplier(): number {
    const offset = 395;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_premium_multiplier(value: number): void {
    const offset = 395;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_premium_multiplier(): number {
    return this.get_funding_premium_multiplier();
  }

  set funding_premium_multiplier(value: number) {
    this.set_funding_premium_multiplier(value);
  }

  get_funding_sample_cnt(): number {
    const offset = 399;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_sample_cnt(value: number): void {
    const offset = 399;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_sample_cnt(): number {
    return this.get_funding_sample_cnt();
  }

  set funding_sample_cnt(value: number) {
    this.set_funding_sample_cnt(value);
  }

  get_cross_upnl_haircut_bps(): number {
    const offset = 403;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_cross_upnl_haircut_bps(value: number): void {
    const offset = 403;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get cross_upnl_haircut_bps(): number {
    return this.get_cross_upnl_haircut_bps();
  }

  set cross_upnl_haircut_bps(value: number) {
    this.set_cross_upnl_haircut_bps(value);
  }

  get_fee_balance(): bigint {
    const offset = 407;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_fee_balance(value: bigint): void {
    const offset = 407;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get fee_balance(): bigint {
    return this.get_fee_balance();
  }

  set fee_balance(value: bigint) {
    this.set_fee_balance(value);
  }

  get_insurance_balance(): bigint {
    const offset = 415;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_insurance_balance(value: bigint): void {
    const offset = 415;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get insurance_balance(): bigint {
    return this.get_insurance_balance();
  }

  set insurance_balance(value: bigint) {
    this.set_insurance_balance(value);
  }

  get_epoch_if_drawn(): bigint {
    const offset = 423;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_epoch_if_drawn(value: bigint): void {
    const offset = 423;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get epoch_if_drawn(): bigint {
    return this.get_epoch_if_drawn();
  }

  set epoch_if_drawn(value: bigint) {
    this.set_epoch_if_drawn(value);
  }

  get_epoch_soc_ticks(): bigint {
    const offset = 431;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_epoch_soc_ticks(value: bigint): void {
    const offset = 431;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get epoch_soc_ticks(): bigint {
    return this.get_epoch_soc_ticks();
  }

  set epoch_soc_ticks(value: bigint) {
    this.set_epoch_soc_ticks(value);
  }

  get_bad_debt_both(): bigint {
    const offset = 439;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_bad_debt_both(value: bigint): void {
    const offset = 439;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get bad_debt_both(): bigint {
    return this.get_bad_debt_both();
  }

  set bad_debt_both(value: bigint) {
    this.set_bad_debt_both(value);
  }

  get_loss_offset_long_lo(): bigint {
    const offset = 447;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_loss_offset_long_lo(value: bigint): void {
    const offset = 447;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get loss_offset_long_lo(): bigint {
    return this.get_loss_offset_long_lo();
  }

  set loss_offset_long_lo(value: bigint) {
    this.set_loss_offset_long_lo(value);
  }

  get_loss_offset_long_hi(): bigint {
    const offset = 455;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_loss_offset_long_hi(value: bigint): void {
    const offset = 455;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get loss_offset_long_hi(): bigint {
    return this.get_loss_offset_long_hi();
  }

  set loss_offset_long_hi(value: bigint) {
    this.set_loss_offset_long_hi(value);
  }

  get_loss_offset_short_lo(): bigint {
    const offset = 463;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_loss_offset_short_lo(value: bigint): void {
    const offset = 463;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get loss_offset_short_lo(): bigint {
    return this.get_loss_offset_short_lo();
  }

  set loss_offset_short_lo(value: bigint) {
    this.set_loss_offset_short_lo(value);
  }

  get_loss_offset_short_hi(): bigint {
    const offset = 471;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_loss_offset_short_hi(value: bigint): void {
    const offset = 471;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get loss_offset_short_hi(): bigint {
    return this.get_loss_offset_short_hi();
  }

  set loss_offset_short_hi(value: bigint) {
    this.set_loss_offset_short_hi(value);
  }

  get_epoch_id(): number {
    const offset = 479;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_epoch_id(value: number): void {
    const offset = 479;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get epoch_id(): number {
    return this.get_epoch_id();
  }

  set epoch_id(value: number) {
    this.set_epoch_id(value);
  }

  get_pending_maker_fee_ppm(): number {
    const offset = 483;
    return this.view.getInt16(offset, true); /* little-endian */
  }

  set_pending_maker_fee_ppm(value: number): void {
    const offset = 483;
    this.view.setInt16(offset, value, true); /* little-endian */
  }

  get pending_maker_fee_ppm(): number {
    return this.get_pending_maker_fee_ppm();
  }

  set pending_maker_fee_ppm(value: number) {
    this.set_pending_maker_fee_ppm(value);
  }

  get_if_liq_cap_bps(): number {
    const offset = 485;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_if_liq_cap_bps(value: number): void {
    const offset = 485;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get if_liq_cap_bps(): number {
    return this.get_if_liq_cap_bps();
  }

  set if_liq_cap_bps(value: number) {
    this.set_if_liq_cap_bps(value);
  }

  get_pending_taker_fee_ppm(): number {
    const offset = 487;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_pending_taker_fee_ppm(value: number): void {
    const offset = 487;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get pending_taker_fee_ppm(): number {
    return this.get_pending_taker_fee_ppm();
  }

  set pending_taker_fee_ppm(value: number) {
    this.set_pending_taker_fee_ppm(value);
  }

  get_pending_builder_fee_cap_ppm(): number {
    const offset = 491;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_pending_builder_fee_cap_ppm(value: number): void {
    const offset = 491;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get pending_builder_fee_cap_ppm(): number {
    return this.get_pending_builder_fee_cap_ppm();
  }

  set pending_builder_fee_cap_ppm(value: number) {
    this.set_pending_builder_fee_cap_ppm(value);
  }

  get_pending_activation_ns(): bigint {
    const offset = 495;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_pending_activation_ns(value: bigint): void {
    const offset = 495;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get pending_activation_ns(): bigint {
    return this.get_pending_activation_ns();
  }

  set pending_activation_ns(value: bigint) {
    this.set_pending_activation_ns(value);
  }

  get_platform_fee_balance(): bigint {
    const offset = 503;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_fee_balance(value: bigint): void {
    const offset = 503;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_fee_balance(): bigint {
    return this.get_platform_fee_balance();
  }

  set platform_fee_balance(value: bigint) {
    this.set_platform_fee_balance(value);
  }

  get_mm_ramp_from_bps(): number {
    const offset = 511;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_mm_ramp_from_bps(value: number): void {
    const offset = 511;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get mm_ramp_from_bps(): number {
    return this.get_mm_ramp_from_bps();
  }

  set mm_ramp_from_bps(value: number) {
    this.set_mm_ramp_from_bps(value);
  }

  get_config_flags(): number {
    const offset = 515;
    return this.view.getUint8(offset);
  }

  set_config_flags(value: number): void {
    const offset = 515;
    this.view.setUint8(offset, value);
  }

  get config_flags(): number {
    return this.get_config_flags();
  }

  set config_flags(value: number) {
    this.set_config_flags(value);
  }

  get_reserved6(): number[] {
    const offset = 516;
    const result: number[] = [];
    for (let i = 0; i < 3; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved6(value: number[]): void {
    const offset = 516;
    if (value.length !== 3) {
      throw new Error('Array length must be 3');
    }
    for (let i = 0; i < 3; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved6(): number[] {
    return this.get_reserved6();
  }

  set reserved6(value: number[]) {
    this.set_reserved6(value);
  }

  get_mm_ramp_start_ns(): bigint {
    const offset = 519;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mm_ramp_start_ns(value: bigint): void {
    const offset = 519;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mm_ramp_start_ns(): bigint {
    return this.get_mm_ramp_start_ns();
  }

  set mm_ramp_start_ns(value: bigint) {
    this.set_mm_ramp_start_ns(value);
  }

  get_mm_ramp_end_ns(): bigint {
    const offset = 527;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mm_ramp_end_ns(value: bigint): void {
    const offset = 527;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mm_ramp_end_ns(): bigint {
    return this.get_mm_ramp_end_ns();
  }

  set mm_ramp_end_ns(value: bigint) {
    this.set_mm_ramp_end_ns(value);
  }

  get_max_open_interest_lots(): bigint {
    const offset = 535;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_open_interest_lots(value: bigint): void {
    const offset = 535;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_open_interest_lots(): bigint {
    return this.get_max_open_interest_lots();
  }

  set max_open_interest_lots(value: bigint) {
    this.set_max_open_interest_lots(value);
  }

  get_position_bound_lots(): bigint {
    const offset = 543;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_position_bound_lots(value: bigint): void {
    const offset = 543;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get position_bound_lots(): bigint {
    return this.get_position_bound_lots();
  }

  set position_bound_lots(value: bigint) {
    this.set_position_bound_lots(value);
  }

  get_funding_round_ns(): bigint {
    const offset = 551;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_round_ns(value: bigint): void {
    const offset = 551;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_round_ns(): bigint {
    return this.get_funding_round_ns();
  }

  set funding_round_ns(value: bigint) {
    this.set_funding_round_ns(value);
  }

  get_funding_sample_ns(): bigint {
    const offset = 559;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_sample_ns(value: bigint): void {
    const offset = 559;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_sample_ns(): bigint {
    return this.get_funding_sample_ns();
  }

  set funding_sample_ns(value: bigint) {
    this.set_funding_sample_ns(value);
  }

  get_oracle_cooldown_until_ns(): bigint {
    const offset = 567;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_oracle_cooldown_until_ns(value: bigint): void {
    const offset = 567;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get oracle_cooldown_until_ns(): bigint {
    return this.get_oracle_cooldown_until_ns();
  }

  set oracle_cooldown_until_ns(value: bigint) {
    this.set_oracle_cooldown_until_ns(value);
  }

  get_pending_authority(): Pubkey {
    const offset = 575;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_pending_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 575;
    this.buffer.set(sourceBytes, offset);
  }

  get pending_authority(): Pubkey {
    return this.get_pending_authority();
  }

  set pending_authority(value: Pubkey) {
    this.set_pending_authority(value);
  }

  get_pending_authority_proposer(): Pubkey {
    const offset = 607;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_pending_authority_proposer(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 607;
    this.buffer.set(sourceBytes, offset);
  }

  get pending_authority_proposer(): Pubkey {
    return this.get_pending_authority_proposer();
  }

  set pending_authority_proposer(value: Pubkey) {
    this.set_pending_authority_proposer(value);
  }

  get_seat_bond(): bigint {
    const offset = 639;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_seat_bond(value: bigint): void {
    const offset = 639;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get seat_bond(): bigint {
    return this.get_seat_bond();
  }

  set seat_bond(value: bigint) {
    this.set_seat_bond(value);
  }

  get_max_orders_per_seat(): number {
    const offset = 647;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_orders_per_seat(value: number): void {
    const offset = 647;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_orders_per_seat(): number {
    return this.get_max_orders_per_seat();
  }

  set max_orders_per_seat(value: number) {
    this.set_max_orders_per_seat(value);
  }

  get_reserved7(): number {
    const offset = 651;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved7(value: number): void {
    const offset = 651;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved7(): number {
    return this.get_reserved7();
  }

  set reserved7(value: number) {
    this.set_reserved7(value);
  }

  get_funding_forfeit(): bigint {
    const offset = 655;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_forfeit(value: bigint): void {
    const offset = 655;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_forfeit(): bigint {
    return this.get_funding_forfeit();
  }

  set funding_forfeit(value: bigint) {
    this.set_funding_forfeit(value);
  }

  get_seat_bond_balance(): bigint {
    const offset = 663;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_seat_bond_balance(value: bigint): void {
    const offset = 663;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get seat_bond_balance(): bigint {
    return this.get_seat_bond_balance();
  }

  set seat_bond_balance(value: bigint) {
    this.set_seat_bond_balance(value);
  }

  get_reserved8(): number[] {
    const offset = 671;
    const result: number[] = [];
    for (let i = 0; i < 96; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved8(value: number[]): void {
    const offset = 671;
    if (value.length !== 96) {
      throw new Error('Array length must be 96');
    }
    for (let i = 0; i < 96; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved8(): number[] {
    return this.get_reserved8();
  }

  set reserved8(value: number[]) {
    this.set_reserved8(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketAccountPayload.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketAccountPayload, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(): bigint {
    return this.__tnFootprintInternal(Object.create(null));
  }

  static footprint(): number {
    const irResult = this.footprintIr();
      const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) {
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketAccountPayload');
    }
    return __tnBigIntToNumber(irResult, 'MarketAccountPayload::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 767) return { ok: false, code: "tn.buffer_too_small", consumed: 767 };
    return { ok: true, consumed: 767 };
  }

  static from_array(buffer: Uint8Array): MarketAccountPayload | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketAccountPayload(buffer);
  }

}

export class MarketAccountPayloadBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(767);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_status_flags(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_exchange_status_flags(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_risk_flags(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_socialize_cap_bps(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_if_epoch_budget_bps(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_lot_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  set_tick_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    return this;
  }

  set_next_order_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    return this;
  }

  set_price_cap(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(31, cast, true);
    return this;
  }

  set_max_position_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(39, cast, true);
    return this;
  }

  set_open_interest_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(47, cast, true);
    return this;
  }

  set_bad_debt(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(55, cast, true);
    return this;
  }

  set_order_entry_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("order_entry_pubkey expects 32 bytes");
    this.buffer.set(value, 63);
    return this;
  }

  set_bids_cbook_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("bids_cbook_pubkey expects 32 bytes");
    this.buffer.set(value, 95);
    return this;
  }

  set_asks_cbook_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("asks_cbook_pubkey expects 32 bytes");
    this.buffer.set(value, 127);
    return this;
  }

  set_quote_vault_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("quote_vault_pubkey expects 32 bytes");
    this.buffer.set(value, 159);
    return this;
  }

  set_market_authority_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market_authority_pubkey expects 32 bytes");
    this.buffer.set(value, 191);
    return this;
  }

  set_oracle_feed_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("oracle_feed_pubkey expects 32 bytes");
    this.buffer.set(value, 223);
    return this;
  }

  set_mark_num(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(255, cast, true);
    return this;
  }

  set_mark_den(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(263, cast, true);
    return this;
  }

  set_initial_margin_bps(value: number): this {
    this.view.setUint32(271, value, true);
    return this;
  }

  set_maintenance_margin_bps(value: number): this {
    this.view.setUint32(275, value, true);
    return this;
  }

  set_liquidation_fee_bps(value: number): this {
    this.view.setUint32(279, value, true);
    return this;
  }

  set_oracle_exponent(value: number): this {
    this.view.setInt32(283, value, true);
    return this;
  }

  set_max_mark_age_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(287, cast, true);
    return this;
  }

  set_taker_fee_ppm(value: number): this {
    this.view.setUint32(295, value, true);
    return this;
  }

  set_maker_fee_ppm(value: number): this {
    this.view.setInt32(299, value, true);
    return this;
  }

  set_builder_fee_cap_ppm(value: number): this {
    this.view.setUint32(303, value, true);
    return this;
  }

  set_fee_insurance_share_ppm(value: number): this {
    this.view.setUint32(307, value, true);
    return this;
  }

  set_liq_insurance_share_ppm(value: number): this {
    this.view.setUint32(311, value, true);
    return this;
  }

  set_bankrupt_liq_reward_bps(value: number): this {
    this.view.setUint16(315, value, true);
    return this;
  }

  set_fee_flags(value: number): this {
    this.view.setUint8(317, value);
    return this;
  }

  set_mark_source(value: number): this {
    this.view.setUint8(318, value);
    return this;
  }

  set_funding_index_lo(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(319, cast, true);
    return this;
  }

  set_funding_index_hi(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(327, cast, true);
    return this;
  }

  set_funding_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(335, cast, true);
    return this;
  }

  set_funding_last_round_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(343, cast, true);
    return this;
  }

  set_funding_last_sample_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(351, cast, true);
    return this;
  }

  set_funding_premium_sum(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(359, cast, true);
    return this;
  }

  set_funding_impact_notional(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(367, cast, true);
    return this;
  }

  set_funding_rate(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(375, cast, true);
    return this;
  }

  set_funding_interest_rate(value: number): this {
    this.view.setUint32(383, value, true);
    return this;
  }

  set_funding_clamp_small(value: number): this {
    this.view.setUint32(387, value, true);
    return this;
  }

  set_funding_clamp_big(value: number): this {
    this.view.setUint32(391, value, true);
    return this;
  }

  set_funding_premium_multiplier(value: number): this {
    this.view.setUint32(395, value, true);
    return this;
  }

  set_funding_sample_cnt(value: number): this {
    this.view.setUint32(399, value, true);
    return this;
  }

  set_cross_upnl_haircut_bps(value: number): this {
    this.view.setUint32(403, value, true);
    return this;
  }

  set_fee_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(407, cast, true);
    return this;
  }

  set_insurance_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(415, cast, true);
    return this;
  }

  set_epoch_if_drawn(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(423, cast, true);
    return this;
  }

  set_epoch_soc_ticks(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(431, cast, true);
    return this;
  }

  set_bad_debt_both(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(439, cast, true);
    return this;
  }

  set_loss_offset_long_lo(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(447, cast, true);
    return this;
  }

  set_loss_offset_long_hi(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(455, cast, true);
    return this;
  }

  set_loss_offset_short_lo(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(463, cast, true);
    return this;
  }

  set_loss_offset_short_hi(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(471, cast, true);
    return this;
  }

  set_epoch_id(value: number): this {
    this.view.setUint32(479, value, true);
    return this;
  }

  set_pending_maker_fee_ppm(value: number): this {
    this.view.setInt16(483, value, true);
    return this;
  }

  set_if_liq_cap_bps(value: number): this {
    this.view.setUint16(485, value, true);
    return this;
  }

  set_pending_taker_fee_ppm(value: number): this {
    this.view.setUint32(487, value, true);
    return this;
  }

  set_pending_builder_fee_cap_ppm(value: number): this {
    this.view.setUint32(491, value, true);
    return this;
  }

  set_pending_activation_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(495, cast, true);
    return this;
  }

  set_platform_fee_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(503, cast, true);
    return this;
  }

  set_mm_ramp_from_bps(value: number): this {
    this.view.setUint32(511, value, true);
    return this;
  }

  set_config_flags(value: number): this {
    this.view.setUint8(515, value);
    return this;
  }

  set_reserved6(values: number[]): this {
    if (values.length !== 3) throw new Error("reserved6 expects 3 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 516 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_mm_ramp_start_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(519, cast, true);
    return this;
  }

  set_mm_ramp_end_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(527, cast, true);
    return this;
  }

  set_max_open_interest_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(535, cast, true);
    return this;
  }

  set_position_bound_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(543, cast, true);
    return this;
  }

  set_funding_round_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(551, cast, true);
    return this;
  }

  set_funding_sample_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(559, cast, true);
    return this;
  }

  set_oracle_cooldown_until_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(567, cast, true);
    return this;
  }

  set_pending_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pending_authority expects 32 bytes");
    this.buffer.set(value, 575);
    return this;
  }

  set_pending_authority_proposer(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pending_authority_proposer expects 32 bytes");
    this.buffer.set(value, 607);
    return this;
  }

  set_seat_bond(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(639, cast, true);
    return this;
  }

  set_max_orders_per_seat(value: number): this {
    this.view.setUint32(647, value, true);
    return this;
  }

  set_reserved7(value: number): this {
    this.view.setUint32(651, value, true);
    return this;
  }

  set_funding_forfeit(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(655, cast, true);
    return this;
  }

  set_seat_bond_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(663, cast, true);
    return this;
  }

  set_reserved8(values: number[]): this {
    if (values.length !== 96) throw new Error("reserved8 expects 96 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 671 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketAccountPayload", MarketAccountPayload.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketAccountPayload", MarketAccountPayload.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketAccountPayload {
    const view = MarketAccountPayload.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketAccountPayload");
    return view;
  }
}

__tnRegisterFootprint("MarketAccountPayload", (params) => MarketAccountPayload.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketAccountPayload", (buffer, params) => MarketAccountPayload.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketAccountPayload", (buffer) => { const result = MarketAccountPayload.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
