/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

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
  __tnU64Op,
  __tnValidateIrTree,
} from "./types.runtime";
import {
  MarginRecordEntry,
} from "./MarginRecordEntry";

/* ----- TYPE DEFINITION FOR MarginRecordInstruction ----- */

const __tn_ir_MarginRecordInstruction = {
  typeName: "MarginRecordInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "entries.link_cnt" }, right: { op: "const", value: 4n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "mul", left: { op: "bitAnd", left: { op: "field", param: "padding.link_cnt" }, right: { op: "const", value: 1n } }, right: { op: "const", value: 4n } }, right: { op: "const", value: 1n } } } } }
} as const;

export class MarginRecordInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: MarginRecordInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: MarginRecordInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = MarginRecordInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("MarginRecordInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: MarginRecordInstruction.Params, fieldContext?: Record<string, number | bigint> }): MarginRecordInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarginRecordInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = MarginRecordInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("MarginRecordInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new MarginRecordInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): MarginRecordInstruction.Params {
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
    throw new Error("MarginRecordInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "MarginRecordInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("MarginRecordInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_margin_record_idx: number | null = null;
    let __tnFieldValue_margin_account_idx: number | null = null;
    let __tnFieldValue_link_cnt: number | null = null;
    let __tnFieldValue_reserved0: number | null = null;
    let __tnFieldValue_exchange_meta_account_idx: number | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_margin_record_idx = view.getUint8(__tnCursorMutable);
    __tnFieldValue_margin_record_idx = __tnRead_margin_record_idx;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_margin_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_margin_account_idx = __tnRead_margin_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_link_cnt = view.getUint8(__tnCursorMutable);
    __tnFieldValue_link_cnt = __tnRead_link_cnt;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_reserved0 = view.getUint8(__tnCursorMutable);
    __tnFieldValue_reserved0 = __tnRead_reserved0;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_exchange_meta_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_exchange_meta_account_idx = __tnRead_exchange_meta_account_idx;
    __tnCursorMutable += 2;
    if (__tnFieldValue_link_cnt === null) return null;
    const __tnArrayCount_entries = __tnU64(__tnToBigInt(__tnFieldValue_link_cnt as number | bigint));
    if (__tnArrayCount_entries === null) return null;
    const __tnArrayBytesBig_entries = __tnArrayCount_entries * BigInt(4);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_entries > BigInt(__tnLength)) return null;
    const __tnArrayBytes_entries = Number(__tnArrayBytesBig_entries);
    if (__tnCursorMutable + __tnArrayBytes_entries > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_entries;
    if (__tnFieldValue_link_cnt === null) return null;
    const __tnArrayCount_padding = __tnU64Op("mul", __tnU64Op("and", __tnU64(__tnToBigInt(__tnFieldValue_link_cnt as number | bigint)), 1n), 4n);
    if (__tnArrayCount_padding === null) return null;
    const __tnArrayBytesBig_padding = __tnArrayCount_padding * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_padding > BigInt(__tnLength)) return null;
    const __tnArrayBytes_padding = Number(__tnArrayBytesBig_padding);
    offsets["padding"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_padding > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_padding;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: MarginRecordInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 4) {
      return null;
    }
    const __tnParam_entries_link_cnt = __tnToBigInt(view.getUint8(3));
    if (buffer.length < 4) {
      return null;
    }
    const __tnParam_padding_link_cnt = __tnToBigInt(view.getUint8(3));
    const __tnExtractedParams = MarginRecordInstruction.Params.fromValues({
      entries_link_cnt: __tnParam_entries_link_cnt,
      padding_link_cnt: __tnParam_padding_link_cnt,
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
      throw new Error("MarginRecordInstruction: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = MarginRecordInstruction.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("MarginRecordInstruction: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_margin_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_margin_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get margin_record_idx(): number {
    return this.get_margin_record_idx();
  }

  set margin_record_idx(value: number) {
    this.set_margin_record_idx(value);
  }

  get_margin_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_margin_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get margin_account_idx(): number {
    return this.get_margin_account_idx();
  }

  set margin_account_idx(value: number) {
    this.set_margin_account_idx(value);
  }

  get_link_cnt(): number {
    const offset = 3;
    return this.view.getUint8(offset);
  }

  set_link_cnt(value: number): void {
    const offset = 3;
    this.view.setUint8(offset, value);
  }

  get link_cnt(): number {
    return this.get_link_cnt();
  }

  set link_cnt(value: number) {
    this.set_link_cnt(value);
  }

  get_reserved0(): number {
    const offset = 4;
    return this.view.getUint8(offset);
  }

  set_reserved0(value: number): void {
    const offset = 4;
    this.view.setUint8(offset, value);
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_exchange_meta_account_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_meta_account_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_meta_account_idx(): number {
    return this.get_exchange_meta_account_idx();
  }

  set exchange_meta_account_idx(value: number) {
    this.set_exchange_meta_account_idx(value);
  }

  get_entries_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("link_cnt"));
  }

  get_entries_at(index: number): MarginRecordEntry {
    const offset = 7;
    const slice = this.buffer.subarray((offset + index * 4), (offset + (index + 1) * 4));
    return MarginRecordEntry.from_array(slice)!;
  }

  get_entries(): MarginRecordEntry[] {
    const len = this.get_entries_length();
    const result: MarginRecordEntry[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_entries_at(i));
    }
    return result;
  }

  set_entries_at(index: number, value: MarginRecordEntry): void {
    const offset = 7;
    const slice = this.buffer.subarray(offset + index * 4, offset + (index + 1) * 4);
    slice.set(value['buffer']);
  }

  set_entries(value: MarginRecordEntry[]): void {
    const len = Math.min(this.get_entries_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_entries_at(i, value[i]);
    }
  }

  get entries(): MarginRecordEntry[] {
    return this.get_entries();
  }

  set entries(value: MarginRecordEntry[]) {
    this.set_entries(value);
  }

  get_padding_length(): number {
    return __tnCountNumber(__tnU64Op("mul", __tnU64Op("and", this.__tnResolveFieldRefU64("link_cnt"), 1n), 4n));
  }

  get_padding_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("padding");
    return this.view.getUint8(offset + index * 1);
  }

  get_padding(): number[] {
    const len = this.get_padding_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_padding_at(i));
    }
    return result;
  }

  set_padding_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("padding");
    this.view.setUint8((offset + index * 1), value);
  }

  set_padding(value: number[]): void {
    const len = Math.min(this.get_padding_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_padding_at(i, value[i]);
    }
  }

  get padding(): number[] {
    return this.get_padding();
  }

  set padding(value: number[]) {
    this.set_padding(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarginRecordInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarginRecordInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(entries_link_cnt: number | bigint, padding_link_cnt: number | bigint): bigint {
    const params = MarginRecordInstruction.Params.fromValues({
      entries_link_cnt: entries_link_cnt,
      padding_link_cnt: padding_link_cnt,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: MarginRecordInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["entries.link_cnt"] = params.entries_link_cnt;
    record["padding.link_cnt"] = params.padding_link_cnt;
    return record;
  }

  static footprintIrFromParams(params: MarginRecordInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: MarginRecordInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarginRecordInstruction');
    return __tnBigIntToNumber(irResult, 'MarginRecordInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { entries_link_cnt: number | bigint, padding_link_cnt: number | bigint }): number {
    const params = MarginRecordInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: MarginRecordInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: MarginRecordInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: MarginRecordInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarginRecordInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarginRecordInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: MarginRecordInstruction.Params }): MarginRecordInstruction | null {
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
    const state = new MarginRecordInstruction(buffer, cached);
    return state;
  }


}

export namespace MarginRecordInstruction {
  export type Params = {
    /** ABI path: entries.link_cnt */
    readonly entries_link_cnt: bigint;
    /** ABI path: padding.link_cnt */
    readonly padding_link_cnt: bigint;
  };

  export const ParamKeys = Object.freeze({
    entries_link_cnt: "entries.link_cnt",
    padding_link_cnt: "padding.link_cnt",
  } as const);

  export const Params = {
    fromValues(input: { entries_link_cnt: number | bigint, padding_link_cnt: number | bigint }): Params {
      return {
        entries_link_cnt: __tnToBigInt(input.entries_link_cnt),
        padding_link_cnt: __tnToBigInt(input.padding_link_cnt),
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

  export function params(input: { entries_link_cnt: number | bigint, padding_link_cnt: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("MarginRecordInstruction", (params) => MarginRecordInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarginRecordInstruction", (buffer, params) => MarginRecordInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarginRecordInstruction", (buffer) => { const result = MarginRecordInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
