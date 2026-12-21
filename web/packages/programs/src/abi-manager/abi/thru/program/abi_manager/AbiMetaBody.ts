/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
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
  AbiMetaBodyExternal,
} from "./AbiMetaBodyExternal";
import {
  AbiMetaBodyOfficial,
} from "./AbiMetaBodyOfficial";

/* ----- TYPE DEFINITION FOR AbiMetaBody ----- */

const __tn_ir_AbiMetaBody = {
  typeName: "AbiMetaBody",
  root: { op: "const", value: 96n }
} as const;

export class AbiMetaBody {
  private view: DataView;

  private constructor(private buffer: Uint8Array, private __tnCtx: Record<string, number | bigint> = {}) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): AbiMetaBody {
    return new AbiMetaBody(buffer, ctx);
  }

  static readonly variantDescriptors = Object.freeze([
    { name: "official", tag: 0, payloadSize: 32, payloadType: "AbiMetaBody::official", createPayloadBuilder: () => null },
    { name: "external", tag: 1, payloadSize: 96, payloadType: "AbiMetaBody::external", createPayloadBuilder: () => null },
  ] as const);

  static variantByName(name: string): __TnVariantDescriptor | null {
    return this.variantDescriptors.find((d) => d.name === name) ?? null;
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  asUint8Array(): Uint8Array {
    return this.bytes();
  }

  get_official(): AbiMetaBodyOfficial | null {
    const bytes = this.buffer;
    return AbiMetaBodyOfficial.from_array(bytes);
  }

  get_external(): AbiMetaBodyExternal | null {
    const bytes = this.buffer;
    return AbiMetaBodyExternal.from_array(bytes);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AbiMetaBody.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AbiMetaBody, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AbiMetaBody');
    }
    return __tnBigIntToNumber(irResult, 'AbiMetaBody::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 96) return { ok: false, code: "tn.buffer_too_small", consumed: 96 };
    return { ok: true, consumed: 96 };
  }

  static from_array(buffer: Uint8Array): AbiMetaBody | null {
    if (buffer.length < 96) {
      return null; /* Buffer too small */
    }
    if (!this.validate(buffer).ok) return null;

    return new AbiMetaBody(buffer);
  }

}

__tnRegisterFootprint("AbiMetaBody", (params) => AbiMetaBody.__tnInvokeFootprint(params));
__tnRegisterValidate("AbiMetaBody", (buffer, params) => AbiMetaBody.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AbiMetaBody", (buffer) => { const result = AbiMetaBody.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
