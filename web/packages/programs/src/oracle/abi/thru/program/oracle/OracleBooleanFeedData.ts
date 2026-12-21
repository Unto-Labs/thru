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

/* ----- TYPE DEFINITION FOR OracleBooleanFeedData ----- */

const __tn_ir_OracleBooleanFeedData = {
  typeName: "OracleBooleanFeedData",
  root: { op: "const", value: 145n }
} as const;

export class OracleBooleanFeedData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleBooleanFeedData {
    if (!buffer || buffer.length === undefined) throw new Error("OracleBooleanFeedData.__tnCreateView requires a Uint8Array");
    return new OracleBooleanFeedData(new Uint8Array(buffer));
  }

  static builder(): OracleBooleanFeedDataBuilder {
    return new OracleBooleanFeedDataBuilder();
  }

  static fromBuilder(builder: OracleBooleanFeedDataBuilder): OracleBooleanFeedData | null {
    const buffer = builder.build();
    return OracleBooleanFeedData.from_array(buffer);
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

  get_value(): number {
    const offset = 144;
    return this.view.getUint8(offset);
  }

  set_value(value: number): void {
    const offset = 144;
    this.view.setUint8(offset, value);
  }

  get value(): number {
    return this.get_value();
  }

  set value(value: number) {
    this.set_value(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OracleBooleanFeedData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OracleBooleanFeedData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OracleBooleanFeedData');
    }
    return __tnBigIntToNumber(irResult, 'OracleBooleanFeedData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 145) return { ok: false, code: "tn.buffer_too_small", consumed: 145 };
    return { ok: true, consumed: 145 };
  }

  static from_array(buffer: Uint8Array): OracleBooleanFeedData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OracleBooleanFeedData(buffer);
  }

}

export class OracleBooleanFeedDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(145);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_common(value: Uint8Array): this {
    if (value.length !== 144) throw new Error("common expects 144 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_value(value: number): this {
    this.view.setUint8(144, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OracleBooleanFeedData", OracleBooleanFeedData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OracleBooleanFeedData", OracleBooleanFeedData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OracleBooleanFeedData {
    const view = OracleBooleanFeedData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OracleBooleanFeedData");
    return view;
  }
}

__tnRegisterFootprint("OracleBooleanFeedData", (params) => OracleBooleanFeedData.__tnInvokeFootprint(params));
__tnRegisterValidate("OracleBooleanFeedData", (buffer, params) => OracleBooleanFeedData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OracleBooleanFeedData", (buffer) => { const result = OracleBooleanFeedData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
