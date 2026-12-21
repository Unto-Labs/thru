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
  AuthorityRecord,
} from "./AuthorityRecord";
import {
  Seed32,
} from "./Seed32";

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CreateArgs ----- */

const __tn_ir_CreateArgs = {
  typeName: "CreateArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 73n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class CreateArgs {
  private view: DataView;
  private __tnParams: CreateArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CreateArgs.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreateArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreateArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreateArgs.Params, fieldContext?: Record<string, number | bigint> }): CreateArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreateArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreateArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreateArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreateArgs(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): CreateArgs.Params {
    return this.__tnParams;
  }

  static builder(): CreateArgsBuilder {
    return new CreateArgsBuilder();
  }

  static fromBuilder(builder: CreateArgsBuilder): CreateArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CreateArgs.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_wallet_account_idx: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_wallet_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_wallet_account_idx = __tnRead_wallet_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 73 > __tnLength) return null;
    __tnCursorMutable += 73;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    const __tnTyperefResult_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_state_proof.ok || __tnTyperefResult_state_proof.consumed === undefined) return null;
    const __tnTyperefParams_state_proof = __tnTyperefResult_state_proof.params ?? null;
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_state_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_state_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_state_proof.consumed, "CreateArgs::state_proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreateArgs.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = CreateArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = CreateArgs.Params.fromValues({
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

  get_authority_record(): AuthorityRecord {
    const offset = 2;
    const slice = this.buffer.subarray(offset, offset + 73);
    return AuthorityRecord.from_array(slice)!;
  }

  set_authority_record(value: AuthorityRecord): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 2;
    this.buffer.set(sourceBytes, offset);
  }

  get authority_record(): AuthorityRecord {
    return this.get_authority_record();
  }

  set authority_record(value: AuthorityRecord) {
    this.set_authority_record(value);
  }

  get_seed(): Seed32 {
    const offset = 75;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_seed(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 75;
    this.buffer.set(sourceBytes, offset);
  }

  get seed(): Seed32 {
    return this.get_seed();
  }

  set seed(value: Seed32) {
    this.set_seed(value);
  }

  get_state_proof(): StateProof {
    const offset = 107;
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("CreateArgs: failed to read field 'state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 107;
    this.buffer.set(sourceBytes, offset);
  }

  get state_proof(): StateProof {
    return this.get_state_proof();
  }

  set state_proof(value: StateProof) {
    this.set_state_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = CreateArgs.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreateArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: CreateArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreateArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateArgs');
    return __tnBigIntToNumber(irResult, 'CreateArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = CreateArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreateArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreateArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreateArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateArgs::validate') : undefined;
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
if (c + 1 > b.length) return null; const x5 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av6 = v; const ao7 = c;
if (c + 64 > b.length) return null; c += 64;
void s4;
if (c + 8 > b.length) return null; const x8 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
void s3;
if (c + 32 > b.length) return null; c += 32;
const s9 = c;
const s10 = c;
if (c + 8 > b.length) return null; const x11 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s12 = c;
const av13 = v; const ao14 = c;
if (c + 32 > b.length) return null; c += 32;
void s12;
void s10;
let t15: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x11, 62n), 3n)) as bigint | null) {
  case 0n: t15 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s16 = c;
const n17 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 31))))))))); if (n17 === null || n17 < 0n) return null;
if (BigInt(c) + n17 * 32n > BigInt(b.length)) return null; c += Number(n17 * 32n);
void s16;
return c; })(b.subarray(c)); break;
  case 1n: t15 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s18 = c;
const s19 = c;
const av20 = v; const ao21 = c;
if (c + 32 > b.length) return null; c += 32;
void s19;
const n22 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 31))))))))); if (n22 === null || n22 < 0n) return null;
if (BigInt(c) + n22 * 32n > BigInt(b.length)) return null; c += Number(n22 * 32n);
void s18;
return c; })(b.subarray(c)); break;
  case 2n: t15 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s23 = c;
const s24 = c;
const av25 = v; const ao26 = c;
if (c + 32 > b.length) return null; c += 32;
void s24;
const s27 = c;
const av28 = v; const ao29 = c;
if (c + 32 > b.length) return null; c += 32;
void s27;
const n30 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av13.getUint8(ao14 + 31))))))))); if (n30 === null || n30 < 0n) return null;
if (BigInt(c) + n30 * 32n > BigInt(b.length)) return null; c += Number(n30 * 32n);
void s23;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t15 === null || c + t15 > b.length) return null; c += t15;
void s9;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreateArgs.Params }): CreateArgs | null {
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
    const state = new CreateArgs(buffer, cached);
    return state;
  }


}

export namespace CreateArgs {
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

export class CreateArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: CreateArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CreateArgs.Params | null = null;
  private __tnTail_state_proof: Uint8Array | null = null;
  private __tnTailParams_state_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(107);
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

  set_authority_record(value: Uint8Array): this {
    if (value.length !== 73) throw new Error("authority_record expects 73 bytes");
    this.buffer.set(value, 2);
    this.__tnInvalidate();
    return this;
  }

  set_seed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seed expects 32 bytes");
    this.buffer.set(value, 75);
    this.__tnInvalidate();
    return this;
  }

  set_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "CreateArgsBuilder::state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("CreateArgsBuilder: field 'state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "CreateArgsBuilder::state_proof") !== bytes.length) throw new Error("CreateArgsBuilder: field 'state_proof' validation did not consume the full buffer");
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
    const size = CreateArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = CreateArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("CreateArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CreateArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CreateArgs.from_array(buffer, { params });
    if (!view) throw new Error("CreateArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): CreateArgs {
    return this.finish();
  }

  dynamicParams(): CreateArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CreateArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CreateArgs.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("CreateArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("CreateArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_state_proof_bytes = this.__tnTail_state_proof;
    if (!__tnLocal_state_proof_bytes) throw new Error("CreateArgsBuilder: field 'state_proof' must be written before build");
    target.set(__tnLocal_state_proof_bytes, cursor);
    cursor += __tnLocal_state_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CreateArgs.Params): void {
    const result = CreateArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CreateArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CreateArgs", (params) => CreateArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateArgs", (buffer, params) => CreateArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateArgs", (buffer) => { const result = CreateArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
