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
import {
  ClientId,
} from "./ClientId";

/* ----- TYPE DEFINITION FOR OrderEntry ----- */

const __tn_ir_OrderEntry = {
  typeName: "OrderEntry",
  root: { op: "const", value: 64n }
} as const;

export class OrderEntry {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OrderEntry {
    if (!buffer || buffer.length === undefined) throw new Error("OrderEntry.__tnCreateView requires a Uint8Array");
    return new OrderEntry(new Uint8Array(buffer));
  }

  static builder(): OrderEntryBuilder {
    return new OrderEntryBuilder();
  }

  static fromBuilder(builder: OrderEntryBuilder): OrderEntry | null {
    const buffer = builder.build();
    return OrderEntry.from_array(buffer);
  }

  get_seat_ptrs(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_seat_ptrs(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get seat_ptrs(): bigint {
    return this.get_seat_ptrs();
  }

  set seat_ptrs(value: bigint) {
    this.set_seat_ptrs(value);
  }

  get_level_ptrs(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_level_ptrs(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get level_ptrs(): bigint {
    return this.get_level_ptrs();
  }

  set level_ptrs(value: bigint) {
    this.set_level_ptrs(value);
  }

  get_qty_in_lots(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_qty_in_lots(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get qty_in_lots(): bigint {
    return this.get_qty_in_lots();
  }

  set qty_in_lots(value: bigint) {
    this.set_qty_in_lots(value);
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

  get_reserved0(): number[] {
    const offset = 32;
    const result: number[] = [];
    for (let i = 0; i < 8; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 32;
    if (value.length !== 8) {
      throw new Error('Array length must be 8');
    }
    for (let i = 0; i < 8; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_client_id(): ClientId {
    const offset = 40;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ClientId.from_array(slice)!;
  }

  set_client_id(value: ClientId): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 40;
    this.buffer.set(sourceBytes, offset);
  }

  get client_id(): ClientId {
    return this.get_client_id();
  }

  set client_id(value: ClientId) {
    this.set_client_id(value);
  }

  get_expiry(): bigint {
    const offset = 56;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_expiry(value: bigint): void {
    const offset = 56;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get expiry(): bigint {
    return this.get_expiry();
  }

  set expiry(value: bigint) {
    this.set_expiry(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OrderEntry.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OrderEntry, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OrderEntry');
    }
    return __tnBigIntToNumber(irResult, 'OrderEntry::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 64) return { ok: false, code: "tn.buffer_too_small", consumed: 64 };
    return { ok: true, consumed: 64 };
  }

  static from_array(buffer: Uint8Array): OrderEntry | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OrderEntry(buffer);
  }

}

export class OrderEntryBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(64);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_seat_ptrs(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(0, cast, true);
    return this;
  }

  set_level_ptrs(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_qty_in_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(16, cast, true);
    return this;
  }

  set_order_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(24, cast, true);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 8) throw new Error("reserved0 expects 8 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 32 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_client_id(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("client_id expects 16 bytes");
    this.buffer.set(value, 40);
    return this;
  }

  set_expiry(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(56, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OrderEntry", OrderEntry.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OrderEntry", OrderEntry.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OrderEntry {
    const view = OrderEntry.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OrderEntry");
    return view;
  }
}

__tnRegisterFootprint("OrderEntry", (params) => OrderEntry.__tnInvokeFootprint(params));
__tnRegisterValidate("OrderEntry", (buffer, params) => OrderEntry.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OrderEntry", (buffer) => { const result = OrderEntry.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
