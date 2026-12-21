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
  CreateOrderEntryInstruction,
} from "./CreateOrderEntryInstruction";
import {
  CreateSeatlessOrderEntryInstruction,
} from "./CreateSeatlessOrderEntryInstruction";
import {
  ExchangeInitializeInstruction,
} from "./ExchangeInitializeInstruction";
import {
  ExchangeRecoverAdminInstruction,
} from "./ExchangeRecoverAdminInstruction";
import {
  ExchangeSetAdminInstruction,
} from "./ExchangeSetAdminInstruction";
import {
  ExchangeSetStatusInstruction,
} from "./ExchangeSetStatusInstruction";
import {
  MarketCreateInstruction,
} from "./MarketCreateInstruction";
import {
  MarketRecordInstruction,
} from "./MarketRecordInstruction";
import {
  MarketSetExchangeStatusInstruction,
} from "./MarketSetExchangeStatusInstruction";
import {
  MarketSetStatusInstruction,
} from "./MarketSetStatusInstruction";
import {
  ModifyOrderEntryInstruction,
} from "./ModifyOrderEntryInstruction";
import {
  SeatCreateInstruction,
} from "./SeatCreateInstruction";
import {
  TokenTransferInstruction,
} from "./TokenTransferInstruction";

/* ----- TYPE DEFINITION FOR ClobInstruction ----- */

const __tn_ir_ClobInstruction = {
  typeName: "ClobInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "payload.payload_size" } } } }
} as const;

export class ClobInstruction_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): ClobInstruction_payload_Inner {
    return new ClobInstruction_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ClobInstruction_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["discriminant"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 0)) descriptor = { name: "market_record", tag: 0, payloadSize: 31 };
      if (__tnTagEquals(tag, 1)) descriptor = { name: "seat_create", tag: 1, payloadSize: 7 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "token_deposit", tag: 2, payloadSize: 23 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "token_withdraw", tag: 3, payloadSize: 23 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "create_order_entry", tag: 4, payloadSize: null };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "modify_order_entry", tag: 5, payloadSize: null };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "market_set_status", tag: 8, payloadSize: 7 };
      if (__tnTagEquals(tag, 9)) descriptor = { name: "market_create", tag: 9, payloadSize: null };
      if (__tnTagEquals(tag, 10)) descriptor = { name: "create_seatless_order_entry", tag: 10, payloadSize: null };
      if (__tnTagEquals(tag, 11)) descriptor = { name: "exchange_initialize", tag: 11, payloadSize: null };
      if (__tnTagEquals(tag, 12)) descriptor = { name: "exchange_set_status", tag: 12, payloadSize: 7 };
      if (__tnTagEquals(tag, 13)) descriptor = { name: "exchange_set_admin", tag: 13, payloadSize: 7 };
      if (__tnTagEquals(tag, 14)) descriptor = { name: "exchange_recover_admin", tag: 14, payloadSize: 15 };
      if (__tnTagEquals(tag, 15)) descriptor = { name: "market_set_exchange_status", tag: 15, payloadSize: 7 };
    }
    return new ClobInstruction_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asMarketRecord(): MarketRecordInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return MarketRecordInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatCreate(): SeatCreateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return SeatCreateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenDeposit(): TokenTransferInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return TokenTransferInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenWithdraw(): TokenTransferInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return TokenTransferInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateOrderEntry(): CreateOrderEntryInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return CreateOrderEntryInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asModifyOrderEntry(): ModifyOrderEntryInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return ModifyOrderEntryInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSetStatus(): MarketSetStatusInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return MarketSetStatusInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketCreate(): MarketCreateInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 9)) return null;
    return MarketCreateInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreateSeatlessOrderEntry(): CreateSeatlessOrderEntryInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 10)) return null;
    return CreateSeatlessOrderEntryInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeInitialize(): ExchangeInitializeInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 11)) return null;
    return ExchangeInitializeInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeSetStatus(): ExchangeSetStatusInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 12)) return null;
    return ExchangeSetStatusInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeSetAdmin(): ExchangeSetAdminInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 13)) return null;
    return ExchangeSetAdminInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeRecoverAdmin(): ExchangeRecoverAdminInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 14)) return null;
    return ExchangeRecoverAdminInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketSetExchangeStatus(): MarketSetExchangeStatusInstruction | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 15)) return null;
    return MarketSetExchangeStatusInstruction.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class ClobInstruction {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 1;
  private __tnParams: ClobInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: ClobInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = ClobInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("ClobInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: ClobInstruction.Params, fieldContext?: Record<string, number | bigint> }): ClobInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("ClobInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = ClobInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("ClobInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new ClobInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): ClobInstruction.Params {
    return this.__tnParams;
  }

  static builder(): ClobInstructionBuilder {
    return new ClobInstructionBuilder();
  }

  static fromBuilder(builder: ClobInstructionBuilder): ClobInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return ClobInstruction.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "market_record",
      tag: 0,
      payloadSize: 31,
      payloadType: "ClobInstruction::payload::market_record",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketRecordInstruction),
    },
    {
      name: "seat_create",
      tag: 1,
      payloadSize: 7,
      payloadType: "ClobInstruction::payload::seat_create",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SeatCreateInstruction),
    },
    {
      name: "token_deposit",
      tag: 2,
      payloadSize: 23,
      payloadType: "ClobInstruction::payload::token_deposit",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TokenTransferInstruction),
    },
    {
      name: "token_withdraw",
      tag: 3,
      payloadSize: 23,
      payloadType: "ClobInstruction::payload::token_withdraw",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TokenTransferInstruction),
    },
    {
      name: "create_order_entry",
      tag: 4,
      payloadSize: null,
      payloadType: "ClobInstruction::payload::create_order_entry",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateOrderEntryInstruction),
    },
    {
      name: "modify_order_entry",
      tag: 5,
      payloadSize: null,
      payloadType: "ClobInstruction::payload::modify_order_entry",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ModifyOrderEntryInstruction),
    },
    {
      name: "market_set_status",
      tag: 8,
      payloadSize: 7,
      payloadType: "ClobInstruction::payload::market_set_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSetStatusInstruction),
    },
    {
      name: "market_create",
      tag: 9,
      payloadSize: null,
      payloadType: "ClobInstruction::payload::market_create",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketCreateInstruction),
    },
    {
      name: "create_seatless_order_entry",
      tag: 10,
      payloadSize: null,
      payloadType: "ClobInstruction::payload::create_seatless_order_entry",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateSeatlessOrderEntryInstruction),
    },
    {
      name: "exchange_initialize",
      tag: 11,
      payloadSize: null,
      payloadType: "ClobInstruction::payload::exchange_initialize",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeInitializeInstruction),
    },
    {
      name: "exchange_set_status",
      tag: 12,
      payloadSize: 7,
      payloadType: "ClobInstruction::payload::exchange_set_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeSetStatusInstruction),
    },
    {
      name: "exchange_set_admin",
      tag: 13,
      payloadSize: 7,
      payloadType: "ClobInstruction::payload::exchange_set_admin",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeSetAdminInstruction),
    },
    {
      name: "exchange_recover_admin",
      tag: 14,
      payloadSize: 15,
      payloadType: "ClobInstruction::payload::exchange_recover_admin",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeRecoverAdminInstruction),
    },
    {
      name: "market_set_exchange_status",
      tag: 15,
      payloadSize: 7,
      payloadType: "ClobInstruction::payload::market_set_exchange_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketSetExchangeStatusInstruction),
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_payload_payload_size: bigint | null = null;
    let __tnFieldValue_discriminant: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_discriminant = view.getUint8(__tnCursorMutable);
    __tnFieldValue_discriminant = __tnRead_discriminant;
    __tnCursorMutable += 1;
    const __tnEnumTagValue_payload = __tnFieldValue_discriminant;
    if (__tnEnumTagValue_payload === null) return null;
    let __tnEnumSize_payload = 0;
    switch (__tnToBigInt(__tnEnumTagValue_payload)) {
      case 0n: break;
      case 1n: break;
      case 2n: break;
      case 3n: break;
      case 4n: break;
      case 5n: break;
      case 8n: break;
      case 9n: break;
      case 10n: break;
      case 11n: break;
      case 12n: break;
      case 13n: break;
      case 14n: break;
      case 15n: break;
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

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: ClobInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_payload_discriminant = __tnToBigInt(view.getUint8(0));
    const __tnLayout = ClobInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_payload_payload_size = __tnSeqParams["payload_payload_size"];
    if (__tnParamSeq_payload_payload_size === undefined) return null;
    const __tnExtractedParams = ClobInstruction.Params.fromValues({
      payload_discriminant: __tnParam_payload_discriminant,
      payload_payload_size: __tnParamSeq_payload_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_discriminant(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_discriminant(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get discriminant(): number {
    return this.get_discriminant();
  }

  set discriminant(value: number) {
    this.set_discriminant(value);
  }

  payloadVariant(): typeof ClobInstruction.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_discriminant();
    return ClobInstruction.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): ClobInstruction_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("ClobInstruction: unknown payload variant");
    const offset = ClobInstruction.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("ClobInstruction: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return ClobInstruction_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ClobInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ClobInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_discriminant: number | bigint, payload_payload_size: number | bigint): bigint {
    const params = ClobInstruction.Params.fromValues({
      payload_discriminant: payload_discriminant,
      payload_payload_size: payload_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: ClobInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.discriminant"] = params.payload_discriminant;
    record["payload.payload_size"] = params.payload_payload_size;
    return record;
  }

  static footprintIrFromParams(params: ClobInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: ClobInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ClobInstruction');
    return __tnBigIntToNumber(irResult, 'ClobInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { payload_discriminant: number | bigint, payload_payload_size: number | bigint }): number {
    const params = ClobInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: ClobInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: ClobInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: ClobInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ClobInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ClobInstruction::validate') : undefined;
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
  case 0n: t3 = 31; break;
  case 1n: t3 = 7; break;
  case 2n: t3 = 23; break;
  case 3n: t3 = 23; break;
  case 4n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s4 = c;
if (c + 1 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av7 = v; const ao8 = c;
if (c + 5 > b.length) return null; c += 5;
if (c + 8 > b.length) return null; const x9 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x10 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x11 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
const n12 = __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x5, 6n), 1n), 16n); if (n12 === null || n12 < 0n) return null;
if (BigInt(c) + n12 * 1n > BigInt(b.length)) return null; c += Number(n12 * 1n);
void s4;
return c; })(b.subarray(c)); break;
  case 5n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s13 = c;
if (c + 1 > b.length) return null; const x14 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x15 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x16 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 4 > b.length) return null; const x17 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 8 > b.length) return null; const x18 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x19 = __tnU64(__tnToBigInt(v.getBigInt64(c, true))); c += 8;
const n20 = __tnU64Op("add", __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x14, 1n), 1n), 16n), __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x14, 2n), 1n), 8n)); if (n20 === null || n20 < 0n) return null;
if (BigInt(c) + n20 * 1n > BigInt(b.length)) return null; c += Number(n20 * 1n);
void s13;
return c; })(b.subarray(c)); break;
  case 8n: t3 = 7; break;
  case 9n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s21 = c;
if (c + 1 > b.length) return null; const x22 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av23 = v; const ao24 = c;
if (c + 6 > b.length) return null; c += 6;
if (c + 8 > b.length) return null; const x25 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x26 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 2 > b.length) return null; const x27 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x28 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x29 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x30 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x31 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x32 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x33 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x34 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x35 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x36 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x37 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const av38 = v; const ao39 = c;
if (c + 2 > b.length) return null; c += 2;
if (c + 4 > b.length) return null; const x40 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x41 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x42 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x43 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x44 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x45 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n46 = x40; if (n46 === null || n46 < 0n) return null;
if (BigInt(c) + n46 * 1n > BigInt(b.length)) return null; c += Number(n46 * 1n);
const n47 = x41; if (n47 === null || n47 < 0n) return null;
if (BigInt(c) + n47 * 1n > BigInt(b.length)) return null; c += Number(n47 * 1n);
const n48 = x42; if (n48 === null || n48 < 0n) return null;
if (BigInt(c) + n48 * 1n > BigInt(b.length)) return null; c += Number(n48 * 1n);
const n49 = x43; if (n49 === null || n49 < 0n) return null;
if (BigInt(c) + n49 * 1n > BigInt(b.length)) return null; c += Number(n49 * 1n);
const n50 = x44; if (n50 === null || n50 < 0n) return null;
if (BigInt(c) + n50 * 1n > BigInt(b.length)) return null; c += Number(n50 * 1n);
const n51 = x45; if (n51 === null || n51 < 0n) return null;
if (BigInt(c) + n51 * 1n > BigInt(b.length)) return null; c += Number(n51 * 1n);
void s21;
return c; })(b.subarray(c)); break;
  case 10n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s52 = c;
if (c + 1 > b.length) return null; const x53 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 1 > b.length) return null; const x54 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av55 = v; const ao56 = c;
if (c + 5 > b.length) return null; c += 5;
if (c + 8 > b.length) return null; const x57 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x58 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 2 > b.length) return null; const x59 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x60 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const av61 = v; const ao62 = c;
if (c + 4 > b.length) return null; c += 4;
const n63 = __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", x53, 6n), 1n), 16n); if (n63 === null || n63 < 0n) return null;
if (BigInt(c) + n63 * 1n > BigInt(b.length)) return null; c += Number(n63 * 1n);
void s52;
return c; })(b.subarray(c)); break;
  case 11n: t3 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s64 = c;
if (c + 1 > b.length) return null; const x65 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 2 > b.length) return null; const x66 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x67 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x68 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x69 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x70 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x71 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n72 = x71; if (n72 === null || n72 < 0n) return null;
if (BigInt(c) + n72 * 1n > BigInt(b.length)) return null; c += Number(n72 * 1n);
void s64;
return c; })(b.subarray(c)); break;
  case 12n: t3 = 7; break;
  case 13n: t3 = 7; break;
  case 14n: t3 = 15; break;
  case 15n: t3 = 7; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: ClobInstruction.Params }): ClobInstruction | null {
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
    const state = new ClobInstruction(buffer, cached);
    return state;
  }


}

export namespace ClobInstruction {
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

export class ClobInstructionBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_discriminant: number | null = null;
  private __tnPayload_payload: { descriptor: typeof ClobInstruction.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: ClobInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: ClobInstruction.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<ClobInstructionBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(1);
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

  payload(): __TnVariantSelectorResult<ClobInstructionBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, ClobInstruction.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_discriminant(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("ClobInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ClobInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = ClobInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_discriminant === null) throw new Error("ClobInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ClobInstructionBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = ClobInstruction.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("ClobInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): ClobInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = ClobInstruction.from_array(buffer, { params });
    if (!view) throw new Error("ClobInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): ClobInstruction {
    return this.finish();
  }

  dynamicParams(): ClobInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): ClobInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = ClobInstruction.Params.fromValues({
      payload_discriminant: (() => { if (this.__tnField_discriminant === null) throw new Error("ClobInstructionBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_discriminant); })(),
      payload_payload_size: (() => { if (!this.__tnPayload_payload) throw new Error("ClobInstructionBuilder: payload 'payload' must be selected before build"); return __tnToBigInt(this.__tnPayload_payload.bytes.length); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_discriminant === null) throw new Error("ClobInstructionBuilder: field 'discriminant' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ClobInstructionBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_discriminant);
    target.set(this.__tnPayload_payload.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: ClobInstruction.Params): void {
    const result = ClobInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ ClobInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("ClobInstruction", (params) => ClobInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("ClobInstruction", (buffer, params) => ClobInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ClobInstruction", (buffer) => { const result = ClobInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
