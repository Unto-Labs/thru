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
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR MarginAccountCreateInstruction ----- */

const __tn_ir_MarginAccountCreateInstruction = {
  typeName: "MarginAccountCreateInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof.proof_sz" }, right: { op: "const", value: 1n } } } } }
} as const;

export class MarginAccountCreateInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: MarginAccountCreateInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: MarginAccountCreateInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = MarginAccountCreateInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("MarginAccountCreateInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: MarginAccountCreateInstruction.Params, fieldContext?: Record<string, number | bigint> }): MarginAccountCreateInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarginAccountCreateInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = MarginAccountCreateInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("MarginAccountCreateInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new MarginAccountCreateInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): MarginAccountCreateInstruction.Params {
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
    throw new Error("MarginAccountCreateInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "MarginAccountCreateInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("MarginAccountCreateInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): MarginAccountCreateInstructionBuilder {
    return new MarginAccountCreateInstructionBuilder();
  }

  static fromBuilder(builder: MarginAccountCreateInstructionBuilder): MarginAccountCreateInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return MarginAccountCreateInstruction.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "proof", method: "proof", sizeField: "proof_sz", paramKey: "proof_sz", elementSize: 1 },
  ] as const);

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: MarginAccountCreateInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 15) {
      return null;
    }
    const __tnParam_proof_proof_sz = __tnToBigInt(view.getUint32(11, true));
    const __tnExtractedParams = MarginAccountCreateInstruction.Params.fromValues({
      proof_proof_sz: __tnParam_proof_proof_sz,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_reserved0(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_reserved0(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_owner_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_owner_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get owner_account_idx(): number {
    return this.get_owner_account_idx();
  }

  set owner_account_idx(value: number) {
    this.set_owner_account_idx(value);
  }

  get_margin_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_margin_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get margin_account_idx(): number {
    return this.get_margin_account_idx();
  }

  set margin_account_idx(value: number) {
    this.set_margin_account_idx(value);
  }

  get_vault_account_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_account_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_account_idx(): number {
    return this.get_vault_account_idx();
  }

  set vault_account_idx(value: number) {
    this.set_vault_account_idx(value);
  }

  get_account_id(): number {
    const offset = 7;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_account_id(value: number): void {
    const offset = 7;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get account_id(): number {
    return this.get_account_id();
  }

  set account_id(value: number) {
    this.set_account_id(value);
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

  get_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz"));
  }

  get_proof_at(index: number): number {
    const offset = 15;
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
    const offset = 15;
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
    return __tnEvalFootprint(__tn_ir_MarginAccountCreateInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarginAccountCreateInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_proof_sz: number | bigint): bigint {
    const params = MarginAccountCreateInstruction.Params.fromValues({
      proof_proof_sz: proof_proof_sz,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: MarginAccountCreateInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof.proof_sz"] = params.proof_proof_sz;
    return record;
  }

  static footprintIrFromParams(params: MarginAccountCreateInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: MarginAccountCreateInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarginAccountCreateInstruction');
    return __tnBigIntToNumber(irResult, 'MarginAccountCreateInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { proof_proof_sz: number | bigint }): number {
    const params = MarginAccountCreateInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: MarginAccountCreateInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: MarginAccountCreateInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: MarginAccountCreateInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarginAccountCreateInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarginAccountCreateInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: MarginAccountCreateInstruction.Params }): MarginAccountCreateInstruction | null {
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
    const state = new MarginAccountCreateInstruction(buffer, cached);
    return state;
  }


}

export namespace MarginAccountCreateInstruction {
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

export class MarginAccountCreateInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: MarginAccountCreateInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: MarginAccountCreateInstruction.Params | null = null;
  private __tnFam_proof: Uint8Array | null = null;
  private __tnFam_proofCount: number | null = null;
  private __tnFamWriter_proof?: __TnFamWriterResult<MarginAccountCreateInstructionBuilder>;

  constructor() {
    this.buffer = new Uint8Array(15);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_reserved0(value: number): this {
    this.view.setUint8(0, value);
    this.__tnInvalidate();
    return this;
  }

  set_owner_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_margin_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_vault_account_idx(value: number): this {
    this.view.setUint16(5, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_account_id(value: number): this {
    this.view.setUint32(7, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz(value: number): this {
    this.view.setUint32(11, value, true);
    this.__tnInvalidate();
    return this;
  }

  proof(): __TnFamWriterResult<MarginAccountCreateInstructionBuilder> {
    if (!this.__tnFamWriter_proof) {
      this.__tnFamWriter_proof = __tnCreateFamWriter(this, "proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarginAccountCreateInstructionBuilder: proof has more than 4294967295 elements");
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
    const size = MarginAccountCreateInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MarginAccountCreateInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("MarginAccountCreateInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): MarginAccountCreateInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = MarginAccountCreateInstruction.from_array(buffer, { params });
    if (!view) throw new Error("MarginAccountCreateInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): MarginAccountCreateInstruction {
    return this.finish();
  }

  dynamicParams(): MarginAccountCreateInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): MarginAccountCreateInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = MarginAccountCreateInstruction.Params.fromValues({
      proof_proof_sz: (() => { if (this.__tnFam_proofCount === null) throw new Error("MarginAccountCreateInstructionBuilder: field 'proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_proofCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_proof_bytes = this.__tnFam_proof;
    if (!__tnLocal_proof_bytes) throw new Error("MarginAccountCreateInstructionBuilder: field 'proof' must be written before build");
    target.set(__tnLocal_proof_bytes, cursor);
    cursor += __tnLocal_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: MarginAccountCreateInstruction.Params): void {
    const result = MarginAccountCreateInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ MarginAccountCreateInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("MarginAccountCreateInstruction", (params) => MarginAccountCreateInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarginAccountCreateInstruction", (buffer, params) => MarginAccountCreateInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarginAccountCreateInstruction", (buffer) => { const result = MarginAccountCreateInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
