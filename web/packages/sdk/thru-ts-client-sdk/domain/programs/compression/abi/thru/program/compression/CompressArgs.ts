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

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CompressArgs ----- */

const __tn_ir_CompressArgs = {
  typeName: "CompressArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class CompressArgs {
  private view: DataView;
  private __tnParams: CompressArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CompressArgs.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CompressArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CompressArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CompressArgs.Params, fieldContext?: Record<string, number | bigint> }): CompressArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CompressArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CompressArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CompressArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CompressArgs(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): CompressArgs.Params {
    return this.__tnParams;
  }

  static builder(): CompressArgsBuilder {
    return new CompressArgsBuilder();
  }

  static fromBuilder(builder: CompressArgsBuilder): CompressArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CompressArgs.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_account_idx: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_account_idx = __tnRead_account_idx;
    __tnCursorMutable += 2;
    const __tnTyperefResult_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_proof.ok || __tnTyperefResult_proof.consumed === undefined) return null;
    const __tnTyperefParams_proof = __tnTyperefResult_proof.params ?? null;
    if (!__tnTyperefParams_proof || __tnTyperefParams_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_proof || __tnTyperefParams_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_proof.consumed, "CompressArgs::proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CompressArgs.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = CompressArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = CompressArgs.Params.fromValues({
      proof_body_hdr_type_slot: __tnParamSeq_proof_body_hdr_type_slot as bigint,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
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

  get_proof(): StateProof {
    const offset = 2;
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("CompressArgs: failed to read field 'proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 2;
    this.buffer.set(sourceBytes, offset);
  }

  get proof(): StateProof {
    return this.get_proof();
  }

  set proof(value: StateProof) {
    this.set_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CompressArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CompressArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = CompressArgs.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CompressArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: CompressArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CompressArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CompressArgs');
    return __tnBigIntToNumber(irResult, 'CompressArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = CompressArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CompressArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CompressArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CompressArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CompressArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CompressArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 2 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s3 = c;
const s4 = c;
if (c + 8 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s6 = c;
const av7 = v; const ao8 = c;
if (c + 32 > b.length) return null; c += 32;
void s6;
void s4;
let t9: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x5, 62n), 3n)) as bigint | null) {
  case 0n: t9 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s10 = c;
const n11 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 31))))))))); if (n11 === null || n11 < 0n) return null;
if (BigInt(c) + n11 * 32n > BigInt(b.length)) return null; c += Number(n11 * 32n);
void s10;
return c; })(b.subarray(c)); break;
  case 1n: t9 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s12 = c;
const s13 = c;
const av14 = v; const ao15 = c;
if (c + 32 > b.length) return null; c += 32;
void s13;
const n16 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 31))))))))); if (n16 === null || n16 < 0n) return null;
if (BigInt(c) + n16 * 32n > BigInt(b.length)) return null; c += Number(n16 * 32n);
void s12;
return c; })(b.subarray(c)); break;
  case 2n: t9 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s17 = c;
const s18 = c;
const av19 = v; const ao20 = c;
if (c + 32 > b.length) return null; c += 32;
void s18;
const s21 = c;
const av22 = v; const ao23 = c;
if (c + 32 > b.length) return null; c += 32;
void s21;
const n24 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av7.getUint8(ao8 + 31))))))))); if (n24 === null || n24 < 0n) return null;
if (BigInt(c) + n24 * 32n > BigInt(b.length)) return null; c += Number(n24 * 32n);
void s17;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t9 === null || c + t9 > b.length) return null; c += t9;
void s3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CompressArgs.Params }): CompressArgs | null {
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
    const state = new CompressArgs(buffer, cached);
    return state;
  }


}

export namespace CompressArgs {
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

export class CompressArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: CompressArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CompressArgs.Params | null = null;
  private __tnTail_proof: Uint8Array | null = null;
  private __tnTailParams_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(2);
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

  set_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "CompressArgsBuilder::proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("CompressArgsBuilder: field 'proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "CompressArgsBuilder::proof") !== bytes.length) throw new Error("CompressArgsBuilder: field 'proof' validation did not consume the full buffer");
    this.__tnTail_proof = bytes;
    this.__tnTailParams_proof = validation.params ?? null;
    this.__tnInvalidate();
    return this;
  }

  private __tnSyncLengths(): void {
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CompressArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CompressArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("CompressArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CompressArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CompressArgs.from_array(buffer, { params });
    if (!view) throw new Error("CompressArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): CompressArgs {
    return this.finish();
  }

  dynamicParams(): CompressArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CompressArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CompressArgs.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("CompressArgsBuilder: field 'proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("CompressArgsBuilder: field 'proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_proof_bytes = this.__tnTail_proof;
    if (!__tnLocal_proof_bytes) throw new Error("CompressArgsBuilder: field 'proof' must be written before build");
    target.set(__tnLocal_proof_bytes, cursor);
    cursor += __tnLocal_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CompressArgs.Params): void {
    const result = CompressArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CompressArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CompressArgs", (params) => CompressArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CompressArgs", (buffer, params) => CompressArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CompressArgs", (buffer) => { const result = CompressArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
