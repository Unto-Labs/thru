/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

import type {
  __TnFamWriterResult,
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnCreateFamWriter,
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

/* ----- TYPE DEFINITION FOR AbiAccount ----- */

const __tn_ir_AbiAccount = {
  typeName: "AbiAccount",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 32n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "contents.content_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class AbiAccount {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: AbiAccount.Params;

  private constructor(private buffer: Uint8Array, params?: AbiAccount.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = AbiAccount.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("AbiAccount: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: AbiAccount.Params, fieldContext?: Record<string, number | bigint> }): AbiAccount {
    if (!buffer || buffer.length === undefined) throw new Error("AbiAccount.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = AbiAccount.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("AbiAccount.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new AbiAccount(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): AbiAccount.Params {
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
    throw new Error("AbiAccount: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "AbiAccount::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("AbiAccount: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): AbiAccountBuilder {
    return new AbiAccountBuilder();
  }

  static fromBuilder(builder: AbiAccountBuilder): AbiAccount | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return AbiAccount.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "contents", method: "contents", sizeField: "content_sz", paramKey: "content_sz", elementSize: 1 },
  ] as const);

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: AbiAccount.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 45) {
      return null;
    }
    const __tnParam_contents_content_sz = __tnToBigInt(view.getUint32(41, true));
    const __tnExtractedParams = AbiAccount.Params.fromValues({
      contents_content_sz: __tnParam_contents_content_sz,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_abi_meta_acc(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_abi_meta_acc(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get abi_meta_acc(): Pubkey {
    return this.get_abi_meta_acc();
  }

  set abi_meta_acc(value: Pubkey) {
    this.set_abi_meta_acc(value);
  }

  get_revision(): bigint {
    const offset = 32;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_revision(value: bigint): void {
    const offset = 32;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get revision(): bigint {
    return this.get_revision();
  }

  set revision(value: bigint) {
    this.set_revision(value);
  }

  get_state(): number {
    const offset = 40;
    return this.view.getUint8(offset);
  }

  set_state(value: number): void {
    const offset = 40;
    this.view.setUint8(offset, value);
  }

  get state(): number {
    return this.get_state();
  }

  set state(value: number) {
    this.set_state(value);
  }

  get_content_sz(): number {
    const offset = 41;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_content_sz(value: number): void {
    const offset = 41;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get content_sz(): number {
    return this.get_content_sz();
  }

  set content_sz(value: number) {
    this.set_content_sz(value);
  }

  get_contents_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("content_sz"));
  }

  get_contents_at(index: number): number {
    const offset = 45;
    return this.view.getUint8(offset + index * 1);
  }

  get_contents(): number[] {
    const len = this.get_contents_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_contents_at(i));
    }
    return result;
  }

  set_contents_at(index: number, value: number): void {
    const offset = 45;
    this.view.setUint8((offset + index * 1), value);
  }

  set_contents(value: number[]): void {
    const len = Math.min(this.get_contents_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_contents_at(i, value[i]);
    }
  }

  get contents(): number[] {
    return this.get_contents();
  }

  set contents(value: number[]) {
    this.set_contents(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AbiAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AbiAccount, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(contents_content_sz: number | bigint): bigint {
    const params = AbiAccount.Params.fromValues({
      contents_content_sz: contents_content_sz,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: AbiAccount.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["contents.content_sz"] = params.contents_content_sz;
    return record;
  }

  static footprintIrFromParams(params: AbiAccount.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: AbiAccount.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AbiAccount');
    return __tnBigIntToNumber(irResult, 'AbiAccount::footprintFromParams');
  }

  static footprintFromValues(input: { contents_content_sz: number | bigint }): number {
    const params = AbiAccount.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: AbiAccount.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: AbiAccount.Params }): { ok: boolean; code?: string; consumed?: number; params?: AbiAccount.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'AbiAccount::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'AbiAccount::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: AbiAccount.Params }): AbiAccount | null {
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
    const state = new AbiAccount(buffer, cached);
    return state;
  }


}

export namespace AbiAccount {
  export type Params = {
    /** ABI path: contents.content_sz */
    readonly contents_content_sz: bigint;
  };

  export const ParamKeys = Object.freeze({
    contents_content_sz: "contents.content_sz",
  } as const);

  export const Params = {
    fromValues(input: { contents_content_sz: number | bigint }): Params {
      return {
        contents_content_sz: __tnToBigInt(input.contents_content_sz),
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

  export function params(input: { contents_content_sz: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class AbiAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: AbiAccount.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: AbiAccount.Params | null = null;
  private __tnFam_contents: Uint8Array | null = null;
  private __tnFam_contentsCount: number | null = null;
  private __tnFamWriter_contents?: __TnFamWriterResult<AbiAccountBuilder>;

  constructor() {
    this.buffer = new Uint8Array(45);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_abi_meta_acc(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("abi_meta_acc expects 32 bytes");
    this.buffer.set(value, 0);
    this.__tnInvalidate();
    return this;
  }

  set_revision(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(32, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_state(value: number): this {
    this.view.setUint8(40, value);
    this.__tnInvalidate();
    return this;
  }

  set_content_sz(value: number): this {
    this.view.setUint32(41, value, true);
    this.__tnInvalidate();
    return this;
  }

  contents(): __TnFamWriterResult<AbiAccountBuilder> {
    if (!this.__tnFamWriter_contents) {
      this.__tnFamWriter_contents = __tnCreateFamWriter(this, "contents", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("AbiAccountBuilder: contents has more than 4294967295 elements");
        this.__tnFam_contents = bytes;
        this.__tnFam_contentsCount = elementCount;
        this.set_content_sz(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_contents!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_contentsCount !== null) this.set_content_sz(this.__tnFam_contentsCount);
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = AbiAccount.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = AbiAccount.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("AbiAccountBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): AbiAccount {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = AbiAccount.from_array(buffer, { params });
    if (!view) throw new Error("AbiAccountBuilder: failed to finalize view");
    return view;
  }

  finishView(): AbiAccount {
    return this.finish();
  }

  dynamicParams(): AbiAccount.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): AbiAccount.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = AbiAccount.Params.fromValues({
      contents_content_sz: (() => { if (this.__tnFam_contentsCount === null) throw new Error("AbiAccountBuilder: field 'contents' must be written before computing params"); return __tnToBigInt(this.__tnFam_contentsCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_contents_bytes = this.__tnFam_contents;
    if (!__tnLocal_contents_bytes) throw new Error("AbiAccountBuilder: field 'contents' must be written before build");
    target.set(__tnLocal_contents_bytes, cursor);
    cursor += __tnLocal_contents_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: AbiAccount.Params): void {
    const result = AbiAccount.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ AbiAccount }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("AbiAccount", (params) => AbiAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("AbiAccount", (buffer, params) => AbiAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AbiAccount", (buffer) => { const result = AbiAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
