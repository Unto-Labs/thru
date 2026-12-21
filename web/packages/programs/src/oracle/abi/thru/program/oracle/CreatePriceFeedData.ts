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

/* ----- TYPE DEFINITION FOR CreatePriceFeedData ----- */

const __tn_ir_CreatePriceFeedData = {
  typeName: "CreatePriceFeedData",
  root: { op: "const", value: 8n }
} as const;

export class CreatePriceFeedData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CreatePriceFeedData {
    if (!buffer || buffer.length === undefined) throw new Error("CreatePriceFeedData.__tnCreateView requires a Uint8Array");
    return new CreatePriceFeedData(new Uint8Array(buffer));
  }

  static builder(): CreatePriceFeedDataBuilder {
    return new CreatePriceFeedDataBuilder();
  }

  static fromBuilder(builder: CreatePriceFeedDataBuilder): CreatePriceFeedData | null {
    const buffer = builder.build();
    return CreatePriceFeedData.from_array(buffer);
  }

  get_max_variance_bps(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_variance_bps(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_variance_bps(): number {
    return this.get_max_variance_bps();
  }

  set max_variance_bps(value: number) {
    this.set_max_variance_bps(value);
  }

  get_exponent(): number {
    const offset = 4;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_exponent(value: number): void {
    const offset = 4;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get exponent(): number {
    return this.get_exponent();
  }

  set exponent(value: number) {
    this.set_exponent(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreatePriceFeedData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreatePriceFeedData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreatePriceFeedData');
    }
    return __tnBigIntToNumber(irResult, 'CreatePriceFeedData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 8) return { ok: false, code: "tn.buffer_too_small", consumed: 8 };
    return { ok: true, consumed: 8 };
  }

  static new(max_variance_bps: number, exponent: number): CreatePriceFeedData {
    const buffer = new Uint8Array(8);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint32(0, max_variance_bps, true); /* max_variance_bps (little-endian) */
    view.setInt32(4, exponent, true); /* exponent (little-endian) */

    return new CreatePriceFeedData(buffer);
  }

  static from_array(buffer: Uint8Array): CreatePriceFeedData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CreatePriceFeedData(buffer);
  }

}

export class CreatePriceFeedDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(8);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_max_variance_bps(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_exponent(value: number): this {
    this.view.setInt32(4, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CreatePriceFeedData", CreatePriceFeedData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CreatePriceFeedData", CreatePriceFeedData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CreatePriceFeedData {
    const view = CreatePriceFeedData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CreatePriceFeedData");
    return view;
  }
}

__tnRegisterFootprint("CreatePriceFeedData", (params) => CreatePriceFeedData.__tnInvokeFootprint(params));
__tnRegisterValidate("CreatePriceFeedData", (buffer, params) => CreatePriceFeedData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreatePriceFeedData", (buffer) => { const result = CreatePriceFeedData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
