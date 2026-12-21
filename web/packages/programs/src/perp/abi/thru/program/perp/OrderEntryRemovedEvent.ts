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
import {
  ClientId,
} from "./ClientId";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR OrderEntryRemovedEvent ----- */

const __tn_ir_OrderEntryRemovedEvent = {
  typeName: "OrderEntryRemovedEvent",
  root: { op: "const", value: 112n }
} as const;

export class OrderEntryRemovedEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OrderEntryRemovedEvent {
    if (!buffer || buffer.length === undefined) throw new Error("OrderEntryRemovedEvent.__tnCreateView requires a Uint8Array");
    return new OrderEntryRemovedEvent(new Uint8Array(buffer));
  }

  static builder(): OrderEntryRemovedEventBuilder {
    return new OrderEntryRemovedEventBuilder();
  }

  static fromBuilder(builder: OrderEntryRemovedEventBuilder): OrderEntryRemovedEvent | null {
    const buffer = builder.build();
    return OrderEntryRemovedEvent.from_array(buffer);
  }

  get_seat_idx(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_seat_idx(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get seat_idx(): number {
    return this.get_seat_idx();
  }

  set seat_idx(value: number) {
    this.set_seat_idx(value);
  }

  get_side(): number {
    const offset = 4;
    return this.view.getUint8(offset);
  }

  set_side(value: number): void {
    const offset = 4;
    this.view.setUint8(offset, value);
  }

  get side(): number {
    return this.get_side();
  }

  set side(value: number) {
    this.set_side(value);
  }

  get_reason(): number {
    const offset = 5;
    return this.view.getUint8(offset);
  }

  set_reason(value: number): void {
    const offset = 5;
    this.view.setUint8(offset, value);
  }

  get reason(): number {
    return this.get_reason();
  }

  set reason(value: number) {
    this.set_reason(value);
  }

  get_reserved0(): number[] {
    const offset = 6;
    const result: number[] = [];
    for (let i = 0; i < 2; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 6;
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

  get_price(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price(): bigint {
    return this.get_price();
  }

  set price(value: bigint) {
    this.set_price(value);
  }

  get_qty(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_qty(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get qty(): bigint {
    return this.get_qty();
  }

  set qty(value: bigint) {
    this.set_qty(value);
  }

  get_order_id(): bigint {
    const offset = 24;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_order_id(value: bigint): void {
    const offset = 24;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get order_id(): bigint {
    return this.get_order_id();
  }

  set order_id(value: bigint) {
    this.set_order_id(value);
  }

  get_client_id(): ClientId {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ClientId.from_array(slice)!;
  }

  set_client_id(value: ClientId): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get client_id(): ClientId {
    return this.get_client_id();
  }

  set client_id(value: ClientId) {
    this.set_client_id(value);
  }

  get_market(): Pubkey {
    const offset = 48;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 48;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_seat_authority(): Pubkey {
    const offset = 80;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_seat_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 80;
    this.buffer.set(sourceBytes, offset);
  }

  get seat_authority(): Pubkey {
    return this.get_seat_authority();
  }

  set seat_authority(value: Pubkey) {
    this.set_seat_authority(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OrderEntryRemovedEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OrderEntryRemovedEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OrderEntryRemovedEvent');
    }
    return __tnBigIntToNumber(irResult, 'OrderEntryRemovedEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 112) return { ok: false, code: "tn.buffer_too_small", consumed: 112 };
    return { ok: true, consumed: 112 };
  }

  static from_array(buffer: Uint8Array): OrderEntryRemovedEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OrderEntryRemovedEvent(buffer);
  }

}

export class OrderEntryRemovedEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(112);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_seat_idx(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_side(value: number): this {
    this.view.setUint8(4, value);
    return this;
  }

  set_reason(value: number): this {
    this.view.setUint8(5, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 2) throw new Error("reserved0 expects 2 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 6 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_qty(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(16, cast, true);
    return this;
  }

  set_order_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(24, cast, true);
    return this;
  }

  set_client_id(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("client_id expects 16 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 48);
    return this;
  }

  set_seat_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seat_authority expects 32 bytes");
    this.buffer.set(value, 80);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OrderEntryRemovedEvent", OrderEntryRemovedEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OrderEntryRemovedEvent", OrderEntryRemovedEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OrderEntryRemovedEvent {
    const view = OrderEntryRemovedEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OrderEntryRemovedEvent");
    return view;
  }
}

__tnRegisterFootprint("OrderEntryRemovedEvent", (params) => OrderEntryRemovedEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("OrderEntryRemovedEvent", (buffer, params) => OrderEntryRemovedEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OrderEntryRemovedEvent", (buffer) => { const result = OrderEntryRemovedEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
