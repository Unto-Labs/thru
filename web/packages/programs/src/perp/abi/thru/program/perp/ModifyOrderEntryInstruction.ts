/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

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
  __tnU64Op,
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR ModifyOrderEntryInstruction ----- */

const __tn_ir_ModifyOrderEntryInstruction = {
  typeName: "ModifyOrderEntryInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "add", left: { op: "mul", left: { op: "bitAnd", left: { op: "rightShift", left: { op: "field", param: "metadata.instruction_flags" }, right: { op: "const", value: 1n } }, right: { op: "const", value: 1n } }, right: { op: "const", value: 16n } }, right: { op: "mul", left: { op: "bitAnd", left: { op: "rightShift", left: { op: "field", param: "metadata.instruction_flags" }, right: { op: "const", value: 2n } }, right: { op: "const", value: 1n } }, right: { op: "const", value: 8n } } }, right: { op: "const", value: 1n } } } } }
} as const;

export class ModifyOrderEntryInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: ModifyOrderEntryInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: ModifyOrderEntryInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = ModifyOrderEntryInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("ModifyOrderEntryInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: ModifyOrderEntryInstruction.Params, fieldContext?: Record<string, number | bigint> }): ModifyOrderEntryInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("ModifyOrderEntryInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = ModifyOrderEntryInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("ModifyOrderEntryInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new ModifyOrderEntryInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): ModifyOrderEntryInstruction.Params {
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
    throw new Error("ModifyOrderEntryInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "ModifyOrderEntryInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("ModifyOrderEntryInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): ModifyOrderEntryInstructionBuilder {
    return new ModifyOrderEntryInstructionBuilder();
  }

  static fromBuilder(builder: ModifyOrderEntryInstructionBuilder): ModifyOrderEntryInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return ModifyOrderEntryInstruction.from_array(buffer, { params });
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: ModifyOrderEntryInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_metadata_instruction_flags = __tnToBigInt(view.getUint8(0));
    const __tnExtractedParams = ModifyOrderEntryInstruction.Params.fromValues({
      metadata_instruction_flags: __tnParam_metadata_instruction_flags,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_instruction_flags(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_instruction_flags(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get instruction_flags(): number {
    return this.get_instruction_flags();
  }

  set instruction_flags(value: number) {
    this.set_instruction_flags(value);
  }

  get_market_record_idx(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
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

  get_order_entry_idx(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_order_entry_idx(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get order_entry_idx(): number {
    return this.get_order_entry_idx();
  }

  set order_entry_idx(value: number) {
    this.set_order_entry_idx(value);
  }

  get_quantity(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_quantity(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get quantity(): bigint {
    return this.get_quantity();
  }

  set quantity(value: bigint) {
    this.set_quantity(value);
  }

  get_exp_time(): bigint {
    const offset = 15;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_exp_time(value: bigint): void {
    const offset = 15;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get exp_time(): bigint {
    return this.get_exp_time();
  }

  set exp_time(value: bigint) {
    this.set_exp_time(value);
  }

  get_metadata_length(): number {
    return __tnCountNumber(__tnU64Op("add", __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", this.__tnResolveFieldRefU64("instruction_flags"), 1n), 1n), 16n), __tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", this.__tnResolveFieldRefU64("instruction_flags"), 2n), 1n), 8n)));
  }

  get_metadata_at(index: number): number {
    const offset = 23;
    return this.view.getUint8(offset + index * 1);
  }

  get_metadata(): number[] {
    const len = this.get_metadata_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_metadata_at(i));
    }
    return result;
  }

  set_metadata_at(index: number, value: number): void {
    const offset = 23;
    this.view.setUint8((offset + index * 1), value);
  }

  set_metadata(value: number[]): void {
    const len = Math.min(this.get_metadata_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_metadata_at(i, value[i]);
    }
  }

  get metadata(): number[] {
    return this.get_metadata();
  }

  set metadata(value: number[]) {
    this.set_metadata(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ModifyOrderEntryInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ModifyOrderEntryInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(metadata_instruction_flags: number | bigint): bigint {
    const params = ModifyOrderEntryInstruction.Params.fromValues({
      metadata_instruction_flags: metadata_instruction_flags,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: ModifyOrderEntryInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["metadata.instruction_flags"] = params.metadata_instruction_flags;
    return record;
  }

  static footprintIrFromParams(params: ModifyOrderEntryInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: ModifyOrderEntryInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ModifyOrderEntryInstruction');
    return __tnBigIntToNumber(irResult, 'ModifyOrderEntryInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { metadata_instruction_flags: number | bigint }): number {
    const params = ModifyOrderEntryInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: ModifyOrderEntryInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: ModifyOrderEntryInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: ModifyOrderEntryInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ModifyOrderEntryInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'ModifyOrderEntryInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: ModifyOrderEntryInstruction.Params }): ModifyOrderEntryInstruction | null {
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
    const state = new ModifyOrderEntryInstruction(buffer, cached);
    return state;
  }


}

export namespace ModifyOrderEntryInstruction {
  export type Params = {
    /** ABI path: metadata.instruction_flags */
    readonly metadata_instruction_flags: bigint;
  };

  export const ParamKeys = Object.freeze({
    metadata_instruction_flags: "metadata.instruction_flags",
  } as const);

  export const Params = {
    fromValues(input: { metadata_instruction_flags: number | bigint }): Params {
      return {
        metadata_instruction_flags: __tnToBigInt(input.metadata_instruction_flags),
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

  export function params(input: { metadata_instruction_flags: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class ModifyOrderEntryInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: ModifyOrderEntryInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: ModifyOrderEntryInstruction.Params | null = null;
  private __tnTail_metadata: Uint8Array | null = null;
  private __tnTailWriter_metadata?: __TnFamWriterResult<ModifyOrderEntryInstructionBuilder>;

  constructor() {
    this.buffer = new Uint8Array(23);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_instruction_flags(value: number): this {
    this.view.setUint8(0, value);
    this.__tnInvalidate();
    return this;
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(1, value);
    this.__tnInvalidate();
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint8(2, value);
    this.__tnInvalidate();
    return this;
  }

  set_order_entry_idx(value: number): this {
    this.view.setUint32(3, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_quantity(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_exp_time(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(15, cast, true);
    this.__tnInvalidate();
    return this;
  }

  metadata(): __TnFamWriterResult<ModifyOrderEntryInstructionBuilder> {
    if (!this.__tnTailWriter_metadata) {
      this.__tnTailWriter_metadata = __tnCreateFamWriter(this, "metadata", (payload) => {
        const bytes = new Uint8Array(payload);
        this.__tnTail_metadata = bytes;
        this.__tnInvalidate();
      });
    }
    return this.__tnTailWriter_metadata!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    const size = ModifyOrderEntryInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    const size = ModifyOrderEntryInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("ModifyOrderEntryInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): ModifyOrderEntryInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = ModifyOrderEntryInstruction.from_array(buffer, { params });
    if (!view) throw new Error("ModifyOrderEntryInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): ModifyOrderEntryInstruction {
    return this.finish();
  }

  dynamicParams(): ModifyOrderEntryInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): ModifyOrderEntryInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = ModifyOrderEntryInstruction.Params.fromValues({
      metadata_instruction_flags: (() => { return __tnToBigInt(this.view.getUint8(0)); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_metadata_bytes = this.__tnTail_metadata;
    const __tnExpected_metadata_bytes = ((((this.view.getUint8(0) >> 1) & 1) * 16) + (((this.view.getUint8(0) >> 2) & 1) * 8));
    if (__tnExpected_metadata_bytes > 0 && !__tnLocal_metadata_bytes) throw new Error("ModifyOrderEntryInstructionBuilder: field 'metadata' must be written before build");
    if (__tnLocal_metadata_bytes && __tnLocal_metadata_bytes.length !== __tnExpected_metadata_bytes) throw new Error("ModifyOrderEntryInstructionBuilder: field 'metadata' length does not match dynamic layout");
    if (__tnLocal_metadata_bytes) {
      target.set(__tnLocal_metadata_bytes, cursor);
      cursor += __tnLocal_metadata_bytes.length;
    }
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: ModifyOrderEntryInstruction.Params): void {
    const result = ModifyOrderEntryInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ ModifyOrderEntryInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("ModifyOrderEntryInstruction", (params) => ModifyOrderEntryInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("ModifyOrderEntryInstruction", (buffer, params) => ModifyOrderEntryInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ModifyOrderEntryInstruction", (buffer) => { const result = ModifyOrderEntryInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
