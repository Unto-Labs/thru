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

/* ----- TYPE DEFINITION FOR FeeEvent ----- */

const __tn_ir_FeeEvent = {
  typeName: "FeeEvent",
  root: { op: "const", value: 280n }
} as const;

export class FeeEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): FeeEvent {
    if (!buffer || buffer.length === undefined) throw new Error("FeeEvent.__tnCreateView requires a Uint8Array");
    return new FeeEvent(new Uint8Array(buffer));
  }

  static builder(): FeeEventBuilder {
    return new FeeEventBuilder();
  }

  static fromBuilder(builder: FeeEventBuilder): FeeEvent | null {
    const buffer = builder.build();
    return FeeEvent.from_array(buffer);
  }

  get_market(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_seat_idx(): number {
    const offset = 32;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_seat_idx(value: number): void {
    const offset = 32;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get seat_idx(): number {
    return this.get_seat_idx();
  }

  set seat_idx(value: number) {
    this.set_seat_idx(value);
  }

  get_builder_seat_idx(): number {
    const offset = 36;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_builder_seat_idx(value: number): void {
    const offset = 36;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get builder_seat_idx(): number {
    return this.get_builder_seat_idx();
  }

  set builder_seat_idx(value: number) {
    this.set_builder_seat_idx(value);
  }

  get_kind(): number {
    const offset = 40;
    return this.view.getUint8(offset);
  }

  set_kind(value: number): void {
    const offset = 40;
    this.view.setUint8(offset, value);
  }

  get kind(): number {
    return this.get_kind();
  }

  set kind(value: number) {
    this.set_kind(value);
  }

  get_fill_cnt(): number {
    const offset = 41;
    return this.view.getUint8(offset);
  }

  set_fill_cnt(value: number): void {
    const offset = 41;
    this.view.setUint8(offset, value);
  }

  get fill_cnt(): number {
    return this.get_fill_cnt();
  }

  set fill_cnt(value: number) {
    this.set_fill_cnt(value);
  }

  get_reserved0(): number[] {
    const offset = 42;
    const result: number[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 42;
    if (value.length !== 2) {
      throw new Error('Array length must be 2');
    }
    for (let i = 0; i < 2; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_taker_fee_ppm(): number {
    const offset = 44;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_taker_fee_ppm(value: number): void {
    const offset = 44;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get taker_fee_ppm(): number {
    return this.get_taker_fee_ppm();
  }

  set taker_fee_ppm(value: number) {
    this.set_taker_fee_ppm(value);
  }

  get_maker_rebate_ppm(): number {
    const offset = 48;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_maker_rebate_ppm(value: number): void {
    const offset = 48;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get maker_rebate_ppm(): number {
    return this.get_maker_rebate_ppm();
  }

  set maker_rebate_ppm(value: number) {
    this.set_maker_rebate_ppm(value);
  }

  get_builder_fee_ppm(): number {
    const offset = 52;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_builder_fee_ppm(value: number): void {
    const offset = 52;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get builder_fee_ppm(): number {
    return this.get_builder_fee_ppm();
  }

  set builder_fee_ppm(value: number) {
    this.set_builder_fee_ppm(value);
  }

  get_notional(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_notional(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get notional(): bigint {
    return this.get_notional();
  }

  set notional(value: bigint) {
    this.set_notional(value);
  }

  get_taker_fee(): bigint {
    const offset = 64;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_taker_fee(value: bigint): void {
    const offset = 64;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get taker_fee(): bigint {
    return this.get_taker_fee();
  }

  set taker_fee(value: bigint) {
    this.set_taker_fee(value);
  }

  get_taker_fee_waived(): bigint {
    const offset = 72;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_taker_fee_waived(value: bigint): void {
    const offset = 72;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get taker_fee_waived(): bigint {
    return this.get_taker_fee_waived();
  }

  set taker_fee_waived(value: bigint) {
    this.set_taker_fee_waived(value);
  }

  get_maker_rebates(): bigint {
    const offset = 80;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_rebates(value: bigint): void {
    const offset = 80;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_rebates(): bigint {
    return this.get_maker_rebates();
  }

  set maker_rebates(value: bigint) {
    this.set_maker_rebates(value);
  }

  get_builder_fee(): bigint {
    const offset = 88;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_builder_fee(value: bigint): void {
    const offset = 88;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get builder_fee(): bigint {
    return this.get_builder_fee();
  }

  set builder_fee(value: bigint) {
    this.set_builder_fee(value);
  }

  get_builder_fee_waived(): bigint {
    const offset = 96;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_builder_fee_waived(value: bigint): void {
    const offset = 96;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get builder_fee_waived(): bigint {
    return this.get_builder_fee_waived();
  }

  set builder_fee_waived(value: bigint) {
    this.set_builder_fee_waived(value);
  }

  get_maker_builder_fees(): bigint {
    const offset = 104;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_builder_fees(value: bigint): void {
    const offset = 104;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_builder_fees(): bigint {
    return this.get_maker_builder_fees();
  }

  set maker_builder_fees(value: bigint) {
    this.set_maker_builder_fees(value);
  }

  get_protocol_fee(): bigint {
    const offset = 112;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_protocol_fee(value: bigint): void {
    const offset = 112;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get protocol_fee(): bigint {
    return this.get_protocol_fee();
  }

  set protocol_fee(value: bigint) {
    this.set_protocol_fee(value);
  }

  get_insurance(): bigint {
    const offset = 120;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_insurance(value: bigint): void {
    const offset = 120;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get insurance(): bigint {
    return this.get_insurance();
  }

  set insurance(value: bigint) {
    this.set_insurance(value);
  }

  get_fee_balance(): bigint {
    const offset = 128;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_fee_balance(value: bigint): void {
    const offset = 128;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get fee_balance(): bigint {
    return this.get_fee_balance();
  }

  set fee_balance(value: bigint) {
    this.set_fee_balance(value);
  }

  get_insurance_balance(): bigint {
    const offset = 136;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_insurance_balance(value: bigint): void {
    const offset = 136;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get insurance_balance(): bigint {
    return this.get_insurance_balance();
  }

  set insurance_balance(value: bigint) {
    this.set_insurance_balance(value);
  }

  get_waived_map(): bigint[] {
    const offset = 144;
    const result: bigint[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getBigUint64((offset + i * 8), true));
    }
    return result;
  }

  set_waived_map(value: bigint[]): void {
    const offset = 144;
    if (value.length !== 2) {
      throw new Error('Array length must be 2');
    }
    for (let i = 0; i < 2; i++) {
      this.view.setBigUint64((offset + i * 8), value[i], true);
    }
  }

  get waived_map(): bigint[] {
    return this.get_waived_map();
  }

  set waived_map(value: bigint[]) {
    this.set_waived_map(value);
  }

  get_maker_fee_map(): bigint[] {
    const offset = 160;
    const result: bigint[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getBigUint64((offset + i * 8), true));
    }
    return result;
  }

  set_maker_fee_map(value: bigint[]): void {
    const offset = 160;
    if (value.length !== 2) {
      throw new Error('Array length must be 2');
    }
    for (let i = 0; i < 2; i++) {
      this.view.setBigUint64((offset + i * 8), value[i], true);
    }
  }

  get maker_fee_map(): bigint[] {
    return this.get_maker_fee_map();
  }

  set maker_fee_map(value: bigint[]) {
    this.set_maker_fee_map(value);
  }

  get_maker_fee_ppm(): number {
    const offset = 176;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_maker_fee_ppm(value: number): void {
    const offset = 176;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get maker_fee_ppm(): number {
    return this.get_maker_fee_ppm();
  }

  set maker_fee_ppm(value: number) {
    this.set_maker_fee_ppm(value);
  }

  get_platform_taker_fee_ppm(): number {
    const offset = 180;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_platform_taker_fee_ppm(value: number): void {
    const offset = 180;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get platform_taker_fee_ppm(): number {
    return this.get_platform_taker_fee_ppm();
  }

  set platform_taker_fee_ppm(value: number) {
    this.set_platform_taker_fee_ppm(value);
  }

  get_platform_maker_fee_ppm(): number {
    const offset = 184;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_platform_maker_fee_ppm(value: number): void {
    const offset = 184;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get platform_maker_fee_ppm(): number {
    return this.get_platform_maker_fee_ppm();
  }

  set platform_maker_fee_ppm(value: number) {
    this.set_platform_maker_fee_ppm(value);
  }

  get_reserved2(): number {
    const offset = 188;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved2(value: number): void {
    const offset = 188;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved2(): number {
    return this.get_reserved2();
  }

  set reserved2(value: number) {
    this.set_reserved2(value);
  }

  get_maker_fees(): bigint {
    const offset = 192;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_fees(value: bigint): void {
    const offset = 192;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_fees(): bigint {
    return this.get_maker_fees();
  }

  set maker_fees(value: bigint) {
    this.set_maker_fees(value);
  }

  get_maker_fees_waived(): bigint {
    const offset = 200;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_fees_waived(value: bigint): void {
    const offset = 200;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_fees_waived(): bigint {
    return this.get_maker_fees_waived();
  }

  set maker_fees_waived(value: bigint) {
    this.set_maker_fees_waived(value);
  }

  get_platform_taker_fee(): bigint {
    const offset = 208;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_taker_fee(value: bigint): void {
    const offset = 208;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_taker_fee(): bigint {
    return this.get_platform_taker_fee();
  }

  set platform_taker_fee(value: bigint) {
    this.set_platform_taker_fee(value);
  }

  get_platform_taker_fee_waived(): bigint {
    const offset = 216;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_taker_fee_waived(value: bigint): void {
    const offset = 216;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_taker_fee_waived(): bigint {
    return this.get_platform_taker_fee_waived();
  }

  set platform_taker_fee_waived(value: bigint) {
    this.set_platform_taker_fee_waived(value);
  }

  get_platform_maker_rebates(): bigint {
    const offset = 224;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_maker_rebates(value: bigint): void {
    const offset = 224;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_maker_rebates(): bigint {
    return this.get_platform_maker_rebates();
  }

  set platform_maker_rebates(value: bigint) {
    this.set_platform_maker_rebates(value);
  }

  get_platform_maker_fees(): bigint {
    const offset = 232;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_maker_fees(value: bigint): void {
    const offset = 232;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_maker_fees(): bigint {
    return this.get_platform_maker_fees();
  }

  set platform_maker_fees(value: bigint) {
    this.set_platform_maker_fees(value);
  }

  get_platform_maker_fees_waived(): bigint {
    const offset = 240;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_maker_fees_waived(value: bigint): void {
    const offset = 240;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_maker_fees_waived(): bigint {
    return this.get_platform_maker_fees_waived();
  }

  set platform_maker_fees_waived(value: bigint) {
    this.set_platform_maker_fees_waived(value);
  }

  get_platform_fee(): bigint {
    const offset = 248;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_fee(value: bigint): void {
    const offset = 248;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_fee(): bigint {
    return this.get_platform_fee();
  }

  set platform_fee(value: bigint) {
    this.set_platform_fee(value);
  }

  get_platform_fee_balance(): bigint {
    const offset = 256;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_platform_fee_balance(value: bigint): void {
    const offset = 256;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get platform_fee_balance(): bigint {
    return this.get_platform_fee_balance();
  }

  set platform_fee_balance(value: bigint) {
    this.set_platform_fee_balance(value);
  }

  get_maker_waived_map(): bigint[] {
    const offset = 264;
    const result: bigint[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getBigUint64((offset + i * 8), true));
    }
    return result;
  }

  set_maker_waived_map(value: bigint[]): void {
    const offset = 264;
    if (value.length !== 2) {
      throw new Error('Array length must be 2');
    }
    for (let i = 0; i < 2; i++) {
      this.view.setBigUint64((offset + i * 8), value[i], true);
    }
  }

  get maker_waived_map(): bigint[] {
    return this.get_maker_waived_map();
  }

  set maker_waived_map(value: bigint[]) {
    this.set_maker_waived_map(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_FeeEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_FeeEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for FeeEvent');
    }
    return __tnBigIntToNumber(irResult, 'FeeEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 280) return { ok: false, code: "tn.buffer_too_small", consumed: 280 };
    return { ok: true, consumed: 280 };
  }

  static from_array(buffer: Uint8Array): FeeEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new FeeEvent(buffer);
  }

}

export class FeeEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(280);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_seat_idx(value: number): this {
    this.view.setUint32(32, value, true);
    return this;
  }

  set_builder_seat_idx(value: number): this {
    this.view.setUint32(36, value, true);
    return this;
  }

  set_kind(value: number): this {
    this.view.setUint8(40, value);
    return this;
  }

  set_fill_cnt(value: number): this {
    this.view.setUint8(41, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 2) throw new Error("reserved0 expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 42 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_taker_fee_ppm(value: number): this {
    this.view.setUint32(44, value, true);
    return this;
  }

  set_maker_rebate_ppm(value: number): this {
    this.view.setUint32(48, value, true);
    return this;
  }

  set_builder_fee_ppm(value: number): this {
    this.view.setUint32(52, value, true);
    return this;
  }

  set_notional(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  set_taker_fee(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(64, cast, true);
    return this;
  }

  set_taker_fee_waived(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(72, cast, true);
    return this;
  }

  set_maker_rebates(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(80, cast, true);
    return this;
  }

  set_builder_fee(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(88, cast, true);
    return this;
  }

  set_builder_fee_waived(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(96, cast, true);
    return this;
  }

  set_maker_builder_fees(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(104, cast, true);
    return this;
  }

  set_protocol_fee(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(112, cast, true);
    return this;
  }

  set_insurance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(120, cast, true);
    return this;
  }

  set_fee_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(128, cast, true);
    return this;
  }

  set_insurance_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(136, cast, true);
    return this;
  }

  set_waived_map(values: bigint[]): this {
    if (values.length !== 2) throw new Error("waived_map expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 144 + i * 8;
      this.view.setBigUint64(byteOffset, values[i], true);
    }
    return this;
  }

  set_maker_fee_map(values: bigint[]): this {
    if (values.length !== 2) throw new Error("maker_fee_map expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 160 + i * 8;
      this.view.setBigUint64(byteOffset, values[i], true);
    }
    return this;
  }

  set_maker_fee_ppm(value: number): this {
    this.view.setInt32(176, value, true);
    return this;
  }

  set_platform_taker_fee_ppm(value: number): this {
    this.view.setUint32(180, value, true);
    return this;
  }

  set_platform_maker_fee_ppm(value: number): this {
    this.view.setInt32(184, value, true);
    return this;
  }

  set_reserved2(value: number): this {
    this.view.setUint32(188, value, true);
    return this;
  }

  set_maker_fees(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(192, cast, true);
    return this;
  }

  set_maker_fees_waived(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(200, cast, true);
    return this;
  }

  set_platform_taker_fee(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(208, cast, true);
    return this;
  }

  set_platform_taker_fee_waived(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(216, cast, true);
    return this;
  }

  set_platform_maker_rebates(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(224, cast, true);
    return this;
  }

  set_platform_maker_fees(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(232, cast, true);
    return this;
  }

  set_platform_maker_fees_waived(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(240, cast, true);
    return this;
  }

  set_platform_fee(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(248, cast, true);
    return this;
  }

  set_platform_fee_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(256, cast, true);
    return this;
  }

  set_maker_waived_map(values: bigint[]): this {
    if (values.length !== 2) throw new Error("maker_waived_map expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 264 + i * 8;
      this.view.setBigUint64(byteOffset, values[i], true);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("FeeEvent", FeeEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("FeeEvent", FeeEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): FeeEvent {
    const view = FeeEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build FeeEvent");
    return view;
  }
}

__tnRegisterFootprint("FeeEvent", (params) => FeeEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("FeeEvent", (buffer, params) => FeeEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("FeeEvent", (buffer) => { const result = FeeEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
