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

/* ----- TYPE DEFINITION FOR OrderArenaHeader ----- */

const __tn_ir_OrderArenaHeader = {
  typeName: "OrderArenaHeader",
  root: { op: "const", value: 64n }
} as const;

export class OrderArenaHeader {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OrderArenaHeader {
    if (!buffer || buffer.length === undefined) throw new Error("OrderArenaHeader.__tnCreateView requires a Uint8Array");
    return new OrderArenaHeader(new Uint8Array(buffer));
  }

  static builder(): OrderArenaHeaderBuilder {
    return new OrderArenaHeaderBuilder();
  }

  static fromBuilder(builder: OrderArenaHeaderBuilder): OrderArenaHeader | null {
    const buffer = builder.build();
    return OrderArenaHeader.from_array(buffer);
  }

  get_reserved0(): number[] {
    const offset = 0;
    const result: number[] = [];
    for (let i = 0; i < 52; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 0;
    if (value.length !== 52) {
      throw new Error('Array length must be 52');
    }
    for (let i = 0; i < 52; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_next_entry_idx(): number {
    const offset = 52;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_next_entry_idx(value: number): void {
    const offset = 52;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get next_entry_idx(): number {
    return this.get_next_entry_idx();
  }

  set next_entry_idx(value: number) {
    this.set_next_entry_idx(value);
  }

  get_free_magic(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_free_magic(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get free_magic(): bigint {
    return this.get_free_magic();
  }

  set free_magic(value: bigint) {
    this.set_free_magic(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OrderArenaHeader.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OrderArenaHeader, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OrderArenaHeader');
    }
    return __tnBigIntToNumber(irResult, 'OrderArenaHeader::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 64) return { ok: false, code: "tn.buffer_too_small", consumed: 64 };
    return { ok: true, consumed: 64 };
  }

  static from_array(buffer: Uint8Array): OrderArenaHeader | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OrderArenaHeader(buffer);
  }

}

export class OrderArenaHeaderBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(64);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 52) throw new Error("reserved0 expects 52 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 0 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_next_entry_idx(value: number): this {
    this.view.setUint32(52, value, true);
    return this;
  }

  set_free_magic(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OrderArenaHeader", OrderArenaHeader.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OrderArenaHeader", OrderArenaHeader.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OrderArenaHeader {
    const view = OrderArenaHeader.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OrderArenaHeader");
    return view;
  }
}

__tnRegisterFootprint("OrderArenaHeader", (params) => OrderArenaHeader.__tnInvokeFootprint(params));
__tnRegisterValidate("OrderArenaHeader", (buffer, params) => OrderArenaHeader.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OrderArenaHeader", (buffer) => { const result = OrderArenaHeader.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
