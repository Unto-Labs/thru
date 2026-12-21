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

/* ----- TYPE DEFINITION FOR MarketConfigBundle ----- */

const __tn_ir_MarketConfigBundle = {
  typeName: "MarketConfigBundle",
  root: { op: "const", value: 168n }
} as const;

export class MarketConfigBundle {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketConfigBundle {
    if (!buffer || buffer.length === undefined) throw new Error("MarketConfigBundle.__tnCreateView requires a Uint8Array");
    return new MarketConfigBundle(new Uint8Array(buffer));
  }

  static builder(): MarketConfigBundleBuilder {
    return new MarketConfigBundleBuilder();
  }

  static fromBuilder(builder: MarketConfigBundleBuilder): MarketConfigBundle | null {
    const buffer = builder.build();
    return MarketConfigBundle.from_array(buffer);
  }

  get_present(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_present(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get present(): number {
    return this.get_present();
  }

  set present(value: number) {
    this.set_present(value);
  }

  get_initial_margin_bps(): number {
    const offset = 4;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_initial_margin_bps(value: number): void {
    const offset = 4;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get initial_margin_bps(): number {
    return this.get_initial_margin_bps();
  }

  set initial_margin_bps(value: number) {
    this.set_initial_margin_bps(value);
  }

  get_maintenance_margin_bps(): number {
    const offset = 8;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_maintenance_margin_bps(value: number): void {
    const offset = 8;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get maintenance_margin_bps(): number {
    return this.get_maintenance_margin_bps();
  }

  set maintenance_margin_bps(value: number) {
    this.set_maintenance_margin_bps(value);
  }

  get_liquidation_fee_bps(): number {
    const offset = 12;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_liquidation_fee_bps(value: number): void {
    const offset = 12;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get liquidation_fee_bps(): number {
    return this.get_liquidation_fee_bps();
  }

  set liquidation_fee_bps(value: number) {
    this.set_liquidation_fee_bps(value);
  }

  get_mm_ramp_ns(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mm_ramp_ns(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mm_ramp_ns(): bigint {
    return this.get_mm_ramp_ns();
  }

  set mm_ramp_ns(value: bigint) {
    this.set_mm_ramp_ns(value);
  }

  get_max_position_lots(): bigint {
    const offset = 24;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_position_lots(value: bigint): void {
    const offset = 24;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_position_lots(): bigint {
    return this.get_max_position_lots();
  }

  set max_position_lots(value: bigint) {
    this.set_max_position_lots(value);
  }

  get_max_open_interest_lots(): bigint {
    const offset = 32;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_open_interest_lots(value: bigint): void {
    const offset = 32;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_open_interest_lots(): bigint {
    return this.get_max_open_interest_lots();
  }

  set max_open_interest_lots(value: bigint) {
    this.set_max_open_interest_lots(value);
  }

  get_funding_interest_rate(): number {
    const offset = 40;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_interest_rate(value: number): void {
    const offset = 40;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_interest_rate(): number {
    return this.get_funding_interest_rate();
  }

  set funding_interest_rate(value: number) {
    this.set_funding_interest_rate(value);
  }

  get_funding_clamp_small(): number {
    const offset = 44;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_clamp_small(value: number): void {
    const offset = 44;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_clamp_small(): number {
    return this.get_funding_clamp_small();
  }

  set funding_clamp_small(value: number) {
    this.set_funding_clamp_small(value);
  }

  get_funding_clamp_big(): number {
    const offset = 48;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_clamp_big(value: number): void {
    const offset = 48;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_clamp_big(): number {
    return this.get_funding_clamp_big();
  }

  set funding_clamp_big(value: number) {
    this.set_funding_clamp_big(value);
  }

  get_funding_premium_multiplier(): number {
    const offset = 52;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_funding_premium_multiplier(value: number): void {
    const offset = 52;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get funding_premium_multiplier(): number {
    return this.get_funding_premium_multiplier();
  }

  set funding_premium_multiplier(value: number) {
    this.set_funding_premium_multiplier(value);
  }

  get_funding_impact_notional(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_impact_notional(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_impact_notional(): bigint {
    return this.get_funding_impact_notional();
  }

  set funding_impact_notional(value: bigint) {
    this.set_funding_impact_notional(value);
  }

  get_funding_round_ns(): bigint {
    const offset = 64;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_round_ns(value: bigint): void {
    const offset = 64;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_round_ns(): bigint {
    return this.get_funding_round_ns();
  }

  set funding_round_ns(value: bigint) {
    this.set_funding_round_ns(value);
  }

  get_funding_sample_ns(): bigint {
    const offset = 72;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_sample_ns(value: bigint): void {
    const offset = 72;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_sample_ns(): bigint {
    return this.get_funding_sample_ns();
  }

  set funding_sample_ns(value: bigint) {
    this.set_funding_sample_ns(value);
  }

  get_oracle_feed(): Pubkey {
    const offset = 80;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_oracle_feed(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 80;
    this.buffer.set(sourceBytes, offset);
  }

  get oracle_feed(): Pubkey {
    return this.get_oracle_feed();
  }

  set oracle_feed(value: Pubkey) {
    this.set_oracle_feed(value);
  }

  get_mark_num(): bigint {
    const offset = 112;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_num(value: bigint): void {
    const offset = 112;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_num(): bigint {
    return this.get_mark_num();
  }

  set mark_num(value: bigint) {
    this.set_mark_num(value);
  }

  get_mark_den(): bigint {
    const offset = 120;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_den(value: bigint): void {
    const offset = 120;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_den(): bigint {
    return this.get_mark_den();
  }

  set mark_den(value: bigint) {
    this.set_mark_den(value);
  }

  get_oracle_exponent(): number {
    const offset = 128;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_oracle_exponent(value: number): void {
    const offset = 128;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get oracle_exponent(): number {
    return this.get_oracle_exponent();
  }

  set oracle_exponent(value: number) {
    this.set_oracle_exponent(value);
  }

  get_reserved0(): number {
    const offset = 132;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 132;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_max_mark_age_ns(): bigint {
    const offset = 136;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_mark_age_ns(value: bigint): void {
    const offset = 136;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_mark_age_ns(): bigint {
    return this.get_max_mark_age_ns();
  }

  set max_mark_age_ns(value: bigint) {
    this.set_max_mark_age_ns(value);
  }

  get_price_cap(): bigint {
    const offset = 144;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price_cap(value: bigint): void {
    const offset = 144;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price_cap(): bigint {
    return this.get_price_cap();
  }

  set price_cap(value: bigint) {
    this.set_price_cap(value);
  }

  get_socialize_cap_bps(): number {
    const offset = 152;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_socialize_cap_bps(value: number): void {
    const offset = 152;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get socialize_cap_bps(): number {
    return this.get_socialize_cap_bps();
  }

  set socialize_cap_bps(value: number) {
    this.set_socialize_cap_bps(value);
  }

  get_if_epoch_budget_bps(): number {
    const offset = 154;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_if_epoch_budget_bps(value: number): void {
    const offset = 154;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get if_epoch_budget_bps(): number {
    return this.get_if_epoch_budget_bps();
  }

  set if_epoch_budget_bps(value: number) {
    this.set_if_epoch_budget_bps(value);
  }

  get_bankrupt_liq_reward_bps(): number {
    const offset = 156;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_bankrupt_liq_reward_bps(value: number): void {
    const offset = 156;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get bankrupt_liq_reward_bps(): number {
    return this.get_bankrupt_liq_reward_bps();
  }

  set bankrupt_liq_reward_bps(value: number) {
    this.set_bankrupt_liq_reward_bps(value);
  }

  get_if_liq_cap_bps(): number {
    const offset = 158;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_if_liq_cap_bps(value: number): void {
    const offset = 158;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get if_liq_cap_bps(): number {
    return this.get_if_liq_cap_bps();
  }

  set if_liq_cap_bps(value: number) {
    this.set_if_liq_cap_bps(value);
  }

  get_cross_upnl_haircut_bps(): number {
    const offset = 160;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_cross_upnl_haircut_bps(value: number): void {
    const offset = 160;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get cross_upnl_haircut_bps(): number {
    return this.get_cross_upnl_haircut_bps();
  }

  set cross_upnl_haircut_bps(value: number) {
    this.set_cross_upnl_haircut_bps(value);
  }

  get_max_orders_per_seat(): number {
    const offset = 164;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_orders_per_seat(value: number): void {
    const offset = 164;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_orders_per_seat(): number {
    return this.get_max_orders_per_seat();
  }

  set max_orders_per_seat(value: number) {
    this.set_max_orders_per_seat(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketConfigBundle.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketConfigBundle, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketConfigBundle');
    }
    return __tnBigIntToNumber(irResult, 'MarketConfigBundle::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 168) return { ok: false, code: "tn.buffer_too_small", consumed: 168 };
    return { ok: true, consumed: 168 };
  }

  static from_array(buffer: Uint8Array): MarketConfigBundle | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketConfigBundle(buffer);
  }

}

export class MarketConfigBundleBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(168);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_present(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_initial_margin_bps(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  set_maintenance_margin_bps(value: number): this {
    this.view.setUint32(8, value, true);
    return this;
  }

  set_liquidation_fee_bps(value: number): this {
    this.view.setUint32(12, value, true);
    return this;
  }

  set_mm_ramp_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(16, cast, true);
    return this;
  }

  set_max_position_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(24, cast, true);
    return this;
  }

  set_max_open_interest_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(32, cast, true);
    return this;
  }

  set_funding_interest_rate(value: number): this {
    this.view.setUint32(40, value, true);
    return this;
  }

  set_funding_clamp_small(value: number): this {
    this.view.setUint32(44, value, true);
    return this;
  }

  set_funding_clamp_big(value: number): this {
    this.view.setUint32(48, value, true);
    return this;
  }

  set_funding_premium_multiplier(value: number): this {
    this.view.setUint32(52, value, true);
    return this;
  }

  set_funding_impact_notional(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  set_funding_round_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(64, cast, true);
    return this;
  }

  set_funding_sample_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(72, cast, true);
    return this;
  }

  set_oracle_feed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("oracle_feed expects 32 bytes");
    this.buffer.set(value, 80);
    return this;
  }

  set_mark_num(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(112, cast, true);
    return this;
  }

  set_mark_den(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(120, cast, true);
    return this;
  }

  set_oracle_exponent(value: number): this {
    this.view.setInt32(128, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(132, value, true);
    return this;
  }

  set_max_mark_age_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(136, cast, true);
    return this;
  }

  set_price_cap(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(144, cast, true);
    return this;
  }

  set_socialize_cap_bps(value: number): this {
    this.view.setUint16(152, value, true);
    return this;
  }

  set_if_epoch_budget_bps(value: number): this {
    this.view.setUint16(154, value, true);
    return this;
  }

  set_bankrupt_liq_reward_bps(value: number): this {
    this.view.setUint16(156, value, true);
    return this;
  }

  set_if_liq_cap_bps(value: number): this {
    this.view.setUint16(158, value, true);
    return this;
  }

  set_cross_upnl_haircut_bps(value: number): this {
    this.view.setUint32(160, value, true);
    return this;
  }

  set_max_orders_per_seat(value: number): this {
    this.view.setUint32(164, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketConfigBundle", MarketConfigBundle.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketConfigBundle", MarketConfigBundle.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketConfigBundle {
    const view = MarketConfigBundle.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketConfigBundle");
    return view;
  }
}

__tnRegisterFootprint("MarketConfigBundle", (params) => MarketConfigBundle.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketConfigBundle", (buffer, params) => MarketConfigBundle.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketConfigBundle", (buffer) => { const result = MarketConfigBundle.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
