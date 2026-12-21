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

/* ----- TYPE DEFINITION FOR InvokeRequest ----- */

const __tn_ir_InvokeRequest = {
  typeName: "InvokeRequest",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 2, node: { op: "mul", left: { op: "field", param: "ref_account_idxs.ref_account_cnt" }, right: { op: "const", value: 2n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "ref_account_pubkeys.ref_account_cnt" }, right: { op: "const", value: 32n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "instr_data.instr_data_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class InvokeRequest {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: InvokeRequest.Params;

  private constructor(private buffer: Uint8Array, params?: InvokeRequest.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = InvokeRequest.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("InvokeRequest: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: InvokeRequest.Params, fieldContext?: Record<string, number | bigint> }): InvokeRequest {
    if (!buffer || buffer.length === undefined) throw new Error("InvokeRequest.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = InvokeRequest.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("InvokeRequest.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new InvokeRequest(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): InvokeRequest.Params {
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
    throw new Error("InvokeRequest: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "InvokeRequest::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("InvokeRequest: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "ref_account_idxs", method: "ref_account_idxs", sizeField: "ref_account_cnt", paramKey: "ref_account_cnt", elementSize: 2 },
    { field: "instr_data", method: "instr_data", sizeField: "instr_data_sz", paramKey: "instr_data_sz", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_target_program_idx: number | null = null;
    let __tnFieldValue_ref_account_cnt: number | null = null;
    let __tnFieldValue_instr_data_sz: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_target_program_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_target_program_idx = __tnRead_target_program_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_ref_account_cnt = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_ref_account_cnt = __tnRead_ref_account_cnt;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_instr_data_sz = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_instr_data_sz = __tnRead_instr_data_sz;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnFieldValue_ref_account_cnt === null) return null;
    const __tnArrayCount_ref_account_idxs = __tnU64(__tnToBigInt(__tnFieldValue_ref_account_cnt as number | bigint));
    if (__tnArrayCount_ref_account_idxs === null) return null;
    const __tnArrayBytesBig_ref_account_idxs = __tnArrayCount_ref_account_idxs * BigInt(2);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_ref_account_idxs > BigInt(__tnLength)) return null;
    const __tnArrayBytes_ref_account_idxs = Number(__tnArrayBytesBig_ref_account_idxs);
    if (__tnCursorMutable + __tnArrayBytes_ref_account_idxs > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_ref_account_idxs;
    if (__tnFieldValue_ref_account_cnt === null) return null;
    const __tnArrayCount_ref_account_pubkeys = __tnU64(__tnToBigInt(__tnFieldValue_ref_account_cnt as number | bigint));
    if (__tnArrayCount_ref_account_pubkeys === null) return null;
    const __tnArrayBytesBig_ref_account_pubkeys = __tnArrayCount_ref_account_pubkeys * BigInt(32);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_ref_account_pubkeys > BigInt(__tnLength)) return null;
    const __tnArrayBytes_ref_account_pubkeys = Number(__tnArrayBytesBig_ref_account_pubkeys);
    offsets["ref_account_pubkeys"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_ref_account_pubkeys > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_ref_account_pubkeys;
    if (__tnFieldValue_instr_data_sz === null) return null;
    const __tnArrayCount_instr_data = __tnU64(__tnToBigInt(__tnFieldValue_instr_data_sz as number | bigint));
    if (__tnArrayCount_instr_data === null) return null;
    const __tnArrayBytesBig_instr_data = __tnArrayCount_instr_data * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_instr_data > BigInt(__tnLength)) return null;
    const __tnArrayBytes_instr_data = Number(__tnArrayBytesBig_instr_data);
    offsets["instr_data"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_instr_data > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_instr_data;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: InvokeRequest.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 12) {
      return null;
    }
    const __tnParam_instr_data_instr_data_sz = __tnToBigInt(view.getBigUint64(4, true));
    if (buffer.length < 4) {
      return null;
    }
    const __tnParam_ref_account_idxs_ref_account_cnt = __tnToBigInt(view.getUint16(2, true));
    if (buffer.length < 4) {
      return null;
    }
    const __tnParam_ref_account_pubkeys_ref_account_cnt = __tnToBigInt(view.getUint16(2, true));
    const __tnExtractedParams = InvokeRequest.Params.fromValues({
      instr_data_instr_data_sz: __tnParam_instr_data_instr_data_sz,
      ref_account_idxs_ref_account_cnt: __tnParam_ref_account_idxs_ref_account_cnt,
      ref_account_pubkeys_ref_account_cnt: __tnParam_ref_account_pubkeys_ref_account_cnt,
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
      throw new Error("InvokeRequest: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = InvokeRequest.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("InvokeRequest: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_target_program_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_target_program_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get target_program_idx(): number {
    return this.get_target_program_idx();
  }

  set target_program_idx(value: number) {
    this.set_target_program_idx(value);
  }

  get_ref_account_cnt(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_ref_account_cnt(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get ref_account_cnt(): number {
    return this.get_ref_account_cnt();
  }

  set ref_account_cnt(value: number) {
    this.set_ref_account_cnt(value);
  }

  get_instr_data_sz(): bigint {
    const offset = 4;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_instr_data_sz(value: bigint): void {
    const offset = 4;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get instr_data_sz(): bigint {
    return this.get_instr_data_sz();
  }

  set instr_data_sz(value: bigint) {
    this.set_instr_data_sz(value);
  }

  get_target_program_pubkey(): Pubkey {
    const offset = 12;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_target_program_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 12;
    this.buffer.set(sourceBytes, offset);
  }

  get target_program_pubkey(): Pubkey {
    return this.get_target_program_pubkey();
  }

  set target_program_pubkey(value: Pubkey) {
    this.set_target_program_pubkey(value);
  }

  get_ref_account_idxs_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("ref_account_cnt"));
  }

  get_ref_account_idxs_at(index: number): number {
    const offset = 44;
    return this.view.getUint16(offset + index * 2, true);
  }

  get_ref_account_idxs(): number[] {
    const len = this.get_ref_account_idxs_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_ref_account_idxs_at(i));
    }
    return result;
  }

  set_ref_account_idxs_at(index: number, value: number): void {
    const offset = 44;
    this.view.setUint16((offset + index * 2), value, true);
  }

  set_ref_account_idxs(value: number[]): void {
    const len = Math.min(this.get_ref_account_idxs_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_ref_account_idxs_at(i, value[i]);
    }
  }

  get ref_account_idxs(): number[] {
    return this.get_ref_account_idxs();
  }

  set ref_account_idxs(value: number[]) {
    this.set_ref_account_idxs(value);
  }

  get_ref_account_pubkeys_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("ref_account_cnt"));
  }

  get_ref_account_pubkeys_at(index: number): Pubkey {
    const offset = this.__tnGetDynamicOffset("ref_account_pubkeys");
    const slice = this.buffer.subarray((offset + index * 32), (offset + (index + 1) * 32));
    return Pubkey.from_array(slice)!;
  }

  get_ref_account_pubkeys(): Pubkey[] {
    const len = this.get_ref_account_pubkeys_length();
    const result: Pubkey[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_ref_account_pubkeys_at(i));
    }
    return result;
  }

  set_ref_account_pubkeys_at(index: number, value: Pubkey): void {
    const offset = this.__tnGetDynamicOffset("ref_account_pubkeys");
    const slice = this.buffer.subarray(offset + index * 32, offset + (index + 1) * 32);
    slice.set(value['buffer']);
  }

  set_ref_account_pubkeys(value: Pubkey[]): void {
    const len = Math.min(this.get_ref_account_pubkeys_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_ref_account_pubkeys_at(i, value[i]);
    }
  }

  get ref_account_pubkeys(): Pubkey[] {
    return this.get_ref_account_pubkeys();
  }

  set ref_account_pubkeys(value: Pubkey[]) {
    this.set_ref_account_pubkeys(value);
  }

  get_instr_data_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("instr_data_sz"));
  }

  get_instr_data_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("instr_data");
    return this.view.getUint8(offset + index * 1);
  }

  get_instr_data(): number[] {
    const len = this.get_instr_data_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_instr_data_at(i));
    }
    return result;
  }

  set_instr_data_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("instr_data");
    this.view.setUint8((offset + index * 1), value);
  }

  set_instr_data(value: number[]): void {
    const len = Math.min(this.get_instr_data_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_instr_data_at(i, value[i]);
    }
  }

  get instr_data(): number[] {
    return this.get_instr_data();
  }

  set instr_data(value: number[]) {
    this.set_instr_data(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_InvokeRequest.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_InvokeRequest, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(instr_data_instr_data_sz: number | bigint, ref_account_idxs_ref_account_cnt: number | bigint, ref_account_pubkeys_ref_account_cnt: number | bigint): bigint {
    const params = InvokeRequest.Params.fromValues({
      instr_data_instr_data_sz: instr_data_instr_data_sz,
      ref_account_idxs_ref_account_cnt: ref_account_idxs_ref_account_cnt,
      ref_account_pubkeys_ref_account_cnt: ref_account_pubkeys_ref_account_cnt,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: InvokeRequest.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["instr_data.instr_data_sz"] = params.instr_data_instr_data_sz;
    record["ref_account_idxs.ref_account_cnt"] = params.ref_account_idxs_ref_account_cnt;
    record["ref_account_pubkeys.ref_account_cnt"] = params.ref_account_pubkeys_ref_account_cnt;
    return record;
  }

  static footprintIrFromParams(params: InvokeRequest.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: InvokeRequest.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for InvokeRequest');
    return __tnBigIntToNumber(irResult, 'InvokeRequest::footprintFromParams');
  }

  static footprintFromValues(input: { instr_data_instr_data_sz: number | bigint, ref_account_idxs_ref_account_cnt: number | bigint, ref_account_pubkeys_ref_account_cnt: number | bigint }): number {
    const params = InvokeRequest.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: InvokeRequest.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: InvokeRequest.Params }): { ok: boolean; code?: string; consumed?: number; params?: InvokeRequest.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'InvokeRequest::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'InvokeRequest::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: InvokeRequest.Params }): InvokeRequest | null {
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
    const state = new InvokeRequest(buffer, cached);
    return state;
  }


}

export namespace InvokeRequest {
  export type Params = {
    /** ABI path: instr_data.instr_data_sz */
    readonly instr_data_instr_data_sz: bigint;
    /** ABI path: ref_account_idxs.ref_account_cnt */
    readonly ref_account_idxs_ref_account_cnt: bigint;
    /** ABI path: ref_account_pubkeys.ref_account_cnt */
    readonly ref_account_pubkeys_ref_account_cnt: bigint;
  };

  export const ParamKeys = Object.freeze({
    instr_data_instr_data_sz: "instr_data.instr_data_sz",
    ref_account_idxs_ref_account_cnt: "ref_account_idxs.ref_account_cnt",
    ref_account_pubkeys_ref_account_cnt: "ref_account_pubkeys.ref_account_cnt",
  } as const);

  export const Params = {
    fromValues(input: { instr_data_instr_data_sz: number | bigint, ref_account_idxs_ref_account_cnt: number | bigint, ref_account_pubkeys_ref_account_cnt: number | bigint }): Params {
      return {
        instr_data_instr_data_sz: __tnToBigInt(input.instr_data_instr_data_sz),
        ref_account_idxs_ref_account_cnt: __tnToBigInt(input.ref_account_idxs_ref_account_cnt),
        ref_account_pubkeys_ref_account_cnt: __tnToBigInt(input.ref_account_pubkeys_ref_account_cnt),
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

  export function params(input: { instr_data_instr_data_sz: number | bigint, ref_account_idxs_ref_account_cnt: number | bigint, ref_account_pubkeys_ref_account_cnt: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("InvokeRequest", (params) => InvokeRequest.__tnInvokeFootprint(params));
__tnRegisterValidate("InvokeRequest", (buffer, params) => InvokeRequest.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("InvokeRequest", (buffer) => { const result = InvokeRequest.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
