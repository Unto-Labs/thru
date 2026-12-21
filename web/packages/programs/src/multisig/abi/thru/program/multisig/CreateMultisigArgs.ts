/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

import type {
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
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

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CreateMultisigArgs ----- */

const __tn_ir_CreateMultisigArgs = {
  typeName: "CreateMultisigArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "members.member_cnt" }, right: { op: "const", value: 32n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof.proof_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class CreateMultisigArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: CreateMultisigArgs.Params;

  private constructor(private buffer: Uint8Array, params?: CreateMultisigArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreateMultisigArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreateMultisigArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreateMultisigArgs.Params, fieldContext?: Record<string, number | bigint> }): CreateMultisigArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreateMultisigArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreateMultisigArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreateMultisigArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreateMultisigArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): CreateMultisigArgs.Params {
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
    throw new Error("CreateMultisigArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "CreateMultisigArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("CreateMultisigArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "proof", method: "proof", sizeField: "proof_sz", paramKey: "proof_sz", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_multisig_account_idx: number | null = null;
    let __tnFieldValue_creator_account_idx: number | null = null;
    let __tnFieldValue_member_cnt: number | null = null;
    let __tnFieldValue_threshold_m: number | null = null;
    let __tnFieldValue_proof_sz: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_multisig_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_multisig_account_idx = __tnRead_multisig_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_creator_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_creator_account_idx = __tnRead_creator_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_member_cnt = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_member_cnt = __tnRead_member_cnt;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_threshold_m = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_threshold_m = __tnRead_threshold_m;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_proof_sz = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_proof_sz = __tnRead_proof_sz;
    __tnCursorMutable += 8;
    if (__tnFieldValue_member_cnt === null) return null;
    const __tnArrayCount_members = __tnU64(__tnToBigInt(__tnFieldValue_member_cnt as number | bigint));
    if (__tnArrayCount_members === null) return null;
    const __tnArrayBytesBig_members = __tnArrayCount_members * BigInt(32);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_members > BigInt(__tnLength)) return null;
    const __tnArrayBytes_members = Number(__tnArrayBytesBig_members);
    if (__tnCursorMutable + __tnArrayBytes_members > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_members;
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

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreateMultisigArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 6) {
      return null;
    }
    const __tnParam_members_member_cnt = __tnToBigInt(view.getUint16(4, true));
    if (buffer.length < 48) {
      return null;
    }
    const __tnParam_proof_proof_sz = __tnToBigInt(view.getBigUint64(40, true));
    const __tnExtractedParams = CreateMultisigArgs.Params.fromValues({
      members_member_cnt: __tnParam_members_member_cnt,
      proof_proof_sz: __tnParam_proof_proof_sz,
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
      throw new Error("CreateMultisigArgs: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = CreateMultisigArgs.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("CreateMultisigArgs: failed to compute dynamic offsets");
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

  get_creator_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_creator_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get creator_account_idx(): number {
    return this.get_creator_account_idx();
  }

  set creator_account_idx(value: number) {
    this.set_creator_account_idx(value);
  }

  get_member_cnt(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_member_cnt(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get member_cnt(): number {
    return this.get_member_cnt();
  }

  set member_cnt(value: number) {
    this.set_member_cnt(value);
  }

  get_threshold_m(): number {
    const offset = 6;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_threshold_m(value: number): void {
    const offset = 6;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get threshold_m(): number {
    return this.get_threshold_m();
  }

  set threshold_m(value: number) {
    this.set_threshold_m(value);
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

  get_proof_sz(): bigint {
    const offset = 40;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_sz(value: bigint): void {
    const offset = 40;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_sz(): bigint {
    return this.get_proof_sz();
  }

  set proof_sz(value: bigint) {
    this.set_proof_sz(value);
  }

  get_members_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("member_cnt"));
  }

  get_members_at(index: number): Pubkey {
    const offset = 48;
    const slice = this.buffer.subarray((offset + index * 32), (offset + (index + 1) * 32));
    return Pubkey.from_array(slice)!;
  }

  get_members(): Pubkey[] {
    const len = this.get_members_length();
    const result: Pubkey[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_members_at(i));
    }
    return result;
  }

  set_members_at(index: number, value: Pubkey): void {
    const offset = 48;
    const slice = this.buffer.subarray(offset + index * 32, offset + (index + 1) * 32);
    slice.set(value['buffer']);
  }

  set_members(value: Pubkey[]): void {
    const len = Math.min(this.get_members_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_members_at(i, value[i]);
    }
  }

  get members(): Pubkey[] {
    return this.get_members();
  }

  set members(value: Pubkey[]) {
    this.set_members(value);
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
    return __tnEvalFootprint(__tn_ir_CreateMultisigArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateMultisigArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(members_member_cnt: number | bigint, proof_proof_sz: number | bigint): bigint {
    const params = CreateMultisigArgs.Params.fromValues({
      members_member_cnt: members_member_cnt,
      proof_proof_sz: proof_proof_sz,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreateMultisigArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["members.member_cnt"] = params.members_member_cnt;
    record["proof.proof_sz"] = params.proof_proof_sz;
    return record;
  }

  static footprintIrFromParams(params: CreateMultisigArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreateMultisigArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateMultisigArgs');
    return __tnBigIntToNumber(irResult, 'CreateMultisigArgs::footprintFromParams');
  }

  static footprintFromValues(input: { members_member_cnt: number | bigint, proof_proof_sz: number | bigint }): number {
    const params = CreateMultisigArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreateMultisigArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreateMultisigArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreateMultisigArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateMultisigArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateMultisigArgs::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreateMultisigArgs.Params }): CreateMultisigArgs | null {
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
    const state = new CreateMultisigArgs(buffer, cached);
    return state;
  }


}

export namespace CreateMultisigArgs {
  export type Params = {
    /** ABI path: members.member_cnt */
    readonly members_member_cnt: bigint;
    /** ABI path: proof.proof_sz */
    readonly proof_proof_sz: bigint;
  };

  export const ParamKeys = Object.freeze({
    members_member_cnt: "members.member_cnt",
    proof_proof_sz: "proof.proof_sz",
  } as const);

  export const Params = {
    fromValues(input: { members_member_cnt: number | bigint, proof_proof_sz: number | bigint }): Params {
      return {
        members_member_cnt: __tnToBigInt(input.members_member_cnt),
        proof_proof_sz: __tnToBigInt(input.proof_proof_sz),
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

  export function params(input: { members_member_cnt: number | bigint, proof_proof_sz: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("CreateMultisigArgs", (params) => CreateMultisigArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateMultisigArgs", (buffer, params) => CreateMultisigArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateMultisigArgs", (buffer) => { const result = CreateMultisigArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
