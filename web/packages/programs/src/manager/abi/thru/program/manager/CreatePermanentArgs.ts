/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { StateProof } from "../../blockchain/state_proof/types";
import { Hash } from "../../common/primitives/types";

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

__tnRegisterFootprint("Hash", (params) => Hash.__tnInvokeFootprint(params));
__tnRegisterValidate("Hash", (buffer, params) => Hash.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Hash", (buffer) => { const result = Hash.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CreatePermanentArgs ----- */

const __tn_ir_CreatePermanentArgs = {
  typeName: "CreatePermanentArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "seed.seed_len" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class CreatePermanentArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: CreatePermanentArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CreatePermanentArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreatePermanentArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreatePermanentArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreatePermanentArgs.Params, fieldContext?: Record<string, number | bigint> }): CreatePermanentArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreatePermanentArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreatePermanentArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreatePermanentArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreatePermanentArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): CreatePermanentArgs.Params {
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
    throw new Error("CreatePermanentArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "CreatePermanentArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("CreatePermanentArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): CreatePermanentArgsBuilder {
    return new CreatePermanentArgsBuilder();
  }

  static fromBuilder(builder: CreatePermanentArgsBuilder): CreatePermanentArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CreatePermanentArgs.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "seed", method: "seed", sizeField: "seed_len", paramKey: "seed_len", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_meta_account_idx: number | null = null;
    let __tnFieldValue_program_account_idx: number | null = null;
    let __tnFieldValue_srcbuf_account_idx: number | null = null;
    let __tnFieldValue_srcbuf_offset: number | null = null;
    let __tnFieldValue_srcbuf_size: number | null = null;
    let __tnFieldValue_authority_account_idx: number | null = null;
    let __tnFieldValue_seed_len: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_meta_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_meta_account_idx = __tnRead_meta_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_program_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_program_account_idx = __tnRead_program_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_srcbuf_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_srcbuf_account_idx = __tnRead_srcbuf_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_srcbuf_offset = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_srcbuf_offset = __tnRead_srcbuf_offset;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_srcbuf_size = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_srcbuf_size = __tnRead_srcbuf_size;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_authority_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_authority_account_idx = __tnRead_authority_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_seed_len = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_seed_len = __tnRead_seed_len;
    __tnCursorMutable += 4;
    if (__tnFieldValue_seed_len === null) return null;
    const __tnArrayCount_seed = __tnU64(__tnToBigInt(__tnFieldValue_seed_len as number | bigint));
    if (__tnArrayCount_seed === null) return null;
    const __tnArrayBytesBig_seed = __tnArrayCount_seed * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_seed > BigInt(__tnLength)) return null;
    const __tnArrayBytes_seed = Number(__tnArrayBytesBig_seed);
    if (__tnCursorMutable + __tnArrayBytes_seed > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_seed;
    offsets["meta_state_proof"] = __tnCursorMutable;
    const __tnTyperefResult_meta_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_meta_state_proof.ok || __tnTyperefResult_meta_state_proof.consumed === undefined) return null;
    const __tnTyperefParams_meta_state_proof = __tnTyperefResult_meta_state_proof.params ?? null;
    if (!__tnTyperefParams_meta_state_proof || __tnTyperefParams_meta_state_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_meta_state_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_meta_state_proof || __tnTyperefParams_meta_state_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_meta_state_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_meta_state_proof.consumed, "CreatePermanentArgs::meta_state_proof");
    offsets["program_state_proof"] = __tnCursorMutable;
    const __tnTyperefResult_program_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_program_state_proof.ok || __tnTyperefResult_program_state_proof.consumed === undefined) return null;
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_program_state_proof.consumed, "CreatePermanentArgs::program_state_proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreatePermanentArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 52) {
      return null;
    }
    const __tnParam_seed_seed_len = __tnToBigInt(view.getUint32(48, true));
    const __tnLayout = CreatePermanentArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = CreatePermanentArgs.Params.fromValues({
      seed_seed_len: __tnParam_seed_seed_len,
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
      throw new Error("CreatePermanentArgs: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = CreatePermanentArgs.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("CreatePermanentArgs: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_meta_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_meta_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get meta_account_idx(): number {
    return this.get_meta_account_idx();
  }

  set meta_account_idx(value: number) {
    this.set_meta_account_idx(value);
  }

  get_program_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_program_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get program_account_idx(): number {
    return this.get_program_account_idx();
  }

  set program_account_idx(value: number) {
    this.set_program_account_idx(value);
  }

  get_srcbuf_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_srcbuf_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get srcbuf_account_idx(): number {
    return this.get_srcbuf_account_idx();
  }

  set srcbuf_account_idx(value: number) {
    this.set_srcbuf_account_idx(value);
  }

  get_srcbuf_offset(): number {
    const offset = 6;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_srcbuf_offset(value: number): void {
    const offset = 6;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get srcbuf_offset(): number {
    return this.get_srcbuf_offset();
  }

  set srcbuf_offset(value: number) {
    this.set_srcbuf_offset(value);
  }

  get_srcbuf_size(): number {
    const offset = 10;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_srcbuf_size(value: number): void {
    const offset = 10;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get srcbuf_size(): number {
    return this.get_srcbuf_size();
  }

  set srcbuf_size(value: number) {
    this.set_srcbuf_size(value);
  }

  get_srcbuf_sha256(): Hash {
    const offset = 14;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Hash.from_array(slice)!;
  }

  set_srcbuf_sha256(value: Hash): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 14;
    this.buffer.set(sourceBytes, offset);
  }

  get srcbuf_sha256(): Hash {
    return this.get_srcbuf_sha256();
  }

  set srcbuf_sha256(value: Hash) {
    this.set_srcbuf_sha256(value);
  }

  get_authority_account_idx(): number {
    const offset = 46;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_authority_account_idx(value: number): void {
    const offset = 46;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get authority_account_idx(): number {
    return this.get_authority_account_idx();
  }

  set authority_account_idx(value: number) {
    this.set_authority_account_idx(value);
  }

  get_seed_len(): number {
    const offset = 48;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_seed_len(value: number): void {
    const offset = 48;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get seed_len(): number {
    return this.get_seed_len();
  }

  set seed_len(value: number) {
    this.set_seed_len(value);
  }

  get_seed_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("seed_len"));
  }

  get_seed_at(index: number): number {
    const offset = 52;
    return this.view.getUint8(offset + index * 1);
  }

  get_seed(): number[] {
    const len = this.get_seed_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_seed_at(i));
    }
    return result;
  }

  set_seed_at(index: number, value: number): void {
    const offset = 52;
    this.view.setUint8((offset + index * 1), value);
  }

  set_seed(value: number[]): void {
    const len = Math.min(this.get_seed_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_seed_at(i, value[i]);
    }
  }

  get seed(): number[] {
    return this.get_seed();
  }

  set seed(value: number[]) {
    this.set_seed(value);
  }

  get_meta_state_proof(): StateProof {
    const offset = this.__tnGetDynamicOffset("meta_state_proof");
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("CreatePermanentArgs: failed to read field 'meta_state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_meta_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = this.__tnGetDynamicOffset("meta_state_proof");
    this.buffer.set(sourceBytes, offset);
  }

  get meta_state_proof(): StateProof {
    return this.get_meta_state_proof();
  }

  set meta_state_proof(value: StateProof) {
    this.set_meta_state_proof(value);
  }

  get_program_state_proof(): StateProof {
    const offset = this.__tnGetDynamicOffset("program_state_proof");
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("CreatePermanentArgs: failed to read field 'program_state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_program_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = this.__tnGetDynamicOffset("program_state_proof");
    this.buffer.set(sourceBytes, offset);
  }

  get program_state_proof(): StateProof {
    return this.get_program_state_proof();
  }

  set program_state_proof(value: StateProof) {
    this.set_program_state_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreatePermanentArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreatePermanentArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(seed_seed_len: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = CreatePermanentArgs.Params.fromValues({
      seed_seed_len: seed_seed_len,
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreatePermanentArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["seed.seed_len"] = params.seed_seed_len;
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: CreatePermanentArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreatePermanentArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreatePermanentArgs');
    return __tnBigIntToNumber(irResult, 'CreatePermanentArgs::footprintFromParams');
  }

  static footprintFromValues(input: { seed_seed_len: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = CreatePermanentArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreatePermanentArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreatePermanentArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreatePermanentArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreatePermanentArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreatePermanentArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 2 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x4 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const s7 = c;
const av8 = v; const ao9 = c;
if (c + 32 > b.length) return null; c += 32;
void s7;
if (c + 2 > b.length) return null; const x10 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 4 > b.length) return null; const x11 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
const n12 = x11; if (n12 === null || n12 < 0n) return null;
if (BigInt(c) + n12 * 1n > BigInt(b.length)) return null; c += Number(n12 * 1n);
const s13 = c;
const s14 = c;
if (c + 8 > b.length) return null; const x15 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s16 = c;
const av17 = v; const ao18 = c;
if (c + 32 > b.length) return null; c += 32;
void s16;
void s14;
let t19: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x15, 62n), 3n)) as bigint | null) {
  case 0n: t19 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s20 = c;
const n21 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 31))))))))); if (n21 === null || n21 < 0n) return null;
if (BigInt(c) + n21 * 32n > BigInt(b.length)) return null; c += Number(n21 * 32n);
void s20;
return c; })(b.subarray(c)); break;
  case 1n: t19 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s22 = c;
const s23 = c;
const av24 = v; const ao25 = c;
if (c + 32 > b.length) return null; c += 32;
void s23;
const n26 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 31))))))))); if (n26 === null || n26 < 0n) return null;
if (BigInt(c) + n26 * 32n > BigInt(b.length)) return null; c += Number(n26 * 32n);
void s22;
return c; })(b.subarray(c)); break;
  case 2n: t19 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s27 = c;
const s28 = c;
const av29 = v; const ao30 = c;
if (c + 32 > b.length) return null; c += 32;
void s28;
const s31 = c;
const av32 = v; const ao33 = c;
if (c + 32 > b.length) return null; c += 32;
void s31;
const n34 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av17.getUint8(ao18 + 31))))))))); if (n34 === null || n34 < 0n) return null;
if (BigInt(c) + n34 * 32n > BigInt(b.length)) return null; c += Number(n34 * 32n);
void s27;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t19 === null || c + t19 > b.length) return null; c += t19;
void s13;
const s35 = c;
const s36 = c;
if (c + 8 > b.length) return null; const x37 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s38 = c;
const av39 = v; const ao40 = c;
if (c + 32 > b.length) return null; c += 32;
void s38;
void s36;
let t41: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x37, 62n), 3n)) as bigint | null) {
  case 0n: t41 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s42 = c;
const n43 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 31))))))))); if (n43 === null || n43 < 0n) return null;
if (BigInt(c) + n43 * 32n > BigInt(b.length)) return null; c += Number(n43 * 32n);
void s42;
return c; })(b.subarray(c)); break;
  case 1n: t41 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s44 = c;
const s45 = c;
const av46 = v; const ao47 = c;
if (c + 32 > b.length) return null; c += 32;
void s45;
const n48 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 31))))))))); if (n48 === null || n48 < 0n) return null;
if (BigInt(c) + n48 * 32n > BigInt(b.length)) return null; c += Number(n48 * 32n);
void s44;
return c; })(b.subarray(c)); break;
  case 2n: t41 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s49 = c;
const s50 = c;
const av51 = v; const ao52 = c;
if (c + 32 > b.length) return null; c += 32;
void s50;
const s53 = c;
const av54 = v; const ao55 = c;
if (c + 32 > b.length) return null; c += 32;
void s53;
const n56 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av39.getUint8(ao40 + 31))))))))); if (n56 === null || n56 < 0n) return null;
if (BigInt(c) + n56 * 32n > BigInt(b.length)) return null; c += Number(n56 * 32n);
void s49;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t41 === null || c + t41 > b.length) return null; c += t41;
void s35;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreatePermanentArgs.Params }): CreatePermanentArgs | null {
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
    const state = new CreatePermanentArgs(buffer, cached);
    return state;
  }


}

export namespace CreatePermanentArgs {
  export type Params = {
    /** ABI path: seed.seed_len */
    readonly seed_seed_len: bigint;
    /** ABI path: proof_body.hdr.type_slot */
    readonly proof_body_hdr_type_slot: bigint;
    /** ABI path: proof_body.payload_size */
    readonly proof_body_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    seed_seed_len: "seed.seed_len",
    proof_body_hdr_type_slot: "proof_body.hdr.type_slot",
    proof_body_payload_size: "proof_body.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { seed_seed_len: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
      return {
        seed_seed_len: __tnToBigInt(input.seed_seed_len),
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

  export function params(input: { seed_seed_len: number | bigint, proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class CreatePermanentArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: CreatePermanentArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CreatePermanentArgs.Params | null = null;
  private __tnFam_seed: Uint8Array | null = null;
  private __tnFam_seedCount: number | null = null;
  private __tnFamWriter_seed?: __TnFamWriterResult<CreatePermanentArgsBuilder>;
  private __tnTail_meta_state_proof: Uint8Array | null = null;
  private __tnTailParams_meta_state_proof: Record<string, bigint> | null = null;
  private __tnTail_program_state_proof: Uint8Array | null = null;
  private __tnTailParams_program_state_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(52);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_meta_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_program_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_srcbuf_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_srcbuf_offset(value: number): this {
    this.view.setUint32(6, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_srcbuf_size(value: number): this {
    this.view.setUint32(10, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_srcbuf_sha256(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("srcbuf_sha256 expects 32 bytes");
    this.buffer.set(value, 14);
    this.__tnInvalidate();
    return this;
  }

  set_authority_account_idx(value: number): this {
    this.view.setUint16(46, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_seed_len(value: number): this {
    this.view.setUint32(48, value, true);
    this.__tnInvalidate();
    return this;
  }

  seed(): __TnFamWriterResult<CreatePermanentArgsBuilder> {
    if (!this.__tnFamWriter_seed) {
      this.__tnFamWriter_seed = __tnCreateFamWriter(this, "seed", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("CreatePermanentArgsBuilder: seed has more than 4294967295 elements");
        this.__tnFam_seed = bytes;
        this.__tnFam_seedCount = elementCount;
        this.set_seed_len(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_seed!;
  }

  set_meta_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "CreatePermanentArgsBuilder::meta_state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("CreatePermanentArgsBuilder: field 'meta_state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "CreatePermanentArgsBuilder::meta_state_proof") !== bytes.length) throw new Error("CreatePermanentArgsBuilder: field 'meta_state_proof' validation did not consume the full buffer");
    this.__tnTail_meta_state_proof = bytes;
    this.__tnTailParams_meta_state_proof = validation.params ?? null;
    this.__tnInvalidate();
    return this;
  }

  set_program_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "CreatePermanentArgsBuilder::program_state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("CreatePermanentArgsBuilder: field 'program_state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "CreatePermanentArgsBuilder::program_state_proof") !== bytes.length) throw new Error("CreatePermanentArgsBuilder: field 'program_state_proof' validation did not consume the full buffer");
    this.__tnTail_program_state_proof = bytes;
    this.__tnTailParams_program_state_proof = validation.params ?? null;
    this.__tnInvalidate();
    return this;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_seedCount !== null) this.set_seed_len(this.__tnFam_seedCount);
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreatePermanentArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreatePermanentArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("CreatePermanentArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CreatePermanentArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CreatePermanentArgs.from_array(buffer, { params });
    if (!view) throw new Error("CreatePermanentArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): CreatePermanentArgs {
    return this.finish();
  }

  dynamicParams(): CreatePermanentArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CreatePermanentArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CreatePermanentArgs.Params.fromValues({
      seed_seed_len: (() => { if (this.__tnFam_seedCount === null) throw new Error("CreatePermanentArgsBuilder: field 'seed' must be written before computing params"); return __tnToBigInt(this.__tnFam_seedCount); })(),
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_meta_state_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("CreatePermanentArgsBuilder: field 'meta_state_proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_meta_state_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("CreatePermanentArgsBuilder: field 'meta_state_proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_seed_bytes = this.__tnFam_seed;
    if (!__tnLocal_seed_bytes) throw new Error("CreatePermanentArgsBuilder: field 'seed' must be written before build");
    target.set(__tnLocal_seed_bytes, cursor);
    cursor += __tnLocal_seed_bytes.length;
    const __tnLocal_meta_state_proof_bytes = this.__tnTail_meta_state_proof;
    if (!__tnLocal_meta_state_proof_bytes) throw new Error("CreatePermanentArgsBuilder: field 'meta_state_proof' must be written before build");
    target.set(__tnLocal_meta_state_proof_bytes, cursor);
    cursor += __tnLocal_meta_state_proof_bytes.length;
    const __tnLocal_program_state_proof_bytes = this.__tnTail_program_state_proof;
    if (!__tnLocal_program_state_proof_bytes) throw new Error("CreatePermanentArgsBuilder: field 'program_state_proof' must be written before build");
    target.set(__tnLocal_program_state_proof_bytes, cursor);
    cursor += __tnLocal_program_state_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CreatePermanentArgs.Params): void {
    const result = CreatePermanentArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CreatePermanentArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CreatePermanentArgs", (params) => CreatePermanentArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreatePermanentArgs", (buffer, params) => CreatePermanentArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreatePermanentArgs", (buffer) => { const result = CreatePermanentArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
