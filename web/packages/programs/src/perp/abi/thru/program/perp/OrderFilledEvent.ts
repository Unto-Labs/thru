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

/* ----- TYPE DEFINITION FOR OrderFilledEvent ----- */

const __tn_ir_OrderFilledEvent = {
  typeName: "OrderFilledEvent",
  root: { op: "const", value: 180n }
} as const;

export class OrderFilledEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OrderFilledEvent {
    if (!buffer || buffer.length === undefined) throw new Error("OrderFilledEvent.__tnCreateView requires a Uint8Array");
    return new OrderFilledEvent(new Uint8Array(buffer));
  }

  static builder(): OrderFilledEventBuilder {
    return new OrderFilledEventBuilder();
  }

  static fromBuilder(builder: OrderFilledEventBuilder): OrderFilledEvent | null {
    const buffer = builder.build();
    return OrderFilledEvent.from_array(buffer);
  }

  get_taker_seat_idx(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_taker_seat_idx(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get taker_seat_idx(): number {
    return this.get_taker_seat_idx();
  }

  set taker_seat_idx(value: number) {
    this.set_taker_seat_idx(value);
  }

  get_maker_seat_idx(): number {
    const offset = 4;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_maker_seat_idx(value: number): void {
    const offset = 4;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get maker_seat_idx(): number {
    return this.get_maker_seat_idx();
  }

  set maker_seat_idx(value: number) {
    this.set_maker_seat_idx(value);
  }

  get_taker_side(): number {
    const offset = 8;
    return this.view.getUint8(offset);
  }

  set_taker_side(value: number): void {
    const offset = 8;
    this.view.setUint8(offset, value);
  }

  get taker_side(): number {
    return this.get_taker_side();
  }

  set taker_side(value: number) {
    this.set_taker_side(value);
  }

  get_reserved0(): number[] {
    const offset = 9;
    const result: number[] = [];
    for (let i = 0; i < 3; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 9;
    if (value.length !== 3) {
      throw new Error('Array length must be 3');
    }
    for (let i = 0; i < 3; i++) {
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
    const offset = 12;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price(value: bigint): void {
    const offset = 12;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price(): bigint {
    return this.get_price();
  }

  set price(value: bigint) {
    this.set_price(value);
  }

  get_qty(): bigint {
    const offset = 20;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_qty(value: bigint): void {
    const offset = 20;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get qty(): bigint {
    return this.get_qty();
  }

  set qty(value: bigint) {
    this.set_qty(value);
  }

  get_maker_order_id(): bigint {
    const offset = 28;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_order_id(value: bigint): void {
    const offset = 28;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_order_id(): bigint {
    return this.get_maker_order_id();
  }

  set maker_order_id(value: bigint) {
    this.set_maker_order_id(value);
  }

  get_maker_client_id(): ClientId {
    const offset = 36;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ClientId.from_array(slice)!;
  }

  set_maker_client_id(value: ClientId): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 36;
    this.buffer.set(sourceBytes, offset);
  }

  get maker_client_id(): ClientId {
    return this.get_maker_client_id();
  }

  set maker_client_id(value: ClientId) {
    this.set_maker_client_id(value);
  }

  get_taker_long_lots(): bigint {
    const offset = 52;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_taker_long_lots(value: bigint): void {
    const offset = 52;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get taker_long_lots(): bigint {
    return this.get_taker_long_lots();
  }

  set taker_long_lots(value: bigint) {
    this.set_taker_long_lots(value);
  }

  get_taker_short_lots(): bigint {
    const offset = 60;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_taker_short_lots(value: bigint): void {
    const offset = 60;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get taker_short_lots(): bigint {
    return this.get_taker_short_lots();
  }

  set taker_short_lots(value: bigint) {
    this.set_taker_short_lots(value);
  }

  get_maker_long_lots(): bigint {
    const offset = 68;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_long_lots(value: bigint): void {
    const offset = 68;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_long_lots(): bigint {
    return this.get_maker_long_lots();
  }

  set maker_long_lots(value: bigint) {
    this.set_maker_long_lots(value);
  }

  get_maker_short_lots(): bigint {
    const offset = 76;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_maker_short_lots(value: bigint): void {
    const offset = 76;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get maker_short_lots(): bigint {
    return this.get_maker_short_lots();
  }

  set maker_short_lots(value: bigint) {
    this.set_maker_short_lots(value);
  }

  get_market(): Pubkey {
    const offset = 84;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 84;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_taker_seat_authority(): Pubkey {
    const offset = 116;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_taker_seat_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 116;
    this.buffer.set(sourceBytes, offset);
  }

  get taker_seat_authority(): Pubkey {
    return this.get_taker_seat_authority();
  }

  set taker_seat_authority(value: Pubkey) {
    this.set_taker_seat_authority(value);
  }

  get_maker_seat_authority(): Pubkey {
    const offset = 148;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_maker_seat_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 148;
    this.buffer.set(sourceBytes, offset);
  }

  get maker_seat_authority(): Pubkey {
    return this.get_maker_seat_authority();
  }

  set maker_seat_authority(value: Pubkey) {
    this.set_maker_seat_authority(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OrderFilledEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OrderFilledEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OrderFilledEvent');
    }
    return __tnBigIntToNumber(irResult, 'OrderFilledEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 180) return { ok: false, code: "tn.buffer_too_small", consumed: 180 };
    return { ok: true, consumed: 180 };
  }

  static from_array(buffer: Uint8Array): OrderFilledEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OrderFilledEvent(buffer);
  }

}

export class OrderFilledEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(180);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_taker_seat_idx(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_maker_seat_idx(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  set_taker_side(value: number): this {
    this.view.setUint8(8, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 3) throw new Error("reserved0 expects 3 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 9 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(12, cast, true);
    return this;
  }

  set_qty(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(20, cast, true);
    return this;
  }

  set_maker_order_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(28, cast, true);
    return this;
  }

  set_maker_client_id(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("maker_client_id expects 16 bytes");
    this.buffer.set(value, 36);
    return this;
  }

  set_taker_long_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(52, cast, true);
    return this;
  }

  set_taker_short_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(60, cast, true);
    return this;
  }

  set_maker_long_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(68, cast, true);
    return this;
  }

  set_maker_short_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(76, cast, true);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 84);
    return this;
  }

  set_taker_seat_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("taker_seat_authority expects 32 bytes");
    this.buffer.set(value, 116);
    return this;
  }

  set_maker_seat_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("maker_seat_authority expects 32 bytes");
    this.buffer.set(value, 148);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OrderFilledEvent", OrderFilledEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OrderFilledEvent", OrderFilledEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OrderFilledEvent {
    const view = OrderFilledEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OrderFilledEvent");
    return view;
  }
}

__tnRegisterFootprint("OrderFilledEvent", (params) => OrderFilledEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("OrderFilledEvent", (buffer, params) => OrderFilledEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OrderFilledEvent", (buffer) => { const result = OrderFilledEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
