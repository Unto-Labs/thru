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
  BurnInstruction,
} from "./BurnInstruction";
import {
  CloseAccountInstruction,
} from "./CloseAccountInstruction";
import {
  FreezeAccountInstruction,
} from "./FreezeAccountInstruction";
import {
  MintToInstruction,
} from "./MintToInstruction";
import {
  ThawAccountInstruction,
} from "./ThawAccountInstruction";
import {
  TransferCheckedInstruction,
} from "./TransferCheckedInstruction";
import {
  TransferInstruction,
} from "./TransferInstruction";
import {
  InitializeAccountInstruction,
} from "./InitializeAccountInstruction";
import {
  InitializeMintInstruction,
} from "./InitializeMintInstruction";

/* ----- TYPE DEFINITION FOR TokenInstruction ----- */

const __tn_ir_TokenInstruction = {
  typeName: "TokenInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class TokenInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): TokenInstruction_payload_Inner {
    return new TokenInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): TokenInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["tag"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 0)) descriptor = { name: "initialize_mint", tag: 0, payloadSize: null };
      if (__tnTagEquals(tag, 1)) descriptor = { name: "initialize_account", tag: 1, payloadSize: null };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "transfer", tag: 2, payloadSize: 12 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "mint_to", tag: 3, payloadSize: 14 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "burn", tag: 4, payloadSize: 14 };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "close_account", tag: 5, payloadSize: 6 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "freeze_account", tag: 6, payloadSize: 6 };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "thaw_account", tag: 7, payloadSize: 6 };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "transfer_checked", tag: 8, payloadSize: 24 };
    }
    return new TokenInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asInitializeMint(): InitializeMintInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return InitializeMintInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInitializeAccount(): InitializeAccountInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return InitializeAccountInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTransfer(): TransferInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return TransferInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMintTo(): MintToInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return MintToInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asBurn(): BurnInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return BurnInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCloseAccount(): CloseAccountInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return CloseAccountInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFreezeAccount(): FreezeAccountInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return FreezeAccountInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asThawAccount(): ThawAccountInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return ThawAccountInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTransferChecked(): TransferCheckedInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return TransferCheckedInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class TokenInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: TokenInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: TokenInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = TokenInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("TokenInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: TokenInstruction.Params, fieldContext?: Record<string, number | bigint> }): TokenInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("TokenInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = TokenInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("TokenInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new TokenInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): TokenInstruction.Params {
    return this.__tnParams;
  }

  static builder(): TokenInstructionBuilder {
    return new TokenInstructionBuilder();
  }

  static fromBuilder(builder: TokenInstructionBuilder): TokenInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return TokenInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "initialize_mint",
      tag: 0,
      payloadSize: null,
      payloadType: "TokenInstruction::payload::initialize_mint",
      createPayloadBuilder: () => __tnMaybeCallBuilder(InitializeMintInstruction),
    },
    {
      name: "initialize_account",
      tag: 1,
      payloadSize: null,
      payloadType: "TokenInstruction::payload::initialize_account",
      createPayloadBuilder: () => __tnMaybeCallBuilder(InitializeAccountInstruction),
    },
    {
      name: "transfer",
      tag: 2,
      payloadSize: 12,
      payloadType: "TokenInstruction::payload::transfer",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TransferInstruction),
    },
    {
      name: "mint_to",
      tag: 3,
      payloadSize: 14,
      payloadType: "TokenInstruction::payload::mint_to",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MintToInstruction),
    },
    {
      name: "burn",
      tag: 4,
      payloadSize: 14,
      payloadType: "TokenInstruction::payload::burn",
      createPayloadBuilder: () => __tnMaybeCallBuilder(BurnInstruction),
    },
    {
      name: "close_account",
      tag: 5,
      payloadSize: 6,
      payloadType: "TokenInstruction::payload::close_account",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CloseAccountInstruction),
    },
    {
      name: "freeze_account",
      tag: 6,
      payloadSize: 6,
      payloadType: "TokenInstruction::payload::freeze_account",
      createPayloadBuilder: () => __tnMaybeCallBuilder(FreezeAccountInstruction),
    },
    {
      name: "thaw_account",
      tag: 7,
      payloadSize: 6,
      payloadType: "TokenInstruction::payload::thaw_account",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ThawAccountInstruction),
    },
    {
      name: "transfer_checked",
      tag: 8,
      payloadSize: 24,
      payloadType: "TokenInstruction::payload::transfer_checked",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TransferCheckedInstruction),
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
      case 8n: break;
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

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: TokenInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_tag = __tnToBigInt(view.getUint8(0));
    const __tnLayout = TokenInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = TokenInstruction.Params.fromValues({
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

  payloadVariant(): typeof TokenInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_tag();
    return TokenInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): TokenInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("TokenInstruction: unknown payload variant");
    const offset = TokenInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("TokenInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return TokenInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_TokenInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_TokenInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_payload_size: number | bigint, payload_tag: number | bigint): bigint {
    const params = TokenInstruction.Params.fromValues({
      payload_payload_size: payload_payload_size,
      payload_tag: payload_tag,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: TokenInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.payload_size"] = params.payload_payload_size;
    record["payload.tag"] = params.payload_tag;
    return record;
  }

  static footprintIrFromParams(params: TokenInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: TokenInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for TokenInstruction');
    return __tnBigIntToNumber(irResult, 'TokenInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_payload_size: number | bigint, payload_tag: number | bigint }): number {
    const params = TokenInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: TokenInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: TokenInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: TokenInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'TokenInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'TokenInstruction::validate') : undefined;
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
if (c + 1 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const s7 = c;
const av8 = v; const ao9 = c;
if (c + 32 > b.length) return null; c += 32;
void s7;
const s10 = c;
const av11 = v; const ao12 = c;
if (c + 32 > b.length) return null; c += 32;
void s10;
const s13 = c;
const av14 = v; const ao15 = c;
if (c + 32 > b.length) return null; c += 32;
void s13;
if (c + 1 > b.length) return null; const x16 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const s17 = c;
if (c + 1 > b.length) return null; const x18 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av19 = v; const ao20 = c;
if (c + 8 > b.length) return null; c += 8;
void s17;
if (c + 32 > b.length) return null; c += 32;
const s21 = c;
const s22 = c;
if (c + 8 > b.length) return null; const x23 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s24 = c;
const av25 = v; const ao26 = c;
if (c + 32 > b.length) return null; c += 32;
void s24;
void s22;
let t27: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x23, 62n), 3n)) as bigint | null) {
  case 0n: t27 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s28 = c;
const n29 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 31))))))))); if (n29 === null || n29 < 0n) return null;
if (BigInt(c) + n29 * 32n > BigInt(b.length)) return null; c += Number(n29 * 32n);
void s28;
return c; })(b.subarray(c)); break;
  case 1n: t27 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s30 = c;
const s31 = c;
const av32 = v; const ao33 = c;
if (c + 32 > b.length) return null; c += 32;
void s31;
const n34 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 31))))))))); if (n34 === null || n34 < 0n) return null;
if (BigInt(c) + n34 * 32n > BigInt(b.length)) return null; c += Number(n34 * 32n);
void s30;
return c; })(b.subarray(c)); break;
  case 2n: t27 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s35 = c;
const s36 = c;
const av37 = v; const ao38 = c;
if (c + 32 > b.length) return null; c += 32;
void s36;
const s39 = c;
const av40 = v; const ao41 = c;
if (c + 32 > b.length) return null; c += 32;
void s39;
const n42 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av25.getUint8(ao26 + 31))))))))); if (n42 === null || n42 < 0n) return null;
if (BigInt(c) + n42 * 32n > BigInt(b.length)) return null; c += Number(n42 * 32n);
void s35;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t27 === null || c + t27 > b.length) return null; c += t27;
void s21;
void s4;
return c; })(b.subarray(c)); break;
  case 1n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s43 = c;
if (c + 2 > b.length) return null; const x44 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x45 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x46 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 32 > b.length) return null; c += 32;
const s47 = c;
const s48 = c;
if (c + 8 > b.length) return null; const x49 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s50 = c;
const av51 = v; const ao52 = c;
if (c + 32 > b.length) return null; c += 32;
void s50;
void s48;
let t53: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x49, 62n), 3n)) as bigint | null) {
  case 0n: t53 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s54 = c;
const n55 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 31))))))))); if (n55 === null || n55 < 0n) return null;
if (BigInt(c) + n55 * 32n > BigInt(b.length)) return null; c += Number(n55 * 32n);
void s54;
return c; })(b.subarray(c)); break;
  case 1n: t53 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s56 = c;
const s57 = c;
const av58 = v; const ao59 = c;
if (c + 32 > b.length) return null; c += 32;
void s57;
const n60 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 31))))))))); if (n60 === null || n60 < 0n) return null;
if (BigInt(c) + n60 * 32n > BigInt(b.length)) return null; c += Number(n60 * 32n);
void s56;
return c; })(b.subarray(c)); break;
  case 2n: t53 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s61 = c;
const s62 = c;
const av63 = v; const ao64 = c;
if (c + 32 > b.length) return null; c += 32;
void s62;
const s65 = c;
const av66 = v; const ao67 = c;
if (c + 32 > b.length) return null; c += 32;
void s65;
const n68 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av51.getUint8(ao52 + 31))))))))); if (n68 === null || n68 < 0n) return null;
if (BigInt(c) + n68 * 32n > BigInt(b.length)) return null; c += Number(n68 * 32n);
void s61;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t53 === null || c + t53 > b.length) return null; c += t53;
void s47;
void s43;
return c; })(b.subarray(c)); break;
  case 2n: t3 = 12; break;
  case 3n: t3 = 14; break;
  case 4n: t3 = 14; break;
  case 5n: t3 = 6; break;
  case 6n: t3 = 6; break;
  case 7n: t3 = 6; break;
  case 8n: t3 = 24; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: TokenInstruction.Params }): TokenInstruction | null {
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
    const state = new TokenInstruction(buffer, cached);
    return state;
  }


}

export namespace TokenInstruction {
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

export class TokenInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_tag: number | null = null;
  private __tnPayload_payload: { descriptor: typeof TokenInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: TokenInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: TokenInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<TokenInstructionBuilder>;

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

  payload(): __TnVariantSelectorResult<TokenInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, TokenInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_tag(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_tag === null) throw new Error("TokenInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("TokenInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = TokenInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_tag === null) throw new Error("TokenInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("TokenInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = TokenInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("TokenInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): TokenInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = TokenInstruction.from_array(buffer, { params });
    if (!view) throw new Error("TokenInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): TokenInstruction {
    return this.finish();
  }

  dynamicParams(): TokenInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): TokenInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = TokenInstruction.Params.fromValues({
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("TokenInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
      payload_tag: (() => { if (this.__tnField_tag === null) throw new Error("TokenInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_tag); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_tag === null) throw new Error("TokenInstructionBuilder: field 'tag' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("TokenInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_tag);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: TokenInstruction.Params): void {
    const result = TokenInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ TokenInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("TokenInstruction", (params) => TokenInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("TokenInstruction", (buffer, params) => TokenInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("TokenInstruction", (buffer) => { const result = TokenInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
