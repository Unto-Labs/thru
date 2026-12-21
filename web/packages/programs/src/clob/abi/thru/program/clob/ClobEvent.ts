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
  __tnValidateIrTree,
} from "./types.runtime";
import {
  SeatAssignedEvent,
} from "./SeatAssignedEvent";
import {
  TokenBalanceEvent,
} from "./TokenBalanceEvent";
import {
  ExchangeAdminEvent,
} from "./ExchangeAdminEvent";
import {
  ExchangeInitializedEvent,
} from "./ExchangeInitializedEvent";
import {
  ExchangeStatusEvent,
} from "./ExchangeStatusEvent";
import {
  MarketCreatedEvent,
} from "./MarketCreatedEvent";
import {
  MarketExchangeStatusEvent,
} from "./MarketExchangeStatusEvent";
import {
  MarketStatusEvent,
} from "./MarketStatusEvent";
import {
  OrderCancelledEvent,
} from "./OrderCancelledEvent";
import {
  OrderEntryRemovedEvent,
} from "./OrderEntryRemovedEvent";
import {
  OrderFilledEvent,
} from "./OrderFilledEvent";
import {
  OrderModifiedEvent,
} from "./OrderModifiedEvent";
import {
  OrderPostedEvent,
} from "./OrderPostedEvent";

/* ----- TYPE DEFINITION FOR ClobEvent ----- */

const __tn_ir_ClobEvent = {
  typeName: "ClobEvent",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 8n } }, right: { op: "align", alignment: 1, node: { op: "switch", tag: "ClobEvent::payload.event_type", cases: [{ value: 1, node: { op: "align", alignment: 1, node: { op: "const", value: 68n } } }, { value: 2, node: { op: "align", alignment: 1, node: { op: "const", value: 104n } } }, { value: 3, node: { op: "align", alignment: 1, node: { op: "const", value: 304n } } }, { value: 4, node: { op: "align", alignment: 1, node: { op: "const", value: 148n } } }, { value: 5, node: { op: "align", alignment: 1, node: { op: "const", value: 112n } } }, { value: 6, node: { op: "align", alignment: 1, node: { op: "const", value: 112n } } }, { value: 7, node: { op: "align", alignment: 1, node: { op: "const", value: 120n } } }, { value: 8, node: { op: "align", alignment: 1, node: { op: "const", value: 160n } } }, { value: 9, node: { op: "align", alignment: 1, node: { op: "const", value: 160n } } }, { value: 10, node: { op: "align", alignment: 1, node: { op: "const", value: 72n } } }, { value: 11, node: { op: "align", alignment: 1, node: { op: "const", value: 104n } } }, { value: 12, node: { op: "align", alignment: 1, node: { op: "const", value: 72n } } }, { value: 13, node: { op: "align", alignment: 1, node: { op: "const", value: 136n } } }, { value: 14, node: { op: "align", alignment: 1, node: { op: "const", value: 72n } } }] } } } }
} as const;

export class ClobEvent_payload_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): ClobEvent_payload_Inner {
    return new ClobEvent_payload_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ClobEvent_payload_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["event_type"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "seat_assigned", tag: 1, payloadSize: 68 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "order_cancelled", tag: 2, payloadSize: 104 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "market_created", tag: 3, payloadSize: 304 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "order_filled", tag: 4, payloadSize: 148 };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "order_posted", tag: 5, payloadSize: 112 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "order_entry_removed", tag: 6, payloadSize: 112 };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "order_modified", tag: 7, payloadSize: 120 };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "token_deposit", tag: 8, payloadSize: 160 };
      if (__tnTagEquals(tag, 9)) descriptor = { name: "token_withdraw", tag: 9, payloadSize: 160 };
      if (__tnTagEquals(tag, 10)) descriptor = { name: "market_status", tag: 10, payloadSize: 72 };
      if (__tnTagEquals(tag, 11)) descriptor = { name: "exchange_initialized", tag: 11, payloadSize: 104 };
      if (__tnTagEquals(tag, 12)) descriptor = { name: "exchange_status", tag: 12, payloadSize: 72 };
      if (__tnTagEquals(tag, 13)) descriptor = { name: "exchange_admin", tag: 13, payloadSize: 136 };
      if (__tnTagEquals(tag, 14)) descriptor = { name: "market_exchange_status", tag: 14, payloadSize: 72 };
    }
    return new ClobEvent_payload_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asSeatAssigned(): SeatAssignedEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return SeatAssignedEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderCancelled(): OrderCancelledEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return OrderCancelledEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketCreated(): MarketCreatedEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return MarketCreatedEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderFilled(): OrderFilledEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return OrderFilledEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderPosted(): OrderPostedEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return OrderPostedEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderEntryRemoved(): OrderEntryRemovedEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return OrderEntryRemovedEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderModified(): OrderModifiedEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return OrderModifiedEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenDeposit(): TokenBalanceEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return TokenBalanceEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenWithdraw(): TokenBalanceEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 9)) return null;
    return TokenBalanceEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketStatus(): MarketStatusEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 10)) return null;
    return MarketStatusEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeInitialized(): ExchangeInitializedEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 11)) return null;
    return ExchangeInitializedEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeStatus(): ExchangeStatusEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 12)) return null;
    return ExchangeStatusEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAdmin(): ExchangeAdminEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 13)) return null;
    return ExchangeAdminEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketExchangeStatus(): MarketExchangeStatusEvent | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 14)) return null;
    return MarketExchangeStatusEvent.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class ClobEvent {
  private view: DataView;
  private static readonly __tnFieldOffset_payload = 8;
  private __tnParams: ClobEvent.Params;

  private constructor(private buffer: Uint8Array, params?: ClobEvent.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = ClobEvent.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("ClobEvent: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: ClobEvent.Params, fieldContext?: Record<string, number | bigint> }): ClobEvent {
    if (!buffer || buffer.length === undefined) throw new Error("ClobEvent.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = ClobEvent.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("ClobEvent.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new ClobEvent(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): ClobEvent.Params {
    return this.__tnParams;
  }

  static builder(): ClobEventBuilder {
    return new ClobEventBuilder();
  }

  static fromBuilder(builder: ClobEventBuilder): ClobEvent | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return ClobEvent.from_array(buffer, { params });
  }

  static readonly payloadVariantDescriptors = Object.freeze([
    {
      name: "seat_assigned",
      tag: 1,
      payloadSize: 68,
      payloadType: "ClobEvent::payload::seat_assigned",
      createPayloadBuilder: () => __tnMaybeCallBuilder(SeatAssignedEvent),
    },
    {
      name: "order_cancelled",
      tag: 2,
      payloadSize: 104,
      payloadType: "ClobEvent::payload::order_cancelled",
      createPayloadBuilder: () => __tnMaybeCallBuilder(OrderCancelledEvent),
    },
    {
      name: "market_created",
      tag: 3,
      payloadSize: 304,
      payloadType: "ClobEvent::payload::market_created",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketCreatedEvent),
    },
    {
      name: "order_filled",
      tag: 4,
      payloadSize: 148,
      payloadType: "ClobEvent::payload::order_filled",
      createPayloadBuilder: () => __tnMaybeCallBuilder(OrderFilledEvent),
    },
    {
      name: "order_posted",
      tag: 5,
      payloadSize: 112,
      payloadType: "ClobEvent::payload::order_posted",
      createPayloadBuilder: () => __tnMaybeCallBuilder(OrderPostedEvent),
    },
    {
      name: "order_entry_removed",
      tag: 6,
      payloadSize: 112,
      payloadType: "ClobEvent::payload::order_entry_removed",
      createPayloadBuilder: () => __tnMaybeCallBuilder(OrderEntryRemovedEvent),
    },
    {
      name: "order_modified",
      tag: 7,
      payloadSize: 120,
      payloadType: "ClobEvent::payload::order_modified",
      createPayloadBuilder: () => __tnMaybeCallBuilder(OrderModifiedEvent),
    },
    {
      name: "token_deposit",
      tag: 8,
      payloadSize: 160,
      payloadType: "ClobEvent::payload::token_deposit",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TokenBalanceEvent),
    },
    {
      name: "token_withdraw",
      tag: 9,
      payloadSize: 160,
      payloadType: "ClobEvent::payload::token_withdraw",
      createPayloadBuilder: () => __tnMaybeCallBuilder(TokenBalanceEvent),
    },
    {
      name: "market_status",
      tag: 10,
      payloadSize: 72,
      payloadType: "ClobEvent::payload::market_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketStatusEvent),
    },
    {
      name: "exchange_initialized",
      tag: 11,
      payloadSize: 104,
      payloadType: "ClobEvent::payload::exchange_initialized",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeInitializedEvent),
    },
    {
      name: "exchange_status",
      tag: 12,
      payloadSize: 72,
      payloadType: "ClobEvent::payload::exchange_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeStatusEvent),
    },
    {
      name: "exchange_admin",
      tag: 13,
      payloadSize: 136,
      payloadType: "ClobEvent::payload::exchange_admin",
      createPayloadBuilder: () => __tnMaybeCallBuilder(ExchangeAdminEvent),
    },
    {
      name: "market_exchange_status",
      tag: 14,
      payloadSize: 72,
      payloadType: "ClobEvent::payload::market_exchange_status",
      createPayloadBuilder: () => __tnMaybeCallBuilder(MarketExchangeStatusEvent),
    },
  ] as const);

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: ClobEvent.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 8) {
      return null;
    }
    const __tnParam_payload_event_type = __tnToBigInt(view.getBigUint64(0, true));
    const __tnExtractedParams = ClobEvent.Params.fromValues({
      payload_event_type: __tnParam_payload_event_type,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_event_type(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_event_type(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get event_type(): bigint {
    return this.get_event_type();
  }

  set event_type(value: bigint) {
    this.set_event_type(value);
  }

  payloadVariant(): typeof ClobEvent.payloadVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_event_type();
    return ClobEvent.payloadVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  payload(): ClobEvent_payload_Inner {
    const descriptor = this.payloadVariant();
    if (!descriptor) throw new Error("ClobEvent: unknown payload variant");
    const offset = ClobEvent.__tnFieldOffset_payload;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("ClobEvent: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return ClobEvent_payload_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ClobEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ClobEvent, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(payload_event_type: number | bigint): bigint {
    const params = ClobEvent.Params.fromValues({
      payload_event_type: payload_event_type,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: ClobEvent.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["payload.event_type"] = params.payload_event_type;
    record["ClobEvent::payload.event_type"] = params.payload_event_type;
    return record;
  }

  static footprintIrFromParams(params: ClobEvent.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: ClobEvent.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ClobEvent');
    return __tnBigIntToNumber(irResult, 'ClobEvent::footprintFromParams');
  }

  static footprintFromValues(input: { payload_event_type: number | bigint }): number {
    const params = ClobEvent.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: ClobEvent.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: ClobEvent.Params }): { ok: boolean; code?: string; consumed?: number; params?: ClobEvent.Params } {
    if (!buffer || buffer.length === undefined) {
      return { ok: false, code: "tn.invalid_buffer" };
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      params = extracted.params;
    }
    const __tnParamsRec = this.__tnPackParams(params);
    const irResult = this.__tnValidateInternal(buffer, __tnParamsRec);
    if (!irResult.ok) {
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ClobEvent::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ClobEvent::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 8 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 1n: t3 = 68; break;
  case 2n: t3 = 104; break;
  case 3n: t3 = 304; break;
  case 4n: t3 = 148; break;
  case 5n: t3 = 112; break;
  case 6n: t3 = 112; break;
  case 7n: t3 = 120; break;
  case 8n: t3 = 160; break;
  case 9n: t3 = 160; break;
  case 10n: t3 = 72; break;
  case 11n: t3 = 104; break;
  case 12n: t3 = 72; break;
  case 13n: t3 = 136; break;
  case 14n: t3 = 72; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: ClobEvent.Params }): ClobEvent | null {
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
    const state = new ClobEvent(buffer, cached);
    return state;
  }


}

export namespace ClobEvent {
  export type Params = {
    /** ABI path: payload.event_type */
    readonly payload_event_type: bigint;
  };

  export const ParamKeys = Object.freeze({
    payload_event_type: "payload.event_type",
  } as const);

  export const Params = {
    fromValues(input: { payload_event_type: number | bigint }): Params {
      return {
        payload_event_type: __tnToBigInt(input.payload_event_type),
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

  export function params(input: { payload_event_type: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class ClobEventBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_event_type: bigint | null = null;
  private __tnPayload_payload: { descriptor: typeof ClobEvent.payloadVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: ClobEvent.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: ClobEvent.Params | null = null;
  private __tnVariantSelector_payload?: __TnVariantSelectorResult<ClobEventBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(8);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_event_type(value: number | bigint): void {
    this.__tnField_event_type = __tnToBigInt(value);
    this.__tnInvalidate();
  }

  set_event_type(value: number | bigint): this {
    this.__tnAssign_event_type(value);
    return this;
  }

  payload(): __TnVariantSelectorResult<ClobEventBuilder> {
    if (!this.__tnVariantSelector_payload) {
      this.__tnVariantSelector_payload = __tnCreateVariantSelector(this, ClobEvent.payloadVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_payload = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_event_type(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_payload!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_event_type === null) throw new Error("ClobEventBuilder: field 'event_type' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ClobEventBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 8 + payloadLength;
    const footprintSize = ClobEvent.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_event_type === null) throw new Error("ClobEventBuilder: field 'event_type' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ClobEventBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_payload.bytes.length;
    const requiredSize = 8 + payloadLength;
    const footprintSize = ClobEvent.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("ClobEventBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): ClobEvent {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = ClobEvent.from_array(buffer, { params });
    if (!view) throw new Error("ClobEventBuilder: failed to finalize view");
    return view;
  }

  finishView(): ClobEvent {
    return this.finish();
  }

  dynamicParams(): ClobEvent.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): ClobEvent.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = ClobEvent.Params.fromValues({
      payload_event_type: (() => { if (this.__tnField_event_type === null) throw new Error("ClobEventBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_event_type); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_event_type === null) throw new Error("ClobEventBuilder: field 'event_type' must be set before build");
    if (!this.__tnPayload_payload) throw new Error("ClobEventBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setBigUint64(0, __tnToBigInt(this.__tnField_event_type), true);
    target.set(this.__tnPayload_payload.bytes, 8);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: ClobEvent.Params): void {
    const result = ClobEvent.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ ClobEvent }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("ClobEvent", (params) => ClobEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("ClobEvent", (buffer, params) => ClobEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ClobEvent", (buffer) => { const result = ClobEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
