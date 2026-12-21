/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
  __TnVariantSelectorResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCreateVariantSelector,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnMaybeCallBuilder,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnTagEquals,
  __tnToBigInt,
  __tnU64,
  __tnU64Op,
  __tnU64Unary,
  __tnValidateIrTree,
} from "./types.runtime";
import {
  CompressFromPointerArgs,
} from "./CompressFromPointerArgs";
import {
  DecompressFromPointerArgs,
} from "./DecompressFromPointerArgs";
import {
  CompressArgs,
} from "./CompressArgs";
import {
  DecompressArgs,
} from "./DecompressArgs";

/* ----- TYPE DEFINITION FOR CompressionInstruction ----- */

const __tn_ir_CompressionInstruction = {
  typeName: "CompressionInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 4n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class CompressionInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): CompressionInstruction_payload_Inner {
    return new CompressionInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CompressionInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["discriminant"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "compress", tag: 1, payloadSize: null };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "decompress", tag: 2, payloadSize: null };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "compress_from_pointer", tag: 3, payloadSize: 18 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "decompress_from_pointer", tag: 4, payloadSize: 42 };
    }
    return new CompressionInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asCompress(): CompressArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return CompressArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asDecompress(): DecompressArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return DecompressArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCompressFromPointer(): CompressFromPointerArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return CompressFromPointerArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asDecompressFromPointer(): DecompressFromPointerArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return DecompressFromPointerArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class CompressionInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 4;
  private __tnParams: CompressionInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: CompressionInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CompressionInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CompressionInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CompressionInstruction.Params, fieldContext?: Record<string, number | bigint> }): CompressionInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("CompressionInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CompressionInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CompressionInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CompressionInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): CompressionInstruction.Params {
    return this.__tnParams;
  }

  static builder(): CompressionInstructionBuilder {
    return new CompressionInstructionBuilder();
  }

  static fromBuilder(builder: CompressionInstructionBuilder): CompressionInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CompressionInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "compress",
      tag: 1,
      payloadSize: null,
      payloadType: "CompressionInstruction::payload::compress",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CompressArgs),
    },
    {
      name: "decompress",
      tag: 2,
      payloadSize: null,
      payloadType: "CompressionInstruction::payload::decompress",
      createPayloadBuilder: () => __tnMaybeCallBuilder(DecompressArgs),
    },
    {
      name: "compress_from_pointer",
      tag: 3,
      payloadSize: 18,
      payloadType: "CompressionInstruction::payload::compress_from_pointer",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CompressFromPointerArgs),
    },
    {
      name: "decompress_from_pointer",
      tag: 4,
      payloadSize: 42,
      payloadType: "CompressionInstruction::payload::decompress_from_pointer",
      createPayloadBuilder: () => __tnMaybeCallBuilder(DecompressFromPointerArgs),
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_payload_payload_size: bigint | null = null;
    let __tnFieldValue_discriminant: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_discriminant = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_discriminant = __tnRead_discriminant;
    __tnCursorMutable += 4;
    const __tnEnumTagValue_payload = __tnFieldValue_discriminant;
    if (__tnEnumTagValue_payload === null) return null;
    let __tnEnumSize_payload = 0;
    switch (__tnToBigInt(__tnEnumTagValue_payload)) {
      case 1n: break;
      case 2n: break;
      case 3n: break;
      case 4n: break;
      default: return null;
    }
    if (__tnCursorMutable > __tnLength) return null;
    __tnEnumSize_payload = __tnLength - __tnCursorMutable;
    __tnCursorMutable = __tnLength;
    __tnParamSeq_payload_payload_size = __tnToBigInt(__tnEnumSize_payload);
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_payload_payload_size === null) return null;
    params["payload_payload_size"] = __tnParamSeq_payload_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CompressionInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 4) {
      return null;
    }
    const __tnParam_payload_discriminant = __tnToBigInt(view.getUint32(0, true));
    const __tnLayout = CompressionInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = CompressionInstruction.Params.fromValues({
      payload_discriminant: __tnParam_payload_discriminant,
      payload_payload_size: __tnParamSeq_payload_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_discriminant(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_discriminant(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get discriminant(): number {
    return this.get_discriminant();
  }

  set discriminant(value: number) {
    this.set_discriminant(value);
  }

  payloadVariant(): typeof CompressionInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_discriminant();
    return CompressionInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): CompressionInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("CompressionInstruction: unknown payload variant");
    const offset = CompressionInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("CompressionInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return CompressionInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CompressionInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CompressionInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_discriminant: number | bigint, payload_payload_size: number | bigint): bigint {
    const params = CompressionInstruction.Params.fromValues({
      payload_discriminant: payload_discriminant,
      payload_payload_size: payload_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CompressionInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.discriminant"] = params.payload_discriminant;
    record["payload.payload_size"] = params.payload_payload_size;
    return record;
  }

  static footprintIrFromParams(params: CompressionInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CompressionInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CompressionInstruction');
    return __tnBigIntToNumber(irResult, 'CompressionInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): number {
    const params = CompressionInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CompressionInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CompressionInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: CompressionInstruction.Params } {
    if (!buffer || buffer.length === undefined) {
      return { ok: false, code: "tn.invalid_buffer" };
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      params = extracted.params;
    } else {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      const supplied = params as unknown as Record<string, bigint>;
      for (const [key, value] of Object.entries(extracted.params as unknown as Record<string, bigint>)) {
        if (supplied[key] === undefined || __tnToBigInt(supplied[key]) !== __tnToBigInt(value)) return { ok: false, code: "tn.param_mismatch" };
      }
    }
    const __tnParamsRec = this.__tnPackParams(params);
    const irResult = this.__tnValidateInternal(buffer, __tnParamsRec);
    if (!irResult.ok) {
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CompressionInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CompressionInstruction::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 4 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 1n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s4 = c;
if (c + 2 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s6 = c;
const s7 = c;
if (c + 8 > b.length) return null; const x8 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s9 = c;
const av10 = v; const ao11 = c;
if (c + 32 > b.length) return null; c += 32;
void s9;
void s7;
let t12: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x8, 62n), 3n)) as bigint | null) {
  case 0n: t12 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s13 = c;
const n14 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 31))))))))); if (n14 === null || n14 < 0n) return null;
if (BigInt(c) + n14 * 32n > BigInt(b.length)) return null; c += Number(n14 * 32n);
void s13;
return c; })(b.subarray(c)); break;
  case 1n: t12 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s15 = c;
const s16 = c;
const av17 = v; const ao18 = c;
if (c + 32 > b.length) return null; c += 32;
void s16;
const n19 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 31))))))))); if (n19 === null || n19 < 0n) return null;
if (BigInt(c) + n19 * 32n > BigInt(b.length)) return null; c += Number(n19 * 32n);
void s15;
return c; })(b.subarray(c)); break;
  case 2n: t12 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s20 = c;
const s21 = c;
const av22 = v; const ao23 = c;
if (c + 32 > b.length) return null; c += 32;
void s21;
const s24 = c;
const av25 = v; const ao26 = c;
if (c + 32 > b.length) return null; c += 32;
void s24;
const n27 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av10.getUint8(ao11 + 31))))))))); if (n27 === null || n27 < 0n) return null;
if (BigInt(c) + n27 * 32n > BigInt(b.length)) return null; c += Number(n27 * 32n);
void s20;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t12 === null || c + t12 > b.length) return null; c += t12;
void s6;
void s4;
return c; })(b.subarray(c)); break;
  case 2n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s28 = c;
if (c + 2 > b.length) return null; const x29 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x30 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const av31 = v; const ao32 = c;
if (c + 64 > b.length) return null; c += 64;
const n33 = x30; if (n33 === null || n33 < 0n) return null;
if (BigInt(c) + n33 * 1n > BigInt(b.length)) return null; c += Number(n33 * 1n);
const s34 = c;
const s35 = c;
if (c + 8 > b.length) return null; const x36 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s37 = c;
const av38 = v; const ao39 = c;
if (c + 32 > b.length) return null; c += 32;
void s37;
void s35;
let t40: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x36, 62n), 3n)) as bigint | null) {
  case 0n: t40 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s41 = c;
const n42 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 31))))))))); if (n42 === null || n42 < 0n) return null;
if (BigInt(c) + n42 * 32n > BigInt(b.length)) return null; c += Number(n42 * 32n);
void s41;
return c; })(b.subarray(c)); break;
  case 1n: t40 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s43 = c;
const s44 = c;
const av45 = v; const ao46 = c;
if (c + 32 > b.length) return null; c += 32;
void s44;
const n47 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 31))))))))); if (n47 === null || n47 < 0n) return null;
if (BigInt(c) + n47 * 32n > BigInt(b.length)) return null; c += Number(n47 * 32n);
void s43;
return c; })(b.subarray(c)); break;
  case 2n: t40 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s48 = c;
const s49 = c;
const av50 = v; const ao51 = c;
if (c + 32 > b.length) return null; c += 32;
void s49;
const s52 = c;
const av53 = v; const ao54 = c;
if (c + 32 > b.length) return null; c += 32;
void s52;
const n55 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av38.getUint8(ao39 + 31))))))))); if (n55 === null || n55 < 0n) return null;
if (BigInt(c) + n55 * 32n > BigInt(b.length)) return null; c += Number(n55 * 32n);
void s48;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t40 === null || c + t40 > b.length) return null; c += t40;
void s34;
void s28;
return c; })(b.subarray(c)); break;
  case 3n: t3 = 18; break;
  case 4n: t3 = 42; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CompressionInstruction.Params }): CompressionInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const derived = this.__tnExtractParams(view, buffer);
      if (!derived) return null;
      params = derived.params;
    }
    const validation = this.validate(buffer, { params });
    if (!validation.ok) {
      return null;
    }
    const cached = validation.params ?? params;
    const state = new CompressionInstruction(buffer, cached);
    return state;
  }


}

export namespace CompressionInstruction {
  export type Params = {
    /** ABI path: payload.discriminant */
    readonly payload_discriminant: bigint;
    /** ABI path: payload.payload_size */
    readonly payload_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    payload_discriminant: "payload.discriminant",
    payload_payload_size: "payload.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): Params {
      return {
        payload_discriminant: __tnToBigInt(input.payload_discriminant),
        payload_payload_size: __tnToBigInt(input.payload_payload_size),
      };
    },
    fromBuilder(source: { dynamicParams(): Params } | { params: Params } | Params): Params {
      if ((source as { dynamicParams?: () => Params }).dynamicParams) {
        return (source as { dynamicParams(): Params }).dynamicParams();
      }
      if ((source as { params?: Params }).params) {
        return (source as { params: Params }).params;
      }
      return source as Params;
    }
  };

  export function params(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class CompressionInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_discriminant: number | null = null;
  private __tnPayload_payload: { descriptor: typeof CompressionInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: CompressionInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CompressionInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<CompressionInstructionBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(4);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_discriminant(value: number): void {
    this.__tnField_discriminant = value;
    this.__tnInvalidate();
  }

  set_discriminant(value: number): this {
    this.__tnAssign_discriminant(value);
    return this;
  }

  payload(): __TnVariantSelectorResult<CompressionInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, CompressionInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_discriminant(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("CompressionInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("CompressionInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 4 + payloadLength;
    const footprintSize = CompressionInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("CompressionInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("CompressionInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 4 + payloadLength;
    const footprintSize = CompressionInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("CompressionInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CompressionInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CompressionInstruction.from_array(buffer, { params });
    if (!view) throw new Error("CompressionInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): CompressionInstruction {
    return this.finish();
  }

  dynamicParams(): CompressionInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CompressionInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CompressionInstruction.Params.fromValues({
      payload_discriminant: (() => { if (this.__tnField_discriminant === null) throw new Error("CompressionInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_discriminant); })(),
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("CompressionInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_discriminant === null) throw new Error("CompressionInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("CompressionInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint32(0, this.__tnField_discriminant, true);
    target.set(this.__tnPayload_payload.bytes, 4);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CompressionInstruction.Params): void {
    const result = CompressionInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CompressionInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CompressionInstruction", (params) => CompressionInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("CompressionInstruction", (buffer, params) => CompressionInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CompressionInstruction", (buffer) => { const result = CompressionInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
