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

/* ----- TYPE DEFINITION FOR SeatArenaHeader ----- */

const __tn_ir_SeatArenaHeader = {
  typeName: "SeatArenaHeader",
  root: { op: "const", value: 128n }
} as const;

export class SeatArenaHeader {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SeatArenaHeader {
    if (!buffer || buffer.length === undefined) throw new Error("SeatArenaHeader.__tnCreateView requires a Uint8Array");
    return new SeatArenaHeader(new Uint8Array(buffer));
  }

  static builder(): SeatArenaHeaderBuilder {
    return new SeatArenaHeaderBuilder();
  }

  static fromBuilder(builder: SeatArenaHeaderBuilder): SeatArenaHeader | null {
    const buffer = builder.build();
    return SeatArenaHeader.from_array(buffer);
  }

  get_reserved0(): number[] {
    const offset = 0;
    const result: number[] = [];
    for (let i = 0; i < 116; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 0;
    if (value.length !== 116) {
      throw new Error('Array length must be 116');
    }
    for (let i = 0; i < 116; i++) {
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
    const offset = 116;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_next_entry_idx(value: number): void {
    const offset = 116;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get next_entry_idx(): number {
    return this.get_next_entry_idx();
  }

  set next_entry_idx(value: number) {
    this.set_next_entry_idx(value);
  }

  get_free_magic(): bigint {
    const offset = 120;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_free_magic(value: bigint): void {
    const offset = 120;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get free_magic(): bigint {
    return this.get_free_magic();
  }

  set free_magic(value: bigint) {
    this.set_free_magic(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SeatArenaHeader.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SeatArenaHeader, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SeatArenaHeader');
    }
    return __tnBigIntToNumber(irResult, 'SeatArenaHeader::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 128) return { ok: false, code: "tn.buffer_too_small", consumed: 128 };
    return { ok: true, consumed: 128 };
  }

  static from_array(buffer: Uint8Array): SeatArenaHeader | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SeatArenaHeader(buffer);
  }

}

export class SeatArenaHeaderBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(128);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 116) throw new Error("reserved0 expects 116 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 0 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_next_entry_idx(value: number): this {
    this.view.setUint32(116, value, true);
    return this;
  }

  set_free_magic(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(120, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SeatArenaHeader", SeatArenaHeader.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SeatArenaHeader", SeatArenaHeader.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SeatArenaHeader {
    const view = SeatArenaHeader.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SeatArenaHeader");
    return view;
  }
}

__tnRegisterFootprint("SeatArenaHeader", (params) => SeatArenaHeader.__tnInvokeFootprint(params));
__tnRegisterValidate("SeatArenaHeader", (buffer, params) => SeatArenaHeader.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SeatArenaHeader", (buffer) => { const result = SeatArenaHeader.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
