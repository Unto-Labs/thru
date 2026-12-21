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

/* ----- TYPE DEFINITION FOR MarkInitInstruction ----- */

const __tn_ir_MarkInitInstruction = {
  typeName: "MarkInitInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof.proof_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class MarkInitInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: MarkInitInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: MarkInitInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = MarkInitInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("MarkInitInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: MarkInitInstruction.Params, fieldContext?: Record<string, number | bigint> }): MarkInitInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarkInitInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = MarkInitInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("MarkInitInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new MarkInitInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): MarkInitInstruction.Params {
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
    throw new Error("MarkInitInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "MarkInitInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("MarkInitInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): MarkInitInstructionBuilder {
    return new MarkInitInstructionBuilder();
  }

  static fromBuilder(builder: MarkInitInstructionBuilder): MarkInitInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return MarkInitInstruction.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "proof", method: "proof", sizeField: "proof_sz", paramKey: "proof_sz", elementSize: 1 },
  ] as const);

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: MarkInitInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 15) {
      return null;
    }
    const __tnParam_proof_proof_sz = __tnToBigInt(view.getUint32(11, true));
    const __tnExtractedParams = MarkInitInstruction.Params.fromValues({
      proof_proof_sz: __tnParam_proof_proof_sz,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_market_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
  }

  get_mark_source(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_mark_source(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get mark_source(): number {
    return this.get_mark_source();
  }

  set mark_source(value: number) {
    this.set_mark_source(value);
  }

  get_flags(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_flags(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get flags(): number {
    return this.get_flags();
  }

  set flags(value: number) {
    this.set_flags(value);
  }

  get_mark_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_mark_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get mark_account_idx(): number {
    return this.get_mark_account_idx();
  }

  set mark_account_idx(value: number) {
    this.set_mark_account_idx(value);
  }

  get_move_cap_bps(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_move_cap_bps(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get move_cap_bps(): number {
    return this.get_move_cap_bps();
  }

  set move_cap_bps(value: number) {
    this.set_move_cap_bps(value);
  }

  get_basis_cap_bps(): number {
    const offset = 7;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_basis_cap_bps(value: number): void {
    const offset = 7;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get basis_cap_bps(): number {
    return this.get_basis_cap_bps();
  }

  set basis_cap_bps(value: number) {
    this.set_basis_cap_bps(value);
  }

  get_basis_rate_bps(): number {
    const offset = 9;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_basis_rate_bps(value: number): void {
    const offset = 9;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get basis_rate_bps(): number {
    return this.get_basis_rate_bps();
  }

  set basis_rate_bps(value: number) {
    this.set_basis_rate_bps(value);
  }

  get_proof_sz(): number {
    const offset = 11;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_proof_sz(value: number): void {
    const offset = 11;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get proof_sz(): number {
    return this.get_proof_sz();
  }

  set proof_sz(value: number) {
    this.set_proof_sz(value);
  }

  get_max_mark_age_ns(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_mark_age_ns(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_mark_age_ns(): bigint {
    return this.get_max_mark_age_ns();
  }

  set max_mark_age_ns(value: bigint) {
    this.set_max_mark_age_ns(value);
  }

  get_ema_window_ns(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_ema_window_ns(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get ema_window_ns(): bigint {
    return this.get_ema_window_ns();
  }

  set ema_window_ns(value: bigint) {
    this.set_ema_window_ns(value);
  }

  get_impact_notional(): bigint {
    const offset = 31;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_impact_notional(value: bigint): void {
    const offset = 31;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get impact_notional(): bigint {
    return this.get_impact_notional();
  }

  set impact_notional(value: bigint) {
    this.set_impact_notional(value);
  }

  get_band_min(): bigint {
    const offset = 39;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_band_min(value: bigint): void {
    const offset = 39;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get band_min(): bigint {
    return this.get_band_min();
  }

  set band_min(value: bigint) {
    this.set_band_min(value);
  }

  get_band_max(): bigint {
    const offset = 47;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_band_max(value: bigint): void {
    const offset = 47;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get band_max(): bigint {
    return this.get_band_max();
  }

  set band_max(value: bigint) {
    this.set_band_max(value);
  }

  get_initial_mark(): bigint {
    const offset = 55;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_initial_mark(value: bigint): void {
    const offset = 55;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get initial_mark(): bigint {
    return this.get_initial_mark();
  }

  set initial_mark(value: bigint) {
    this.set_initial_mark(value);
  }

  get_min_notice_ns(): bigint {
    const offset = 63;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_min_notice_ns(value: bigint): void {
    const offset = 63;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get min_notice_ns(): bigint {
    return this.get_min_notice_ns();
  }

  set min_notice_ns(value: bigint) {
    this.set_min_notice_ns(value);
  }

  get_blend_window_ns(): bigint {
    const offset = 71;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_blend_window_ns(value: bigint): void {
    const offset = 71;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get blend_window_ns(): bigint {
    return this.get_blend_window_ns();
  }

  set blend_window_ns(value: bigint) {
    this.set_blend_window_ns(value);
  }

  get_stable_ns(): bigint {
    const offset = 79;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_stable_ns(value: bigint): void {
    const offset = 79;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get stable_ns(): bigint {
    return this.get_stable_ns();
  }

  set stable_ns(value: bigint) {
    this.set_stable_ns(value);
  }

  get_guard_ns(): bigint {
    const offset = 87;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_guard_ns(value: bigint): void {
    const offset = 87;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get guard_ns(): bigint {
    return this.get_guard_ns();
  }

  set guard_ns(value: bigint) {
    this.set_guard_ns(value);
  }

  get_settle_at_ns(): bigint {
    const offset = 95;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_at_ns(value: bigint): void {
    const offset = 95;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_at_ns(): bigint {
    return this.get_settle_at_ns();
  }

  set settle_at_ns(value: bigint) {
    this.set_settle_at_ns(value);
  }

  get_settle_window_ns(): bigint {
    const offset = 103;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_settle_window_ns(value: bigint): void {
    const offset = 103;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get settle_window_ns(): bigint {
    return this.get_settle_window_ns();
  }

  set settle_window_ns(value: bigint) {
    this.set_settle_window_ns(value);
  }

  get_reduce_only_ns(): bigint {
    const offset = 111;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_reduce_only_ns(value: bigint): void {
    const offset = 111;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get reduce_only_ns(): bigint {
    return this.get_reduce_only_ns();
  }

  set reduce_only_ns(value: bigint) {
    this.set_reduce_only_ns(value);
  }

  get_stable_range_bps(): number {
    const offset = 119;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_stable_range_bps(value: number): void {
    const offset = 119;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get stable_range_bps(): number {
    return this.get_stable_range_bps();
  }

  set stable_range_bps(value: number) {
    this.set_stable_range_bps(value);
  }

  get_reserved1(): number {
    const offset = 123;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 123;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  get_origin(): Pubkey {
    const offset = 127;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_origin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 127;
    this.buffer.set(sourceBytes, offset);
  }

  get origin(): Pubkey {
    return this.get_origin();
  }

  set origin(value: Pubkey) {
    this.set_origin(value);
  }

  get_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz"));
  }

  get_proof_at(index: number): number {
    const offset = 159;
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
    const offset = 159;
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
    return __tnEvalFootprint(__tn_ir_MarkInitInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarkInitInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_proof_sz: number | bigint): bigint {
    const params = MarkInitInstruction.Params.fromValues({
      proof_proof_sz: proof_proof_sz,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: MarkInitInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof.proof_sz"] = params.proof_proof_sz;
    return record;
  }

  static footprintIrFromParams(params: MarkInitInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: MarkInitInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarkInitInstruction');
    return __tnBigIntToNumber(irResult, 'MarkInitInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { proof_proof_sz: number | bigint }): number {
    const params = MarkInitInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: MarkInitInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: MarkInitInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: MarkInitInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarkInitInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarkInitInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: MarkInitInstruction.Params }): MarkInitInstruction | null {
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
    const state = new MarkInitInstruction(buffer, cached);
    return state;
  }


}

export namespace MarkInitInstruction {
  export type Params = {
    /** ABI path: proof.proof_sz */
    readonly proof_proof_sz: bigint;
  };

  export const ParamKeys = Object.freeze({
    proof_proof_sz: "proof.proof_sz",
  } as const);

  export const Params = {
    fromValues(input: { proof_proof_sz: number | bigint }): Params {
      return {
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

  export function params(input: { proof_proof_sz: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class MarkInitInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: MarkInitInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: MarkInitInstruction.Params | null = null;
  private __tnFam_proof: Uint8Array | null = null;
  private __tnFam_proofCount: number | null = null;
  private __tnFamWriter_proof?: __TnFamWriterResult<MarkInitInstructionBuilder>;

  constructor() {
    this.buffer = new Uint8Array(159);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    this.__tnInvalidate();
    return this;
  }

  set_mark_source(value: number): this {
    this.view.setUint8(1, value);
    this.__tnInvalidate();
    return this;
  }

  set_flags(value: number): this {
    this.view.setUint8(2, value);
    this.__tnInvalidate();
    return this;
  }

  set_mark_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_move_cap_bps(value: number): this {
    this.view.setUint16(5, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_basis_cap_bps(value: number): this {
    this.view.setUint16(7, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_basis_rate_bps(value: number): this {
    this.view.setUint16(9, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz(value: number): this {
    this.view.setUint32(11, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_max_mark_age_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_ema_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_impact_notional(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(31, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_band_min(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(39, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_band_max(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(47, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_initial_mark(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(55, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_min_notice_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(63, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_blend_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(71, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_stable_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(79, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_guard_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(87, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_settle_at_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(95, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_settle_window_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(103, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_reduce_only_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(111, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_stable_range_bps(value: number): this {
    this.view.setUint32(119, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint32(123, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_origin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("origin expects 32 bytes");
    this.buffer.set(value, 127);
    this.__tnInvalidate();
    return this;
  }

  proof(): __TnFamWriterResult<MarkInitInstructionBuilder> {
    if (!this.__tnFamWriter_proof) {
      this.__tnFamWriter_proof = __tnCreateFamWriter(this, "proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarkInitInstructionBuilder: proof has more than 4294967295 elements");
        this.__tnFam_proof = bytes;
        this.__tnFam_proofCount = elementCount;
        this.set_proof_sz(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_proofCount !== null) this.set_proof_sz(this.__tnFam_proofCount);
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MarkInitInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MarkInitInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("MarkInitInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): MarkInitInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = MarkInitInstruction.from_array(buffer, { params });
    if (!view) throw new Error("MarkInitInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): MarkInitInstruction {
    return this.finish();
  }

  dynamicParams(): MarkInitInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): MarkInitInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = MarkInitInstruction.Params.fromValues({
      proof_proof_sz: (() => { if (this.__tnFam_proofCount === null) throw new Error("MarkInitInstructionBuilder: field 'proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_proofCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_proof_bytes = this.__tnFam_proof;
    if (!__tnLocal_proof_bytes) throw new Error("MarkInitInstructionBuilder: field 'proof' must be written before build");
    target.set(__tnLocal_proof_bytes, cursor);
    cursor += __tnLocal_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: MarkInitInstruction.Params): void {
    const result = MarkInitInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ MarkInitInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("MarkInitInstruction", (params) => MarkInitInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarkInitInstruction", (buffer, params) => MarkInitInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarkInitInstruction", (buffer) => { const result = MarkInitInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
