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

/* ----- TYPE DEFINITION FOR LiquidationEvent ----- */

const __tn_ir_LiquidationEvent = {
  typeName: "LiquidationEvent",
  root: { op: "const", value: 160n }
} as const;

export class LiquidationEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): LiquidationEvent {
    if (!buffer || buffer.length === undefined) throw new Error("LiquidationEvent.__tnCreateView requires a Uint8Array");
    return new LiquidationEvent(new Uint8Array(buffer));
  }

  static builder(): LiquidationEventBuilder {
    return new LiquidationEventBuilder();
  }

  static fromBuilder(builder: LiquidationEventBuilder): LiquidationEvent | null {
    const buffer = builder.build();
    return LiquidationEvent.from_array(buffer);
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

  get_liquidator(): Pubkey {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_liquidator(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get liquidator(): Pubkey {
    return this.get_liquidator();
  }

  set liquidator(value: Pubkey) {
    this.set_liquidator(value);
  }

  get_target(): Pubkey {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_target(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get target(): Pubkey {
    return this.get_target();
  }

  set target(value: Pubkey) {
    this.set_target(value);
  }

  get_liquidator_seat_idx(): number {
    const offset = 96;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_liquidator_seat_idx(value: number): void {
    const offset = 96;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get liquidator_seat_idx(): number {
    return this.get_liquidator_seat_idx();
  }

  set liquidator_seat_idx(value: number) {
    this.set_liquidator_seat_idx(value);
  }

  get_target_seat_idx(): number {
    const offset = 100;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_target_seat_idx(value: number): void {
    const offset = 100;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get target_seat_idx(): number {
    return this.get_target_seat_idx();
  }

  set target_seat_idx(value: number) {
    this.set_target_seat_idx(value);
  }

  get_lots(): bigint {
    const offset = 104;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_lots(value: bigint): void {
    const offset = 104;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get lots(): bigint {
    return this.get_lots();
  }

  set lots(value: bigint) {
    this.set_lots(value);
  }

  get_mark_price(): bigint {
    const offset = 112;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_price(value: bigint): void {
    const offset = 112;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_price(): bigint {
    return this.get_mark_price();
  }

  set mark_price(value: bigint) {
    this.set_mark_price(value);
  }

  get_fee(): bigint {
    const offset = 120;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_fee(value: bigint): void {
    const offset = 120;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get fee(): bigint {
    return this.get_fee();
  }

  set fee(value: bigint) {
    this.set_fee(value);
  }

  get_bad_debt(): bigint {
    const offset = 128;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_bad_debt(value: bigint): void {
    const offset = 128;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get bad_debt(): bigint {
    return this.get_bad_debt();
  }

  set bad_debt(value: bigint) {
    this.set_bad_debt(value);
  }

  get_target_quote_after(): bigint {
    const offset = 136;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_target_quote_after(value: bigint): void {
    const offset = 136;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get target_quote_after(): bigint {
    return this.get_target_quote_after();
  }

  set target_quote_after(value: bigint) {
    this.set_target_quote_after(value);
  }

  get_liquidator_quote_after(): bigint {
    const offset = 144;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_liquidator_quote_after(value: bigint): void {
    const offset = 144;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get liquidator_quote_after(): bigint {
    return this.get_liquidator_quote_after();
  }

  set liquidator_quote_after(value: bigint) {
    this.set_liquidator_quote_after(value);
  }

  get_side(): number {
    const offset = 152;
    return this.view.getUint8(offset);
  }

  set_side(value: number): void {
    const offset = 152;
    this.view.setUint8(offset, value);
  }

  get side(): number {
    return this.get_side();
  }

  set side(value: number) {
    this.set_side(value);
  }

  get_reserved0(): number[] {
    const offset = 153;
    const result: number[] = [];
    for (let i = 0; i < 7; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 153;
    if (value.length !== 7) {
      throw new Error('Array length must be 7');
    }
    for (let i = 0; i < 7; i++) {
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
    return __tnEvalFootprint(__tn_ir_LiquidationEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_LiquidationEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for LiquidationEvent');
    }
    return __tnBigIntToNumber(irResult, 'LiquidationEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 160) return { ok: false, code: "tn.buffer_too_small", consumed: 160 };
    return { ok: true, consumed: 160 };
  }

  static from_array(buffer: Uint8Array): LiquidationEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new LiquidationEvent(buffer);
  }

}

export class LiquidationEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(160);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_liquidator(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("liquidator expects 32 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_target(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("target expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  set_liquidator_seat_idx(value: number): this {
    this.view.setUint32(96, value, true);
    return this;
  }

  set_target_seat_idx(value: number): this {
    this.view.setUint32(100, value, true);
    return this;
  }

  set_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(104, cast, true);
    return this;
  }

  set_mark_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(112, cast, true);
    return this;
  }

  set_fee(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(120, cast, true);
    return this;
  }

  set_bad_debt(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(128, cast, true);
    return this;
  }

  set_target_quote_after(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(136, cast, true);
    return this;
  }

  set_liquidator_quote_after(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(144, cast, true);
    return this;
  }

  set_side(value: number): this {
    this.view.setUint8(152, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 7) throw new Error("reserved0 expects 7 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 153 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("LiquidationEvent", LiquidationEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("LiquidationEvent", LiquidationEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): LiquidationEvent {
    const view = LiquidationEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build LiquidationEvent");
    return view;
  }
}

__tnRegisterFootprint("LiquidationEvent", (params) => LiquidationEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("LiquidationEvent", (buffer, params) => LiquidationEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("LiquidationEvent", (buffer) => { const result = LiquidationEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
