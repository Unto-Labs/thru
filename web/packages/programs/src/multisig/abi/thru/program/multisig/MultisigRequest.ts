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

/* ----- TYPE DEFINITION FOR MultisigRequest ----- */

const __tn_ir_MultisigRequest = {
  typeName: "MultisigRequest",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "request_data.request_data_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class MultisigRequest {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: MultisigRequest.Params;

  private constructor(private buffer: Uint8Array, params?: MultisigRequest.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = MultisigRequest.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("MultisigRequest: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: MultisigRequest.Params, fieldContext?: Record<string, number | bigint> }): MultisigRequest {
    if (!buffer || buffer.length === undefined) throw new Error("MultisigRequest.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = MultisigRequest.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("MultisigRequest.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new MultisigRequest(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): MultisigRequest.Params {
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
    throw new Error("MultisigRequest: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "MultisigRequest::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("MultisigRequest: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): MultisigRequestBuilder {
    return new MultisigRequestBuilder();
  }

  static fromBuilder(builder: MultisigRequestBuilder): MultisigRequest | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return MultisigRequest.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "request_data", method: "request_data", sizeField: "request_data_sz", paramKey: "request_data_sz", elementSize: 1 },
  ] as const);

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: MultisigRequest.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 39) {
      return null;
    }
    const __tnParam_request_data_request_data_sz = __tnToBigInt(view.getBigUint64(31, true));
    const __tnExtractedParams = MultisigRequest.Params.fromValues({
      request_data_request_data_sz: __tnParam_request_data_request_data_sz,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_kind(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_kind(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get kind(): number {
    return this.get_kind();
  }

  set kind(value: number) {
    this.set_kind(value);
  }

  get_status(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_status(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get status(): number {
    return this.get_status();
  }

  set status(value: number) {
    this.set_status(value);
  }

  get_reserved0(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_reserved0(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_member_cnt_snapshot(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_member_cnt_snapshot(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get member_cnt_snapshot(): number {
    return this.get_member_cnt_snapshot();
  }

  set member_cnt_snapshot(value: number) {
    this.set_member_cnt_snapshot(value);
  }

  get_required_approvals(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_required_approvals(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get required_approvals(): number {
    return this.get_required_approvals();
  }

  set required_approvals(value: number) {
    this.set_required_approvals(value);
  }

  get_request_id(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_request_id(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get request_id(): bigint {
    return this.get_request_id();
  }

  set request_id(value: bigint) {
    this.set_request_id(value);
  }

  get_config_epoch_snapshot(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_config_epoch_snapshot(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get config_epoch_snapshot(): bigint {
    return this.get_config_epoch_snapshot();
  }

  set config_epoch_snapshot(value: bigint) {
    this.set_config_epoch_snapshot(value);
  }

  get_approval_bitmap(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_approval_bitmap(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get approval_bitmap(): bigint {
    return this.get_approval_bitmap();
  }

  set approval_bitmap(value: bigint) {
    this.set_approval_bitmap(value);
  }

  get_request_data_sz(): bigint {
    const offset = 31;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_request_data_sz(value: bigint): void {
    const offset = 31;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get request_data_sz(): bigint {
    return this.get_request_data_sz();
  }

  set request_data_sz(value: bigint) {
    this.set_request_data_sz(value);
  }

  get_multisig_pubkey(): Pubkey {
    const offset = 39;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_multisig_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 39;
    this.buffer.set(sourceBytes, offset);
  }

  get multisig_pubkey(): Pubkey {
    return this.get_multisig_pubkey();
  }

  set multisig_pubkey(value: Pubkey) {
    this.set_multisig_pubkey(value);
  }

  get_proposer_pubkey(): Pubkey {
    const offset = 71;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_proposer_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 71;
    this.buffer.set(sourceBytes, offset);
  }

  get proposer_pubkey(): Pubkey {
    return this.get_proposer_pubkey();
  }

  set proposer_pubkey(value: Pubkey) {
    this.set_proposer_pubkey(value);
  }

  get_request_data_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("request_data_sz"));
  }

  get_request_data_at(index: number): number {
    const offset = 103;
    return this.view.getUint8(offset + index * 1);
  }

  get_request_data(): number[] {
    const len = this.get_request_data_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_request_data_at(i));
    }
    return result;
  }

  set_request_data_at(index: number, value: number): void {
    const offset = 103;
    this.view.setUint8((offset + index * 1), value);
  }

  set_request_data(value: number[]): void {
    const len = Math.min(this.get_request_data_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_request_data_at(i, value[i]);
    }
  }

  get request_data(): number[] {
    return this.get_request_data();
  }

  set request_data(value: number[]) {
    this.set_request_data(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MultisigRequest.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MultisigRequest, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(request_data_request_data_sz: number | bigint): bigint {
    const params = MultisigRequest.Params.fromValues({
      request_data_request_data_sz: request_data_request_data_sz,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: MultisigRequest.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["request_data.request_data_sz"] = params.request_data_request_data_sz;
    return record;
  }

  static footprintIrFromParams(params: MultisigRequest.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: MultisigRequest.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MultisigRequest');
    return __tnBigIntToNumber(irResult, 'MultisigRequest::footprintFromParams');
  }

  static footprintFromValues(input: { request_data_request_data_sz: number | bigint }): number {
    const params = MultisigRequest.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: MultisigRequest.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: MultisigRequest.Params }): { ok: boolean; code?: string; consumed?: number; params?: MultisigRequest.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MultisigRequest::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MultisigRequest::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: MultisigRequest.Params }): MultisigRequest | null {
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
    const state = new MultisigRequest(buffer, cached);
    return state;
  }


}

export namespace MultisigRequest {
  export type Params = {
    /** ABI path: request_data.request_data_sz */
    readonly request_data_request_data_sz: bigint;
  };

  export const ParamKeys = Object.freeze({
    request_data_request_data_sz: "request_data.request_data_sz",
  } as const);

  export const Params = {
    fromValues(input: { request_data_request_data_sz: number | bigint }): Params {
      return {
        request_data_request_data_sz: __tnToBigInt(input.request_data_request_data_sz),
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

  export function params(input: { request_data_request_data_sz: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class MultisigRequestBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: MultisigRequest.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: MultisigRequest.Params | null = null;
  private __tnFam_request_data: Uint8Array | null = null;
  private __tnFam_request_dataCount: number | null = null;
  private __tnFamWriter_request_data?: __TnFamWriterResult<MultisigRequestBuilder>;

  constructor() {
    this.buffer = new Uint8Array(103);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_kind(value: number): this {
    this.view.setUint8(0, value);
    this.__tnInvalidate();
    return this;
  }

  set_status(value: number): this {
    this.view.setUint8(1, value);
    this.__tnInvalidate();
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint8(2, value);
    this.__tnInvalidate();
    return this;
  }

  set_member_cnt_snapshot(value: number): this {
    this.view.setUint16(3, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_required_approvals(value: number): this {
    this.view.setUint16(5, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_request_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_config_epoch_snapshot(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_approval_bitmap(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_request_data_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(31, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_multisig_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("multisig_pubkey expects 32 bytes");
    this.buffer.set(value, 39);
    this.__tnInvalidate();
    return this;
  }

  set_proposer_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("proposer_pubkey expects 32 bytes");
    this.buffer.set(value, 71);
    this.__tnInvalidate();
    return this;
  }

  request_data(): __TnFamWriterResult<MultisigRequestBuilder> {
    if (!this.__tnFamWriter_request_data) {
      this.__tnFamWriter_request_data = __tnCreateFamWriter(this, "request_data", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_request_data = bytes;
        this.__tnFam_request_dataCount = elementCount;
        this.set_request_data_sz(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_request_data!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_request_dataCount !== null) this.set_request_data_sz(__tnToBigInt(this.__tnFam_request_dataCount));
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MultisigRequest.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MultisigRequest.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("MultisigRequestBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): MultisigRequest {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = MultisigRequest.from_array(buffer, { params });
    if (!view) throw new Error("MultisigRequestBuilder: failed to finalize view");
    return view;
  }

  finishView(): MultisigRequest {
    return this.finish();
  }

  dynamicParams(): MultisigRequest.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): MultisigRequest.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = MultisigRequest.Params.fromValues({
      request_data_request_data_sz: (() => { if (this.__tnFam_request_dataCount === null) throw new Error("MultisigRequestBuilder: field 'request_data' must be written before computing params"); return __tnToBigInt(this.__tnFam_request_dataCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_request_data_bytes = this.__tnFam_request_data;
    if (!__tnLocal_request_data_bytes) throw new Error("MultisigRequestBuilder: field 'request_data' must be written before build");
    target.set(__tnLocal_request_data_bytes, cursor);
    cursor += __tnLocal_request_data_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: MultisigRequest.Params): void {
    const result = MultisigRequest.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ MultisigRequest }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("MultisigRequest", (params) => MultisigRequest.__tnInvokeFootprint(params));
__tnRegisterValidate("MultisigRequest", (buffer, params) => MultisigRequest.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MultisigRequest", (buffer) => { const result = MultisigRequest.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
