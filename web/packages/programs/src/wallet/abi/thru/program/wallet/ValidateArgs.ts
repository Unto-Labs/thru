/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { InstructionData } from "../../common/primitives/types";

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
  __tnValidateIrTree,
} from "./types.runtime";
import {
  P256Point,
} from "./P256Point";

__tnRegisterFootprint("InstructionData", (params) => InstructionData.__tnInvokeFootprint(params));
__tnRegisterValidate("InstructionData", (buffer, params) => InstructionData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("InstructionData", (buffer) => { const result = InstructionData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR ValidateArgs ----- */

const __tn_ir_ValidateArgs = {
  typeName: "ValidateArgs",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "authenticator_data.authenticator_data_len" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "client_data.client_data_len" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "call", typeName: "InstructionData", args: [{ name: "data.data_size", source: "data.data_size" }] } } } }
} as const;

export class ValidateArgs {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: ValidateArgs.Params;

  private constructor(private buffer: Uint8Array, params?: ValidateArgs.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = ValidateArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("ValidateArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: ValidateArgs.Params, fieldContext?: Record<string, number | bigint> }): ValidateArgs {
    if (!buffer || buffer.length === undefined) throw new Error("ValidateArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = ValidateArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("ValidateArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new ValidateArgs(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): ValidateArgs.Params {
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
    throw new Error("ValidateArgs: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "ValidateArgs::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("ValidateArgs: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): ValidateArgsBuilder {
    return new ValidateArgsBuilder();
  }

  static fromBuilder(builder: ValidateArgsBuilder): ValidateArgs | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return ValidateArgs.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "authenticator_data", method: "authenticator_data", sizeField: "authenticator_data_len", paramKey: "authenticator_data_len", elementSize: 1 },
    { field: "client_data", method: "client_data", sizeField: "client_data_len", paramKey: "client_data_len", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnParamSeq_data_data_size: bigint | null = null;
    let __tnFieldValue_wallet_account_idx: number | null = null;
    let __tnFieldValue_auth_idx: number | null = null;
    let __tnFieldValue_authenticator_data_len: number | null = null;
    let __tnFieldValue_client_data_len: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_wallet_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_wallet_account_idx = __tnRead_wallet_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_auth_idx = view.getUint8(__tnCursorMutable);
    __tnFieldValue_auth_idx = __tnRead_auth_idx;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_authenticator_data_len = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_authenticator_data_len = __tnRead_authenticator_data_len;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_client_data_len = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_client_data_len = __tnRead_client_data_len;
    __tnCursorMutable += 2;
    if (__tnFieldValue_authenticator_data_len === null) return null;
    const __tnArrayCount_authenticator_data = __tnU64(__tnToBigInt(__tnFieldValue_authenticator_data_len as number | bigint));
    if (__tnArrayCount_authenticator_data === null) return null;
    const __tnArrayBytesBig_authenticator_data = __tnArrayCount_authenticator_data * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_authenticator_data > BigInt(__tnLength)) return null;
    const __tnArrayBytes_authenticator_data = Number(__tnArrayBytesBig_authenticator_data);
    if (__tnCursorMutable + __tnArrayBytes_authenticator_data > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_authenticator_data;
    if (__tnFieldValue_client_data_len === null) return null;
    const __tnArrayCount_client_data = __tnU64(__tnToBigInt(__tnFieldValue_client_data_len as number | bigint));
    if (__tnArrayCount_client_data === null) return null;
    const __tnArrayBytesBig_client_data = __tnArrayCount_client_data * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_client_data > BigInt(__tnLength)) return null;
    const __tnArrayBytes_client_data = Number(__tnArrayBytesBig_client_data);
    offsets["client_data"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_client_data > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_client_data;
    offsets["target_instruction"] = __tnCursorMutable;
    const __tnTyperefResult_target_instruction = __tnInvokeDynamicValidate("InstructionData", buffer.subarray(__tnCursorMutable));
    if (!__tnTyperefResult_target_instruction.ok || __tnTyperefResult_target_instruction.consumed === undefined) return null;
    const __tnTyperefParams_target_instruction = __tnTyperefResult_target_instruction.params ?? null;
    if (!__tnTyperefParams_target_instruction || __tnTyperefParams_target_instruction["data_data_size"] === undefined) return null;
    __tnParamSeq_data_data_size = __tnTyperefParams_target_instruction["data_data_size"];
    __tnCursorMutable += __tnBigIntToNumber(__tnTyperefResult_target_instruction.consumed, "ValidateArgs::target_instruction");
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_data_data_size === null) return null;
    params["data_data_size"] = __tnParamSeq_data_data_size as bigint;
    return { params, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: ValidateArgs.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 69) {
      return null;
    }
    const __tnParam_authenticator_data_authenticator_data_len = __tnToBigInt(view.getUint16(67, true));
    if (buffer.length < 71) {
      return null;
    }
    const __tnParam_client_data_client_data_len = __tnToBigInt(view.getUint16(69, true));
    const __tnLayout = ValidateArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_data_data_size = __tnSeqParams["data_data_size"];
    if (__tnParamSeq_data_data_size === undefined) return null;
    const __tnExtractedParams = ValidateArgs.Params.fromValues({
      authenticator_data_authenticator_data_len: __tnParam_authenticator_data_authenticator_data_len,
      client_data_client_data_len: __tnParam_client_data_client_data_len,
      data_data_size: __tnParamSeq_data_data_size as bigint,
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
      throw new Error("ValidateArgs: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = ValidateArgs.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("ValidateArgs: failed to compute dynamic offsets");
    }
    return layout.offsets;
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

  get_auth_idx(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_auth_idx(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get auth_idx(): number {
    return this.get_auth_idx();
  }

  set auth_idx(value: number) {
    this.set_auth_idx(value);
  }

  get_signature_r(): P256Point {
    const offset = 3;
    const slice = this.buffer.subarray(offset, offset + 32);
    return P256Point.from_array(slice)!;
  }

  set_signature_r(value: P256Point): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 3;
    this.buffer.set(sourceBytes, offset);
  }

  get signature_r(): P256Point {
    return this.get_signature_r();
  }

  set signature_r(value: P256Point) {
    this.set_signature_r(value);
  }

  get_signature_s(): P256Point {
    const offset = 35;
    const slice = this.buffer.subarray(offset, offset + 32);
    return P256Point.from_array(slice)!;
  }

  set_signature_s(value: P256Point): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 35;
    this.buffer.set(sourceBytes, offset);
  }

  get signature_s(): P256Point {
    return this.get_signature_s();
  }

  set signature_s(value: P256Point) {
    this.set_signature_s(value);
  }

  get_authenticator_data_len(): number {
    const offset = 67;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_authenticator_data_len(value: number): void {
    const offset = 67;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get authenticator_data_len(): number {
    return this.get_authenticator_data_len();
  }

  set authenticator_data_len(value: number) {
    this.set_authenticator_data_len(value);
  }

  get_client_data_len(): number {
    const offset = 69;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_client_data_len(value: number): void {
    const offset = 69;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get client_data_len(): number {
    return this.get_client_data_len();
  }

  set client_data_len(value: number) {
    this.set_client_data_len(value);
  }

  get_authenticator_data_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("authenticator_data_len"));
  }

  get_authenticator_data_at(index: number): number {
    const offset = 71;
    return this.view.getUint8(offset + index * 1);
  }

  get_authenticator_data(): number[] {
    const len = this.get_authenticator_data_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_authenticator_data_at(i));
    }
    return result;
  }

  set_authenticator_data_at(index: number, value: number): void {
    const offset = 71;
    this.view.setUint8((offset + index * 1), value);
  }

  set_authenticator_data(value: number[]): void {
    const len = Math.min(this.get_authenticator_data_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_authenticator_data_at(i, value[i]);
    }
  }

  get authenticator_data(): number[] {
    return this.get_authenticator_data();
  }

  set authenticator_data(value: number[]) {
    this.set_authenticator_data(value);
  }

  get_client_data_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("client_data_len"));
  }

  get_client_data_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("client_data");
    return this.view.getUint8(offset + index * 1);
  }

  get_client_data(): number[] {
    const len = this.get_client_data_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_client_data_at(i));
    }
    return result;
  }

  set_client_data_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("client_data");
    this.view.setUint8((offset + index * 1), value);
  }

  set_client_data(value: number[]): void {
    const len = Math.min(this.get_client_data_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_client_data_at(i, value[i]);
    }
  }

  get client_data(): number[] {
    return this.get_client_data();
  }

  set client_data(value: number[]) {
    this.set_client_data(value);
  }

  get_target_instruction(): InstructionData {
    const offset = this.__tnGetDynamicOffset("target_instruction");
    const tail = this.buffer.subarray(offset);
    const validation = InstructionData.validate(tail);
    if (!validation.ok || validation.consumed === undefined) {
      throw new Error("ValidateArgs: failed to read field 'target_instruction' (invalid nested payload)");
    }
    const length = validation.consumed;
    const slice = tail.subarray(0, length);
    const opts = validation.params ? { params: validation.params } : undefined;
    return InstructionData.from_array(slice, opts)!;
  }

  set_target_instruction(value: InstructionData): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = this.__tnGetDynamicOffset("target_instruction");
    this.buffer.set(sourceBytes, offset);
  }

  get target_instruction(): InstructionData {
    return this.get_target_instruction();
  }

  set target_instruction(value: InstructionData) {
    this.set_target_instruction(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ValidateArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ValidateArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(authenticator_data_authenticator_data_len: number | bigint, client_data_client_data_len: number | bigint, data_data_size: number | bigint): bigint {
    const params = ValidateArgs.Params.fromValues({
      authenticator_data_authenticator_data_len: authenticator_data_authenticator_data_len,
      client_data_client_data_len: client_data_client_data_len,
      data_data_size: data_data_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: ValidateArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["authenticator_data.authenticator_data_len"] = params.authenticator_data_authenticator_data_len;
    record["client_data.client_data_len"] = params.client_data_client_data_len;
    record["data.data_size"] = params.data_data_size;
    return record;
  }

  static footprintIrFromParams(params: ValidateArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: ValidateArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ValidateArgs');
    return __tnBigIntToNumber(irResult, 'ValidateArgs::footprintFromParams');
  }

  static footprintFromValues(input: { authenticator_data_authenticator_data_len: number | bigint, client_data_client_data_len: number | bigint, data_data_size: number | bigint }): number {
    const params = ValidateArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: ValidateArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: ValidateArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: ValidateArgs.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ValidateArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ValidateArgs::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: ValidateArgs.Params }): ValidateArgs | null {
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
    const state = new ValidateArgs(buffer, cached);
    return state;
  }


}

export namespace ValidateArgs {
  export type Params = {
    /** ABI path: authenticator_data.authenticator_data_len */
    readonly authenticator_data_authenticator_data_len: bigint;
    /** ABI path: client_data.client_data_len */
    readonly client_data_client_data_len: bigint;
    /** ABI path: data.data_size */
    readonly data_data_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    authenticator_data_authenticator_data_len: "authenticator_data.authenticator_data_len",
    client_data_client_data_len: "client_data.client_data_len",
    data_data_size: "data.data_size",
  } as const);

  export const Params = {
    fromValues(input: { authenticator_data_authenticator_data_len: number | bigint, client_data_client_data_len: number | bigint, data_data_size: number | bigint }): Params {
      return {
        authenticator_data_authenticator_data_len: __tnToBigInt(input.authenticator_data_authenticator_data_len),
        client_data_client_data_len: __tnToBigInt(input.client_data_client_data_len),
        data_data_size: __tnToBigInt(input.data_data_size),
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

  export function params(input: { authenticator_data_authenticator_data_len: number | bigint, client_data_client_data_len: number | bigint, data_data_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class ValidateArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: ValidateArgs.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: ValidateArgs.Params | null = null;
  private __tnFam_authenticator_data: Uint8Array | null = null;
  private __tnFam_authenticator_dataCount: number | null = null;
  private __tnFamWriter_authenticator_data?: __TnFamWriterResult<ValidateArgsBuilder>;
  private __tnFam_client_data: Uint8Array | null = null;
  private __tnFam_client_dataCount: number | null = null;
  private __tnFamWriter_client_data?: __TnFamWriterResult<ValidateArgsBuilder>;
  private __tnTail_target_instruction: Uint8Array | null = null;
  private __tnTailParams_target_instruction: Record<string, bigint> | null = null;

  constructor() {
    this.buffer = new Uint8Array(71);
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

  set_auth_idx(value: number): this {
    this.view.setUint8(2, value);
    this.__tnInvalidate();
    return this;
  }

  set_signature_r(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("signature_r expects 32 bytes");
    this.buffer.set(value, 3);
    this.__tnInvalidate();
    return this;
  }

  set_signature_s(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("signature_s expects 32 bytes");
    this.buffer.set(value, 35);
    this.__tnInvalidate();
    return this;
  }

  set_authenticator_data_len(value: number): this {
    this.view.setUint16(67, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_client_data_len(value: number): this {
    this.view.setUint16(69, value, true);
    this.__tnInvalidate();
    return this;
  }

  authenticator_data(): __TnFamWriterResult<ValidateArgsBuilder> {
    if (!this.__tnFamWriter_authenticator_data) {
      this.__tnFamWriter_authenticator_data = __tnCreateFamWriter(this, "authenticator_data", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 65535) throw new Error("ValidateArgsBuilder: authenticator_data has more than 65535 elements");
        this.__tnFam_authenticator_data = bytes;
        this.__tnFam_authenticator_dataCount = elementCount;
        this.set_authenticator_data_len(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_authenticator_data!;
  }

  client_data(): __TnFamWriterResult<ValidateArgsBuilder> {
    if (!this.__tnFamWriter_client_data) {
      this.__tnFamWriter_client_data = __tnCreateFamWriter(this, "client_data", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 65535) throw new Error("ValidateArgsBuilder: client_data has more than 65535 elements");
        this.__tnFam_client_data = bytes;
        this.__tnFam_client_dataCount = elementCount;
        this.set_client_data_len(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_client_data!;
  }

  set_target_instruction(value: InstructionData | __TnStructFieldInput): this {
    const bytes = __tnResolveStructFieldInput(value as __TnStructFieldInput, "ValidateArgsBuilder::target_instruction");
    const validation = __tnInvokeDynamicValidate("InstructionData", bytes);
    if (!validation.ok || validation.consumed === undefined) throw new Error("ValidateArgsBuilder: field 'target_instruction' failed validation");
    if (__tnBigIntToNumber(validation.consumed, "ValidateArgsBuilder::target_instruction") !== bytes.length) throw new Error("ValidateArgsBuilder: field 'target_instruction' validation did not consume the full buffer");
    this.__tnTail_target_instruction = bytes;
    this.__tnTailParams_target_instruction = validation.params ?? null;
    this.__tnInvalidate();
    return this;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_authenticator_dataCount !== null) this.set_authenticator_data_len(this.__tnFam_authenticator_dataCount);
    if (this.__tnFam_client_dataCount !== null) this.set_client_data_len(this.__tnFam_client_dataCount);
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = ValidateArgs.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = ValidateArgs.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("ValidateArgsBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): ValidateArgs {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = ValidateArgs.from_array(buffer, { params });
    if (!view) throw new Error("ValidateArgsBuilder: failed to finalize view");
    return view;
  }

  finishView(): ValidateArgs {
    return this.finish();
  }

  dynamicParams(): ValidateArgs.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): ValidateArgs.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = ValidateArgs.Params.fromValues({
      authenticator_data_authenticator_data_len: (() => { if (this.__tnFam_authenticator_dataCount === null) throw new Error("ValidateArgsBuilder: field 'authenticator_data' must be written before computing params"); return __tnToBigInt(this.__tnFam_authenticator_dataCount); })(),
      client_data_client_data_len: (() => { if (this.__tnFam_client_dataCount === null) throw new Error("ValidateArgsBuilder: field 'client_data' must be written before computing params"); return __tnToBigInt(this.__tnFam_client_dataCount); })(),
      data_data_size: (() => { const params = this.__tnTailParams_target_instruction; if (!params || params["data_data_size"] === undefined) throw new Error("ValidateArgsBuilder: field 'target_instruction' must be written before computing params"); return params["data_data_size"]; })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_authenticator_data_bytes = this.__tnFam_authenticator_data;
    if (!__tnLocal_authenticator_data_bytes) throw new Error("ValidateArgsBuilder: field 'authenticator_data' must be written before build");
    target.set(__tnLocal_authenticator_data_bytes, cursor);
    cursor += __tnLocal_authenticator_data_bytes.length;
    const __tnLocal_client_data_bytes = this.__tnFam_client_data;
    if (!__tnLocal_client_data_bytes) throw new Error("ValidateArgsBuilder: field 'client_data' must be written before build");
    target.set(__tnLocal_client_data_bytes, cursor);
    cursor += __tnLocal_client_data_bytes.length;
    const __tnLocal_target_instruction_bytes = this.__tnTail_target_instruction;
    if (!__tnLocal_target_instruction_bytes) throw new Error("ValidateArgsBuilder: field 'target_instruction' must be written before build");
    target.set(__tnLocal_target_instruction_bytes, cursor);
    cursor += __tnLocal_target_instruction_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: ValidateArgs.Params): void {
    const result = ValidateArgs.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ ValidateArgs }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("ValidateArgs", (params) => ValidateArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("ValidateArgs", (buffer, params) => ValidateArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ValidateArgs", (buffer) => { const result = ValidateArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
