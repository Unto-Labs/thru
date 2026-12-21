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
  __tnValidateIrTree,
} from "./types.runtime";
import {
  CbookAccount,
} from "./CbookAccount";
import {
  ExchangeMetaAccountPayload,
} from "./ExchangeMetaAccountPayload";
import {
  MarkAccountPayload,
} from "./MarkAccountPayload";
import {
  OrderArenaAccount,
} from "./OrderArenaAccount";
import {
  PlatformConfigAccountPayload,
} from "./PlatformConfigAccountPayload";
import {
  SeatArenaAccount,
} from "./SeatArenaAccount";
import {
  MarginAccountPayload,
} from "./MarginAccountPayload";
import {
  MarketConfigAccountPayload,
} from "./MarketConfigAccountPayload";

/* ----- TYPE DEFINITION FOR PerpProgramAccount ----- */

const __tn_ir_PerpProgramAccount = {
  typeName: "PerpProgramAccount",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class PerpProgramAccount_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): PerpProgramAccount_payload_Inner {
    return new PerpProgramAccount_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpProgramAccount_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["account_type"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "exchange_meta_v1", tag: 1, payloadSize: 87 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "market_v1", tag: 2, payloadSize: null };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "margin_account_v1", tag: 3, payloadSize: 431 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "order_arena_v1", tag: 4, payloadSize: null };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "cbook_v1", tag: 5, payloadSize: null };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "platform_config_v1", tag: 6, payloadSize: 199 };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "mark_v1", tag: 7, payloadSize: 439 };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "market_config_v1", tag: 8, payloadSize: 263 };
    }
    return new PerpProgramAccount_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asExchangeMetaV1(): ExchangeMetaAccountPayload | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return ExchangeMetaAccountPayload.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketV1(): SeatArenaAccount | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return SeatArenaAccount.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginAccountV1(): MarginAccountPayload | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return MarginAccountPayload.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderArenaV1(): OrderArenaAccount | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return OrderArenaAccount.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCbookV1(): CbookAccount | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return CbookAccount.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformConfigV1(): PlatformConfigAccountPayload | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return PlatformConfigAccountPayload.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkV1(): MarkAccountPayload | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return MarkAccountPayload.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketConfigV1(): MarketConfigAccountPayload | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return MarketConfigAccountPayload.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class PerpProgramAccount {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: PerpProgramAccount.Params;

  private constructor(private buffer: Uint8Array, params?: PerpProgramAccount.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = PerpProgramAccount.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("PerpProgramAccount: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: PerpProgramAccount.Params, fieldContext?: Record<string, number | bigint> }): PerpProgramAccount {
    if (!buffer || buffer.length === undefined) throw new Error("PerpProgramAccount.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = PerpProgramAccount.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("PerpProgramAccount.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new PerpProgramAccount(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): PerpProgramAccount.Params {
    return this.__tnParams;
  }

  static builder(): PerpProgramAccountBuilder {
    return new PerpProgramAccountBuilder();
  }

  static fromBuilder(builder: PerpProgramAccountBuilder): PerpProgramAccount | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return PerpProgramAccount.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "exchange_meta_v1",
      tag: 1,
      payloadSize: 87,
      payloadType: "PerpProgramAccount::payload::exchange_meta_v1",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeMetaAccountPayload),
    },
    {
      name: "market_v1",
      tag: 2,
      payloadSize: null,
      payloadType: "PerpProgramAccount::payload::market_v1",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_account_v1",
      tag: 3,
      payloadSize: 431,
      payloadType: "PerpProgramAccount::payload::margin_account_v1",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarginAccountPayload),
    },
    {
      name: "order_arena_v1",
      tag: 4,
      payloadSize: null,
      payloadType: "PerpProgramAccount::payload::order_arena_v1",
      createPayloadBuilder: () => null,
    },
    {
      name: "cbook_v1",
      tag: 5,
      payloadSize: null,
      payloadType: "PerpProgramAccount::payload::cbook_v1",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_config_v1",
      tag: 6,
      payloadSize: 199,
      payloadType: "PerpProgramAccount::payload::platform_config_v1",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PlatformConfigAccountPayload),
    },
    {
      name: "mark_v1",
      tag: 7,
      payloadSize: 439,
      payloadType: "PerpProgramAccount::payload::mark_v1",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarkAccountPayload),
    },
    {
      name: "market_config_v1",
      tag: 8,
      payloadSize: 263,
      payloadType: "PerpProgramAccount::payload::market_config_v1",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketConfigAccountPayload),
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_payload_payload_size: bigint | null = null;
    let __tnFieldValue_account_type: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_account_type = view.getUint8(__tnCursorMutable);
    __tnFieldValue_account_type = __tnRead_account_type;
    __tnCursorMutable += 1;
    const __tnEnumTagValue_payload = __tnFieldValue_account_type;
    if (__tnEnumTagValue_payload === null) return null;
    let __tnEnumSize_payload = 0;
    switch (__tnToBigInt(__tnEnumTagValue_payload)) {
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

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: PerpProgramAccount.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_account_type = __tnToBigInt(view.getUint8(0));
    const __tnLayout = PerpProgramAccount.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = PerpProgramAccount.Params.fromValues({
      payload_account_type: __tnParam_payload_account_type,
      payload_payload_size: __tnParamSeq_payload_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_account_type(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_account_type(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get account_type(): number {
    return this.get_account_type();
  }

  set account_type(value: number) {
    this.set_account_type(value);
  }

  payloadVariant(): typeof PerpProgramAccount.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_account_type();
    return PerpProgramAccount.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): PerpProgramAccount_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("PerpProgramAccount: unknown payload variant");
    const offset = PerpProgramAccount.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("PerpProgramAccount: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return PerpProgramAccount_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PerpProgramAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PerpProgramAccount, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_account_type: number | bigint, payload_payload_size: number | bigint): bigint {
    const params = PerpProgramAccount.Params.fromValues({
      payload_account_type: payload_account_type,
      payload_payload_size: payload_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: PerpProgramAccount.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.account_type"] = params.payload_account_type;
    record["payload.payload_size"] = params.payload_payload_size;
    return record;
  }

  static footprintIrFromParams(params: PerpProgramAccount.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: PerpProgramAccount.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PerpProgramAccount');
    return __tnBigIntToNumber(irResult, 'PerpProgramAccount::footprintFromParams');
  }

  static footprintFromValues(input: { payload_account_type: number | bigint, payload_payload_size: number | bigint }): number {
    const params = PerpProgramAccount.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: PerpProgramAccount.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: PerpProgramAccount.Params }): { ok: boolean; code?: string; consumed?: number; params?: PerpProgramAccount.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PerpProgramAccount::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PerpProgramAccount::validate') : undefined;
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
  case 1n: t3 = 87; break;
  case 2n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s4 = c;
const s5 = c;
if (c + 1 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x7 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x8 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x9 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x10 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x11 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x12 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x13 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x14 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x15 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x16 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x17 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s18 = c;
const av19 = v; const ao20 = c;
if (c + 32 > b.length) return null; c += 32;
void s18;
const s21 = c;
const av22 = v; const ao23 = c;
if (c + 32 > b.length) return null; c += 32;
void s21;
const s24 = c;
const av25 = v; const ao26 = c;
if (c + 32 > b.length) return null; c += 32;
void s24;
const s27 = c;
const av28 = v; const ao29 = c;
if (c + 32 > b.length) return null; c += 32;
void s27;
const s30 = c;
const av31 = v; const ao32 = c;
if (c + 32 > b.length) return null; c += 32;
void s30;
const s33 = c;
const av34 = v; const ao35 = c;
if (c + 32 > b.length) return null; c += 32;
void s33;
if (c + 8 > b.length) return null; const x36 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x37 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x38 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x39 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x40 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x41 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x42 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x43 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x44 = __tnU64(__tnToBigInt(v.getInt32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x45 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x46 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x47 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 2 > b.length) return null; const x48 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 1 > b.length) return null; const x49 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x50 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 8 > b.length) return null; const x51 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x52 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x53 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x54 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x55 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x56 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x57 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x58 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x59 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x60 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x61 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x62 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x63 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x64 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x65 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x66 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x67 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x68 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x69 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x70 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x71 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x72 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x73 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x74 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 2 > b.length) return null; const x75 = __tnU64(__tnToBigInt(v.getInt16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x76 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x77 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x78 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x79 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x80 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x81 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 1 > b.length) return null; const x82 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av83 = v; const ao84 = c;
if (c + 3 > b.length) return null; c += 3;
if (c + 8 > b.length) return null; const x85 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x86 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x87 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x88 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x89 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x90 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x91 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s92 = c;
const av93 = v; const ao94 = c;
if (c + 32 > b.length) return null; c += 32;
void s92;
const s95 = c;
const av96 = v; const ao97 = c;
if (c + 32 > b.length) return null; c += 32;
void s95;
if (c + 8 > b.length) return null; const x98 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 4 > b.length) return null; const x99 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x100 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x101 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x102 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const av103 = v; const ao104 = c;
if (c + 96 > b.length) return null; c += 96;
void s5;
const s105 = c;
const av106 = v; const ao107 = c;
if (c + 116 > b.length) return null; c += 116;
if (c + 4 > b.length) return null; const x108 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x109 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
void s105;
const n110 = __tnU64Op("div", __tnU64Op("sub", __tnToBigInt(b.length - s4), 895n), 128n); if (n110 === null || n110 < 0n) return null;
if (BigInt(c) + n110 * 128n > BigInt(b.length)) return null; c += Number(n110 * 128n);
void s4;
return c; })(b.subarray(c)); break;
  case 3n: t3 = 431; break;
  case 4n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s111 = c;
const av112 = v; const ao113 = c;
if (c + 7 > b.length) return null; c += 7;
const s114 = c;
const av115 = v; const ao116 = c;
if (c + 52 > b.length) return null; c += 52;
if (c + 4 > b.length) return null; const x117 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x118 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
void s114;
const n119 = __tnU64Op("div", __tnU64Op("sub", __tnToBigInt(b.length - s111), 71n), 64n); if (n119 === null || n119 < 0n) return null;
if (BigInt(c) + n119 * 64n > BigInt(b.length)) return null; c += Number(n119 * 64n);
void s111;
return c; })(b.subarray(c)); break;
  case 5n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s120 = c;
const s121 = c;
const av122 = v; const ao123 = c;
if (c + 3 > b.length) return null; c += 3;
if (c + 4 > b.length) return null; const x124 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x125 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
void s121;
const n126 = __tnU64Op("div", __tnU64Op("sub", __tnToBigInt(b.length - s120), 15n), 8n); if (n126 === null || n126 < 0n) return null;
if (BigInt(c) + n126 * 8n > BigInt(b.length)) return null; c += Number(n126 * 8n);
void s120;
return c; })(b.subarray(c)); break;
  case 6n: t3 = 199; break;
  case 7n: t3 = 439; break;
  case 8n: t3 = 263; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: PerpProgramAccount.Params }): PerpProgramAccount | null {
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
    const state = new PerpProgramAccount(buffer, cached);
    return state;
  }


}

export namespace PerpProgramAccount {
  export type Params = {
    /** ABI path: payload.account_type */
    readonly payload_account_type: bigint;
    /** ABI path: payload.payload_size */
    readonly payload_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    payload_account_type: "payload.account_type",
    payload_payload_size: "payload.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { payload_account_type: number | bigint, payload_payload_size: number | bigint }): Params {
      return {
        payload_account_type: __tnToBigInt(input.payload_account_type),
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

  export function params(input: { payload_account_type: number | bigint, payload_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class PerpProgramAccountBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_account_type: number | null = null;
  private __tnPayload_payload: { descriptor: typeof PerpProgramAccount.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: PerpProgramAccount.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: PerpProgramAccount.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<PerpProgramAccountBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(1);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_account_type(value: number): void {
    this.__tnField_account_type = value;
    this.__tnInvalidate();
  }

  set_account_type(value: number): this {
    this.__tnAssign_account_type(value);
    return this;
  }

  payload(): __TnVariantSelectorResult<PerpProgramAccountBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, PerpProgramAccount.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_account_type(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_account_type === null) throw new Error("PerpProgramAccountBuilder: field 'account_type' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PerpProgramAccountBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = PerpProgramAccount.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_account_type === null) throw new Error("PerpProgramAccountBuilder: field 'account_type' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PerpProgramAccountBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = PerpProgramAccount.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("PerpProgramAccountBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): PerpProgramAccount {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = PerpProgramAccount.from_array(buffer, { params });
    if (!view) throw new Error("PerpProgramAccountBuilder: failed to finalize view");
    return view;
  }

  finishView(): PerpProgramAccount {
    return this.finish();
  }

  dynamicParams(): PerpProgramAccount.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): PerpProgramAccount.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = PerpProgramAccount.Params.fromValues({
      payload_account_type: (() => { if (this.__tnField_account_type === null) throw new Error("PerpProgramAccountBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_account_type); })(),
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("PerpProgramAccountBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_account_type === null) throw new Error("PerpProgramAccountBuilder: field 'account_type' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("PerpProgramAccountBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_account_type);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: PerpProgramAccount.Params): void {
    const result = PerpProgramAccount.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ PerpProgramAccount }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("PerpProgramAccount", (params) => PerpProgramAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("PerpProgramAccount", (buffer, params) => PerpProgramAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PerpProgramAccount", (buffer) => { const result = PerpProgramAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
