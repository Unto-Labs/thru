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

/* ----- TYPE DEFINITION FOR MarkTightenInstruction ----- */

const __tn_ir_MarkTightenInstruction = {
  typeName: "MarkTightenInstruction",
  root: { op: "const", value: 47n }
} as const;

export class MarkTightenInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarkTightenInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarkTightenInstruction.__tnCreateView requires a Uint8Array");
    return new MarkTightenInstruction(new Uint8Array(buffer));
  }

  static builder(): MarkTightenInstructionBuilder {
    return new MarkTightenInstructionBuilder();
  }

  static fromBuilder(builder: MarkTightenInstructionBuilder): MarkTightenInstruction | null {
    const buffer = builder.build();
    return MarkTightenInstruction.from_array(buffer);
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

  get_move_cap_bps(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_move_cap_bps(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get move_cap_bps(): number {
    return this.get_move_cap_bps();
  }

  set move_cap_bps(value: number) {
    this.set_move_cap_bps(value);
  }

  get_basis_cap_bps(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_basis_cap_bps(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get basis_cap_bps(): number {
    return this.get_basis_cap_bps();
  }

  set basis_cap_bps(value: number) {
    this.set_basis_cap_bps(value);
  }

  get_basis_rate_bps(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_basis_rate_bps(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get basis_rate_bps(): number {
    return this.get_basis_rate_bps();
  }

  set basis_rate_bps(value: number) {
    this.set_basis_rate_bps(value);
  }

  get_stable_range_bps(): number {
    const offset = 7;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_stable_range_bps(value: number): void {
    const offset = 7;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get stable_range_bps(): number {
    return this.get_stable_range_bps();
  }

  set stable_range_bps(value: number) {
    this.set_stable_range_bps(value);
  }

  get_reserved1(): number {
    const offset = 11;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 11;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  get_blend_window_ns(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_blend_window_ns(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get blend_window_ns(): bigint {
    return this.get_blend_window_ns();
  }

  set blend_window_ns(value: bigint) {
    this.set_blend_window_ns(value);
  }

  get_min_notice_ns(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_min_notice_ns(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get min_notice_ns(): bigint {
    return this.get_min_notice_ns();
  }

  set min_notice_ns(value: bigint) {
    this.set_min_notice_ns(value);
  }

  get_stable_ns(): bigint {
    const offset = 31;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_stable_ns(value: bigint): void {
    const offset = 31;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get stable_ns(): bigint {
    return this.get_stable_ns();
  }

  set stable_ns(value: bigint) {
    this.set_stable_ns(value);
  }

  get_reduce_only_ns(): bigint {
    const offset = 39;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_reduce_only_ns(value: bigint): void {
    const offset = 39;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get reduce_only_ns(): bigint {
    return this.get_reduce_only_ns();
  }

  set reduce_only_ns(value: bigint) {
    this.set_reduce_only_ns(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarkTightenInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarkTightenInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarkTightenInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarkTightenInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 47) return { ok: false, code: "tn.buffer_too_small", consumed: 47 };
    return { ok: true, consumed: 47 };
  }

  static new(market_record_idx: number, move_cap_bps: number, basis_cap_bps: number, basis_rate_bps: number, stable_range_bps: number, reserved1: number, blend_window_ns: bigint, min_notice_ns: bigint, stable_ns: bigint, reduce_only_ns: bigint): MarkTightenInstruction {
    const buffer = new Uint8Array(47);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, move_cap_bps, true); /* move_cap_bps (little-endian) */
    view.setUint16(3, basis_cap_bps, true); /* basis_cap_bps (little-endian) */
    view.setUint16(5, basis_rate_bps, true); /* basis_rate_bps (little-endian) */
    view.setUint32(7, stable_range_bps, true); /* stable_range_bps (little-endian) */
    view.setUint32(11, reserved1, true); /* reserved1 (little-endian) */
    view.setBigUint64(15, blend_window_ns, true); /* blend_window_ns (little-endian) */
    view.setBigUint64(23, min_notice_ns, true); /* min_notice_ns (little-endian) */
    view.setBigUint64(31, stable_ns, true); /* stable_ns (little-endian) */
    view.setBigUint64(39, reduce_only_ns, true); /* reduce_only_ns (little-endian) */

    return new MarkTightenInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MarkTightenInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarkTightenInstruction(buffer);
  }

}

export class MarkTightenInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(47);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_move_cap_bps(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_basis_cap_bps(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_basis_rate_bps(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_stable_range_bps(value: number): this {
    this.view.setUint32(7, value, true);
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint32(11, value, true);
    return this;
  }

  set_blend_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    return this;
  }

  set_min_notice_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    return this;
  }

  set_stable_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(31, cast, true);
    return this;
  }

  set_reduce_only_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(39, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarkTightenInstruction", MarkTightenInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarkTightenInstruction", MarkTightenInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarkTightenInstruction {
    const view = MarkTightenInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarkTightenInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarkTightenInstruction", (params) => MarkTightenInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarkTightenInstruction", (buffer, params) => MarkTightenInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarkTightenInstruction", (buffer) => { const result = MarkTightenInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
