/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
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
  CreateBooleanFeedData,
} from "./CreateBooleanFeedData";
import {
  CreatePriceFeedData,
} from "./CreatePriceFeedData";
import {
  FeedName64,
} from "./FeedName64";
import {
  Seed32,
} from "./Seed32";

/* ----- TYPE DEFINITION FOR CreateFeedArgs ----- */

const __tn_ir_CreateFeedArgs = {
  typeName: "CreateFeedArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 8n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 64n } } }, right: { op: "align", alignment: 1, node: { op: "switch", tag: "CreateFeedArgs::type_specific.feed_type", cases: [{ value: 1, node: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, { value: 2, node: { op: "zero" } }] } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof.proof_size" }, right: { op: "const", value: 1n } } } } }
} as const;

export class CreateFeedArgs_type_specific_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): CreateFeedArgs_type_specific_Inner {
    return new CreateFeedArgs_type_specific_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CreateFeedArgs_type_specific_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["feed_type"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "price", tag: 1, payloadSize: 8 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "boolean", tag: 2, payloadSize: 0 };
    }
    return new CreateFeedArgs_type_specific_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asPrice(): CreatePriceFeedData | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return CreatePriceFeedData.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asBoolean(): CreateBooleanFeedData | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return CreateBooleanFeedData.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class CreateFeedArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private static readonly __tnFieldOffset_type_specific = 127;
  private __tnParams: CreateFeedArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CreateFeedArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreateFeedArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreateFeedArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreateFeedArgs.Params, fieldContext?: Record<string, number | bigint> }): CreateFeedArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreateFeedArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreateFeedArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreateFeedArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreateFeedArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): CreateFeedArgs.Params {
    return this.__tnParams;
  }

  withFieldContext(context: Record<string, number | bigint>): this {
    this.__tnFieldContext = context;
    return this;
  }

  private __tnResolveFieldRefRaw(path: string): number | bigint {
    const getterName = `get_${path.replace(/[.]/g, '_')}`;
    const getter = (this as any)[getterName];
    if (typeof getter === "function") {
      const value = getter.call(this);
      return value;
    }
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) {
      const contextValue = this.__tnFieldContext[path];
      return contextValue;
    }
    throw new Error("CreateFeedArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "CreateFeedArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("CreateFeedArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static readonly type_specificVariantDescriptors = Object.freeze([
    {
      name: "price",
      tag: 1,
      payloadSize: 8,
      payloadType: "CreateFeedArgs::type_specific::price",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreatePriceFeedData),
    },
    {
      name: "boolean",
      tag: 2,
      payloadSize: 0,
      payloadType: "CreateFeedArgs::type_specific::boolean",
      createPayloadBuilder: () => __tnMaybeCallBuilder(CreateBooleanFeedData),
    },
  ] as const);

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "proof", method: "proof", sizeField: "proof_size", paramKey: "proof_size", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_max_staleness_ns: bigint | null = null;
    let __tnFieldValue_proof_size: bigint | null = null;
    let __tnFieldValue_type_specific_size: bigint | null = null;
    let __tnFieldValue_admin_account_idx: number | null = null;
    let __tnFieldValue_reporter_account_idx: number | null = null;
    let __tnFieldValue_feed_account_idx: number | null = null;
    let __tnFieldValue_feed_type: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_max_staleness_ns = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_max_staleness_ns = __tnRead_max_staleness_ns;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_proof_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_proof_size = __tnRead_proof_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_type_specific_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_type_specific_size = __tnRead_type_specific_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_admin_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_admin_account_idx = __tnRead_admin_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_reporter_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_reporter_account_idx = __tnRead_reporter_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_feed_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_feed_account_idx = __tnRead_feed_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_feed_type = view.getUint8(__tnCursorMutable);
    __tnFieldValue_feed_type = __tnRead_feed_type;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 64 > __tnLength) return null;
    __tnCursorMutable += 64;
    const __tnEnumTagValue_type_specific = __tnFieldValue_feed_type;
    if (__tnEnumTagValue_type_specific === null) return null;
    let __tnEnumSize_type_specific = 0;
    switch (__tnToBigInt(__tnEnumTagValue_type_specific)) {
      case 1n: __tnEnumSize_type_specific = 8; break;
      case 2n: __tnEnumSize_type_specific = 0; break;
      default: return null;
    }
    if (__tnCursorMutable + __tnEnumSize_type_specific > __tnLength) return null;
    __tnCursorMutable += __tnEnumSize_type_specific;
    if (__tnFieldValue_proof_size === null) return null;
    const __tnArrayCount_proof = __tnU64(__tnToBigInt(__tnFieldValue_proof_size as number | bigint));
    if (__tnArrayCount_proof === null) return null;
    const __tnArrayBytesBig_proof = __tnArrayCount_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof = Number(__tnArrayBytesBig_proof);
    offsets["proof"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreateFeedArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 16) {
      return null;
    }
    const __tnParam_proof_proof_size = __tnToBigInt(view.getBigUint64(8, true));
    if (buffer.length < 31) {
      return null;
    }
    const __tnParam_type_specific_feed_type = __tnToBigInt(view.getUint8(30));
    const __tnExtractedParams = CreateFeedArgs.Params.fromValues({
      proof_proof_size: __tnParam_proof_proof_size,
      type_specific_feed_type: __tnParam_type_specific_feed_type,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  /* Dynamic offsets are derived once per view; mutating length fields later does not invalidate this cache. */
  private __tnDynamicOffsetCache: Record<string, number> | null = null;
  private __tnGetDynamicOffset(field: string): number {
    if (!this.__tnDynamicOffsetCache) {
      this.__tnDynamicOffsetCache = this.__tnComputeDynamicOffsets();
    }
    const offset = this.__tnDynamicOffsetCache[field];
    if (offset === undefined) {
      throw new Error("CreateFeedArgs: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = CreateFeedArgs.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("CreateFeedArgs: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_max_staleness_ns(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_staleness_ns(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_staleness_ns(): bigint {
    return this.get_max_staleness_ns();
  }

  set max_staleness_ns(value: bigint) {
    this.set_max_staleness_ns(value);
  }

  get_proof_size(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_size(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_size(): bigint {
    return this.get_proof_size();
  }

  set proof_size(value: bigint) {
    this.set_proof_size(value);
  }

  get_type_specific_size(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_type_specific_size(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get type_specific_size(): bigint {
    return this.get_type_specific_size();
  }

  set type_specific_size(value: bigint) {
    this.set_type_specific_size(value);
  }

  get_admin_account_idx(): number {
    const offset = 24;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_admin_account_idx(value: number): void {
    const offset = 24;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get admin_account_idx(): number {
    return this.get_admin_account_idx();
  }

  set admin_account_idx(value: number) {
    this.set_admin_account_idx(value);
  }

  get_reporter_account_idx(): number {
    const offset = 26;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reporter_account_idx(value: number): void {
    const offset = 26;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reporter_account_idx(): number {
    return this.get_reporter_account_idx();
  }

  set reporter_account_idx(value: number) {
    this.set_reporter_account_idx(value);
  }

  get_feed_account_idx(): number {
    const offset = 28;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_feed_account_idx(value: number): void {
    const offset = 28;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get feed_account_idx(): number {
    return this.get_feed_account_idx();
  }

  set feed_account_idx(value: number) {
    this.set_feed_account_idx(value);
  }

  get_feed_type(): number {
    const offset = 30;
    return this.view.getUint8(offset);
  }

  set_feed_type(value: number): void {
    const offset = 30;
    this.view.setUint8(offset, value);
  }

  get feed_type(): number {
    return this.get_feed_type();
  }

  set feed_type(value: number) {
    this.set_feed_type(value);
  }

  get_feed_account_seed(): Seed32 {
    const offset = 31;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_feed_account_seed(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 31;
    this.buffer.set(sourceBytes, offset);
  }

  get feed_account_seed(): Seed32 {
    return this.get_feed_account_seed();
  }

  set feed_account_seed(value: Seed32) {
    this.set_feed_account_seed(value);
  }

  get_feed_name(): FeedName64 {
    const offset = 63;
    const slice = this.buffer.subarray(offset, offset + 64);
    return FeedName64.from_array(slice)!;
  }

  set_feed_name(value: FeedName64): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 63;
    this.buffer.set(sourceBytes, offset);
  }

  get feed_name(): FeedName64 {
    return this.get_feed_name();
  }

  set feed_name(value: FeedName64) {
    this.set_feed_name(value);
  }

  get_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_size"));
  }

  get_proof_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("proof");
    return this.view.getUint8(offset + index * 1);
  }

  get_proof(): number[] {
    const len = this.get_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_proof_at(i));
    }
    return result;
  }

  set_proof_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("proof");
    this.view.setUint8((offset + index * 1), value);
  }

  set_proof(value: number[]): void {
    const len = Math.min(this.get_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_proof_at(i, value[i]);
    }
  }

  get proof(): number[] {
    return this.get_proof();
  }

  set proof(value: number[]) {
    this.set_proof(value);
  }

  typeSpecificVariant(): typeof CreateFeedArgs.type_specificVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_feed_type();
    return CreateFeedArgs.type_specificVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  type_specific(): CreateFeedArgs_type_specific_Inner {
    const descriptor = this.typeSpecificVariant();
    if (!descriptor) throw new Error("CreateFeedArgs: unknown type_specific variant");
    const offset = CreateFeedArgs.__tnFieldOffset_type_specific;
    const remaining = (this.__tnGetDynamicOffset("proof")) - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("CreateFeedArgs: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return CreateFeedArgs_type_specific_Inner.__tnCreate(slice, descriptor, this.__tnFieldContext ?? undefined);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateFeedArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateFeedArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_proof_size: number | bigint, type_specific_feed_type: number | bigint): bigint {
    const params = CreateFeedArgs.Params.fromValues({
      proof_proof_size: proof_proof_size,
      type_specific_feed_type: type_specific_feed_type,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreateFeedArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof.proof_size"] = params.proof_proof_size;
    record["type_specific.feed_type"] = params.type_specific_feed_type;
    record["CreateFeedArgs::type_specific.feed_type"] = params.type_specific_feed_type;
    return record;
  }

  static footprintIrFromParams(params: CreateFeedArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreateFeedArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateFeedArgs');
    return __tnBigIntToNumber(irResult, 'CreateFeedArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_proof_size: number | bigint, type_specific_feed_type: number | bigint }): number {
    const params = CreateFeedArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreateFeedArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreateFeedArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreateFeedArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateFeedArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateFeedArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 8 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 8 > b.length) return null; const x4 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
if (c + 2 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x7 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 1 > b.length) return null; const x8 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
if (c + 32 > b.length) return null; c += 32;
if (c + 64 > b.length) return null; c += 64;
let t9: number | null = null;
switch ((x8) as bigint | null) {
  case 1n: t9 = 8; break;
  case 2n: t9 = 0; break;
  default: return null;
}
if (t9 === null || c + t9 > b.length) return null; c += t9;
const n10 = x3; if (n10 === null || n10 < 0n) return null;
if (BigInt(c) + n10 * 1n > BigInt(b.length)) return null; c += Number(n10 * 1n);
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreateFeedArgs.Params }): CreateFeedArgs | null {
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
    const state = new CreateFeedArgs(buffer, cached);
    return state;
  }


}

export namespace CreateFeedArgs {
  export type Params = {
    /** ABI path: proof.proof_size */
    readonly proof_proof_size: bigint;
    /** ABI path: type_specific.feed_type */
    readonly type_specific_feed_type: bigint;
  };

  export const ParamKeys = Object.freeze({
    proof_proof_size: "proof.proof_size",
    type_specific_feed_type: "type_specific.feed_type",
  } as const);

  export const Params = {
    fromValues(input: { proof_proof_size: number | bigint, type_specific_feed_type: number | bigint }): Params {
      return {
        proof_proof_size: __tnToBigInt(input.proof_proof_size),
        type_specific_feed_type: __tnToBigInt(input.type_specific_feed_type),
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

  export function params(input: { proof_proof_size: number | bigint, type_specific_feed_type: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("CreateFeedArgs", (params) => CreateFeedArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateFeedArgs", (buffer, params) => CreateFeedArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateFeedArgs", (buffer) => { const result = CreateFeedArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
