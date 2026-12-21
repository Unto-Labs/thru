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

/* ----- TYPE DEFINITION FOR CbookHeader ----- */

const __tn_ir_CbookHeader = {
  typeName: "CbookHeader",
  root: { op: "const", value: 15n }
} as const;

export class CbookHeader {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CbookHeader {
    if (!buffer || buffer.length === undefined) throw new Error("CbookHeader.__tnCreateView requires a Uint8Array");
    return new CbookHeader(new Uint8Array(buffer));
  }

  static builder(): CbookHeaderBuilder {
    return new CbookHeaderBuilder();
  }

  static fromBuilder(builder: CbookHeaderBuilder): CbookHeader | null {
    const buffer = builder.build();
    return CbookHeader.from_array(buffer);
  }

  get_reserved0(): number[] {
    const offset = 0;
    const result: number[] = [];
    for (let i = 0; i < 3; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 0;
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

  get_best_level_idx(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_best_level_idx(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get best_level_idx(): number {
    return this.get_best_level_idx();
  }

  set best_level_idx(value: number) {
    this.set_best_level_idx(value);
  }

  get_best_price_in_ticks(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_best_price_in_ticks(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get best_price_in_ticks(): bigint {
    return this.get_best_price_in_ticks();
  }

  set best_price_in_ticks(value: bigint) {
    this.set_best_price_in_ticks(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CbookHeader.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CbookHeader, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CbookHeader');
    }
    return __tnBigIntToNumber(irResult, 'CbookHeader::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 15) return { ok: false, code: "tn.buffer_too_small", consumed: 15 };
    return { ok: true, consumed: 15 };
  }

  static from_array(buffer: Uint8Array): CbookHeader | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CbookHeader(buffer);
  }

}

export class CbookHeaderBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(15);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 3) throw new Error("reserved0 expects 3 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 0 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_best_level_idx(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  set_best_price_in_ticks(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CbookHeader", CbookHeader.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CbookHeader", CbookHeader.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CbookHeader {
    const view = CbookHeader.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CbookHeader");
    return view;
  }
}

__tnRegisterFootprint("CbookHeader", (params) => CbookHeader.__tnInvokeFootprint(params));
__tnRegisterValidate("CbookHeader", (buffer, params) => CbookHeader.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CbookHeader", (buffer) => { const result = CbookHeader.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
