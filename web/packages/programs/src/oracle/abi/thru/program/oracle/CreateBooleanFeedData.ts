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

/* ----- TYPE DEFINITION FOR CreateBooleanFeedData ----- */

const __tn_ir_CreateBooleanFeedData = {
  typeName: "CreateBooleanFeedData",
  root: { op: "const", value: 0n }
} as const;

export class CreateBooleanFeedData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CreateBooleanFeedData {
    if (!buffer || buffer.length === undefined) throw new Error("CreateBooleanFeedData.__tnCreateView requires a Uint8Array");
    return new CreateBooleanFeedData(new Uint8Array(buffer));
  }

  static builder(): CreateBooleanFeedDataBuilder {
    return new CreateBooleanFeedDataBuilder();
  }

  static fromBuilder(builder: CreateBooleanFeedDataBuilder): CreateBooleanFeedData | null {
    const buffer = builder.build();
    return CreateBooleanFeedData.from_array(buffer);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateBooleanFeedData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateBooleanFeedData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateBooleanFeedData');
    }
    return __tnBigIntToNumber(irResult, 'CreateBooleanFeedData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 0) return { ok: false, code: "tn.buffer_too_small", consumed: 0 };
    return { ok: true, consumed: 0 };
  }

  static new(): CreateBooleanFeedData {
    const buffer = new Uint8Array(0);
    const view = new DataView(buffer.buffer);

    let offset = 0;

    return new CreateBooleanFeedData(buffer);
  }

  static from_array(buffer: Uint8Array): CreateBooleanFeedData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CreateBooleanFeedData(buffer);
  }

}

export class CreateBooleanFeedDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(0);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CreateBooleanFeedData", CreateBooleanFeedData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CreateBooleanFeedData", CreateBooleanFeedData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CreateBooleanFeedData {
    const view = CreateBooleanFeedData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CreateBooleanFeedData");
    return view;
  }
}

__tnRegisterFootprint("CreateBooleanFeedData", (params) => CreateBooleanFeedData.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateBooleanFeedData", (buffer, params) => CreateBooleanFeedData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateBooleanFeedData", (buffer) => { const result = CreateBooleanFeedData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
