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

/* ----- TYPE DEFINITION FOR CreateSeatlessOrderEntryInstruction ----- */

const __tn_ir_CreateSeatlessOrderEntryInstruction = {
  typeName: "CreateSeatlessOrderEntryInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 1n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 5n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "mul", left: { op: "bitAnd", left: { op: "rightShift", left: { op: "field", param: "client_id.instruction_flags" }, right: { op: "const", value: 6n } }, right: { op: "const", value: 1n } }, right: { op: "const", value: 16n } }, right: { op: "const", value: 1n } } } } }
} as const;

export class CreateSeatlessOrderEntryInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: CreateSeatlessOrderEntryInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: CreateSeatlessOrderEntryInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = CreateSeatlessOrderEntryInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("CreateSeatlessOrderEntryInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: CreateSeatlessOrderEntryInstruction.Params, fieldContext?: Record<string, number | bigint> }): CreateSeatlessOrderEntryInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("CreateSeatlessOrderEntryInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = CreateSeatlessOrderEntryInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("CreateSeatlessOrderEntryInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new CreateSeatlessOrderEntryInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): CreateSeatlessOrderEntryInstruction.Params {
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
    throw new Error("CreateSeatlessOrderEntryInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "CreateSeatlessOrderEntryInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("CreateSeatlessOrderEntryInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): CreateSeatlessOrderEntryInstructionBuilder {
    return new CreateSeatlessOrderEntryInstructionBuilder();
  }

  static fromBuilder(builder: CreateSeatlessOrderEntryInstructionBuilder): CreateSeatlessOrderEntryInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return CreateSeatlessOrderEntryInstruction.from_array(buffer, { params });
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: CreateSeatlessOrderEntryInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_client_id_instruction_flags = __tnToBigInt(view.getUint8(0));
    const __tnExtractedParams = CreateSeatlessOrderEntryInstruction.Params.fromValues({
      client_id_instruction_flags: __tnParam_client_id_instruction_flags,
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

  get_reserved0(): number[] {
    const offset = 2;
    const result: number[] = [];
    for (let i = 0; i < 5; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 2;
    if (value.length !== 5) {
      throw new Error('Array length must be 5');
    }
    for (let i = 0; i < 5; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_price(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price(): bigint {
    return this.get_price();
  }

  set price(value: bigint) {
    this.set_price(value);
  }

  get_quantity(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_quantity(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get quantity(): bigint {
    return this.get_quantity();
  }

  set quantity(value: bigint) {
    this.set_quantity(value);
  }

  get_quote_wallet_idx(): number {
    const offset = 23;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_quote_wallet_idx(value: number): void {
    const offset = 23;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get quote_wallet_idx(): number {
    return this.get_quote_wallet_idx();
  }

  set quote_wallet_idx(value: number) {
    this.set_quote_wallet_idx(value);
  }

  get_base_wallet_idx(): number {
    const offset = 25;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_base_wallet_idx(value: number): void {
    const offset = 25;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get base_wallet_idx(): number {
    return this.get_base_wallet_idx();
  }

  set base_wallet_idx(value: number) {
    this.set_base_wallet_idx(value);
  }

  get_reserved1(): number[] {
    const offset = 27;
    const result: number[] = [];
    for (let i = 0; i < 4; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved1(value: number[]): void {
    const offset = 27;
    if (value.length !== 4) {
      throw new Error('Array length must be 4');
    }
    for (let i = 0; i < 4; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved1(): number[] {
    return this.get_reserved1();
  }

  set reserved1(value: number[]) {
    this.set_reserved1(value);
  }

  get_client_id_length(): number {
    return __tnCountNumber(__tnU64Op("mul", __tnU64Op("and", __tnU64Op("shr", this.__tnResolveFieldRefU64("instruction_flags"), 6n), 1n), 16n));
  }

  get_client_id_at(index: number): number {
    const offset = 31;
    return this.view.getUint8(offset + index * 1);
  }

  get_client_id(): number[] {
    const len = this.get_client_id_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_client_id_at(i));
    }
    return result;
  }

  set_client_id_at(index: number, value: number): void {
    const offset = 31;
    this.view.setUint8((offset + index * 1), value);
  }

  set_client_id(value: number[]): void {
    const len = Math.min(this.get_client_id_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_client_id_at(i, value[i]);
    }
  }

  get client_id(): number[] {
    return this.get_client_id();
  }

  set client_id(value: number[]) {
    this.set_client_id(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateSeatlessOrderEntryInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateSeatlessOrderEntryInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(client_id_instruction_flags: number | bigint): bigint {
    const params = CreateSeatlessOrderEntryInstruction.Params.fromValues({
      client_id_instruction_flags: client_id_instruction_flags,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: CreateSeatlessOrderEntryInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["client_id.instruction_flags"] = params.client_id_instruction_flags;
    return record;
  }

  static footprintIrFromParams(params: CreateSeatlessOrderEntryInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: CreateSeatlessOrderEntryInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateSeatlessOrderEntryInstruction');
    return __tnBigIntToNumber(irResult, 'CreateSeatlessOrderEntryInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { client_id_instruction_flags: number | bigint }): number {
    const params = CreateSeatlessOrderEntryInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: CreateSeatlessOrderEntryInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: CreateSeatlessOrderEntryInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: CreateSeatlessOrderEntryInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateSeatlessOrderEntryInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'CreateSeatlessOrderEntryInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: CreateSeatlessOrderEntryInstruction.Params }): CreateSeatlessOrderEntryInstruction | null {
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
    const state = new CreateSeatlessOrderEntryInstruction(buffer, cached);
    return state;
  }


}

export namespace CreateSeatlessOrderEntryInstruction {
  export type Params = {
    /** ABI path: client_id.instruction_flags */
    readonly client_id_instruction_flags: bigint;
  };

  export const ParamKeys = Object.freeze({
    client_id_instruction_flags: "client_id.instruction_flags",
  } as const);

  export const Params = {
    fromValues(input: { client_id_instruction_flags: number | bigint }): Params {
      return {
        client_id_instruction_flags: __tnToBigInt(input.client_id_instruction_flags),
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

  export function params(input: { client_id_instruction_flags: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class CreateSeatlessOrderEntryInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: CreateSeatlessOrderEntryInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: CreateSeatlessOrderEntryInstruction.Params | null = null;
  private __tnTail_client_id: Uint8Array | null = null;
  private __tnTailWriter_client_id?: __TnFamWriterResult<CreateSeatlessOrderEntryInstructionBuilder>;

  constructor() {
    this.buffer = new Uint8Array(31);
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

  set_reserved0(values: number[]): this {
    if (values.length !== 5) throw new Error("reserved0 expects 5 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 2 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    this.__tnInvalidate();
    return this;
  }

  set_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_quantity(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_quote_wallet_idx(value: number): this {
    this.view.setUint16(23, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_base_wallet_idx(value: number): this {
    this.view.setUint16(25, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_reserved1(values: number[]): this {
    if (values.length !== 4) throw new Error("reserved1 expects 4 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 27 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    this.__tnInvalidate();
    return this;
  }

  client_id(): __TnFamWriterResult<CreateSeatlessOrderEntryInstructionBuilder> {
    if (!this.__tnTailWriter_client_id) {
      this.__tnTailWriter_client_id = __tnCreateFamWriter(this, "client_id", (payload) => {
        const bytes = new Uint8Array(payload);
        this.__tnTail_client_id = bytes;
        this.__tnInvalidate();
      });
    }
    return this.__tnTailWriter_client_id!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    const size = CreateSeatlessOrderEntryInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    const size = CreateSeatlessOrderEntryInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("CreateSeatlessOrderEntryInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): CreateSeatlessOrderEntryInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = CreateSeatlessOrderEntryInstruction.from_array(buffer, { params });
    if (!view) throw new Error("CreateSeatlessOrderEntryInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): CreateSeatlessOrderEntryInstruction {
    return this.finish();
  }

  dynamicParams(): CreateSeatlessOrderEntryInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): CreateSeatlessOrderEntryInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = CreateSeatlessOrderEntryInstruction.Params.fromValues({
      client_id_instruction_flags: (() => { return __tnToBigInt(this.view.getUint8(0)); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_client_id_bytes = this.__tnTail_client_id;
    const __tnExpected_client_id_bytes = (((this.view.getUint8(0) >> 6) & 1) * 16);
    if (__tnExpected_client_id_bytes > 0 && !__tnLocal_client_id_bytes) throw new Error("CreateSeatlessOrderEntryInstructionBuilder: field 'client_id' must be written before build");
    if (__tnLocal_client_id_bytes && __tnLocal_client_id_bytes.length !== __tnExpected_client_id_bytes) throw new Error("CreateSeatlessOrderEntryInstructionBuilder: field 'client_id' length does not match dynamic layout");
    if (__tnLocal_client_id_bytes) {
      target.set(__tnLocal_client_id_bytes, cursor);
      cursor += __tnLocal_client_id_bytes.length;
    }
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: CreateSeatlessOrderEntryInstruction.Params): void {
    const result = CreateSeatlessOrderEntryInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ CreateSeatlessOrderEntryInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("CreateSeatlessOrderEntryInstruction", (params) => CreateSeatlessOrderEntryInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateSeatlessOrderEntryInstruction", (buffer, params) => CreateSeatlessOrderEntryInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateSeatlessOrderEntryInstruction", (buffer) => { const result = CreateSeatlessOrderEntryInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
