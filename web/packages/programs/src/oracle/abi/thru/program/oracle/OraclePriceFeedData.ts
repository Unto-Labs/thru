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
  OracleFeedCommonData,
} from "./OracleFeedCommonData";

/* ----- TYPE DEFINITION FOR OraclePriceFeedData ----- */

const __tn_ir_OraclePriceFeedData = {
  typeName: "OraclePriceFeedData",
  root: { op: "const", value: 160n }
} as const;

export class OraclePriceFeedData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OraclePriceFeedData {
    if (!buffer || buffer.length === undefined) throw new Error("OraclePriceFeedData.__tnCreateView requires a Uint8Array");
    return new OraclePriceFeedData(new Uint8Array(buffer));
  }

  static builder(): OraclePriceFeedDataBuilder {
    return new OraclePriceFeedDataBuilder();
  }

  static fromBuilder(builder: OraclePriceFeedDataBuilder): OraclePriceFeedData | null {
    const buffer = builder.build();
    return OraclePriceFeedData.from_array(buffer);
  }

  get_common(): OracleFeedCommonData {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 144);
    return OracleFeedCommonData.from_array(slice)!;
  }

  set_common(value: OracleFeedCommonData): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get common(): OracleFeedCommonData {
    return this.get_common();
  }

  set common(value: OracleFeedCommonData) {
    this.set_common(value);
  }

  get_price(): bigint {
    const offset = 144;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price(value: bigint): void {
    const offset = 144;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price(): bigint {
    return this.get_price();
  }

  set price(value: bigint) {
    this.set_price(value);
  }

  get_max_variance_bps(): number {
    const offset = 152;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_variance_bps(value: number): void {
    const offset = 152;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_variance_bps(): number {
    return this.get_max_variance_bps();
  }

  set max_variance_bps(value: number) {
    this.set_max_variance_bps(value);
  }

  get_exponent(): number {
    const offset = 156;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_exponent(value: number): void {
    const offset = 156;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get exponent(): number {
    return this.get_exponent();
  }

  set exponent(value: number) {
    this.set_exponent(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OraclePriceFeedData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OraclePriceFeedData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OraclePriceFeedData');
    }
    return __tnBigIntToNumber(irResult, 'OraclePriceFeedData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 160) return { ok: false, code: "tn.buffer_too_small", consumed: 160 };
    return { ok: true, consumed: 160 };
  }

  static from_array(buffer: Uint8Array): OraclePriceFeedData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OraclePriceFeedData(buffer);
  }

}

export class OraclePriceFeedDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(160);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_common(value: Uint8Array): this {
    if (value.length !== 144) throw new Error("common expects 144 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(144, cast, true);
    return this;
  }

  set_max_variance_bps(value: number): this {
    this.view.setUint32(152, value, true);
    return this;
  }

  set_exponent(value: number): this {
    this.view.setInt32(156, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OraclePriceFeedData", OraclePriceFeedData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OraclePriceFeedData", OraclePriceFeedData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OraclePriceFeedData {
    const view = OraclePriceFeedData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OraclePriceFeedData");
    return view;
  }
}

__tnRegisterFootprint("OraclePriceFeedData", (params) => OraclePriceFeedData.__tnInvokeFootprint(params));
__tnRegisterValidate("OraclePriceFeedData", (buffer, params) => OraclePriceFeedData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OraclePriceFeedData", (buffer) => { const result = OraclePriceFeedData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
