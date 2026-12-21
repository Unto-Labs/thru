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

/* ----- TYPE DEFINITION FOR LossEvent ----- */

const __tn_ir_LossEvent = {
  typeName: "LossEvent",
  root: { op: "const", value: 120n }
} as const;

export class LossEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): LossEvent {
    if (!buffer || buffer.length === undefined) throw new Error("LossEvent.__tnCreateView requires a Uint8Array");
    return new LossEvent(new Uint8Array(buffer));
  }

  static builder(): LossEventBuilder {
    return new LossEventBuilder();
  }

  static fromBuilder(builder: LossEventBuilder): LossEvent | null {
    const buffer = builder.build();
    return LossEvent.from_array(buffer);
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

  get_deficit(): bigint {
    const offset = 32;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_deficit(value: bigint): void {
    const offset = 32;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get deficit(): bigint {
    return this.get_deficit();
  }

  set deficit(value: bigint) {
    this.set_deficit(value);
  }

  get_fee_cover(): bigint {
    const offset = 40;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_fee_cover(value: bigint): void {
    const offset = 40;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get fee_cover(): bigint {
    return this.get_fee_cover();
  }

  set fee_cover(value: bigint) {
    this.set_fee_cover(value);
  }

  get_ins_cover(): bigint {
    const offset = 48;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_ins_cover(value: bigint): void {
    const offset = 48;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get ins_cover(): bigint {
    return this.get_ins_cover();
  }

  set ins_cover(value: bigint) {
    this.set_ins_cover(value);
  }

  get_soc_cover(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_soc_cover(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get soc_cover(): bigint {
    return this.get_soc_cover();
  }

  set soc_cover(value: bigint) {
    this.set_soc_cover(value);
  }

  get_residual(): bigint {
    const offset = 64;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_residual(value: bigint): void {
    const offset = 64;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get residual(): bigint {
    return this.get_residual();
  }

  set residual(value: bigint) {
    this.set_residual(value);
  }

  get_delta(): bigint {
    const offset = 72;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_delta(value: bigint): void {
    const offset = 72;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get delta(): bigint {
    return this.get_delta();
  }

  set delta(value: bigint) {
    this.set_delta(value);
  }

  get_oi_lots(): bigint {
    const offset = 80;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_oi_lots(value: bigint): void {
    const offset = 80;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get oi_lots(): bigint {
    return this.get_oi_lots();
  }

  set oi_lots(value: bigint) {
    this.set_oi_lots(value);
  }

  get_mark(): bigint {
    const offset = 88;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark(value: bigint): void {
    const offset = 88;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark(): bigint {
    return this.get_mark();
  }

  set mark(value: bigint) {
    this.set_mark(value);
  }

  get_bad_debt_after(): bigint {
    const offset = 96;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_bad_debt_after(value: bigint): void {
    const offset = 96;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get bad_debt_after(): bigint {
    return this.get_bad_debt_after();
  }

  set bad_debt_after(value: bigint) {
    this.set_bad_debt_after(value);
  }

  get_insurance_after(): bigint {
    const offset = 104;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_insurance_after(value: bigint): void {
    const offset = 104;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get insurance_after(): bigint {
    return this.get_insurance_after();
  }

  set insurance_after(value: bigint) {
    this.set_insurance_after(value);
  }

  get_epoch_id(): number {
    const offset = 112;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_epoch_id(value: number): void {
    const offset = 112;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get epoch_id(): number {
    return this.get_epoch_id();
  }

  set epoch_id(value: number) {
    this.set_epoch_id(value);
  }

  get_side(): number {
    const offset = 116;
    return this.view.getUint8(offset);
  }

  set_side(value: number): void {
    const offset = 116;
    this.view.setUint8(offset, value);
  }

  get side(): number {
    return this.get_side();
  }

  set side(value: number) {
    this.set_side(value);
  }

  get_cause(): number {
    const offset = 117;
    return this.view.getUint8(offset);
  }

  set_cause(value: number): void {
    const offset = 117;
    this.view.setUint8(offset, value);
  }

  get cause(): number {
    return this.get_cause();
  }

  set cause(value: number) {
    this.set_cause(value);
  }

  get_reserved0(): number[] {
    const offset = 118;
    const result: number[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 118;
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

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_LossEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_LossEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for LossEvent');
    }
    return __tnBigIntToNumber(irResult, 'LossEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 120) return { ok: false, code: "tn.buffer_too_small", consumed: 120 };
    return { ok: true, consumed: 120 };
  }

  static from_array(buffer: Uint8Array): LossEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new LossEvent(buffer);
  }

}

export class LossEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(120);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_deficit(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(32, cast, true);
    return this;
  }

  set_fee_cover(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(40, cast, true);
    return this;
  }

  set_ins_cover(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(48, cast, true);
    return this;
  }

  set_soc_cover(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  set_residual(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(64, cast, true);
    return this;
  }

  set_delta(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(72, cast, true);
    return this;
  }

  set_oi_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(80, cast, true);
    return this;
  }

  set_mark(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(88, cast, true);
    return this;
  }

  set_bad_debt_after(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(96, cast, true);
    return this;
  }

  set_insurance_after(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(104, cast, true);
    return this;
  }

  set_epoch_id(value: number): this {
    this.view.setUint32(112, value, true);
    return this;
  }

  set_side(value: number): this {
    this.view.setUint8(116, value);
    return this;
  }

  set_cause(value: number): this {
    this.view.setUint8(117, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 2) throw new Error("reserved0 expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 118 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("LossEvent", LossEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("LossEvent", LossEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): LossEvent {
    const view = LossEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build LossEvent");
    return view;
  }
}

__tnRegisterFootprint("LossEvent", (params) => LossEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("LossEvent", (buffer, params) => LossEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("LossEvent", (buffer) => { const result = LossEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
