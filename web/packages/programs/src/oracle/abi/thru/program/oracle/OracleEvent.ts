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
  BooleanUpdateEventData,
} from "./BooleanUpdateEventData";
import {
  PriceUpdateEventData,
} from "./PriceUpdateEventData";

/* ----- TYPE DEFINITION FOR OracleEvent ----- */

const __tn_ir_OracleEvent = {
  typeName: "OracleEvent",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "switch", tag: "OracleEvent::data.event_type", cases: [{ value: 1, node: { op: "align", alignment: 1, node: { op: "const", value: 120n } } }, { value: 2, node: { op: "align", alignment: 1, node: { op: "const", value: 106n } } }] } } } }
} as const;

export class OracleEvent_data_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): OracleEvent_data_Inner {
    return new OracleEvent_data_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleEvent_data_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["event_type"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "price_update", tag: 1, payloadSize: 120 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "boolean_update", tag: 2, payloadSize: 106 };
    }
    return new OracleEvent_data_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asPriceUpdate(): PriceUpdateEventData | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return PriceUpdateEventData.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asBooleanUpdate(): BooleanUpdateEventData | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return BooleanUpdateEventData.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class OracleEvent {
  private view: DataView;
  private static readonly __tnFieldOffset_data = 1;
  private __tnParams: OracleEvent.Params;

  private constructor(private buffer: Uint8Array, params?: OracleEvent.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = OracleEvent.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("OracleEvent: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: OracleEvent.Params, fieldContext?: Record<string, number | bigint> }): OracleEvent {
    if (!buffer || buffer.length === undefined) throw new Error("OracleEvent.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = OracleEvent.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("OracleEvent.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new OracleEvent(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): OracleEvent.Params {
    return this.__tnParams;
  }

  static builder(): OracleEventBuilder {
    return new OracleEventBuilder();
  }

  static fromBuilder(builder: OracleEventBuilder): OracleEvent | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return OracleEvent.from_array(buffer, { params });
  }

  static readonly dataVariantDescriptors = Object.freeze([
    {
      name: "price_update",
      tag: 1,
      payloadSize: 120,
      payloadType: "OracleEvent::data::price_update",
      createPayloadBuilder: () => __tnMaybeCallBuilder(PriceUpdateEventData),
    },
    {
      name: "boolean_update",
      tag: 2,
      payloadSize: 106,
      payloadType: "OracleEvent::data::boolean_update",
      createPayloadBuilder: () => __tnMaybeCallBuilder(BooleanUpdateEventData),
    },
  ] as const);

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: OracleEvent.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_data_event_type = __tnToBigInt(view.getUint8(0));
    const __tnExtractedParams = OracleEvent.Params.fromValues({
      data_event_type: __tnParam_data_event_type,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_event_type(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_event_type(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get event_type(): number {
    return this.get_event_type();
  }

  set event_type(value: number) {
    this.set_event_type(value);
  }

  dataVariant(): typeof OracleEvent.dataVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_event_type();
    return OracleEvent.dataVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  data(): OracleEvent_data_Inner {
    const descriptor = this.dataVariant();
    if (!descriptor) throw new Error("OracleEvent: unknown data variant");
    const offset = OracleEvent.__tnFieldOffset_data;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("OracleEvent: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return OracleEvent_data_Inner.__tnCreate(slice, descriptor, undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OracleEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OracleEvent, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(data_event_type: number | bigint): bigint {
    const params = OracleEvent.Params.fromValues({
      data_event_type: data_event_type,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: OracleEvent.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["data.event_type"] = params.data_event_type;
    record["OracleEvent::data.event_type"] = params.data_event_type;
    return record;
  }

  static footprintIrFromParams(params: OracleEvent.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: OracleEvent.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OracleEvent');
    return __tnBigIntToNumber(irResult, 'OracleEvent::footprintFromParams');
  }

  static footprintFromValues(input: { data_event_type: number | bigint }): number {
    const params = OracleEvent.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: OracleEvent.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: OracleEvent.Params }): { ok: boolean; code?: string; consumed?: number; params?: OracleEvent.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'OracleEvent::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'OracleEvent::validate') : undefined;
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
  case 1n: t3 = 120; break;
  case 2n: t3 = 106; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: OracleEvent.Params }): OracleEvent | null {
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
    const state = new OracleEvent(buffer, cached);
    return state;
  }


}

export namespace OracleEvent {
  export type Params = {
    /** ABI path: data.event_type */
    readonly data_event_type: bigint;
  };

  export const ParamKeys = Object.freeze({
    data_event_type: "data.event_type",
  } as const);

  export const Params = {
    fromValues(input: { data_event_type: number | bigint }): Params {
      return {
        data_event_type: __tnToBigInt(input.data_event_type),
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

  export function params(input: { data_event_type: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class OracleEventBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnField_event_type: number | null = null;
  private __tnPayload_data: { descriptor: typeof OracleEvent.dataVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: OracleEvent.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: OracleEvent.Params | null = null;
  private __tnVariantSelector_data?: __TnVariantSelectorResult<OracleEventBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(1);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  private __tnAssign_event_type(value: number): void {
    this.__tnField_event_type = value;
    this.__tnInvalidate();
  }

  set_event_type(value: number): this {
    this.__tnAssign_event_type(value);
    return this;
  }

  data(): __TnVariantSelectorResult<OracleEventBuilder> {
    if (!this.__tnVariantSelector_data) {
      this.__tnVariantSelector_data = __tnCreateVariantSelector(this, OracleEvent.dataVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_data = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnAssign_event_type(descriptor.tag);
      });
    }
    return this.__tnVariantSelector_data!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_event_type === null) throw new Error("OracleEventBuilder: field 'event_type' must be set before build");
    if (!this.__tnPayload_data) throw new Error("OracleEventBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_data.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = OracleEvent.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (this.__tnField_event_type === null) throw new Error("OracleEventBuilder: field 'event_type' must be set before build");
    if (!this.__tnPayload_data) throw new Error("OracleEventBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_data.bytes.length;
    const requiredSize = 1 + payloadLength;
    const footprintSize = OracleEvent.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("OracleEventBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): OracleEvent {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = OracleEvent.from_array(buffer, { params });
    if (!view) throw new Error("OracleEventBuilder: failed to finalize view");
    return view;
  }

  finishView(): OracleEvent {
    return this.finish();
  }

  dynamicParams(): OracleEvent.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): OracleEvent.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = OracleEvent.Params.fromValues({
      data_event_type: (() => { if (this.__tnField_event_type === null) throw new Error("OracleEventBuilder: missing enum tag"); return __tnToBigInt(this.__tnField_event_type); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (this.__tnField_event_type === null) throw new Error("OracleEventBuilder: field 'event_type' must be set before build");
    if (!this.__tnPayload_data) throw new Error("OracleEventBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    view.setUint8(0, this.__tnField_event_type);
    target.set(this.__tnPayload_data.bytes, 1);
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: OracleEvent.Params): void {
    const result = OracleEvent.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ OracleEvent }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("OracleEvent", (params) => OracleEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("OracleEvent", (buffer, params) => OracleEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OracleEvent", (buffer) => { const result = OracleEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
