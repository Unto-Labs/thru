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
  RemoveAuthorityArgs,
} from "./RemoveAuthorityArgs";
import {
  TransferArgs,
} from "./TransferArgs";
import {
  ValidateArgs,
} from "./ValidateArgs";
import {
  AddAuthorityArgs,
} from "./AddAuthorityArgs";
import {
  CreateArgs,
} from "./CreateArgs";
import {
  RegisterCredentialArgs,
} from "./RegisterCredentialArgs";

/* ----- TYPE DEFINITION FOR PasskeyInstruction ----- */

const __tn_ir_PasskeyInstruction = {
  typeName: "PasskeyInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class PasskeyInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): PasskeyInstruction_payload_Inner {
    return new PasskeyInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PasskeyInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["tag"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 0)) descriptor = { name: "create", tag: 0, payloadSize: null };
      if (__tnTagEquals(tag, 1)) descriptor = { name: "validate", tag: 1, payloadSize: null };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "transfer", tag: 2, payloadSize: 12 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "add_authority", tag: 4, payloadSize: 75 };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "remove_authority", tag: 5, payloadSize: 3 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "register_credential", tag: 6, payloadSize: null };
    }
    return new PasskeyInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asCreate(): CreateArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return CreateArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asValidate(): ValidateArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return ValidateArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTransfer(): TransferArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return TransferArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAddAuthority(): AddAuthorityArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return AddAuthorityArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asRemoveAuthority(): RemoveAuthorityArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return RemoveAuthorityArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asRegisterCredential(): RegisterCredentialArgs | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return RegisterCredentialArgs.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class PasskeyInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: PasskeyInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: PasskeyInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = PasskeyInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("PasskeyInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: PasskeyInstruction.Params, fieldContext?: Record<string, number | bigint> }): PasskeyInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PasskeyInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = PasskeyInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("PasskeyInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new PasskeyInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): PasskeyInstruction.Params {
    return this.__tnParams;
  }

  static builder(): PasskeyInstructionBuilder {
    return new PasskeyInstructionBuilder();
  }

  static fromBuilder(builder: PasskeyInstructionBuilder): PasskeyInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return PasskeyInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "create",
      tag: 0,
      payloadSize: null,
      payloadType: "PasskeyInstruction::payload::create",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateArgs),
    },
    {
      name: "validate",
      tag: 1,
      payloadSize: null,
      payloadType: "PasskeyInstruction::payload::validate",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ValidateArgs),
    },
    {
      name: "transfer",
      tag: 2,
      payloadSize: 12,
      payloadType: "PasskeyInstruction::payload::transfer",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TransferArgs),
    },
    {
      name: "add_authority",
      tag: 4,
      payloadSize: 75,
      payloadType: "PasskeyInstruction::payload::add_authority",
      createPayloadBuilder: () => __tnMaybeCallBuilder(AddAuthorityArgs),
    },
    {
      name: "remove_authority",
      tag: 5,
      payloadSize: 3,
      payloadType: "PasskeyInstruction::payload::remove_authority",
      createPayloadBuilder: () => __tnMaybeCallBuilder(RemoveAuthorityArgs),
    },
    {
      name: "register_credential",
      tag: 6,
      payloadSize: null,
      payloadType: "PasskeyInstruction::payload::register_credential",
      createPayloadBuilder: () => __tnMaybeCallBuilder(RegisterCredentialArgs),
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
      case 4n: break;
      case 5n: break;
      case 6n: break;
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

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: PasskeyInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_tag = __tnToBigInt(view.getUint8(0));
    const __tnLayout = PasskeyInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = PasskeyInstruction.Params.fromValues({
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

  payloadVariant(): typeof PasskeyInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_tag();
    return PasskeyInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): PasskeyInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("PasskeyInstruction: unknown payload variant");
    const offset = PasskeyInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("PasskeyInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return PasskeyInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PasskeyInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PasskeyInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_payload_size: number | bigint, payload_tag: number | bigint): bigint {
    const params = PasskeyInstruction.Params.fromValues({
      payload_payload_size: payload_payload_size,
      payload_tag: payload_tag,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: PasskeyInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.payload_size"] = params.payload_payload_size;
    record["payload.tag"] = params.payload_tag;
    return record;
  }

  static footprintIrFromParams(params: PasskeyInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: PasskeyInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PasskeyInstruction');
    return __tnBigIntToNumber(irResult, 'PasskeyInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_payload_size: number | bigint, payload_tag: number | bigint }): number {
    const params = PasskeyInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: PasskeyInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: PasskeyInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: PasskeyInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PasskeyInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PasskeyInstruction::validate') : undefined;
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
const s6 = c;
const s7 = c;
if (c + 1 > b.length) return null; const x8 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av9 = v; const ao10 = c;
if (c + 64 > b.length) return null; c += 64;
void s7;
if (c + 8 > b.length) return null; const x11 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
void s6;
if (c + 32 > b.length) return null; c += 32;
const s12 = c;
const s13 = c;
if (c + 8 > b.length) return null; const x14 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s15 = c;
const av16 = v; const ao17 = c;
if (c + 32 > b.length) return null; c += 32;
void s15;
void s13;
let t18: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x14, 62n), 3n)) as bigint | null) {
  case 0n: t18 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s19 = c;
const n20 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 31))))))))); if (n20 === null || n20 < 0n) return null;
if (BigInt(c) + n20 * 32n > BigInt(b.length)) return null; c += Number(n20 * 32n);
void s19;
return c; })(b.subarray(c)); break;
  case 1n: t18 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s21 = c;
const s22 = c;
const av23 = v; const ao24 = c;
if (c + 32 > b.length) return null; c += 32;
void s22;
const n25 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 31))))))))); if (n25 === null || n25 < 0n) return null;
if (BigInt(c) + n25 * 32n > BigInt(b.length)) return null; c += Number(n25 * 32n);
void s21;
return c; })(b.subarray(c)); break;
  case 2n: t18 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s26 = c;
const s27 = c;
const av28 = v; const ao29 = c;
if (c + 32 > b.length) return null; c += 32;
void s27;
const s30 = c;
const av31 = v; const ao32 = c;
if (c + 32 > b.length) return null; c += 32;
void s30;
const n33 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av16.getUint8(ao17 + 31))))))))); if (n33 === null || n33 < 0n) return null;
if (BigInt(c) + n33 * 32n > BigInt(b.length)) return null; c += Number(n33 * 32n);
void s26;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t18 === null || c + t18 > b.length) return null; c += t18;
void s12;
void s4;
return c; })(b.subarray(c)); break;
  case 1n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s34 = c;
if (c + 2 > b.length) return null; const x35 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 1 > b.length) return null; const x36 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 32 > b.length) return null; c += 32;
if (c + 32 > b.length) return null; c += 32;
if (c + 2 > b.length) return null; const x37 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x38 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const n39 = x37; if (n39 === null || n39 < 0n) return null;
if (BigInt(c) + n39 * 1n > BigInt(b.length)) return null; c += Number(n39 * 1n);
const n40 = x38; if (n40 === null || n40 < 0n) return null;
if (BigInt(c) + n40 * 1n > BigInt(b.length)) return null; c += Number(n40 * 1n);
const s41 = c;
if (c + 2 > b.length) return null; const x42 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x43 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const n44 = x43; if (n44 === null || n44 < 0n) return null;
if (BigInt(c) + n44 * 1n > BigInt(b.length)) return null; c += Number(n44 * 1n);
void s41;
void s34;
return c; })(b.subarray(c)); break;
  case 2n: t3 = 12; break;
  case 4n: t3 = 75; break;
  case 5n: t3 = 3; break;
  case 6n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s45 = c;
if (c + 2 > b.length) return null; const x46 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x47 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 32 > b.length) return null; c += 32;
const s48 = c;
const s49 = c;
if (c + 8 > b.length) return null; const x50 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s51 = c;
const av52 = v; const ao53 = c;
if (c + 32 > b.length) return null; c += 32;
void s51;
void s49;
let t54: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x50, 62n), 3n)) as bigint | null) {
  case 0n: t54 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s55 = c;
const n56 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 31))))))))); if (n56 === null || n56 < 0n) return null;
if (BigInt(c) + n56 * 32n > BigInt(b.length)) return null; c += Number(n56 * 32n);
void s55;
return c; })(b.subarray(c)); break;
  case 1n: t54 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s57 = c;
const s58 = c;
const av59 = v; const ao60 = c;
if (c + 32 > b.length) return null; c += 32;
void s58;
const n61 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 31))))))))); if (n61 === null || n61 < 0n) return null;
if (BigInt(c) + n61 * 32n > BigInt(b.length)) return null; c += Number(n61 * 32n);
void s57;
return c; })(b.subarray(c)); break;
  case 2n: t54 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s62 = c;
const s63 = c;
const av64 = v; const ao65 = c;
if (c + 32 > b.length) return null; c += 32;
void s63;
const s66 = c;
const av67 = v; const ao68 = c;
if (c + 32 > b.length) return null; c += 32;
void s66;
const n69 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av52.getUint8(ao53 + 31))))))))); if (n69 === null || n69 < 0n) return null;
if (BigInt(c) + n69 * 32n > BigInt(b.length)) return null; c += Number(n69 * 32n);
void s62;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t54 === null || c + t54 > b.length) return null; c += t54;
void s48;
void s45;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: PasskeyInstruction.Params }): PasskeyInstruction | null {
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
    const state = new PasskeyInstruction(buffer, cached);
    return state;
  }


}

export namespace PasskeyInstruction {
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

export class PasskeyInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_tag: number | null = null;
  private __tnPayload_payload: { descriptor: typeof PasskeyInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: PasskeyInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: PasskeyInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<PasskeyInstructionBuilder>;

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

  payload(): __TnVariantSelectorResult<PasskeyInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, PasskeyInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_tag(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_tag === null) throw new Error("PasskeyInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PasskeyInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = PasskeyInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_tag === null) throw new Error("PasskeyInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PasskeyInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = PasskeyInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("PasskeyInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): PasskeyInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = PasskeyInstruction.from_array(buffer, { params });
    if (!view) throw new Error("PasskeyInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): PasskeyInstruction {
    return this.finish();
  }

  dynamicParams(): PasskeyInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): PasskeyInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = PasskeyInstruction.Params.fromValues({
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("PasskeyInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
      payload_tag: (() => { if (this.__tnField_tag === null) throw new Error("PasskeyInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_tag); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_tag === null) throw new Error("PasskeyInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PasskeyInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_tag);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: PasskeyInstruction.Params): void {
    const result = PasskeyInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ PasskeyInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("PasskeyInstruction", (params) => PasskeyInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PasskeyInstruction", (buffer, params) => PasskeyInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PasskeyInstruction", (buffer) => { const result = PasskeyInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
