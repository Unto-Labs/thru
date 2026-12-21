/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { InstructionData } from "../../common/primitives/types";

import type {
  __TnStructFieldInput,
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnEvalFootprint,
  __tnInvokeDynamicValidate,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnResolveStructFieldInput,
  __tnToBigInt,
  __tnU64,
  __tnValidateIrTree,
} from "./types.runtime";

__tnRegisterFootprint("InstructionData", (params) => InstructionData.__tnInvokeFootprint(params));
__tnRegisterValidate("InstructionData", (buffer, params) => InstructionData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("InstructionData", (buffer) => { const result = InstructionData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR MulticallArgs ----- */

const __tn_ir_MulticallArgs = {
  typeName: "MulticallArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "sumOverArray", count: { op: "field", param: "calls.calls_count" }, elementTypeName: "InstructionData", fieldName: "calls", payloadParam: "calls.payload_size" } } } }
} as const;

export class MulticallArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: MulticallArgs.Params;

  private constructor(private buffer: Uint8Array, params?: MulticallArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = MulticallArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("MulticallArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: MulticallArgs.Params, fieldContext?: Record<string, number | bigint> }): MulticallArgs {
    if (!buffer || buffer.length === undefined) throw new Error("MulticallArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = MulticallArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("MulticallArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new MulticallArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): MulticallArgs.Params {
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
    throw new Error("MulticallArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "MulticallArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("MulticallArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): MulticallArgsBuilder {
    return new MulticallArgsBuilder();
  }

  static fromBuilder(builder: MulticallArgsBuilder): MulticallArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return MulticallArgs.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_calls_payload_size: bigint | null = null;
    let __tnFieldValue_calls_count: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_calls_count = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_calls_count = __tnRead_calls_count;
    __tnCursorMutable += 2;
    if (__tnFieldValue_calls_count === null) return null;
    const __tnArrayCount_calls = __tnU64(__tnToBigInt(__tnFieldValue_calls_count as number | bigint));
    if (__tnArrayCount_calls === null) return null;
    let __tnArrayBytes_calls = 0;
    {
      const measure = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 2 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const n4 = x3; if (n4 === null || n4 < 0n) return null;
if (BigInt(c) + n4 * 1n > BigInt(b.length)) return null; c += Number(n4 * 1n);
void s1;
return c; });
      for (let i = BigInt(0); i < __tnArrayCount_calls; i++) {
        const size = measure(buffer.subarray(__tnCursorMutable + __tnArrayBytes_calls));
        if (size === null) return null;
        if (size === 0) break; /* zero-byte elements: one stands for all */
        __tnArrayBytes_calls += size;
      }
    }
    __tnParamSeq_calls_payload_size = __tnToBigInt(__tnArrayBytes_calls);
    if (__tnCursorMutable + __tnArrayBytes_calls > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_calls;
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_calls_payload_size === null) return null;
    params["calls_payload_size"] = __tnParamSeq_calls_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: MulticallArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 2) {
      return null;
    }
    const __tnParam_calls_calls_count = __tnToBigInt(view.getUint16(0, true));
    const __tnLayout = MulticallArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_calls_payload_size = __tnSeqParams["calls_payload_size"];
    if (__tnParamSeq_calls_payload_size === undefined) return null;
    const __tnExtractedParams = MulticallArgs.Params.fromValues({
      calls_calls_count: __tnParam_calls_calls_count,
      calls_payload_size: __tnParamSeq_calls_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_calls_count(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_calls_count(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get calls_count(): number {
    return this.get_calls_count();
  }

  set calls_count(value: number) {
    this.set_calls_count(value);
  }

  /** Returns the number of elements in the jagged array. */
  get_calls_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("calls_count"));
  }

  /** Returns the element at the given index, or null if out of bounds.
   * Note: This is O(n) as jagged arrays require sequential traversal. */
  get_calls_at(index: number): InstructionData | null {
    const count = this.get_calls_length();
    if (index < 0 || index >= count) {
      return null;
    }
    const offset = 2;
    let cursor = offset;
    for (let i = 0; i < index; i++) {
      const elem = InstructionData.from_array(this.buffer.subarray(cursor));
      if (!elem) {
        throw new Error("MulticallArgs: invalid element at index " + i + " in jagged array 'calls'");
      }
      const validation = InstructionData.validate(this.buffer.subarray(cursor));
      if (!validation.ok || validation.consumed === undefined) {
        throw new Error("MulticallArgs: failed to get footprint for element at index " + i);
      }
      cursor += validation.consumed;
    }
    return InstructionData.from_array(this.buffer.subarray(cursor));
  }

  /** Returns a generator over the jagged array elements.
   * This is more efficient than repeated calls to `get_calls_at()` for sequential access. */
  *callsIter(): Generator<InstructionData, void, unknown> {
    const count = this.get_calls_length();
    const offset = 2;
    let cursor = offset;
    for (let i = 0; i < count; i++) {
      const elem = InstructionData.from_array(this.buffer.subarray(cursor));
      if (!elem) {
        throw new Error("MulticallArgs: invalid element at index " + i + " in jagged array 'calls'");
      }
      yield elem;
      const validation = InstructionData.validate(this.buffer.subarray(cursor));
      if (!validation.ok || validation.consumed === undefined) {
        throw new Error("MulticallArgs: failed to get footprint for element at index " + i);
      }
      cursor += validation.consumed;
    }
  }

  get_calls(): InstructionData[] {
    return Array.from(this.callsIter());
  }

  set_calls(_value: InstructionData[]): void {
    throw new Error("MulticallArgs: jagged array 'calls' cannot be set in-place");
  }

  /** Returns the total byte size of all elements in the jagged array. */
  get_calls_size(): number {
    const count = this.get_calls_length();
    const offset = 2;
    let cursor = offset;
    for (let i = 0; i < count; i++) {
      const elem = InstructionData.from_array(this.buffer.subarray(cursor));
      if (!elem) {
        throw new Error("MulticallArgs: invalid element at index " + i + " in jagged array 'calls'");
      }
      const validation = InstructionData.validate(this.buffer.subarray(cursor));
      if (!validation.ok || validation.consumed === undefined) {
        throw new Error("MulticallArgs: failed to get footprint for element at index " + i);
      }
      cursor += validation.consumed;
    }
    return cursor - offset;
  }

  get calls(): InstructionData[] {
    return this.get_calls();
  }

  set calls(value: InstructionData[]) {
    this.set_calls(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MulticallArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MulticallArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(calls_calls_count: number | bigint, calls_payload_size: number | bigint): bigint {
    const params = MulticallArgs.Params.fromValues({
      calls_calls_count: calls_calls_count,
      calls_payload_size: calls_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: MulticallArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["calls.calls_count"] = params.calls_calls_count;
    record["calls.payload_size"] = params.calls_payload_size;
    return record;
  }

  static footprintIrFromParams(params: MulticallArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: MulticallArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MulticallArgs');
    return __tnBigIntToNumber(irResult, 'MulticallArgs::footprintFromParams');
  }

  static footprintFromValues(input: { calls_calls_count: number | bigint, calls_payload_size: number | bigint }): number {
    const params = MulticallArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: MulticallArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: MulticallArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: MulticallArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MulticallArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MulticallArgs::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: MulticallArgs.Params }): MulticallArgs | null {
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
    const state = new MulticallArgs(buffer, cached);
    return state;
  }


}

export namespace MulticallArgs {
  export type Params = {
    /** ABI path: calls.calls_count */
    readonly calls_calls_count: bigint;
    /** Byte size of jagged array 'calls' (ABI path: calls.payload_size) */
    readonly calls_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    calls_calls_count: "calls.calls_count",
    calls_payload_size: "calls.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { calls_calls_count: number | bigint, calls_payload_size: number | bigint }): Params {
      return {
        calls_calls_count: __tnToBigInt(input.calls_calls_count),
        calls_payload_size: __tnToBigInt(input.calls_payload_size),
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

  export function params(input: { calls_calls_count: number | bigint, calls_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class MulticallArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnJagged_calls: Uint8Array[] | null = null;
  private __tnCachedParams: MulticallArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: MulticallArgs.Params | null = null;

  constructor() {
    this.buffer = new Uint8Array(2);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_calls_count(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_calls(values: readonly (InstructionData | __TnStructFieldInput)[]): this {
    const fragments: Uint8Array[] = [];
    for (let i = 0; i < values.length; i++) {
      const bytes = __tnResolveStructFieldInput(values[i] as __TnStructFieldInput, "MulticallArgsBuilder::calls[" + i + "]");
      const validation = __tnInvokeDynamicValidate("InstructionData", bytes);
      if (!validation.ok || validation.consumed === undefined) throw new Error("MulticallArgsBuilder: field 'calls' element failed validation");
      if (__tnBigIntToNumber(validation.consumed, "MulticallArgsBuilder::calls") !== bytes.length) throw new Error("MulticallArgsBuilder: field 'calls' element validation did not consume the full buffer");
      fragments.push(bytes);
    }
    this.__tnJagged_calls = fragments;
    this.set_calls_count(fragments.length);
    this.__tnInvalidate();
    return this;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    const fragments = this.__tnCollectFragments();
    const size = this.__tnComputeSize(fragments);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer, fragments);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    const fragments = this.__tnCollectFragments();
    const size = this.__tnComputeSize(fragments);
    if (target.length - offset < size) throw new Error("MulticallArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice, fragments);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): MulticallArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = MulticallArgs.from_array(buffer, { params });
    if (!view) throw new Error("MulticallArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): MulticallArgs {
    return this.finish();
  }

  dynamicParams(): MulticallArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): MulticallArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = MulticallArgs.Params.fromValues({
      calls_calls_count: (() => { const fragments = this.__tnJagged_calls; if (!fragments) throw new Error("MulticallArgsBuilder: field 'calls' must be written before computing params"); return __tnToBigInt(fragments.length); })(),
      calls_payload_size: (() => { const fragments = this.__tnJagged_calls; if (!fragments) throw new Error("MulticallArgsBuilder: field 'calls' must be written before computing params"); return __tnToBigInt(fragments.reduce((total, fragment) => total + fragment.length, 0)); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnCollectFragments(): Uint8Array[] {
    const fragments = this.__tnJagged_calls;
    if (!fragments) throw new Error("MulticallArgsBuilder: field 'calls' must be written before build");
    return fragments;
  }

  private __tnComputeSize(fragments: readonly Uint8Array[]): number {
    let total = this.buffer.length;
    for (const fragment of fragments) total += fragment.length;
    return total;
  }

  private __tnWriteInto(target: Uint8Array, fragments: readonly Uint8Array[]): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    for (const fragment of fragments) {
      target.set(fragment, cursor);
      cursor += fragment.length;
    }
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: MulticallArgs.Params): void {
    const result = MulticallArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ MulticallArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("MulticallArgs", (params) => MulticallArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("MulticallArgs", (buffer, params) => MulticallArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MulticallArgs", (buffer) => { const result = MulticallArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
