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

/* ----- TYPE DEFINITION FOR MarkAccountPayload ----- */

const __tn_ir_MarkAccountPayload = {
  typeName: "MarkAccountPayload",
  root: { op: "const", value: 439n }
} as const;

export class MarkAccountPayload {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarkAccountPayload {
    if (!buffer || buffer.length === undefined) throw new Error("MarkAccountPayload.__tnCreateView requires a Uint8Array");
    return new MarkAccountPayload(new Uint8Array(buffer));
  }

  static builder(): MarkAccountPayloadBuilder {
    return new MarkAccountPayloadBuilder();
  }

  static fromBuilder(builder: MarkAccountPayloadBuilder): MarkAccountPayload | null {
    const buffer = builder.build();
    return MarkAccountPayload.from_array(buffer);
  }

  get_mark_source(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_mark_source(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get mark_source(): number {
    return this.get_mark_source();
  }

  set mark_source(value: number) {
    this.set_mark_source(value);
  }

  get_phase(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_phase(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get phase(): number {
    return this.get_phase();
  }

  set phase(value: number) {
    this.set_phase(value);
  }

  get_flags(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_flags(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get flags(): number {
    return this.get_flags();
  }

  set flags(value: number) {
    this.set_flags(value);
  }

  get_move_cap_bps(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_move_cap_bps(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get move_cap_bps(): number {
    return this.get_move_cap_bps();
  }

  set move_cap_bps(value: number) {
    this.set_move_cap_bps(value);
  }

  get_basis_cap_bps(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_basis_cap_bps(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get basis_cap_bps(): number {
    return this.get_basis_cap_bps();
  }

  set basis_cap_bps(value: number) {
    this.set_basis_cap_bps(value);
  }

  get_market(): Pubkey {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_creator(): Pubkey {
    const offset = 39;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_creator(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 39;
    this.buffer.set(sourceBytes, offset);
  }

  get creator(): Pubkey {
    return this.get_creator();
  }

  set creator(value: Pubkey) {
    this.set_creator(value);
  }

  get_origin(): Pubkey {
    const offset = 71;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_origin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 71;
    this.buffer.set(sourceBytes, offset);
  }

  get origin(): Pubkey {
    return this.get_origin();
  }

  set origin(value: Pubkey) {
    this.set_origin(value);
  }

  get_feed(): Pubkey {
    const offset = 103;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_feed(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 103;
    this.buffer.set(sourceBytes, offset);
  }

  get feed(): Pubkey {
    return this.get_feed();
  }

  set feed(value: Pubkey) {
    this.set_feed(value);
  }

  get_ema_window_ns(): bigint {
    const offset = 135;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_ema_window_ns(value: bigint): void {
    const offset = 135;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get ema_window_ns(): bigint {
    return this.get_ema_window_ns();
  }

  set ema_window_ns(value: bigint) {
    this.set_ema_window_ns(value);
  }

  get_impact_notional(): bigint {
    const offset = 143;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_impact_notional(value: bigint): void {
    const offset = 143;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get impact_notional(): bigint {
    return this.get_impact_notional();
  }

  set impact_notional(value: bigint) {
    this.set_impact_notional(value);
  }

  get_band_min(): bigint {
    const offset = 151;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_band_min(value: bigint): void {
    const offset = 151;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get band_min(): bigint {
    return this.get_band_min();
  }

  set band_min(value: bigint) {
    this.set_band_min(value);
  }

  get_band_max(): bigint {
    const offset = 159;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_band_max(value: bigint): void {
    const offset = 159;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get band_max(): bigint {
    return this.get_band_max();
  }

  set band_max(value: bigint) {
    this.set_band_max(value);
  }

  get_mark(): bigint {
    const offset = 167;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark(value: bigint): void {
    const offset = 167;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark(): bigint {
    return this.get_mark();
  }

  set mark(value: bigint) {
    this.set_mark(value);
  }

  get_ema(): bigint {
    const offset = 175;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_ema(value: bigint): void {
    const offset = 175;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get ema(): bigint {
    return this.get_ema();
  }

  set ema(value: bigint) {
    this.set_ema(value);
  }

  get_ema_frac(): number {
    const offset = 183;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_ema_frac(value: number): void {
    const offset = 183;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get ema_frac(): number {
    return this.get_ema_frac();
  }

  set ema_frac(value: number) {
    this.set_ema_frac(value);
  }

  get_stable_range_bps(): number {
    const offset = 187;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_stable_range_bps(value: number): void {
    const offset = 187;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get stable_range_bps(): number {
    return this.get_stable_range_bps();
  }

  set stable_range_bps(value: number) {
    this.set_stable_range_bps(value);
  }

  get_basis(): bigint {
    const offset = 191;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_basis(value: bigint): void {
    const offset = 191;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get basis(): bigint {
    return this.get_basis();
  }

  set basis(value: bigint) {
    this.set_basis(value);
  }

  get_basis_frac(): number {
    const offset = 199;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_basis_frac(value: number): void {
    const offset = 199;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get basis_frac(): number {
    return this.get_basis_frac();
  }

  set basis_frac(value: number) {
    this.set_basis_frac(value);
  }

  get_basis_rate_bps(): number {
    const offset = 203;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_basis_rate_bps(value: number): void {
    const offset = 203;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get basis_rate_bps(): number {
    return this.get_basis_rate_bps();
  }

  set basis_rate_bps(value: number) {
    this.set_basis_rate_bps(value);
  }

  get_last_update_ns(): bigint {
    const offset = 207;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_last_update_ns(value: bigint): void {
    const offset = 207;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get last_update_ns(): bigint {
    return this.get_last_update_ns();
  }

  set last_update_ns(value: bigint) {
    this.set_last_update_ns(value);
  }

  get_last_sample_ns(): bigint {
    const offset = 215;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_last_sample_ns(value: bigint): void {
    const offset = 215;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get last_sample_ns(): bigint {
    return this.get_last_sample_ns();
  }

  set last_sample_ns(value: bigint) {
    this.set_last_sample_ns(value);
  }

  get_index(): bigint {
    const offset = 223;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_index(value: bigint): void {
    const offset = 223;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get index(): bigint {
    return this.get_index();
  }

  set index(value: bigint) {
    this.set_index(value);
  }

  get_min_notice_ns(): bigint {
    const offset = 231;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_min_notice_ns(value: bigint): void {
    const offset = 231;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get min_notice_ns(): bigint {
    return this.get_min_notice_ns();
  }

  set min_notice_ns(value: bigint) {
    this.set_min_notice_ns(value);
  }

  get_blend_window_ns(): bigint {
    const offset = 239;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_blend_window_ns(value: bigint): void {
    const offset = 239;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get blend_window_ns(): bigint {
    return this.get_blend_window_ns();
  }

  set blend_window_ns(value: bigint) {
    this.set_blend_window_ns(value);
  }

  get_stable_ns(): bigint {
    const offset = 247;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_stable_ns(value: bigint): void {
    const offset = 247;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get stable_ns(): bigint {
    return this.get_stable_ns();
  }

  set stable_ns(value: bigint) {
    this.set_stable_ns(value);
  }

  get_guard_ns(): bigint {
    const offset = 255;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_guard_ns(value: bigint): void {
    const offset = 255;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get guard_ns(): bigint {
    return this.get_guard_ns();
  }

  set guard_ns(value: bigint) {
    this.set_guard_ns(value);
  }

  get_conversion_at_ns(): bigint {
    const offset = 263;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_conversion_at_ns(value: bigint): void {
    const offset = 263;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get conversion_at_ns(): bigint {
    return this.get_conversion_at_ns();
  }

  set conversion_at_ns(value: bigint) {
    this.set_conversion_at_ns(value);
  }

  get_feed_live_since_ns(): bigint {
    const offset = 271;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_feed_live_since_ns(value: bigint): void {
    const offset = 271;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get feed_live_since_ns(): bigint {
    return this.get_feed_live_since_ns();
  }

  set feed_live_since_ns(value: bigint) {
    this.set_feed_live_since_ns(value);
  }

  get_feed_seen_ns(): bigint {
    const offset = 279;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_feed_seen_ns(value: bigint): void {
    const offset = 279;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get feed_seen_ns(): bigint {
    return this.get_feed_seen_ns();
  }

  set feed_seen_ns(value: bigint) {
    this.set_feed_seen_ns(value);
  }

  get_feed_lo(): bigint {
    const offset = 287;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_feed_lo(value: bigint): void {
    const offset = 287;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get feed_lo(): bigint {
    return this.get_feed_lo();
  }

  set feed_lo(value: bigint) {
    this.set_feed_lo(value);
  }

  get_feed_hi(): bigint {
    const offset = 295;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_feed_hi(value: bigint): void {
    const offset = 295;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get feed_hi(): bigint {
    return this.get_feed_hi();
  }

  set feed_hi(value: bigint) {
    this.set_feed_hi(value);
  }

  get_blend_start_ns(): bigint {
    const offset = 303;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_blend_start_ns(value: bigint): void {
    const offset = 303;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get blend_start_ns(): bigint {
    return this.get_blend_start_ns();
  }

  set blend_start_ns(value: bigint) {
    this.set_blend_start_ns(value);
  }

  get_target_mark_num(): bigint {
    const offset = 311;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_target_mark_num(value: bigint): void {
    const offset = 311;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get target_mark_num(): bigint {
    return this.get_target_mark_num();
  }

  set target_mark_num(value: bigint) {
    this.set_target_mark_num(value);
  }

  get_target_mark_den(): bigint {
    const offset = 319;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_target_mark_den(value: bigint): void {
    const offset = 319;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get target_mark_den(): bigint {
    return this.get_target_mark_den();
  }

  set target_mark_den(value: bigint) {
    this.set_target_mark_den(value);
  }

  get_target_exponent(): number {
    const offset = 327;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_target_exponent(value: number): void {
    const offset = 327;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get target_exponent(): number {
    return this.get_target_exponent();
  }

  set target_exponent(value: number) {
    this.set_target_exponent(value);
  }

  get_settle_cursor(): number {
    const offset = 331;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_settle_cursor(value: number): void {
    const offset = 331;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get settle_cursor(): number {
    return this.get_settle_cursor();
  }

  set settle_cursor(value: number) {
    this.set_settle_cursor(value);
  }

  get_settle_at_ns(): bigint {
    const offset = 335;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_at_ns(value: bigint): void {
    const offset = 335;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_at_ns(): bigint {
    return this.get_settle_at_ns();
  }

  set settle_at_ns(value: bigint) {
    this.set_settle_at_ns(value);
  }

  get_settle_window_ns(): bigint {
    const offset = 343;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_window_ns(value: bigint): void {
    const offset = 343;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_window_ns(): bigint {
    return this.get_settle_window_ns();
  }

  set settle_window_ns(value: bigint) {
    this.set_settle_window_ns(value);
  }

  get_reduce_only_ns(): bigint {
    const offset = 351;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_reduce_only_ns(value: bigint): void {
    const offset = 351;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get reduce_only_ns(): bigint {
    return this.get_reduce_only_ns();
  }

  set reduce_only_ns(value: bigint) {
    this.set_reduce_only_ns(value);
  }

  get_twap_sum_lo(): bigint {
    const offset = 359;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_twap_sum_lo(value: bigint): void {
    const offset = 359;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get twap_sum_lo(): bigint {
    return this.get_twap_sum_lo();
  }

  set twap_sum_lo(value: bigint) {
    this.set_twap_sum_lo(value);
  }

  get_twap_sum_hi(): bigint {
    const offset = 367;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_twap_sum_hi(value: bigint): void {
    const offset = 367;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get twap_sum_hi(): bigint {
    return this.get_twap_sum_hi();
  }

  set twap_sum_hi(value: bigint) {
    this.set_twap_sum_hi(value);
  }

  get_twap_dt_ns(): bigint {
    const offset = 375;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_twap_dt_ns(value: bigint): void {
    const offset = 375;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get twap_dt_ns(): bigint {
    return this.get_twap_dt_ns();
  }

  set twap_dt_ns(value: bigint) {
    this.set_twap_dt_ns(value);
  }

  get_twap_last_ns(): bigint {
    const offset = 383;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_twap_last_ns(value: bigint): void {
    const offset = 383;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get twap_last_ns(): bigint {
    return this.get_twap_last_ns();
  }

  set twap_last_ns(value: bigint) {
    this.set_twap_last_ns(value);
  }

  get_twap_last_px(): bigint {
    const offset = 391;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_twap_last_px(value: bigint): void {
    const offset = 391;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get twap_last_px(): bigint {
    return this.get_twap_last_px();
  }

  set twap_last_px(value: bigint) {
    this.set_twap_last_px(value);
  }

  get_settle_price(): bigint {
    const offset = 399;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_price(value: bigint): void {
    const offset = 399;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_price(): bigint {
    return this.get_settle_price();
  }

  set settle_price(value: bigint) {
    this.set_settle_price(value);
  }

  get_settled_seats(): bigint {
    const offset = 407;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settled_seats(value: bigint): void {
    const offset = 407;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settled_seats(): bigint {
    return this.get_settled_seats();
  }

  set settled_seats(value: bigint) {
    this.set_settled_seats(value);
  }

  get_settle_short_lots(): bigint {
    const offset = 415;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_short_lots(value: bigint): void {
    const offset = 415;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_short_lots(): bigint {
    return this.get_settle_short_lots();
  }

  set settle_short_lots(value: bigint) {
    this.set_settle_short_lots(value);
  }

  get_settle_profit(): bigint {
    const offset = 423;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_profit(value: bigint): void {
    const offset = 423;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_profit(): bigint {
    return this.get_settle_profit();
  }

  set settle_profit(value: bigint) {
    this.set_settle_profit(value);
  }

  get_settle_haircut(): bigint {
    const offset = 431;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_haircut(value: bigint): void {
    const offset = 431;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_haircut(): bigint {
    return this.get_settle_haircut();
  }

  set settle_haircut(value: bigint) {
    this.set_settle_haircut(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarkAccountPayload.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarkAccountPayload, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarkAccountPayload');
    }
    return __tnBigIntToNumber(irResult, 'MarkAccountPayload::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 439) return { ok: false, code: "tn.buffer_too_small", consumed: 439 };
    return { ok: true, consumed: 439 };
  }

  static from_array(buffer: Uint8Array): MarkAccountPayload | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarkAccountPayload(buffer);
  }

}

export class MarkAccountPayloadBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(439);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_mark_source(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_phase(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_flags(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_move_cap_bps(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_basis_cap_bps(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 7);
    return this;
  }

  set_creator(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("creator expects 32 bytes");
    this.buffer.set(value, 39);
    return this;
  }

  set_origin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("origin expects 32 bytes");
    this.buffer.set(value, 71);
    return this;
  }

  set_feed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("feed expects 32 bytes");
    this.buffer.set(value, 103);
    return this;
  }

  set_ema_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(135, cast, true);
    return this;
  }

  set_impact_notional(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(143, cast, true);
    return this;
  }

  set_band_min(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(151, cast, true);
    return this;
  }

  set_band_max(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(159, cast, true);
    return this;
  }

  set_mark(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(167, cast, true);
    return this;
  }

  set_ema(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(175, cast, true);
    return this;
  }

  set_ema_frac(value: number): this {
    this.view.setUint32(183, value, true);
    return this;
  }

  set_stable_range_bps(value: number): this {
    this.view.setUint32(187, value, true);
    return this;
  }

  set_basis(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(191, cast, true);
    return this;
  }

  set_basis_frac(value: number): this {
    this.view.setUint32(199, value, true);
    return this;
  }

  set_basis_rate_bps(value: number): this {
    this.view.setUint32(203, value, true);
    return this;
  }

  set_last_update_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(207, cast, true);
    return this;
  }

  set_last_sample_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(215, cast, true);
    return this;
  }

  set_index(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(223, cast, true);
    return this;
  }

  set_min_notice_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(231, cast, true);
    return this;
  }

  set_blend_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(239, cast, true);
    return this;
  }

  set_stable_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(247, cast, true);
    return this;
  }

  set_guard_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(255, cast, true);
    return this;
  }

  set_conversion_at_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(263, cast, true);
    return this;
  }

  set_feed_live_since_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(271, cast, true);
    return this;
  }

  set_feed_seen_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(279, cast, true);
    return this;
  }

  set_feed_lo(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(287, cast, true);
    return this;
  }

  set_feed_hi(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(295, cast, true);
    return this;
  }

  set_blend_start_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(303, cast, true);
    return this;
  }

  set_target_mark_num(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(311, cast, true);
    return this;
  }

  set_target_mark_den(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(319, cast, true);
    return this;
  }

  set_target_exponent(value: number): this {
    this.view.setInt32(327, value, true);
    return this;
  }

  set_settle_cursor(value: number): this {
    this.view.setUint32(331, value, true);
    return this;
  }

  set_settle_at_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(335, cast, true);
    return this;
  }

  set_settle_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(343, cast, true);
    return this;
  }

  set_reduce_only_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(351, cast, true);
    return this;
  }

  set_twap_sum_lo(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(359, cast, true);
    return this;
  }

  set_twap_sum_hi(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(367, cast, true);
    return this;
  }

  set_twap_dt_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(375, cast, true);
    return this;
  }

  set_twap_last_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(383, cast, true);
    return this;
  }

  set_twap_last_px(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(391, cast, true);
    return this;
  }

  set_settle_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(399, cast, true);
    return this;
  }

  set_settled_seats(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(407, cast, true);
    return this;
  }

  set_settle_short_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(415, cast, true);
    return this;
  }

  set_settle_profit(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(423, cast, true);
    return this;
  }

  set_settle_haircut(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(431, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarkAccountPayload", MarkAccountPayload.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarkAccountPayload", MarkAccountPayload.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarkAccountPayload {
    const view = MarkAccountPayload.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarkAccountPayload");
    return view;
  }
}

__tnRegisterFootprint("MarkAccountPayload", (params) => MarkAccountPayload.__tnInvokeFootprint(params));
__tnRegisterValidate("MarkAccountPayload", (buffer, params) => MarkAccountPayload.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarkAccountPayload", (buffer) => { const result = MarkAccountPayload.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
