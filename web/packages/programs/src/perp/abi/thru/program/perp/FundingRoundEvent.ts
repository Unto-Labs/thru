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

/* ----- TYPE DEFINITION FOR FundingRoundEvent ----- */

const __tn_ir_FundingRoundEvent = {
  typeName: "FundingRoundEvent",
  root: { op: "const", value: 88n }
} as const;

export class FundingRoundEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): FundingRoundEvent {
    if (!buffer || buffer.length === undefined) throw new Error("FundingRoundEvent.__tnCreateView requires a Uint8Array");
    return new FundingRoundEvent(new Uint8Array(buffer));
  }

  static builder(): FundingRoundEventBuilder {
    return new FundingRoundEventBuilder();
  }

  static fromBuilder(builder: FundingRoundEventBuilder): FundingRoundEvent | null {
    const buffer = builder.build();
    return FundingRoundEvent.from_array(buffer);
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

  get_rate(): bigint {
    const offset = 32;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_rate(value: bigint): void {
    const offset = 32;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get rate(): bigint {
    return this.get_rate();
  }

  set rate(value: bigint) {
    this.set_rate(value);
  }

  get_premium_sum(): bigint {
    const offset = 40;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_premium_sum(value: bigint): void {
    const offset = 40;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get premium_sum(): bigint {
    return this.get_premium_sum();
  }

  set premium_sum(value: bigint) {
    this.set_premium_sum(value);
  }

  get_sample_cnt(): number {
    const offset = 48;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_sample_cnt(value: number): void {
    const offset = 48;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get sample_cnt(): number {
    return this.get_sample_cnt();
  }

  set sample_cnt(value: number) {
    this.set_sample_cnt(value);
  }

  get_reserved0(): number {
    const offset = 52;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 52;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_index_price(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_index_price(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get index_price(): bigint {
    return this.get_index_price();
  }

  set index_price(value: bigint) {
    this.set_index_price(value);
  }

  get_funding_index_lo(): bigint {
    const offset = 64;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_index_lo(value: bigint): void {
    const offset = 64;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_index_lo(): bigint {
    return this.get_funding_index_lo();
  }

  set funding_index_lo(value: bigint) {
    this.set_funding_index_lo(value);
  }

  get_funding_index_hi(): bigint {
    const offset = 72;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_funding_index_hi(value: bigint): void {
    const offset = 72;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get funding_index_hi(): bigint {
    return this.get_funding_index_hi();
  }

  set funding_index_hi(value: bigint) {
    this.set_funding_index_hi(value);
  }

  get_round_ns(): bigint {
    const offset = 80;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_round_ns(value: bigint): void {
    const offset = 80;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get round_ns(): bigint {
    return this.get_round_ns();
  }

  set round_ns(value: bigint) {
    this.set_round_ns(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_FundingRoundEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_FundingRoundEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for FundingRoundEvent');
    }
    return __tnBigIntToNumber(irResult, 'FundingRoundEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 88) return { ok: false, code: "tn.buffer_too_small", consumed: 88 };
    return { ok: true, consumed: 88 };
  }

  static from_array(buffer: Uint8Array): FundingRoundEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new FundingRoundEvent(buffer);
  }

}

export class FundingRoundEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(88);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_rate(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(32, cast, true);
    return this;
  }

  set_premium_sum(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(40, cast, true);
    return this;
  }

  set_sample_cnt(value: number): this {
    this.view.setUint32(48, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(52, value, true);
    return this;
  }

  set_index_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  set_funding_index_lo(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(64, cast, true);
    return this;
  }

  set_funding_index_hi(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(72, cast, true);
    return this;
  }

  set_round_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(80, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("FundingRoundEvent", FundingRoundEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("FundingRoundEvent", FundingRoundEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): FundingRoundEvent {
    const view = FundingRoundEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build FundingRoundEvent");
    return view;
  }
}

__tnRegisterFootprint("FundingRoundEvent", (params) => FundingRoundEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("FundingRoundEvent", (buffer, params) => FundingRoundEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("FundingRoundEvent", (buffer) => { const result = FundingRoundEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
