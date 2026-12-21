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

/* ----- TYPE DEFINITION FOR RegisterCredentialArgs ----- */

const __tn_ir_RegisterCredentialArgs = {
  typeName: "RegisterCredentialArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class RegisterCredentialArgs {
  private view: DataView;
  private __tnParams: RegisterCredentialArgs.Params;

  private constructor(private buffer: Uint8Array, params?: RegisterCredentialArgs.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = RegisterCredentialArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("RegisterCredentialArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: RegisterCredentialArgs.Params, fieldContext?: Record<string, number | bigint> }): RegisterCredentialArgs {
    if (!buffer || buffer.length === undefined) throw new Error("RegisterCredentialArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = RegisterCredentialArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("RegisterCredentialArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new RegisterCredentialArgs(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): RegisterCredentialArgs.Params {
    return this.__tnParams;
  }

  static builder(): RegisterCredentialArgsBuilder {
    return new RegisterCredentialArgsBuilder();
  }

  static fromBuilder(builder: RegisterCredentialArgsBuilder): RegisterCredentialArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return RegisterCredentialArgs.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_wallet_account_idx: number | null = null;
    let __tnFieldValue_lookup_account_idx: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_wallet_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_wallet_account_idx = __tnRead_wallet_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_lookup_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_lookup_account_idx = __tnRead_lookup_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    const __tnTyperefResult_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_state_proof.ok || __tnTyperefResult_state_proof.consumed === undefined) return null;
    const __tnTyperefParams_state_proof = __tnTyperefResult_state_proof.params ?? null;
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_state_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_state_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_state_proof.consumed, "RegisterCredentialArgs::state_proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: RegisterCredentialArgs.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = RegisterCredentialArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = RegisterCredentialArgs.Params.fromValues({
      proof_body_hdr_type_slot: __tnParamSeq_proof_body_hdr_type_slot as bigint,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_wallet_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_wallet_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get wallet_account_idx(): number {
    return this.get_wallet_account_idx();
  }

  set wallet_account_idx(value: number) {
    this.set_wallet_account_idx(value);
  }

  get_lookup_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_lookup_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get lookup_account_idx(): number {
    return this.get_lookup_account_idx();
  }

  set lookup_account_idx(value: number) {
    this.set_lookup_account_idx(value);
  }

  get_seed(): Seed32 {
    const offset = 4;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_seed(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 4;
    this.buffer.set(sourceBytes, offset);
  }

  get seed(): Seed32 {
    return this.get_seed();
  }

  set seed(value: Seed32) {
    this.set_seed(value);
  }

  get_state_proof(): StateProof {
    const offset = 36;
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("RegisterCredentialArgs: failed to read field 'state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 36;
    this.buffer.set(sourceBytes, offset);
  }

  get state_proof(): StateProof {
    return this.get_state_proof();
  }

  set state_proof(value: StateProof) {
    this.set_state_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_RegisterCredentialArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_RegisterCredentialArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = RegisterCredentialArgs.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: RegisterCredentialArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: RegisterCredentialArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: RegisterCredentialArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for RegisterCredentialArgs');
    return __tnBigIntToNumber(irResult, 'RegisterCredentialArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = RegisterCredentialArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: RegisterCredentialArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: RegisterCredentialArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: RegisterCredentialArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'RegisterCredentialArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'RegisterCredentialArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 2 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 2 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 32 > b.length) return null; c += 32;
const s4 = c;
const s5 = c;
if (c + 8 > b.length) return null; const x6 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s7 = c;
const av8 = v; const ao9 = c;
if (c + 32 > b.length) return null; c += 32;
void s7;
void s5;
let t10: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x6, 62n), 3n)) as bigint | null) {
  case 0n: t10 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s11 = c;
const n12 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 31))))))))); if (n12 === null || n12 < 0n) return null;
if (BigInt(c) + n12 * 32n > BigInt(b.length)) return null; c += Number(n12 * 32n);
void s11;
return c; })(b.subarray(c)); break;
  case 1n: t10 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s13 = c;
const s14 = c;
const av15 = v; const ao16 = c;
if (c + 32 > b.length) return null; c += 32;
void s14;
const n17 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 31))))))))); if (n17 === null || n17 < 0n) return null;
if (BigInt(c) + n17 * 32n > BigInt(b.length)) return null; c += Number(n17 * 32n);
void s13;
return c; })(b.subarray(c)); break;
  case 2n: t10 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s18 = c;
const s19 = c;
const av20 = v; const ao21 = c;
if (c + 32 > b.length) return null; c += 32;
void s19;
const s22 = c;
const av23 = v; const ao24 = c;
if (c + 32 > b.length) return null; c += 32;
void s22;
const n25 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av8.getUint8(ao9 + 31))))))))); if (n25 === null || n25 < 0n) return null;
if (BigInt(c) + n25 * 32n > BigInt(b.length)) return null; c += Number(n25 * 32n);
void s18;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t10 === null || c + t10 > b.length) return null; c += t10;
void s4;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: RegisterCredentialArgs.Params }): RegisterCredentialArgs | null {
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
    const state = new RegisterCredentialArgs(buffer, cached);
    return state;
  }


}

export namespace RegisterCredentialArgs {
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

export class RegisterCredentialArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: RegisterCredentialArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: RegisterCredentialArgs.Params | null = null;
  private __tnTail_state_proof: Uint8Array | null = null;
  private __tnTailParams_state_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(36);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_wallet_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_lookup_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_seed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seed expects 32 bytes");
    this.buffer.set(value, 4);
    this.__tnInvalidate();
    return this;
  }

  set_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "RegisterCredentialArgsBuilder::state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("RegisterCredentialArgsBuilder: field 'state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "RegisterCredentialArgsBuilder::state_proof") !== bytes.length) throw new Error("RegisterCredentialArgsBuilder: field 'state_proof' validation did not consume the full buffer");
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
    const size = RegisterCredentialArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = RegisterCredentialArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("RegisterCredentialArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): RegisterCredentialArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = RegisterCredentialArgs.from_array(buffer, { params });
    if (!view) throw new Error("RegisterCredentialArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): RegisterCredentialArgs {
    return this.finish();
  }

  dynamicParams(): RegisterCredentialArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): RegisterCredentialArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = RegisterCredentialArgs.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("RegisterCredentialArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("RegisterCredentialArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_state_proof_bytes = this.__tnTail_state_proof;
    if (!__tnLocal_state_proof_bytes) throw new Error("RegisterCredentialArgsBuilder: field 'state_proof' must be written before build");
    target.set(__tnLocal_state_proof_bytes, cursor);
    cursor += __tnLocal_state_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: RegisterCredentialArgs.Params): void {
    const result = RegisterCredentialArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ RegisterCredentialArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("RegisterCredentialArgs", (params) => RegisterCredentialArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("RegisterCredentialArgs", (buffer, params) => RegisterCredentialArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("RegisterCredentialArgs", (buffer) => { const result = RegisterCredentialArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
