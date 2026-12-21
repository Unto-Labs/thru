/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnFamWriterResult,
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnCreateFamWriter,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnToBigInt,
  __tnU64,
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR ProofSlot ----- */

const __tn_ir_ProofSlot = {
  typeName: "ProofSlot",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 3n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "metadata_proof.metadata_proof_size" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "program_proof.program_proof_size" }, right: { op: "const", value: 1n } } } } }
} as const;

export class ProofSlot {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: ProofSlot.Params;

  private constructor(private buffer: Uint8Array, params?: ProofSlot.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = ProofSlot.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("ProofSlot: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: ProofSlot.Params, fieldContext?: Record<string, number | bigint> }): ProofSlot {
    if (!buffer || buffer.length === undefined) throw new Error("ProofSlot.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = ProofSlot.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("ProofSlot.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new ProofSlot(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): ProofSlot.Params {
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
    throw new Error("ProofSlot: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "ProofSlot::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("ProofSlot: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): ProofSlotBuilder {
    return new ProofSlotBuilder();
  }

  static fromBuilder(builder: ProofSlotBuilder): ProofSlot | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return ProofSlot.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "metadata_proof", method: "metadata_proof", sizeField: "metadata_proof_size", paramKey: "metadata_proof_size", elementSize: 1 },
    { field: "program_proof", method: "program_proof", sizeField: "program_proof_size", paramKey: "program_proof_size", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_metadata_proof_size: number | null = null;
    let __tnFieldValue_program_proof_size: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 3 > __tnLength) return null;
    __tnCursorMutable += 3;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_metadata_proof_size = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_metadata_proof_size = __tnRead_metadata_proof_size;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_program_proof_size = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_program_proof_size = __tnRead_program_proof_size;
    __tnCursorMutable += 4;
    if (__tnFieldValue_metadata_proof_size === null) return null;
    const __tnArrayCount_metadata_proof = __tnU64(__tnToBigInt(__tnFieldValue_metadata_proof_size as number | bigint));
    if (__tnArrayCount_metadata_proof === null) return null;
    const __tnArrayBytesBig_metadata_proof = __tnArrayCount_metadata_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_metadata_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_metadata_proof = Number(__tnArrayBytesBig_metadata_proof);
    if (__tnCursorMutable + __tnArrayBytes_metadata_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_metadata_proof;
    if (__tnFieldValue_program_proof_size === null) return null;
    const __tnArrayCount_program_proof = __tnU64(__tnToBigInt(__tnFieldValue_program_proof_size as number | bigint));
    if (__tnArrayCount_program_proof === null) return null;
    const __tnArrayBytesBig_program_proof = __tnArrayCount_program_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_program_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_program_proof = Number(__tnArrayBytesBig_program_proof);
    offsets["program_proof"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_program_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_program_proof;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: ProofSlot.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 7) {
      return null;
    }
    const __tnParam_metadata_proof_metadata_proof_size = __tnToBigInt(view.getUint32(3, true));
    if (buffer.length < 11) {
      return null;
    }
    const __tnParam_program_proof_program_proof_size = __tnToBigInt(view.getUint32(7, true));
    const __tnExtractedParams = ProofSlot.Params.fromValues({
      metadata_proof_metadata_proof_size: __tnParam_metadata_proof_metadata_proof_size,
      program_proof_program_proof_size: __tnParam_program_proof_program_proof_size,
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
      throw new Error("ProofSlot: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = ProofSlot.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("ProofSlot: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_reserved(): number[] {
    const offset = 0;
    const result: number[] = [];
    for (let i = 0; i < 3; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved(value: number[]): void {
    const offset = 0;
    if (value.length !== 3) {
      throw new Error('Array length must be 3');
    }
    for (let i = 0; i < 3; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved(): number[] {
    return this.get_reserved();
  }

  set reserved(value: number[]) {
    this.set_reserved(value);
  }

  get_metadata_proof_size(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_metadata_proof_size(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get metadata_proof_size(): number {
    return this.get_metadata_proof_size();
  }

  set metadata_proof_size(value: number) {
    this.set_metadata_proof_size(value);
  }

  get_program_proof_size(): number {
    const offset = 7;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_program_proof_size(value: number): void {
    const offset = 7;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get program_proof_size(): number {
    return this.get_program_proof_size();
  }

  set program_proof_size(value: number) {
    this.set_program_proof_size(value);
  }

  get_metadata_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("metadata_proof_size"));
  }

  get_metadata_proof_at(index: number): number {
    const offset = 11;
    return this.view.getUint8(offset + index * 1);
  }

  get_metadata_proof(): number[] {
    const len = this.get_metadata_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_metadata_proof_at(i));
    }
    return result;
  }

  set_metadata_proof_at(index: number, value: number): void {
    const offset = 11;
    this.view.setUint8((offset + index * 1), value);
  }

  set_metadata_proof(value: number[]): void {
    const len = Math.min(this.get_metadata_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_metadata_proof_at(i, value[i]);
    }
  }

  get metadata_proof(): number[] {
    return this.get_metadata_proof();
  }

  set metadata_proof(value: number[]) {
    this.set_metadata_proof(value);
  }

  get_program_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("program_proof_size"));
  }

  get_program_proof_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("program_proof");
    return this.view.getUint8(offset + index * 1);
  }

  get_program_proof(): number[] {
    const len = this.get_program_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_program_proof_at(i));
    }
    return result;
  }

  set_program_proof_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("program_proof");
    this.view.setUint8((offset + index * 1), value);
  }

  set_program_proof(value: number[]): void {
    const len = Math.min(this.get_program_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_program_proof_at(i, value[i]);
    }
  }

  get program_proof(): number[] {
    return this.get_program_proof();
  }

  set program_proof(value: number[]) {
    this.set_program_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ProofSlot.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ProofSlot, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(metadata_proof_metadata_proof_size: number | bigint, program_proof_program_proof_size: number | bigint): bigint {
    const params = ProofSlot.Params.fromValues({
      metadata_proof_metadata_proof_size: metadata_proof_metadata_proof_size,
      program_proof_program_proof_size: program_proof_program_proof_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: ProofSlot.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["metadata_proof.metadata_proof_size"] = params.metadata_proof_metadata_proof_size;
    record["program_proof.program_proof_size"] = params.program_proof_program_proof_size;
    return record;
  }

  static footprintIrFromParams(params: ProofSlot.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: ProofSlot.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ProofSlot');
    return __tnBigIntToNumber(irResult, 'ProofSlot::footprintFromParams');
  }

  static footprintFromValues(input: { metadata_proof_metadata_proof_size: number | bigint, program_proof_program_proof_size: number | bigint }): number {
    const params = ProofSlot.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: ProofSlot.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: ProofSlot.Params }): { ok: boolean; code?: string; consumed?: number; params?: ProofSlot.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ProofSlot::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ProofSlot::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: ProofSlot.Params }): ProofSlot | null {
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
    const state = new ProofSlot(buffer, cached);
    return state;
  }


}

export namespace ProofSlot {
  export type Params = {
    /** ABI path: metadata_proof.metadata_proof_size */
    readonly metadata_proof_metadata_proof_size: bigint;
    /** ABI path: program_proof.program_proof_size */
    readonly program_proof_program_proof_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    metadata_proof_metadata_proof_size: "metadata_proof.metadata_proof_size",
    program_proof_program_proof_size: "program_proof.program_proof_size",
  } as const);

  export const Params = {
    fromValues(input: { metadata_proof_metadata_proof_size: number | bigint, program_proof_program_proof_size: number | bigint }): Params {
      return {
        metadata_proof_metadata_proof_size: __tnToBigInt(input.metadata_proof_metadata_proof_size),
        program_proof_program_proof_size: __tnToBigInt(input.program_proof_program_proof_size),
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

  export function params(input: { metadata_proof_metadata_proof_size: number | bigint, program_proof_program_proof_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class ProofSlotBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: ProofSlot.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: ProofSlot.Params | null = null;
  private __tnFam_metadata_proof: Uint8Array | null = null;
  private __tnFam_metadata_proofCount: number | null = null;
  private __tnFamWriter_metadata_proof?: __TnFamWriterResult<ProofSlotBuilder>;
  private __tnFam_program_proof: Uint8Array | null = null;
  private __tnFam_program_proofCount: number | null = null;
  private __tnFamWriter_program_proof?: __TnFamWriterResult<ProofSlotBuilder>;

  constructor() {
    this.buffer = new Uint8Array(11);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_reserved(values: number[]): this {
    if (values.length !== 3) throw new Error("reserved expects 3 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 0 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    this.__tnInvalidate();
    return this;
  }

  set_metadata_proof_size(value: number): this {
    this.view.setUint32(3, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_program_proof_size(value: number): this {
    this.view.setUint32(7, value, true);
    this.__tnInvalidate();
    return this;
  }

  metadata_proof(): __TnFamWriterResult<ProofSlotBuilder> {
    if (!this.__tnFamWriter_metadata_proof) {
      this.__tnFamWriter_metadata_proof = __tnCreateFamWriter(this, "metadata_proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("ProofSlotBuilder: metadata_proof has more than 4294967295 elements");
        this.__tnFam_metadata_proof = bytes;
        this.__tnFam_metadata_proofCount = elementCount;
        this.set_metadata_proof_size(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_metadata_proof!;
  }

  program_proof(): __TnFamWriterResult<ProofSlotBuilder> {
    if (!this.__tnFamWriter_program_proof) {
      this.__tnFamWriter_program_proof = __tnCreateFamWriter(this, "program_proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("ProofSlotBuilder: program_proof has more than 4294967295 elements");
        this.__tnFam_program_proof = bytes;
        this.__tnFam_program_proofCount = elementCount;
        this.set_program_proof_size(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_program_proof!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_metadata_proofCount !== null) this.set_metadata_proof_size(this.__tnFam_metadata_proofCount);
    if (this.__tnFam_program_proofCount !== null) this.set_program_proof_size(this.__tnFam_program_proofCount);
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = ProofSlot.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = ProofSlot.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("ProofSlotBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): ProofSlot {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = ProofSlot.from_array(buffer, { params });
    if (!view) throw new Error("ProofSlotBuilder: failed to finalize view");
    return view;
  }

  finishView(): ProofSlot {
    return this.finish();
  }

  dynamicParams(): ProofSlot.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): ProofSlot.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = ProofSlot.Params.fromValues({
      metadata_proof_metadata_proof_size: (() => { if (this.__tnFam_metadata_proofCount === null) throw new Error("ProofSlotBuilder: field 'metadata_proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_metadata_proofCount); })(),
      program_proof_program_proof_size: (() => { if (this.__tnFam_program_proofCount === null) throw new Error("ProofSlotBuilder: field 'program_proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_program_proofCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_metadata_proof_bytes = this.__tnFam_metadata_proof;
    if (!__tnLocal_metadata_proof_bytes) throw new Error("ProofSlotBuilder: field 'metadata_proof' must be written before build");
    target.set(__tnLocal_metadata_proof_bytes, cursor);
    cursor += __tnLocal_metadata_proof_bytes.length;
    const __tnLocal_program_proof_bytes = this.__tnFam_program_proof;
    if (!__tnLocal_program_proof_bytes) throw new Error("ProofSlotBuilder: field 'program_proof' must be written before build");
    target.set(__tnLocal_program_proof_bytes, cursor);
    cursor += __tnLocal_program_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: ProofSlot.Params): void {
    const result = ProofSlot.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ ProofSlot }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("ProofSlot", (params) => ProofSlot.__tnInvokeFootprint(params));
__tnRegisterValidate("ProofSlot", (buffer, params) => ProofSlot.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ProofSlot", (buffer) => { const result = ProofSlot.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
