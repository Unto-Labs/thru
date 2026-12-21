/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { StateProof } from "../../blockchain/state_proof/types";

import type {
  __TnFamWriterResult,
  __TnStructFieldInput,
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnCreateFamWriter,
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
  __tnU64Op,
  __tnU64Unary,
  __tnValidateIrTree,
} from "./types.runtime";

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR DecompressArgs ----- */

const __tn_ir_DecompressArgs = {
  typeName: "DecompressArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 64n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "account_data.account_data_sz" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class DecompressArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: DecompressArgs.Params;

  private constructor(private buffer: Uint8Array, params?: DecompressArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = DecompressArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("DecompressArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: DecompressArgs.Params, fieldContext?: Record<string, number | bigint> }): DecompressArgs {
    if (!buffer || buffer.length === undefined) throw new Error("DecompressArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = DecompressArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("DecompressArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new DecompressArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): DecompressArgs.Params {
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
    throw new Error("DecompressArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "DecompressArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("DecompressArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): DecompressArgsBuilder {
    return new DecompressArgsBuilder();
  }

  static fromBuilder(builder: DecompressArgsBuilder): DecompressArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return DecompressArgs.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "account_data", method: "account_data", sizeField: "account_data_sz", paramKey: "account_data_sz", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_account_idx: number | null = null;
    let __tnFieldValue_account_data_sz: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_account_idx = __tnRead_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_account_data_sz = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_account_data_sz = __tnRead_account_data_sz;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 64 > __tnLength) return null;
    __tnCursorMutable += 64;
    if (__tnFieldValue_account_data_sz === null) return null;
    const __tnArrayCount_account_data = __tnU64(__tnToBigInt(__tnFieldValue_account_data_sz as number | bigint));
    if (__tnArrayCount_account_data === null) return null;
    const __tnArrayBytesBig_account_data = __tnArrayCount_account_data * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_account_data > BigInt(__tnLength)) return null;
    const __tnArrayBytes_account_data = Number(__tnArrayBytesBig_account_data);
    if (__tnCursorMutable + __tnArrayBytes_account_data > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_account_data;
    offsets["proof"] = __tnCursorMutable;
    const __tnTyperefResult_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_proof.ok || __tnTyperefResult_proof.consumed === undefined) return null;
    const __tnTyperefParams_proof = __tnTyperefResult_proof.params ?? null;
    if (!__tnTyperefParams_proof || __tnTyperefParams_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_proof || __tnTyperefParams_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_proof.consumed, "DecompressArgs::proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: DecompressArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 10) {
      return null;
    }
    const __tnParam_account_data_account_data_sz = __tnToBigInt(view.getBigUint64(2, true));
    const __tnLayout = DecompressArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = DecompressArgs.Params.fromValues({
      account_data_account_data_sz: __tnParam_account_data_account_data_sz,
      proof_body_hdr_type_slot: __tnParamSeq_proof_body_hdr_type_slot as bigint,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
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
      throw new Error("DecompressArgs: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = DecompressArgs.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("DecompressArgs: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get account_idx(): number {
    return this.get_account_idx();
  }

  set account_idx(value: number) {
    this.set_account_idx(value);
  }

  get_account_data_sz(): bigint {
    const offset = 2;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_account_data_sz(value: bigint): void {
    const offset = 2;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get account_data_sz(): bigint {
    return this.get_account_data_sz();
  }

  set account_data_sz(value: bigint) {
    this.set_account_data_sz(value);
  }

  get_account_meta(): number[] {
    const offset = 10;
    const result: number[] = [];
    for (let i = 0; i < 64; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_account_meta(value: number[]): void {
    const offset = 10;
    if (value.length !== 64) {
      throw new Error('Array length must be 64');
    }
    for (let i = 0; i < 64; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get account_meta(): number[] {
    return this.get_account_meta();
  }

  set account_meta(value: number[]) {
    this.set_account_meta(value);
  }

  get_account_data_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("account_data_sz"));
  }

  get_account_data_at(index: number): number {
    const offset = 74;
    return this.view.getUint8(offset + index * 1);
  }

  get_account_data(): number[] {
    const len = this.get_account_data_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_account_data_at(i));
    }
    return result;
  }

  set_account_data_at(index: number, value: number): void {
    const offset = 74;
    this.view.setUint8((offset + index * 1), value);
  }

  set_account_data(value: number[]): void {
    const len = Math.min(this.get_account_data_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_account_data_at(i, value[i]);
    }
  }

  get account_data(): number[] {
    return this.get_account_data();
  }

  set account_data(value: number[]) {
    this.set_account_data(value);
  }

  get_proof(): StateProof {
    const offset = this.__tnGetDynamicOffset("proof");
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("DecompressArgs: failed to read field 'proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = this.__tnGetDynamicOffset("proof");
    this.buffer.set(sourceBytes, offset);
  }

  get proof(): StateProof {
    return this.get_proof();
  }

  set proof(value: StateProof) {
    this.set_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_DecompressArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_DecompressArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(account_data_account_data_sz: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = DecompressArgs.Params.fromValues({
      account_data_account_data_sz: account_data_account_data_sz,
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: DecompressArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["account_data.account_data_sz"] = params.account_data_account_data_sz;
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: DecompressArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: DecompressArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for DecompressArgs');
    return __tnBigIntToNumber(irResult, 'DecompressArgs::footprintFromParams');
  }

  static footprintFromValues(input: { account_data_account_data_sz: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = DecompressArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: DecompressArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: DecompressArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: DecompressArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'DecompressArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'DecompressArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 2 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 8 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const av4 = v; const ao5 = c;
if (c + 64 > b.length) return null; c += 64;
const n6 = x3; if (n6 === null || n6 < 0n) return null;
if (BigInt(c) + n6 * 1n > BigInt(b.length)) return null; c += Number(n6 * 1n);
const s7 = c;
const s8 = c;
if (c + 8 > b.length) return null; const x9 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s10 = c;
const av11 = v; const ao12 = c;
if (c + 32 > b.length) return null; c += 32;
void s10;
void s8;
let t13: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x9, 62n), 3n)) as bigint | null) {
  case 0n: t13 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s14 = c;
const n15 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 31))))))))); if (n15 === null || n15 < 0n) return null;
if (BigInt(c) + n15 * 32n > BigInt(b.length)) return null; c += Number(n15 * 32n);
void s14;
return c; })(b.subarray(c)); break;
  case 1n: t13 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s16 = c;
const s17 = c;
const av18 = v; const ao19 = c;
if (c + 32 > b.length) return null; c += 32;
void s17;
const n20 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 31))))))))); if (n20 === null || n20 < 0n) return null;
if (BigInt(c) + n20 * 32n > BigInt(b.length)) return null; c += Number(n20 * 32n);
void s16;
return c; })(b.subarray(c)); break;
  case 2n: t13 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s21 = c;
const s22 = c;
const av23 = v; const ao24 = c;
if (c + 32 > b.length) return null; c += 32;
void s22;
const s25 = c;
const av26 = v; const ao27 = c;
if (c + 32 > b.length) return null; c += 32;
void s25;
const n28 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av11.getUint8(ao12 + 31))))))))); if (n28 === null || n28 < 0n) return null;
if (BigInt(c) + n28 * 32n > BigInt(b.length)) return null; c += Number(n28 * 32n);
void s21;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t13 === null || c + t13 > b.length) return null; c += t13;
void s7;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: DecompressArgs.Params }): DecompressArgs | null {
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
    const state = new DecompressArgs(buffer, cached);
    return state;
  }


}

export namespace DecompressArgs {
  export type Params = {
    /** ABI path: account_data.account_data_sz */
    readonly account_data_account_data_sz: bigint;
    /** ABI path: proof_body.hdr.type_slot */
    readonly proof_body_hdr_type_slot: bigint;
    /** ABI path: proof_body.payload_size */
    readonly proof_body_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    account_data_account_data_sz: "account_data.account_data_sz",
    proof_body_hdr_type_slot: "proof_body.hdr.type_slot",
    proof_body_payload_size: "proof_body.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { account_data_account_data_sz: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
      return {
        account_data_account_data_sz: __tnToBigInt(input.account_data_account_data_sz),
        proof_body_hdr_type_slot: __tnToBigInt(input.proof_body_hdr_type_slot),
        proof_body_payload_size: __tnToBigInt(input.proof_body_payload_size),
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

  export function params(input: { account_data_account_data_sz: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class DecompressArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: DecompressArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: DecompressArgs.Params | null = null;
  private __tnFam_account_data: Uint8Array | null = null;
  private __tnFam_account_dataCount: number | null = null;
  private __tnFamWriter_account_data?: __TnFamWriterResult<DecompressArgsBuilder>;
  private __tnTail_proof: Uint8Array | null = null;
  private __tnTailParams_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(74);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_account_data_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(2, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_account_meta(values: number[]): this {
    if (values.length !== 64) throw new Error("account_meta expects 64 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 10 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    this.__tnInvalidate();
    return this;
  }

  account_data(): __TnFamWriterResult<DecompressArgsBuilder> {
    if (!this.__tnFamWriter_account_data) {
      this.__tnFamWriter_account_data = __tnCreateFamWriter(this, "account_data", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_account_data = bytes;
        this.__tnFam_account_dataCount = elementCount;
        this.set_account_data_sz(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_account_data!;
  }

  set_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "DecompressArgsBuilder::proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("DecompressArgsBuilder: field 'proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "DecompressArgsBuilder::proof") !== bytes.length) throw new Error("DecompressArgsBuilder: field 'proof' validation did not consume the full buffer");
    this.__tnTail_proof = bytes;
    this.__tnTailParams_proof = validation.params ?? null;
    this.__tnInvalidate();
    return this;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_account_dataCount !== null) this.set_account_data_sz(__tnToBigInt(this.__tnFam_account_dataCount));
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = DecompressArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = DecompressArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("DecompressArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): DecompressArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = DecompressArgs.from_array(buffer, { params });
    if (!view) throw new Error("DecompressArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): DecompressArgs {
    return this.finish();
  }

  dynamicParams(): DecompressArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): DecompressArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = DecompressArgs.Params.fromValues({
      account_data_account_data_sz: (() => { if (this.__tnFam_account_dataCount === null) throw new Error("DecompressArgsBuilder: field 'account_data' must be written before computing params"); return __tnToBigInt(this.__tnFam_account_dataCount); })(),
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("DecompressArgsBuilder: field 'proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("DecompressArgsBuilder: field 'proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_account_data_bytes = this.__tnFam_account_data;
    if (!__tnLocal_account_data_bytes) throw new Error("DecompressArgsBuilder: field 'account_data' must be written before build");
    target.set(__tnLocal_account_data_bytes, cursor);
    cursor += __tnLocal_account_data_bytes.length;
    const __tnLocal_proof_bytes = this.__tnTail_proof;
    if (!__tnLocal_proof_bytes) throw new Error("DecompressArgsBuilder: field 'proof' must be written before build");
    target.set(__tnLocal_proof_bytes, cursor);
    cursor += __tnLocal_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: DecompressArgs.Params): void {
    const result = DecompressArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ DecompressArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("DecompressArgs", (params) => DecompressArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("DecompressArgs", (buffer, params) => DecompressArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("DecompressArgs", (buffer) => { const result = DecompressArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
