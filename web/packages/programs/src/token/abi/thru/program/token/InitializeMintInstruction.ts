/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { StateProof } from "../../blockchain/state_proof/types";
import { Pubkey } from "../../common/primitives/types";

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
import {
  TickerField,
} from "./TickerField";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR InitializeMintInstruction ----- */

const __tn_ir_InitializeMintInstruction = {
  typeName: "InitializeMintInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 9n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "StateProof", args: [{ name: "proof_body.hdr.type_slot", source: "proof_body.hdr.type_slot" }, { name: "proof_body.payload_size", source: "proof_body.payload_size" }] } } } }
} as const;

export class InitializeMintInstruction {
  private view: DataView;
  private __tnParams: InitializeMintInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: InitializeMintInstruction.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = InitializeMintInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("InitializeMintInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: InitializeMintInstruction.Params, fieldContext?: Record<string, number | bigint> }): InitializeMintInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("InitializeMintInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = InitializeMintInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("InitializeMintInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new InitializeMintInstruction(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): InitializeMintInstruction.Params {
    return this.__tnParams;
  }

  static builder(): InitializeMintInstructionBuilder {
    return new InitializeMintInstructionBuilder();
  }

  static fromBuilder(builder: InitializeMintInstructionBuilder): InitializeMintInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return InitializeMintInstruction.from_array(buffer, { params });
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_hdr_type_slot: bigint | null = null;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnFieldValue_mint_account_index: number | null = null;
    let __tnFieldValue_decimals: number | null = null;
    let __tnFieldValue_has_freeze_authority: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_mint_account_index = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_mint_account_index = __tnRead_mint_account_index;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_decimals = view.getUint8(__tnCursorMutable);
    __tnFieldValue_decimals = __tnRead_decimals;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_has_freeze_authority = view.getUint8(__tnCursorMutable);
    __tnFieldValue_has_freeze_authority = __tnRead_has_freeze_authority;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 9 > __tnLength) return null;
    __tnCursorMutable += 9;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    const __tnTyperefResult_state_proof = __tnInvokeDynamicValidate("StateProof", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_state_proof.ok || __tnTyperefResult_state_proof.consumed === undefined) return null;
    const __tnTyperefParams_state_proof = __tnTyperefResult_state_proof.params ?? null;
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_hdr_type_slot"] === undefined) return null;
    __tnParamSeq_proof_body_hdr_type_slot = __tnTyperefParams_state_proof["proof_body_hdr_type_slot"];
    if (!__tnTyperefParams_state_proof || __tnTyperefParams_state_proof["proof_body_payload_size"] === undefined) return null;
    __tnParamSeq_proof_body_payload_size = __tnTyperefParams_state_proof["proof_body_payload_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_state_proof.consumed, "InitializeMintInstruction::state_proof");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_hdr_type_slot === null) return null;
    params["proof_body_hdr_type_slot"] = __tnParamSeq_proof_body_hdr_type_slot as bigint;
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: InitializeMintInstruction.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = InitializeMintInstruction.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_hdr_type_slot = __tnSeqParams["proof_body_hdr_type_slot"];
    if (__tnParamSeq_proof_body_hdr_type_slot === undefined) return null;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = InitializeMintInstruction.Params.fromValues({
      proof_body_hdr_type_slot: __tnParamSeq_proof_body_hdr_type_slot as bigint,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_mint_account_index(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_mint_account_index(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get mint_account_index(): number {
    return this.get_mint_account_index();
  }

  set mint_account_index(value: number) {
    this.set_mint_account_index(value);
  }

  get_decimals(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_decimals(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get decimals(): number {
    return this.get_decimals();
  }

  set decimals(value: number) {
    this.set_decimals(value);
  }

  get_creator(): Pubkey {
    const offset = 3;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_creator(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 3;
    this.buffer.set(sourceBytes, offset);
  }

  get creator(): Pubkey {
    return this.get_creator();
  }

  set creator(value: Pubkey) {
    this.set_creator(value);
  }

  get_mint_authority(): Pubkey {
    const offset = 35;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 35;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_authority(): Pubkey {
    return this.get_mint_authority();
  }

  set mint_authority(value: Pubkey) {
    this.set_mint_authority(value);
  }

  get_freeze_authority(): Pubkey {
    const offset = 67;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_freeze_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 67;
    this.buffer.set(sourceBytes, offset);
  }

  get freeze_authority(): Pubkey {
    return this.get_freeze_authority();
  }

  set freeze_authority(value: Pubkey) {
    this.set_freeze_authority(value);
  }

  get_has_freeze_authority(): number {
    const offset = 99;
    return this.view.getUint8(offset);
  }

  set_has_freeze_authority(value: number): void {
    const offset = 99;
    this.view.setUint8(offset, value);
  }

  get has_freeze_authority(): number {
    return this.get_has_freeze_authority();
  }

  set has_freeze_authority(value: number) {
    this.set_has_freeze_authority(value);
  }

  get_ticker(): TickerField {
    const offset = 100;
    const slice = this.buffer.subarray(offset, offset + 9);
    return TickerField.from_array(slice)!;
  }

  set_ticker(value: TickerField): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 100;
    this.buffer.set(sourceBytes, offset);
  }

  get ticker(): TickerField {
    return this.get_ticker();
  }

  set ticker(value: TickerField) {
    this.set_ticker(value);
  }

  get_seed(): Seed32 {
    const offset = 109;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_seed(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 109;
    this.buffer.set(sourceBytes, offset);
  }

  get seed(): Seed32 {
    return this.get_seed();
  }

  set seed(value: Seed32) {
    this.set_seed(value);
  }

  get_state_proof(): StateProof {
    const offset = 141;
    const tail = this.buffer.subarray(offset);
    const validation = StateProof.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("InitializeMintInstruction: failed to read field 'state_proof' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return StateProof.from_array(slice, opts)!;
  }

  set_state_proof(value: StateProof): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 141;
    this.buffer.set(sourceBytes, offset);
  }

  get state_proof(): StateProof {
    return this.get_state_proof();
  }

  set state_proof(value: StateProof) {
    this.set_state_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_InitializeMintInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_InitializeMintInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = InitializeMintInstruction.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: InitializeMintInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: InitializeMintInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: InitializeMintInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for InitializeMintInstruction');
    return __tnBigIntToNumber(irResult, 'InitializeMintInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = InitializeMintInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: InitializeMintInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: InitializeMintInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: InitializeMintInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'InitializeMintInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'InitializeMintInstruction::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 2 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getUint16(c, true))); c += 2;
if (c + 1 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const s4 = c;
const av5 = v; const ao6 = c;
if (c + 32 > b.length) return null; c += 32;
void s4;
const s7 = c;
const av8 = v; const ao9 = c;
if (c + 32 > b.length) return null; c += 32;
void s7;
const s10 = c;
const av11 = v; const ao12 = c;
if (c + 32 > b.length) return null; c += 32;
void s10;
if (c + 1 > b.length) return null; const x13 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const s14 = c;
if (c + 1 > b.length) return null; const x15 = __tnU64(__tnToBigInt(v.getUint8(c))); c += 1;
const av16 = v; const ao17 = c;
if (c + 8 > b.length) return null; c += 8;
void s14;
if (c + 32 > b.length) return null; c += 32;
const s18 = c;
const s19 = c;
if (c + 8 > b.length) return null; const x20 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s21 = c;
const av22 = v; const ao23 = c;
if (c + 32 > b.length) return null; c += 32;
void s21;
void s19;
let t24: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x20, 62n), 3n)) as bigint | null) {
  case 0n: t24 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s25 = c;
const n26 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 31))))))))); if (n26 === null || n26 < 0n) return null;
if (BigInt(c) + n26 * 32n > BigInt(b.length)) return null; c += Number(n26 * 32n);
void s25;
return c; })(b.subarray(c)); break;
  case 1n: t24 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s27 = c;
const s28 = c;
const av29 = v; const ao30 = c;
if (c + 32 > b.length) return null; c += 32;
void s28;
const n31 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 31))))))))); if (n31 === null || n31 < 0n) return null;
if (BigInt(c) + n31 * 32n > BigInt(b.length)) return null; c += Number(n31 * 32n);
void s27;
return c; })(b.subarray(c)); break;
  case 2n: t24 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s32 = c;
const s33 = c;
const av34 = v; const ao35 = c;
if (c + 32 > b.length) return null; c += 32;
void s33;
const s36 = c;
const av37 = v; const ao38 = c;
if (c + 32 > b.length) return null; c += 32;
void s36;
const n39 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av22.getUint8(ao23 + 31))))))))); if (n39 === null || n39 < 0n) return null;
if (BigInt(c) + n39 * 32n > BigInt(b.length)) return null; c += Number(n39 * 32n);
void s32;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t24 === null || c + t24 > b.length) return null; c += t24;
void s18;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: InitializeMintInstruction.Params }): InitializeMintInstruction | null {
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
    const state = new InitializeMintInstruction(buffer, cached);
    return state;
  }


}

export namespace InitializeMintInstruction {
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

export class InitializeMintInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: InitializeMintInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: InitializeMintInstruction.Params | null = null;
  private __tnTail_state_proof: Uint8Array | null = null;
  private __tnTailParams_state_proof: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(141);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_mint_account_index(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_decimals(value: number): this {
    this.view.setUint8(2, value);
    this.__tnInvalidate();
    return this;
  }

  set_creator(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("creator expects 32 bytes");
    this.buffer.set(value, 3);
    this.__tnInvalidate();
    return this;
  }

  set_mint_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_authority expects 32 bytes");
    this.buffer.set(value, 35);
    this.__tnInvalidate();
    return this;
  }

  set_freeze_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("freeze_authority expects 32 bytes");
    this.buffer.set(value, 67);
    this.__tnInvalidate();
    return this;
  }

  set_has_freeze_authority(value: number): this {
    this.view.setUint8(99, value);
    this.__tnInvalidate();
    return this;
  }

  set_ticker(value: Uint8Array): this {
    if (value.length !== 9) throw new Error("ticker expects 9 bytes");
    this.buffer.set(value, 100);
    this.__tnInvalidate();
    return this;
  }

  set_seed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seed expects 32 bytes");
    this.buffer.set(value, 109);
    this.__tnInvalidate();
    return this;
  }

  set_state_proof(value: StateProof | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "InitializeMintInstructionBuilder::state_proof");
    const validation = __tnInvokeDynamicValidate("StateProof", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("InitializeMintInstructionBuilder: field 'state_proof' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "InitializeMintInstructionBuilder::state_proof") !== bytes.length) throw new Error("InitializeMintInstructionBuilder: field 'state_proof' validation did not consume the full buffer");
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
    const size = InitializeMintInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = InitializeMintInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("InitializeMintInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): InitializeMintInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = InitializeMintInstruction.from_array(buffer, { params });
    if (!view) throw new Error("InitializeMintInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): InitializeMintInstruction {
    return this.finish();
  }

  dynamicParams(): InitializeMintInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): InitializeMintInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = InitializeMintInstruction.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_hdr_type_slot"] === undefined) throw new Error("InitializeMintInstructionBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_hdr_type_slot"]; })(),
      proof_body_payload_size: (() => { const params = this.__tnTailParams_state_proof; if (!params || params["proof_body_payload_size"] === undefined) throw new Error("InitializeMintInstructionBuilder: field 'state_proof' must be written before computing params"); return params["proof_body_payload_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_state_proof_bytes = this.__tnTail_state_proof;
    if (!__tnLocal_state_proof_bytes) throw new Error("InitializeMintInstructionBuilder: field 'state_proof' must be written before build");
    target.set(__tnLocal_state_proof_bytes, cursor);
    cursor += __tnLocal_state_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: InitializeMintInstruction.Params): void {
    const result = InitializeMintInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ InitializeMintInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("InitializeMintInstruction", (params) => InitializeMintInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("InitializeMintInstruction", (buffer, params) => InitializeMintInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("InitializeMintInstruction", (buffer) => { const result = InitializeMintInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
