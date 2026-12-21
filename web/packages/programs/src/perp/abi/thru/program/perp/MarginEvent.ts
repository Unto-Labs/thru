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

/* ----- TYPE DEFINITION FOR MarginEvent ----- */

const __tn_ir_MarginEvent = {
  typeName: "MarginEvent",
  root: { op: "const", value: 152n }
} as const;

export class MarginEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarginEvent {
    if (!buffer || buffer.length === undefined) throw new Error("MarginEvent.__tnCreateView requires a Uint8Array");
    return new MarginEvent(new Uint8Array(buffer));
  }

  static builder(): MarginEventBuilder {
    return new MarginEventBuilder();
  }

  static fromBuilder(builder: MarginEventBuilder): MarginEvent | null {
    const buffer = builder.build();
    return MarginEvent.from_array(buffer);
  }

  get_action(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_action(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get action(): number {
    return this.get_action();
  }

  set action(value: number) {
    this.set_action(value);
  }

  get_link_cnt(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_link_cnt(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get link_cnt(): number {
    return this.get_link_cnt();
  }

  set link_cnt(value: number) {
    this.set_link_cnt(value);
  }

  get_reserved0(): number[] {
    const offset = 2;
    const result: number[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 2;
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

  get_to_seat_idx(): number {
    const offset = 8;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_to_seat_idx(value: number): void {
    const offset = 8;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get to_seat_idx(): number {
    return this.get_to_seat_idx();
  }

  set to_seat_idx(value: number) {
    this.set_to_seat_idx(value);
  }

  get_account_id(): number {
    const offset = 12;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_account_id(value: number): void {
    const offset = 12;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get account_id(): number {
    return this.get_account_id();
  }

  set account_id(value: number) {
    this.set_account_id(value);
  }

  get_amount(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  get_margin_account(): Pubkey {
    const offset = 24;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_margin_account(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 24;
    this.buffer.set(sourceBytes, offset);
  }

  get margin_account(): Pubkey {
    return this.get_margin_account();
  }

  set margin_account(value: Pubkey) {
    this.set_margin_account(value);
  }

  get_owner(): Pubkey {
    const offset = 56;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_owner(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 56;
    this.buffer.set(sourceBytes, offset);
  }

  get owner(): Pubkey {
    return this.get_owner();
  }

  set owner(value: Pubkey) {
    this.set_owner(value);
  }

  get_market(): Pubkey {
    const offset = 88;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 88;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_to_market(): Pubkey {
    const offset = 120;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_to_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 120;
    this.buffer.set(sourceBytes, offset);
  }

  get to_market(): Pubkey {
    return this.get_to_market();
  }

  set to_market(value: Pubkey) {
    this.set_to_market(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarginEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarginEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarginEvent');
    }
    return __tnBigIntToNumber(irResult, 'MarginEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 152) return { ok: false, code: "tn.buffer_too_small", consumed: 152 };
    return { ok: true, consumed: 152 };
  }

  static from_array(buffer: Uint8Array): MarginEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarginEvent(buffer);
  }

}

export class MarginEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(152);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_action(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_link_cnt(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 2) throw new Error("reserved0 expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 2 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_seat_idx(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  set_to_seat_idx(value: number): this {
    this.view.setUint32(8, value, true);
    return this;
  }

  set_account_id(value: number): this {
    this.view.setUint32(12, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(16, cast, true);
    return this;
  }

  set_margin_account(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("margin_account expects 32 bytes");
    this.buffer.set(value, 24);
    return this;
  }

  set_owner(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("owner expects 32 bytes");
    this.buffer.set(value, 56);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 88);
    return this;
  }

  set_to_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("to_market expects 32 bytes");
    this.buffer.set(value, 120);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarginEvent", MarginEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarginEvent", MarginEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarginEvent {
    const view = MarginEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarginEvent");
    return view;
  }
}

__tnRegisterFootprint("MarginEvent", (params) => MarginEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("MarginEvent", (buffer, params) => MarginEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarginEvent", (buffer) => { const result = MarginEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
