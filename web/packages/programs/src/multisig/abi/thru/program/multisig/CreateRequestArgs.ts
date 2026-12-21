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

/* ----- TYPE DEFINITION FOR CreateRequestArgs ----- */

const __tn_ir_CreateRequestArgs = {
  typeName: "CreateRequestArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "request_data.request_data_sz" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof.proof_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class CreateRequestArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: CreateRequestArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CreateRequestArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreateRequestArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreateRequestArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreateRequestArgs.Params, fieldContext?: Record<string, number | bigint> }): CreateRequestArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreateRequestArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreateRequestArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreateRequestArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreateRequestArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): CreateRequestArgs.Params {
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
    throw new Error("CreateRequestArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "CreateRequestArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("CreateRequestArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): CreateRequestArgsBuilder {
    return new CreateRequestArgsBuilder();
  }

  static fromBuilder(builder: CreateRequestArgsBuilder): CreateRequestArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CreateRequestArgs.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "request_data", method: "request_data", sizeField: "request_data_sz", paramKey: "request_data_sz", elementSize: 1 },
    { field: "proof", method: "proof", sizeField: "proof_sz", paramKey: "proof_sz", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_multisig_account_idx: number | null = null;
    let __tnFieldValue_request_account_idx: number | null = null;
    let __tnFieldValue_proposer_account_idx: number | null = null;
    let __tnFieldValue_request_kind: number | null = null;
    let __tnFieldValue_reserved0: number | null = null;
    let __tnFieldValue_request_data_sz: bigint | null = null;
    let __tnFieldValue_proof_sz: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_multisig_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_multisig_account_idx = __tnRead_multisig_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_request_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_request_account_idx = __tnRead_request_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_proposer_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_proposer_account_idx = __tnRead_proposer_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_request_kind = view.getUint8(__tnCursorMutable);
    __tnFieldValue_request_kind = __tnRead_request_kind;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_reserved0 = view.getUint8(__tnCursorMutable);
    __tnFieldValue_reserved0 = __tnRead_reserved0;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_request_data_sz = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_request_data_sz = __tnRead_request_data_sz;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_proof_sz = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_proof_sz = __tnRead_proof_sz;
    __tnCursorMutable += 8;
    if (__tnFieldValue_request_data_sz === null) return null;
    const __tnArrayCount_request_data = __tnU64(__tnToBigInt(__tnFieldValue_request_data_sz as number | bigint));
    if (__tnArrayCount_request_data === null) return null;
    const __tnArrayBytesBig_request_data = __tnArrayCount_request_data * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_request_data > BigInt(__tnLength)) return null;
    const __tnArrayBytes_request_data = Number(__tnArrayBytesBig_request_data);
    if (__tnCursorMutable + __tnArrayBytes_request_data > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_request_data;
    if (__tnFieldValue_proof_sz === null) return null;
    const __tnArrayCount_proof = __tnU64(__tnToBigInt(__tnFieldValue_proof_sz as number | bigint));
    if (__tnArrayCount_proof === null) return null;
    const __tnArrayBytesBig_proof = __tnArrayCount_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof = Number(__tnArrayBytesBig_proof);
    offsets["proof"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreateRequestArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 56) {
      return null;
    }
    const __tnParam_proof_proof_sz = __tnToBigInt(view.getBigUint64(48, true));
    if (buffer.length < 48) {
      return null;
    }
    const __tnParam_request_data_request_data_sz = __tnToBigInt(view.getBigUint64(40, true));
    const __tnExtractedParams = CreateRequestArgs.Params.fromValues({
      proof_proof_sz: __tnParam_proof_proof_sz,
      request_data_request_data_sz: __tnParam_request_data_request_data_sz,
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
      throw new Error("CreateRequestArgs: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = CreateRequestArgs.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("CreateRequestArgs: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_multisig_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_multisig_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get multisig_account_idx(): number {
    return this.get_multisig_account_idx();
  }

  set multisig_account_idx(value: number) {
    this.set_multisig_account_idx(value);
  }

  get_request_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_request_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get request_account_idx(): number {
    return this.get_request_account_idx();
  }

  set request_account_idx(value: number) {
    this.set_request_account_idx(value);
  }

  get_proposer_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_proposer_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get proposer_account_idx(): number {
    return this.get_proposer_account_idx();
  }

  set proposer_account_idx(value: number) {
    this.set_proposer_account_idx(value);
  }

  get_request_kind(): number {
    const offset = 6;
    return this.view.getUint8(offset);
  }

  set_request_kind(value: number): void {
    const offset = 6;
    this.view.setUint8(offset, value);
  }

  get request_kind(): number {
    return this.get_request_kind();
  }

  set request_kind(value: number) {
    this.set_request_kind(value);
  }

  get_reserved0(): number {
    const offset = 7;
    return this.view.getUint8(offset);
  }

  set_reserved0(value: number): void {
    const offset = 7;
    this.view.setUint8(offset, value);
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_seed(): number[] {
    const offset = 8;
    const result: number[] = [];
    for (let i = 0; i < 32; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_seed(value: number[]): void {
    const offset = 8;
    if (value.length !== 32) {
      throw new Error('Array length must be 32');
    }
    for (let i = 0; i < 32; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get seed(): number[] {
    return this.get_seed();
  }

  set seed(value: number[]) {
    this.set_seed(value);
  }

  get_request_data_sz(): bigint {
    const offset = 40;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_request_data_sz(value: bigint): void {
    const offset = 40;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get request_data_sz(): bigint {
    return this.get_request_data_sz();
  }

  set request_data_sz(value: bigint) {
    this.set_request_data_sz(value);
  }

  get_proof_sz(): bigint {
    const offset = 48;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_sz(value: bigint): void {
    const offset = 48;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_sz(): bigint {
    return this.get_proof_sz();
  }

  set proof_sz(value: bigint) {
    this.set_proof_sz(value);
  }

  get_request_data_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("request_data_sz"));
  }

  get_request_data_at(index: number): number {
    const offset = 56;
    return this.view.getUint8(offset + index * 1);
  }

  get_request_data(): number[] {
    const len = this.get_request_data_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_request_data_at(i));
    }
    return result;
  }

  set_request_data_at(index: number, value: number): void {
    const offset = 56;
    this.view.setUint8((offset + index * 1), value);
  }

  set_request_data(value: number[]): void {
    const len = Math.min(this.get_request_data_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_request_data_at(i, value[i]);
    }
  }

  get request_data(): number[] {
    return this.get_request_data();
  }

  set request_data(value: number[]) {
    this.set_request_data(value);
  }

  get_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz"));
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
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateRequestArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateRequestArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_proof_sz: number | bigint, request_data_request_data_sz: number | bigint): bigint {
    const params = CreateRequestArgs.Params.fromValues({
      proof_proof_sz: proof_proof_sz,
      request_data_request_data_sz: request_data_request_data_sz,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreateRequestArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof.proof_sz"] = params.proof_proof_sz;
    record["request_data.request_data_sz"] = params.request_data_request_data_sz;
    return record;
  }

  static footprintIrFromParams(params: CreateRequestArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreateRequestArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateRequestArgs');
    return __tnBigIntToNumber(irResult, 'CreateRequestArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_proof_sz: number | bigint, request_data_request_data_sz: number | bigint }): number {
    const params = CreateRequestArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreateRequestArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreateRequestArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreateRequestArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateRequestArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateRequestArgs::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreateRequestArgs.Params }): CreateRequestArgs | null {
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
    const state = new CreateRequestArgs(buffer, cached);
    return state;
  }


}

export namespace CreateRequestArgs {
  export type Params = {
    /** ABI path: proof.proof_sz */
    readonly proof_proof_sz: bigint;
    /** ABI path: request_data.request_data_sz */
    readonly request_data_request_data_sz: bigint;
  };

  export const ParamKeys = Object.freeze({
    proof_proof_sz: "proof.proof_sz",
    request_data_request_data_sz: "request_data.request_data_sz",
  } as const);

  export const Params = {
    fromValues(input: { proof_proof_sz: number | bigint, request_data_request_data_sz: number | bigint }): Params {
      return {
        proof_proof_sz: __tnToBigInt(input.proof_proof_sz),
        request_data_request_data_sz: __tnToBigInt(input.request_data_request_data_sz),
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

  export function params(input: { proof_proof_sz: number | bigint, request_data_request_data_sz: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class CreateRequestArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: CreateRequestArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CreateRequestArgs.Params | null = null;
  private __tnFam_request_data: Uint8Array | null = null;
  private __tnFam_request_dataCount: number | null = null;
  private __tnFamWriter_request_data?: __TnFamWriterResult<CreateRequestArgsBuilder>;
  private __tnFam_proof: Uint8Array | null = null;
  private __tnFam_proofCount: number | null = null;
  private __tnFamWriter_proof?: __TnFamWriterResult<CreateRequestArgsBuilder>;

  constructor() {
    this.buffer = new Uint8Array(56);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_multisig_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_request_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proposer_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_request_kind(value: number): this {
    this.view.setUint8(6, value);
    this.__tnInvalidate();
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint8(7, value);
    this.__tnInvalidate();
    return this;
  }

  set_seed(values: number[]): this {
    if (values.length !== 32) throw new Error("seed expects 32 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 8 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    this.__tnInvalidate();
    return this;
  }

  set_request_data_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(40, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(48, cast, true);
    this.__tnInvalidate();
    return this;
  }

  request_data(): __TnFamWriterResult<CreateRequestArgsBuilder> {
    if (!this.__tnFamWriter_request_data) {
      this.__tnFamWriter_request_data = __tnCreateFamWriter(this, "request_data", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_request_data = bytes;
        this.__tnFam_request_dataCount = elementCount;
        this.set_request_data_sz(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_request_data!;
  }

  proof(): __TnFamWriterResult<CreateRequestArgsBuilder> {
    if (!this.__tnFamWriter_proof) {
      this.__tnFamWriter_proof = __tnCreateFamWriter(this, "proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_proof = bytes;
        this.__tnFam_proofCount = elementCount;
        this.set_proof_sz(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_request_dataCount !== null) this.set_request_data_sz(__tnToBigInt(this.__tnFam_request_dataCount));
    if (this.__tnFam_proofCount !== null) this.set_proof_sz(__tnToBigInt(this.__tnFam_proofCount));
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreateRequestArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreateRequestArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("CreateRequestArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CreateRequestArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CreateRequestArgs.from_array(buffer, { params });
    if (!view) throw new Error("CreateRequestArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): CreateRequestArgs {
    return this.finish();
  }

  dynamicParams(): CreateRequestArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CreateRequestArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CreateRequestArgs.Params.fromValues({
      proof_proof_sz: (() => { if (this.__tnFam_proofCount === null) throw new Error("CreateRequestArgsBuilder: field 'proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_proofCount); })(),
      request_data_request_data_sz: (() => { if (this.__tnFam_request_dataCount === null) throw new Error("CreateRequestArgsBuilder: field 'request_data' must be written before computing params"); return __tnToBigInt(this.__tnFam_request_dataCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_request_data_bytes = this.__tnFam_request_data;
    if (!__tnLocal_request_data_bytes) throw new Error("CreateRequestArgsBuilder: field 'request_data' must be written before build");
    target.set(__tnLocal_request_data_bytes, cursor);
    cursor += __tnLocal_request_data_bytes.length;
    const __tnLocal_proof_bytes = this.__tnFam_proof;
    if (!__tnLocal_proof_bytes) throw new Error("CreateRequestArgsBuilder: field 'proof' must be written before build");
    target.set(__tnLocal_proof_bytes, cursor);
    cursor += __tnLocal_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CreateRequestArgs.Params): void {
    const result = CreateRequestArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CreateRequestArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CreateRequestArgs", (params) => CreateRequestArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateRequestArgs", (buffer, params) => CreateRequestArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateRequestArgs", (buffer) => { const result = CreateRequestArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
