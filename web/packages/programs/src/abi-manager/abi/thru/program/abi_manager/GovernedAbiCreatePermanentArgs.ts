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
  GovernedAbiArgs,
} from "./GovernedAbiArgs";

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR GovernedAbiCreatePermanentArgs ----- */

const __tn_ir_GovernedAbiCreatePermanentArgs = {
  typeName: "GovernedAbiCreatePermanentArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 278n } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class GovernedAbiCreatePermanentArgs {
  private view: DataView;
  private __tnParams: GovernedAbiCreatePermanentArgs.Params;

  private constructor(private buffer: Uint8Array, params?: GovernedAbiCreatePermanentArgs.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = GovernedAbiCreatePermanentArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("GovernedAbiCreatePermanentArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: GovernedAbiCreatePermanentArgs.Params, fieldContext?: Record<string, number | bigint> }): GovernedAbiCreatePermanentArgs {
    if (!buffer || buffer.length === undefined) throw new Error("GovernedAbiCreatePermanentArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = GovernedAbiCreatePermanentArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("GovernedAbiCreatePermanentArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new GovernedAbiCreatePermanentArgs(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): GovernedAbiCreatePermanentArgs.Params {
    return this.__tnParams;
  }

  static builder(): GovernedAbiCreatePermanentArgsBuilder {
    return new GovernedAbiCreatePermanentArgsBuilder();
  }

  static fromBuilder(builder: GovernedAbiCreatePermanentArgsBuilder): GovernedAbiCreatePermanentArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return GovernedAbiCreatePermanentArgs.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 278 > __tnLength) return null;
    __tnCursorMutable += 278;
    const __tnTyperefResult_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_state_proof.ok || __tnTyperefResult_state_proof.consumed === undefined) return null;
    const __tnTyperefParams_state_proof = __tnTyperefResult_state_proof.params ?? null;
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_state_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_state_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_state_proof.consumed, "GovernedAbiCreatePermanentArgs::state_proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: GovernedAbiCreatePermanentArgs.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = GovernedAbiCreatePermanentArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = GovernedAbiCreatePermanentArgs.Params.fromValues({
      proof_body_hdr_type_slot: __tnParamSeq_proof_body_hdr_type_slot as bigint,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_governed(): GovernedAbiArgs {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 278);
    return GovernedAbiArgs.from_array(slice)!;
  }

  set_governed(value: GovernedAbiArgs): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get governed(): GovernedAbiArgs {
    return this.get_governed();
  }

  set governed(value: GovernedAbiArgs) {
    this.set_governed(value);
  }

  get_state_proof(): StateProof {
    const offset = 278;
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("GovernedAbiCreatePermanentArgs: failed to read field 'state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 278;
    this.buffer.set(sourceBytes, offset);
  }

  get state_proof(): StateProof {
    return this.get_state_proof();
  }

  set state_proof(value: StateProof) {
    this.set_state_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_GovernedAbiCreatePermanentArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_GovernedAbiCreatePermanentArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = GovernedAbiCreatePermanentArgs.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: GovernedAbiCreatePermanentArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: GovernedAbiCreatePermanentArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: GovernedAbiCreatePermanentArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for GovernedAbiCreatePermanentArgs');
    return __tnBigIntToNumber(irResult, 'GovernedAbiCreatePermanentArgs::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = GovernedAbiCreatePermanentArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: GovernedAbiCreatePermanentArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: GovernedAbiCreatePermanentArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: GovernedAbiCreatePermanentArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'GovernedAbiCreatePermanentArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'GovernedAbiCreatePermanentArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
const s2 = c;
const s3 = c;
if (c + 2 > b.length) return null; const x4 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s5 = c;
const av6 = v; const ao7 = c;
if (c + 32 > b.length) return null; c += 32;
void s5;
void s3;
const s8 = c;
if (c + 2 > b.length) return null; const x9 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s10 = c;
const av11 = v; const ao12 = c;
if (c + 32 > b.length) return null; c += 32;
void s10;
void s8;
const s13 = c;
if (c + 2 > b.length) return null; const x14 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s15 = c;
const av16 = v; const ao17 = c;
if (c + 32 > b.length) return null; c += 32;
void s15;
void s13;
const s18 = c;
if (c + 2 > b.length) return null; const x19 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s20 = c;
const av21 = v; const ao22 = c;
if (c + 32 > b.length) return null; c += 32;
void s20;
void s18;
const s23 = c;
if (c + 2 > b.length) return null; const x24 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s25 = c;
const av26 = v; const ao27 = c;
if (c + 32 > b.length) return null; c += 32;
void s25;
void s23;
const s28 = c;
if (c + 2 > b.length) return null; const x29 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s30 = c;
const av31 = v; const ao32 = c;
if (c + 32 > b.length) return null; c += 32;
void s30;
void s28;
const s33 = c;
if (c + 2 > b.length) return null; const x34 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
const s35 = c;
const av36 = v; const ao37 = c;
if (c + 32 > b.length) return null; c += 32;
void s35;
void s33;
if (c + 4 > b.length) return null; const x38 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 4 > b.length) return null; const x39 = __tnU64(__tnToBigInt(v.getUint32(c, true))); c += 4;
if (c + 32 > b.length) return null; c += 32;
void s2;
const s40 = c;
const s41 = c;
if (c + 8 > b.length) return null; const x42 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s43 = c;
const av44 = v; const ao45 = c;
if (c + 32 > b.length) return null; c += 32;
void s43;
void s41;
let t46: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x42, 62n), 3n)) as bigint | null) {
  case 0n: t46 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s47 = c;
const n48 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 31))))))))); if (n48 === null || n48 < 0n) return null;
if (BigInt(c) + n48 * 32n > BigInt(b.length)) return null; c += Number(n48 * 32n);
void s47;
return c; })(b.subarray(c)); break;
  case 1n: t46 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s49 = c;
const s50 = c;
const av51 = v; const ao52 = c;
if (c + 32 > b.length) return null; c += 32;
void s50;
const n53 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 31))))))))); if (n53 === null || n53 < 0n) return null;
if (BigInt(c) + n53 * 32n > BigInt(b.length)) return null; c += Number(n53 * 32n);
void s49;
return c; })(b.subarray(c)); break;
  case 2n: t46 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s54 = c;
const s55 = c;
const av56 = v; const ao57 = c;
if (c + 32 > b.length) return null; c += 32;
void s55;
const s58 = c;
const av59 = v; const ao60 = c;
if (c + 32 > b.length) return null; c += 32;
void s58;
const n61 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av44.getUint8(ao45 + 31))))))))); if (n61 === null || n61 < 0n) return null;
if (BigInt(c) + n61 * 32n > BigInt(b.length)) return null; c += Number(n61 * 32n);
void s54;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t46 === null || c + t46 > b.length) return null; c += t46;
void s40;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: GovernedAbiCreatePermanentArgs.Params }): GovernedAbiCreatePermanentArgs | null {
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
    const state = new GovernedAbiCreatePermanentArgs(buffer, cached);
    return state;
  }


}

export namespace GovernedAbiCreatePermanentArgs {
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

export class GovernedAbiCreatePermanentArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: GovernedAbiCreatePermanentArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: GovernedAbiCreatePermanentArgs.Params | null = null;
  private __tnTail_state_proof: Uint8Array | null = null;
  private __tnTailParams_state_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(278);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_governed(value: Uint8Array): this {
    if (value.length !== 278) throw new Error("governed expects 278 bytes");
    this.buffer.set(value, 0);
    this.__tnInvalidate();
    return this;
  }

  set_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "GovernedAbiCreatePermanentArgsBuilder::state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("GovernedAbiCreatePermanentArgsBuilder: field 'state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "GovernedAbiCreatePermanentArgsBuilder::state_proof") !== bytes.length) throw new Error("GovernedAbiCreatePermanentArgsBuilder: field 'state_proof' validation did not consume the full buffer");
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
    const size = GovernedAbiCreatePermanentArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = GovernedAbiCreatePermanentArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("GovernedAbiCreatePermanentArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): GovernedAbiCreatePermanentArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = GovernedAbiCreatePermanentArgs.from_array(buffer, { params });
    if (!view) throw new Error("GovernedAbiCreatePermanentArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): GovernedAbiCreatePermanentArgs {
    return this.finish();
  }

  dynamicParams(): GovernedAbiCreatePermanentArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): GovernedAbiCreatePermanentArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = GovernedAbiCreatePermanentArgs.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("GovernedAbiCreatePermanentArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("GovernedAbiCreatePermanentArgsBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_state_proof_bytes = this.__tnTail_state_proof;
    if (!__tnLocal_state_proof_bytes) throw new Error("GovernedAbiCreatePermanentArgsBuilder: field 'state_proof' must be written before build");
    target.set(__tnLocal_state_proof_bytes, cursor);
    cursor += __tnLocal_state_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: GovernedAbiCreatePermanentArgs.Params): void {
    const result = GovernedAbiCreatePermanentArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ GovernedAbiCreatePermanentArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("GovernedAbiCreatePermanentArgs", (params) => GovernedAbiCreatePermanentArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("GovernedAbiCreatePermanentArgs", (buffer, params) => GovernedAbiCreatePermanentArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("GovernedAbiCreatePermanentArgs", (buffer) => { const result = GovernedAbiCreatePermanentArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
