/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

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

/* ----- TYPE DEFINITION FOR GraduationAnnounceInstruction ----- */

const __tn_ir_GraduationAnnounceInstruction = {
  typeName: "GraduationAnnounceInstruction",
  root: { op: "const", value: 31n }
} as const;

export class GraduationAnnounceInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): GraduationAnnounceInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("GraduationAnnounceInstruction.__tnCreateView requires a Uint8Array");
    return new GraduationAnnounceInstruction(new Uint8Array(buffer));
  }

  static builder(): GraduationAnnounceInstructionBuilder {
    return new GraduationAnnounceInstructionBuilder();
  }

  static fromBuilder(builder: GraduationAnnounceInstructionBuilder): GraduationAnnounceInstruction | null {
    const buffer = builder.build();
    return GraduationAnnounceInstruction.from_array(buffer);
  }

  get_market_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
  }

  get_target_feed_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_target_feed_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get target_feed_account_idx(): number {
    return this.get_target_feed_account_idx();
  }

  set target_feed_account_idx(value: number) {
    this.set_target_feed_account_idx(value);
  }

  get_target_exponent(): number {
    const offset = 3;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_target_exponent(value: number): void {
    const offset = 3;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get target_exponent(): number {
    return this.get_target_exponent();
  }

  set target_exponent(value: number) {
    this.set_target_exponent(value);
  }

  get_conversion_at_ns(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_conversion_at_ns(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get conversion_at_ns(): bigint {
    return this.get_conversion_at_ns();
  }

  set conversion_at_ns(value: bigint) {
    this.set_conversion_at_ns(value);
  }

  get_target_mark_num(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_target_mark_num(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get target_mark_num(): bigint {
    return this.get_target_mark_num();
  }

  set target_mark_num(value: bigint) {
    this.set_target_mark_num(value);
  }

  get_target_mark_den(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_target_mark_den(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get target_mark_den(): bigint {
    return this.get_target_mark_den();
  }

  set target_mark_den(value: bigint) {
    this.set_target_mark_den(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_GraduationAnnounceInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_GraduationAnnounceInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for GraduationAnnounceInstruction');
    }
    return __tnBigIntToNumber(irResult, 'GraduationAnnounceInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 31) return { ok: false, code: "tn.buffer_too_small", consumed: 31 };
    return { ok: true, consumed: 31 };
  }

  static new(market_record_idx: number, target_feed_account_idx: number, target_exponent: number, conversion_at_ns: bigint, target_mark_num: bigint, target_mark_den: bigint): GraduationAnnounceInstruction {
    const buffer = new Uint8Array(31);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, target_feed_account_idx, true); /* target_feed_account_idx (little-endian) */
    view.setInt32(3, target_exponent, true); /* target_exponent (little-endian) */
    view.setBigUint64(7, conversion_at_ns, true); /* conversion_at_ns (little-endian) */
    view.setBigUint64(15, target_mark_num, true); /* target_mark_num (little-endian) */
    view.setBigUint64(23, target_mark_den, true); /* target_mark_den (little-endian) */

    return new GraduationAnnounceInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): GraduationAnnounceInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new GraduationAnnounceInstruction(buffer);
  }

}

export class GraduationAnnounceInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(31);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_target_feed_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_target_exponent(value: number): this {
    this.view.setInt32(3, value, true);
    return this;
  }

  set_conversion_at_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  set_target_mark_num(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    return this;
  }

  set_target_mark_den(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("GraduationAnnounceInstruction", GraduationAnnounceInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("GraduationAnnounceInstruction", GraduationAnnounceInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): GraduationAnnounceInstruction {
    const view = GraduationAnnounceInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build GraduationAnnounceInstruction");
    return view;
  }
}

__tnRegisterFootprint("GraduationAnnounceInstruction", (params) => GraduationAnnounceInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("GraduationAnnounceInstruction", (buffer, params) => GraduationAnnounceInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("GraduationAnnounceInstruction", (buffer) => { const result = GraduationAnnounceInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
