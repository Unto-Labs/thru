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

/* ----- TYPE DEFINITION FOR MarkEvent ----- */

const __tn_ir_MarkEvent = {
  typeName: "MarkEvent",
  root: { op: "const", value: 200n }
} as const;

export class MarkEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarkEvent {
    if (!buffer || buffer.length === undefined) throw new Error("MarkEvent.__tnCreateView requires a Uint8Array");
    return new MarkEvent(new Uint8Array(buffer));
  }

  static builder(): MarkEventBuilder {
    return new MarkEventBuilder();
  }

  static fromBuilder(builder: MarkEventBuilder): MarkEvent | null {
    const buffer = builder.build();
    return MarkEvent.from_array(buffer);
  }

  get_kind(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_kind(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get kind(): number {
    return this.get_kind();
  }

  set kind(value: number) {
    this.set_kind(value);
  }

  get_mark_source(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_mark_source(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get mark_source(): number {
    return this.get_mark_source();
  }

  set mark_source(value: number) {
    this.set_mark_source(value);
  }

  get_phase(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_phase(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get phase(): number {
    return this.get_phase();
  }

  set phase(value: number) {
    this.set_phase(value);
  }

  get_side(): number {
    const offset = 3;
    return this.view.getUint8(offset);
  }

  set_side(value: number): void {
    const offset = 3;
    this.view.setUint8(offset, value);
  }

  get side(): number {
    return this.get_side();
  }

  set side(value: number) {
    this.set_side(value);
  }

  get_seat_idx(): number {
    const offset = 4;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_seat_idx(value: number): void {
    const offset = 4;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get seat_idx(): number {
    return this.get_seat_idx();
  }

  set seat_idx(value: number) {
    this.set_seat_idx(value);
  }

  get_market(): Pubkey {
    const offset = 8;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 8;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_actor(): Pubkey {
    const offset = 40;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_actor(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 40;
    this.buffer.set(sourceBytes, offset);
  }

  get actor(): Pubkey {
    return this.get_actor();
  }

  set actor(value: Pubkey) {
    this.set_actor(value);
  }

  get_feed(): Pubkey {
    const offset = 72;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_feed(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 72;
    this.buffer.set(sourceBytes, offset);
  }

  get feed(): Pubkey {
    return this.get_feed();
  }

  set feed(value: Pubkey) {
    this.set_feed(value);
  }

  get_origin(): Pubkey {
    const offset = 104;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_origin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 104;
    this.buffer.set(sourceBytes, offset);
  }

  get origin(): Pubkey {
    return this.get_origin();
  }

  set origin(value: Pubkey) {
    this.set_origin(value);
  }

  get_mark(): bigint {
    const offset = 136;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark(value: bigint): void {
    const offset = 136;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark(): bigint {
    return this.get_mark();
  }

  set mark(value: bigint) {
    this.set_mark(value);
  }

  get_ema(): bigint {
    const offset = 144;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_ema(value: bigint): void {
    const offset = 144;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get ema(): bigint {
    return this.get_ema();
  }

  set ema(value: bigint) {
    this.set_ema(value);
  }

  get_index(): bigint {
    const offset = 152;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_index(value: bigint): void {
    const offset = 152;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get index(): bigint {
    return this.get_index();
  }

  set index(value: bigint) {
    this.set_index(value);
  }

  get_time_ns(): bigint {
    const offset = 160;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_time_ns(value: bigint): void {
    const offset = 160;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get time_ns(): bigint {
    return this.get_time_ns();
  }

  set time_ns(value: bigint) {
    this.set_time_ns(value);
  }

  get_amount(): bigint {
    const offset = 168;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 168;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  get_amount2(): bigint {
    const offset = 176;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount2(value: bigint): void {
    const offset = 176;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount2(): bigint {
    return this.get_amount2();
  }

  set amount2(value: bigint) {
    this.set_amount2(value);
  }

  get_pnl(): bigint {
    const offset = 184;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_pnl(value: bigint): void {
    const offset = 184;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get pnl(): bigint {
    return this.get_pnl();
  }

  set pnl(value: bigint) {
    this.set_pnl(value);
  }

  get_bad_debt(): bigint {
    const offset = 192;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_bad_debt(value: bigint): void {
    const offset = 192;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get bad_debt(): bigint {
    return this.get_bad_debt();
  }

  set bad_debt(value: bigint) {
    this.set_bad_debt(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarkEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarkEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarkEvent');
    }
    return __tnBigIntToNumber(irResult, 'MarkEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 200) return { ok: false, code: "tn.buffer_too_small", consumed: 200 };
    return { ok: true, consumed: 200 };
  }

  static from_array(buffer: Uint8Array): MarkEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarkEvent(buffer);
  }

}

export class MarkEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(200);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_kind(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_mark_source(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_phase(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_side(value: number): this {
    this.view.setUint8(3, value);
    return this;
  }

  set_seat_idx(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 8);
    return this;
  }

  set_actor(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("actor expects 32 bytes");
    this.buffer.set(value, 40);
    return this;
  }

  set_feed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("feed expects 32 bytes");
    this.buffer.set(value, 72);
    return this;
  }

  set_origin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("origin expects 32 bytes");
    this.buffer.set(value, 104);
    return this;
  }

  set_mark(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(136, cast, true);
    return this;
  }

  set_ema(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(144, cast, true);
    return this;
  }

  set_index(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(152, cast, true);
    return this;
  }

  set_time_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(160, cast, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(168, cast, true);
    return this;
  }

  set_amount2(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(176, cast, true);
    return this;
  }

  set_pnl(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(184, cast, true);
    return this;
  }

  set_bad_debt(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(192, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarkEvent", MarkEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarkEvent", MarkEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarkEvent {
    const view = MarkEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarkEvent");
    return view;
  }
}

__tnRegisterFootprint("MarkEvent", (params) => MarkEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("MarkEvent", (buffer, params) => MarkEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarkEvent", (buffer) => { const result = MarkEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
