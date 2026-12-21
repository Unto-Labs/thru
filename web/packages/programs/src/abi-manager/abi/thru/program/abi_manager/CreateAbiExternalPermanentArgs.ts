/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { StateProof } from "../../blockchain/state_proof/types";

import type {
  __TnStructFieldInput,
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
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
import {
  Seed32,
} from "./Seed32";

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CreateAbiExternalPermanentArgs ----- */

const __tn_ir_CreateAbiExternalPermanentArgs = {
  typeName: "CreateAbiExternalPermanentArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class CreateAbiExternalPermanentArgs {
  private view: DataView;
  private __tnParams: CreateAbiExternalPermanentArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CreateAbiExternalPermanentArgs.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreateAbiExternalPermanentArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreateAbiExternalPermanentArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreateAbiExternalPermanentArgs.Params, fieldContext?: Record<string, number | bigint> }): CreateAbiExternalPermanentArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreateAbiExternalPermanentArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreateAbiExternalPermanentArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreateAbiExternalPermanentArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreateAbiExternalPermanentArgs(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): CreateAbiExternalPermanentArgs.Params {
    return this.__tnParams;
  }

  static builder(): CreateAbiExternalPermanentArgsBuilder {
    return new CreateAbiExternalPermanentArgsBuilder();
  }

  static fromBuilder(builder: CreateAbiExternalPermanentArgsBuilder): CreateAbiExternalPermanentArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CreateAbiExternalPermanentArgs.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_abi_meta_account_idx: number | null = null;
    let __tnFieldValue_abi_account_idx: number | null = null;
    let __tnFieldValue_srcbuf_account_idx: number | null = null;
    let __tnFieldValue_srcbuf_offset: number | null = null;
    let __tnFieldValue_srcbuf_size: number | null = null;
    let __tnFieldValue_authority_account_idx: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_abi_meta_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_abi_meta_account_idx = __tnRead_abi_meta_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_abi_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_abi_account_idx = __tnRead_abi_account_idx;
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
    const __tnTyperefResult_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_state_proof.ok || __tnTyperefResult_state_proof.consumed === undefined) return null;
    const __tnTyperefParams_state_proof = __tnTyperefResult_state_proof.params ?? null;
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_state_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_state_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_state_proof.consumed, "CreateAbiExternalPermanentArgs::state_proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreateAbiExternalPermanentArgs.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = CreateAbiExternalPermanentArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = CreateAbiExternalPermanentArgs.Params.fromValues({
      proof_body_hdr_type_slot: __tnParamSeq_proof_body_hdr_type_slot as bigint,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_abi_meta_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_abi_meta_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get abi_meta_account_idx(): number {
    return this.get_abi_meta_account_idx();
  }

  set abi_meta_account_idx(value: number) {
    this.set_abi_meta_account_idx(value);
  }

  get_abi_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_abi_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get abi_account_idx(): number {
    return this.get_abi_account_idx();
  }

  set abi_account_idx(value: number) {
    this.set_abi_account_idx(value);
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

  get_srcbuf_sha256(): Seed32 {
    const offset = 14;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_srcbuf_sha256(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 14;
    this.buffer.set(sourceBytes, offset);
  }

  get srcbuf_sha256(): Seed32 {
    return this.get_srcbuf_sha256();
  }

  set srcbuf_sha256(value: Seed32) {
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

  get_state_proof(): StateProof {
    const offset = 48;
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("CreateAbiExternalPermanentArgs: failed to read field 'state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 48;
    this.buffer.set(sourceBytes, offset);
  }

  get state_proof(): StateProof {
    return this.get_state_proof();
  }

  set state_proof(value: StateProof) {
    this.set_state_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateAbiExternalPermanentArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateAbiExternalPermanentArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = CreateAbiExternalPermanentArgs.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreateAbiExternalPermanentArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: CreateAbiExternalPermanentArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreateAbiExternalPermanentArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateAbiExternalPermanentArgs');
    return __tnBigIntToNumber(irResult, 'CreateAbiExternalPermanentArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = CreateAbiExternalPermanentArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreateAbiExternalPermanentArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreateAbiExternalPermanentArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreateAbiExternalPermanentArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateAbiExternalPermanentArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateAbiExternalPermanentArgs::validate') : undefined;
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
if (c + 32 > b.length) return null; c += 32;
if (c + 2 > b.length) return null; const x7 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s8 = c;
const s9 = c;
if (c + 8 > b.length) return null; const x10 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s11 = c;
const av12 = v; const ao13 = c;
if (c + 32 > b.length) return null; c += 32;
void s11;
void s9;
let t14: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x10, 62n), 3n)) as bigint | null) {
  case 0n: t14 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s15 = c;
const n16 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 31))))))))); if (n16 === null || n16 < 0n) return null;
if (BigInt(c) + n16 * 32n > BigInt(b.length)) return null; c += Number(n16 * 32n);
void s15;
return c; })(b.subarray(c)); break;
  case 1n: t14 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s17 = c;
const s18 = c;
const av19 = v; const ao20 = c;
if (c + 32 > b.length) return null; c += 32;
void s18;
const n21 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 31))))))))); if (n21 === null || n21 < 0n) return null;
if (BigInt(c) + n21 * 32n > BigInt(b.length)) return null; c += Number(n21 * 32n);
void s17;
return c; })(b.subarray(c)); break;
  case 2n: t14 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s22 = c;
const s23 = c;
const av24 = v; const ao25 = c;
if (c + 32 > b.length) return null; c += 32;
void s23;
const s26 = c;
const av27 = v; const ao28 = c;
if (c + 32 > b.length) return null; c += 32;
void s26;
const n29 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av12.getUint8(ao13 + 31))))))))); if (n29 === null || n29 < 0n) return null;
if (BigInt(c) + n29 * 32n > BigInt(b.length)) return null; c += Number(n29 * 32n);
void s22;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t14 === null || c + t14 > b.length) return null; c += t14;
void s8;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreateAbiExternalPermanentArgs.Params }): CreateAbiExternalPermanentArgs | null {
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
    const state = new CreateAbiExternalPermanentArgs(buffer, cached);
    return state;
  }


}

export namespace CreateAbiExternalPermanentArgs {
  export type Params = {
    /** ABI path: proof_body.hdr.type_slot */
    readonly proof_body_hdr_type_slot: bigint;
    /** ABI path: proof_body.payload_size */
    readonly proof_body_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    proof_body_hdr_type_slot: "proof_body.hdr.type_slot",
    proof_body_payload_size: "proof_body.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
      return {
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

  export function params(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class CreateAbiExternalPermanentArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: CreateAbiExternalPermanentArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CreateAbiExternalPermanentArgs.Params | null = null;
  private __tnTail_state_proof: Uint8Array | null = null;
  private __tnTailParams_state_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(48);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_abi_meta_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_abi_account_idx(value: number): this {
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

  set_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "CreateAbiExternalPermanentArgsBuilder::state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("CreateAbiExternalPermanentArgsBuilder: field 'state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "CreateAbiExternalPermanentArgsBuilder::state_proof") !== bytes.length) throw new Error("CreateAbiExternalPermanentArgsBuilder: field 'state_proof' validation did not consume the full buffer");
    this.__tnTail_state_proof = bytes;
    this.__tnTailParams_state_proof = validation.params ?? null;
    this.__tnInvalidate();
    return this;
  }

  private __tnSyncLengths(): void {
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreateAbiExternalPermanentArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreateAbiExternalPermanentArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("CreateAbiExternalPermanentArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CreateAbiExternalPermanentArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CreateAbiExternalPermanentArgs.from_array(buffer, { params });
    if (!view) throw new Error("CreateAbiExternalPermanentArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): CreateAbiExternalPermanentArgs {
    return this.finish();
  }

  dynamicParams(): CreateAbiExternalPermanentArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CreateAbiExternalPermanentArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CreateAbiExternalPermanentArgs.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("CreateAbiExternalPermanentArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("CreateAbiExternalPermanentArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_state_proof_bytes = this.__tnTail_state_proof;
    if (!__tnLocal_state_proof_bytes) throw new Error("CreateAbiExternalPermanentArgsBuilder: field 'state_proof' must be written before build");
    target.set(__tnLocal_state_proof_bytes, cursor);
    cursor += __tnLocal_state_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CreateAbiExternalPermanentArgs.Params): void {
    const result = CreateAbiExternalPermanentArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CreateAbiExternalPermanentArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CreateAbiExternalPermanentArgs", (params) => CreateAbiExternalPermanentArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateAbiExternalPermanentArgs", (buffer, params) => CreateAbiExternalPermanentArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateAbiExternalPermanentArgs", (buffer) => { const result = CreateAbiExternalPermanentArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
