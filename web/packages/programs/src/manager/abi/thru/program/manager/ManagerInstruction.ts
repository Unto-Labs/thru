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
  HeaderOnlyArgs,
} from "./HeaderOnlyArgs";
import {
  SetAuthorityArgs,
} from "./SetAuthorityArgs";
import {
  SetPauseArgs,
} from "./SetPauseArgs";
import {
  UpgradeArgs,
} from "./UpgradeArgs";
import {
  CreateEphemeralArgs,
} from "./CreateEphemeralArgs";
import {
  CreatePermanentArgs,
} from "./CreatePermanentArgs";

/* ----- TYPE DEFINITION FOR ManagerInstruction ----- */

const __tn_ir_ManagerInstruction = {
  typeName: "ManagerInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class ManagerInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): ManagerInstruction_payload_Inner {
    return new ManagerInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ManagerInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["tag"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 0)) descriptor = { name: "create_permanent", tag: 0, payloadSize: null };
      if (__tnTagEquals(tag, 1)) descriptor = { name: "create_ephemeral", tag: 1, payloadSize: null };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "upgrade", tag: 2, payloadSize: 46 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "set_pause", tag: 3, payloadSize: 5 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "destroy", tag: 4, payloadSize: 4 };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "finalize", tag: 5, payloadSize: 4 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "set_authority", tag: 6, payloadSize: 36 };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "claim_authority", tag: 7, payloadSize: 4 };
    }
    return new ManagerInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asCreatePermanent(): CreatePermanentArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return CreatePermanentArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateEphemeral(): CreateEphemeralArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return CreateEphemeralArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUpgrade(): UpgradeArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return UpgradeArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSetPause(): SetPauseArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return SetPauseArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asDestroy(): HeaderOnlyArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return HeaderOnlyArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFinalize(): HeaderOnlyArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return HeaderOnlyArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSetAuthority(): SetAuthorityArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return SetAuthorityArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asClaimAuthority(): HeaderOnlyArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return HeaderOnlyArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class ManagerInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: ManagerInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: ManagerInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = ManagerInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("ManagerInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: ManagerInstruction.Params, fieldContext?: Record<string, number | bigint> }): ManagerInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("ManagerInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = ManagerInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("ManagerInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new ManagerInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): ManagerInstruction.Params {
    return this.__tnParams;
  }

  static builder(): ManagerInstructionBuilder {
    return new ManagerInstructionBuilder();
  }

  static fromBuilder(builder: ManagerInstructionBuilder): ManagerInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return ManagerInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "create_permanent",
      tag: 0,
      payloadSize: null,
      payloadType: "ManagerInstruction::payload::create_permanent",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreatePermanentArgs),
    },
    {
      name: "create_ephemeral",
      tag: 1,
      payloadSize: null,
      payloadType: "ManagerInstruction::payload::create_ephemeral",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateEphemeralArgs),
    },
    {
      name: "upgrade",
      tag: 2,
      payloadSize: 46,
      payloadType: "ManagerInstruction::payload::upgrade",
      createPayloadBuilder: () => __tnMaybeCallBuilder(UpgradeArgs),
    },
    {
      name: "set_pause",
      tag: 3,
      payloadSize: 5,
      payloadType: "ManagerInstruction::payload::set_pause",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SetPauseArgs),
    },
    {
      name: "destroy",
      tag: 4,
      payloadSize: 4,
      payloadType: "ManagerInstruction::payload::destroy",
      createPayloadBuilder: () => __tnMaybeCallBuilder(HeaderOnlyArgs),
    },
    {
      name: "finalize",
      tag: 5,
      payloadSize: 4,
      payloadType: "ManagerInstruction::payload::finalize",
      createPayloadBuilder: () => __tnMaybeCallBuilder(HeaderOnlyArgs),
    },
    {
      name: "set_authority",
      tag: 6,
      payloadSize: 36,
      payloadType: "ManagerInstruction::payload::set_authority",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SetAuthorityArgs),
    },
    {
      name: "claim_authority",
      tag: 7,
      payloadSize: 4,
      payloadType: "ManagerInstruction::payload::claim_authority",
      createPayloadBuilder: () => __tnMaybeCallBuilder(HeaderOnlyArgs),
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_payload_payload_size: bigint | null = null;
    let __tnFieldValue_tag: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_tag = view.getUint8(__tnCursorMutable);
    __tnFieldValue_tag = __tnRead_tag;
    __tnCursorMutable += 1;
    const __tnEnumTagValue_payload = __tnFieldValue_tag;
    if (__tnEnumTagValue_payload === null) return null;
    let __tnEnumSize_payload = 0;
    switch (__tnToBigInt(__tnEnumTagValue_payload)) {
      case 0n: break;
      case 1n: break;
      case 2n: break;
      case 3n: break;
      case 4n: break;
      case 5n: break;
      case 6n: break;
      case 7n: break;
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

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: ManagerInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_tag = __tnToBigInt(view.getUint8(0));
    const __tnLayout = ManagerInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = ManagerInstruction.Params.fromValues({
      payload_payload_size: __tnParamSeq_payload_payload_size as bigint,
      payload_tag: __tnParam_payload_tag,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_tag(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_tag(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get tag(): number {
    return this.get_tag();
  }

  set tag(value: number) {
    this.set_tag(value);
  }

  payloadVariant(): typeof ManagerInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_tag();
    return ManagerInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): ManagerInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("ManagerInstruction: unknown payload variant");
    const offset = ManagerInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("ManagerInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return ManagerInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ManagerInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ManagerInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_payload_size: number | bigint, payload_tag: number | bigint): bigint {
    const params = ManagerInstruction.Params.fromValues({
      payload_payload_size: payload_payload_size,
      payload_tag: payload_tag,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: ManagerInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.payload_size"] = params.payload_payload_size;
    record["payload.tag"] = params.payload_tag;
    return record;
  }

  static footprintIrFromParams(params: ManagerInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: ManagerInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ManagerInstruction');
    return __tnBigIntToNumber(irResult, 'ManagerInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_payload_size: number | bigint, payload_tag: number | bigint }): number {
    const params = ManagerInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: ManagerInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: ManagerInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: ManagerInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ManagerInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ManagerInstruction::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 1 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 0n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s4 = c;
if (c + 2 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x7 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x8 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x9 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const s10 = c;
const av11 = v; const ao12 = c;
if (c + 32 > b.length) return null; c += 32;
void s10;
if (c + 2 > b.length) return null; const x13 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x14 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n15 = x14; if (n15 === null || n15 < 0n) return null;
if (BigInt(c) + n15 * 1n > BigInt(b.length)) return null; c += Number(n15 * 1n);
const s16 = c;
const s17 = c;
if (c + 8 > b.length) return null; const x18 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s19 = c;
const av20 = v; const ao21 = c;
if (c + 32 > b.length) return null; c += 32;
void s19;
void s17;
let t22: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x18, 62n), 3n)) as bigint | null) {
  case 0n: t22 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s23 = c;
const n24 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 31))))))))); if (n24 === null || n24 < 0n) return null;
if (BigInt(c) + n24 * 32n > BigInt(b.length)) return null; c += Number(n24 * 32n);
void s23;
return c; })(b.subarray(c)); break;
  case 1n: t22 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s25 = c;
const s26 = c;
const av27 = v; const ao28 = c;
if (c + 32 > b.length) return null; c += 32;
void s26;
const n29 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 31))))))))); if (n29 === null || n29 < 0n) return null;
if (BigInt(c) + n29 * 32n > BigInt(b.length)) return null; c += Number(n29 * 32n);
void s25;
return c; })(b.subarray(c)); break;
  case 2n: t22 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s30 = c;
const s31 = c;
const av32 = v; const ao33 = c;
if (c + 32 > b.length) return null; c += 32;
void s31;
const s34 = c;
const av35 = v; const ao36 = c;
if (c + 32 > b.length) return null; c += 32;
void s34;
const n37 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av20.getUint8(ao21 + 31))))))))); if (n37 === null || n37 < 0n) return null;
if (BigInt(c) + n37 * 32n > BigInt(b.length)) return null; c += Number(n37 * 32n);
void s30;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t22 === null || c + t22 > b.length) return null; c += t22;
void s16;
const s38 = c;
const s39 = c;
if (c + 8 > b.length) return null; const x40 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s41 = c;
const av42 = v; const ao43 = c;
if (c + 32 > b.length) return null; c += 32;
void s41;
void s39;
let t44: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x40, 62n), 3n)) as bigint | null) {
  case 0n: t44 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s45 = c;
const n46 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 31))))))))); if (n46 === null || n46 < 0n) return null;
if (BigInt(c) + n46 * 32n > BigInt(b.length)) return null; c += Number(n46 * 32n);
void s45;
return c; })(b.subarray(c)); break;
  case 1n: t44 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s47 = c;
const s48 = c;
const av49 = v; const ao50 = c;
if (c + 32 > b.length) return null; c += 32;
void s48;
const n51 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 31))))))))); if (n51 === null || n51 < 0n) return null;
if (BigInt(c) + n51 * 32n > BigInt(b.length)) return null; c += Number(n51 * 32n);
void s47;
return c; })(b.subarray(c)); break;
  case 2n: t44 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s52 = c;
const s53 = c;
const av54 = v; const ao55 = c;
if (c + 32 > b.length) return null; c += 32;
void s53;
const s56 = c;
const av57 = v; const ao58 = c;
if (c + 32 > b.length) return null; c += 32;
void s56;
const n59 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av42.getUint8(ao43 + 31))))))))); if (n59 === null || n59 < 0n) return null;
if (BigInt(c) + n59 * 32n > BigInt(b.length)) return null; c += Number(n59 * 32n);
void s52;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t44 === null || c + t44 > b.length) return null; c += t44;
void s38;
void s4;
return c; })(b.subarray(c)); break;
  case 1n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s60 = c;
if (c + 2 > b.length) return null; const x61 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x62 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x63 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x64 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x65 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const s66 = c;
const av67 = v; const ao68 = c;
if (c + 32 > b.length) return null; c += 32;
void s66;
if (c + 2 > b.length) return null; const x69 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x70 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n71 = x70; if (n71 === null || n71 < 0n) return null;
if (BigInt(c) + n71 * 1n > BigInt(b.length)) return null; c += Number(n71 * 1n);
void s60;
return c; })(b.subarray(c)); break;
  case 2n: t3 = 46; break;
  case 3n: t3 = 5; break;
  case 4n: t3 = 4; break;
  case 5n: t3 = 4; break;
  case 6n: t3 = 36; break;
  case 7n: t3 = 4; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: ManagerInstruction.Params }): ManagerInstruction | null {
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
    const state = new ManagerInstruction(buffer, cached);
    return state;
  }


}

export namespace ManagerInstruction {
  export type Params = {
    /** ABI path: payload.payload_size */
    readonly payload_payload_size: bigint;
    /** ABI path: payload.tag */
    readonly payload_tag: bigint;
  };

  export const ParamKeys = Object.freeze({
    payload_payload_size: "payload.payload_size",
    payload_tag: "payload.tag",
  } as const);

  export const Params = {
    fromValues(input: { payload_payload_size: number | bigint, payload_tag: number | bigint }): Params {
      return {
        payload_payload_size: __tnToBigInt(input.payload_payload_size),
        payload_tag: __tnToBigInt(input.payload_tag),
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

  export function params(input: { payload_payload_size: number | bigint, payload_tag: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class ManagerInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_tag: number | null = null;
  private __tnPayload_payload: { descriptor: typeof ManagerInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: ManagerInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: ManagerInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<ManagerInstructionBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(1);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_tag(value: number): void {
    this.__tnField_tag = value;
    this.__tnInvalidate();
  }

  set_tag(value: number): this {
    this.__tnAssign_tag(value);
    return this;
  }

  payload(): __TnVariantSelectorResult<ManagerInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, ManagerInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_tag(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_tag === null) throw new Error("ManagerInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ManagerInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = ManagerInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_tag === null) throw new Error("ManagerInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ManagerInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = ManagerInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("ManagerInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): ManagerInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = ManagerInstruction.from_array(buffer, { params });
    if (!view) throw new Error("ManagerInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): ManagerInstruction {
    return this.finish();
  }

  dynamicParams(): ManagerInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): ManagerInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = ManagerInstruction.Params.fromValues({
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("ManagerInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
      payload_tag: (() => { if (this.__tnField_tag === null) throw new Error("ManagerInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_tag); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_tag === null) throw new Error("ManagerInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ManagerInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_tag);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: ManagerInstruction.Params): void {
    const result = ManagerInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ ManagerInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("ManagerInstruction", (params) => ManagerInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("ManagerInstruction", (buffer, params) => ManagerInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ManagerInstruction", (buffer) => { const result = ManagerInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
