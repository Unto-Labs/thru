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
import {
  Seed32,
} from "./Seed32";

/* ----- TYPE DEFINITION FOR AmmInitPoolInstruction ----- */

const __tn_ir_AmmInitPoolInstruction = {
  typeName: "AmmInitPoolInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 32n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "pool_proof.pool_proof_size" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "lp_mint_proof.lp_mint_proof_size" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "vault_one_proof.vault_one_proof_size" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "vault_two_proof.vault_two_proof_size" }, right: { op: "const", value: 1n } } } } }
} as const;

export class AmmInitPoolInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: AmmInitPoolInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: AmmInitPoolInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = AmmInitPoolInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("AmmInitPoolInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: AmmInitPoolInstruction.Params, fieldContext?: Record<string, number | bigint> }): AmmInitPoolInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("AmmInitPoolInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = AmmInitPoolInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("AmmInitPoolInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new AmmInitPoolInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): AmmInitPoolInstruction.Params {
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
    throw new Error("AmmInitPoolInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "AmmInitPoolInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("AmmInitPoolInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): AmmInitPoolInstructionBuilder {
    return new AmmInitPoolInstructionBuilder();
  }

  static fromBuilder(builder: AmmInitPoolInstructionBuilder): AmmInitPoolInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return AmmInitPoolInstruction.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "pool_proof", method: "pool_proof", sizeField: "pool_proof_size", paramKey: "pool_proof_size", elementSize: 1 },
    { field: "lp_mint_proof", method: "lp_mint_proof", sizeField: "lp_mint_proof_size", paramKey: "lp_mint_proof_size", elementSize: 1 },
    { field: "vault_one_proof", method: "vault_one_proof", sizeField: "vault_one_proof_size", paramKey: "vault_one_proof_size", elementSize: 1 },
    { field: "vault_two_proof", method: "vault_two_proof", sizeField: "vault_two_proof_size", paramKey: "vault_two_proof_size", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_payer_account_idx: number | null = null;
    let __tnFieldValue_pool_account_idx: number | null = null;
    let __tnFieldValue_lp_mint_account_idx: number | null = null;
    let __tnFieldValue_vault_one_account_idx: number | null = null;
    let __tnFieldValue_vault_two_account_idx: number | null = null;
    let __tnFieldValue_mint_one_account_idx: number | null = null;
    let __tnFieldValue_mint_two_account_idx: number | null = null;
    let __tnFieldValue_token_program_account_idx: number | null = null;
    let __tnFieldValue_swap_fee_bps: number | null = null;
    let __tnFieldValue_pool_proof_size: bigint | null = null;
    let __tnFieldValue_lp_mint_proof_size: bigint | null = null;
    let __tnFieldValue_vault_one_proof_size: bigint | null = null;
    let __tnFieldValue_vault_two_proof_size: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_payer_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_payer_account_idx = __tnRead_payer_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_pool_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_pool_account_idx = __tnRead_pool_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_lp_mint_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_lp_mint_account_idx = __tnRead_lp_mint_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_vault_one_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_vault_one_account_idx = __tnRead_vault_one_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_vault_two_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_vault_two_account_idx = __tnRead_vault_two_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_mint_one_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_mint_one_account_idx = __tnRead_mint_one_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_mint_two_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_mint_two_account_idx = __tnRead_mint_two_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_token_program_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_token_program_account_idx = __tnRead_token_program_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_swap_fee_bps = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_swap_fee_bps = __tnRead_swap_fee_bps;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 32 > __tnLength) return null;
    __tnCursorMutable += 32;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_pool_proof_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_pool_proof_size = __tnRead_pool_proof_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_lp_mint_proof_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_lp_mint_proof_size = __tnRead_lp_mint_proof_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_vault_one_proof_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_vault_one_proof_size = __tnRead_vault_one_proof_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_vault_two_proof_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_vault_two_proof_size = __tnRead_vault_two_proof_size;
    __tnCursorMutable += 8;
    if (__tnFieldValue_pool_proof_size === null) return null;
    const __tnArrayCount_pool_proof = __tnU64(__tnToBigInt(__tnFieldValue_pool_proof_size as number | bigint));
    if (__tnArrayCount_pool_proof === null) return null;
    const __tnArrayBytesBig_pool_proof = __tnArrayCount_pool_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_pool_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_pool_proof = Number(__tnArrayBytesBig_pool_proof);
    if (__tnCursorMutable + __tnArrayBytes_pool_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_pool_proof;
    if (__tnFieldValue_lp_mint_proof_size === null) return null;
    const __tnArrayCount_lp_mint_proof = __tnU64(__tnToBigInt(__tnFieldValue_lp_mint_proof_size as number | bigint));
    if (__tnArrayCount_lp_mint_proof === null) return null;
    const __tnArrayBytesBig_lp_mint_proof = __tnArrayCount_lp_mint_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_lp_mint_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_lp_mint_proof = Number(__tnArrayBytesBig_lp_mint_proof);
    offsets["lp_mint_proof"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_lp_mint_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_lp_mint_proof;
    if (__tnFieldValue_vault_one_proof_size === null) return null;
    const __tnArrayCount_vault_one_proof = __tnU64(__tnToBigInt(__tnFieldValue_vault_one_proof_size as number | bigint));
    if (__tnArrayCount_vault_one_proof === null) return null;
    const __tnArrayBytesBig_vault_one_proof = __tnArrayCount_vault_one_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_vault_one_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_vault_one_proof = Number(__tnArrayBytesBig_vault_one_proof);
    offsets["vault_one_proof"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_vault_one_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_vault_one_proof;
    if (__tnFieldValue_vault_two_proof_size === null) return null;
    const __tnArrayCount_vault_two_proof = __tnU64(__tnToBigInt(__tnFieldValue_vault_two_proof_size as number | bigint));
    if (__tnArrayCount_vault_two_proof === null) return null;
    const __tnArrayBytesBig_vault_two_proof = __tnArrayCount_vault_two_proof * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_vault_two_proof > BigInt(__tnLength)) return null;
    const __tnArrayBytes_vault_two_proof = Number(__tnArrayBytesBig_vault_two_proof);
    offsets["vault_two_proof"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_vault_two_proof > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_vault_two_proof;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: AmmInitPoolInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 66) {
      return null;
    }
    const __tnParam_lp_mint_proof_lp_mint_proof_size = __tnToBigInt(view.getBigUint64(58, true));
    if (buffer.length < 58) {
      return null;
    }
    const __tnParam_pool_proof_pool_proof_size = __tnToBigInt(view.getBigUint64(50, true));
    if (buffer.length < 74) {
      return null;
    }
    const __tnParam_vault_one_proof_vault_one_proof_size = __tnToBigInt(view.getBigUint64(66, true));
    if (buffer.length < 82) {
      return null;
    }
    const __tnParam_vault_two_proof_vault_two_proof_size = __tnToBigInt(view.getBigUint64(74, true));
    const __tnExtractedParams = AmmInitPoolInstruction.Params.fromValues({
      lp_mint_proof_lp_mint_proof_size: __tnParam_lp_mint_proof_lp_mint_proof_size,
      pool_proof_pool_proof_size: __tnParam_pool_proof_pool_proof_size,
      vault_one_proof_vault_one_proof_size: __tnParam_vault_one_proof_vault_one_proof_size,
      vault_two_proof_vault_two_proof_size: __tnParam_vault_two_proof_vault_two_proof_size,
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
      throw new Error("AmmInitPoolInstruction: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = AmmInitPoolInstruction.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("AmmInitPoolInstruction: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_payer_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_payer_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get payer_account_idx(): number {
    return this.get_payer_account_idx();
  }

  set payer_account_idx(value: number) {
    this.set_payer_account_idx(value);
  }

  get_pool_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_pool_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get pool_account_idx(): number {
    return this.get_pool_account_idx();
  }

  set pool_account_idx(value: number) {
    this.set_pool_account_idx(value);
  }

  get_lp_mint_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_lp_mint_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get lp_mint_account_idx(): number {
    return this.get_lp_mint_account_idx();
  }

  set lp_mint_account_idx(value: number) {
    this.set_lp_mint_account_idx(value);
  }

  get_vault_one_account_idx(): number {
    const offset = 6;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_one_account_idx(value: number): void {
    const offset = 6;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_one_account_idx(): number {
    return this.get_vault_one_account_idx();
  }

  set vault_one_account_idx(value: number) {
    this.set_vault_one_account_idx(value);
  }

  get_vault_two_account_idx(): number {
    const offset = 8;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_two_account_idx(value: number): void {
    const offset = 8;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_two_account_idx(): number {
    return this.get_vault_two_account_idx();
  }

  set vault_two_account_idx(value: number) {
    this.set_vault_two_account_idx(value);
  }

  get_mint_one_account_idx(): number {
    const offset = 10;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_mint_one_account_idx(value: number): void {
    const offset = 10;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get mint_one_account_idx(): number {
    return this.get_mint_one_account_idx();
  }

  set mint_one_account_idx(value: number) {
    this.set_mint_one_account_idx(value);
  }

  get_mint_two_account_idx(): number {
    const offset = 12;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_mint_two_account_idx(value: number): void {
    const offset = 12;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get mint_two_account_idx(): number {
    return this.get_mint_two_account_idx();
  }

  set mint_two_account_idx(value: number) {
    this.set_mint_two_account_idx(value);
  }

  get_token_program_account_idx(): number {
    const offset = 14;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_token_program_account_idx(value: number): void {
    const offset = 14;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get token_program_account_idx(): number {
    return this.get_token_program_account_idx();
  }

  set token_program_account_idx(value: number) {
    this.set_token_program_account_idx(value);
  }

  get_swap_fee_bps(): number {
    const offset = 16;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_swap_fee_bps(value: number): void {
    const offset = 16;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get swap_fee_bps(): number {
    return this.get_swap_fee_bps();
  }

  set swap_fee_bps(value: number) {
    this.set_swap_fee_bps(value);
  }

  get_lp_mint_seed(): Seed32 {
    const offset = 18;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_lp_mint_seed(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 18;
    this.buffer.set(sourceBytes, offset);
  }

  get lp_mint_seed(): Seed32 {
    return this.get_lp_mint_seed();
  }

  set lp_mint_seed(value: Seed32) {
    this.set_lp_mint_seed(value);
  }

  get_pool_proof_size(): bigint {
    const offset = 50;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_pool_proof_size(value: bigint): void {
    const offset = 50;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get pool_proof_size(): bigint {
    return this.get_pool_proof_size();
  }

  set pool_proof_size(value: bigint) {
    this.set_pool_proof_size(value);
  }

  get_lp_mint_proof_size(): bigint {
    const offset = 58;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_lp_mint_proof_size(value: bigint): void {
    const offset = 58;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get lp_mint_proof_size(): bigint {
    return this.get_lp_mint_proof_size();
  }

  set lp_mint_proof_size(value: bigint) {
    this.set_lp_mint_proof_size(value);
  }

  get_vault_one_proof_size(): bigint {
    const offset = 66;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_vault_one_proof_size(value: bigint): void {
    const offset = 66;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get vault_one_proof_size(): bigint {
    return this.get_vault_one_proof_size();
  }

  set vault_one_proof_size(value: bigint) {
    this.set_vault_one_proof_size(value);
  }

  get_vault_two_proof_size(): bigint {
    const offset = 74;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_vault_two_proof_size(value: bigint): void {
    const offset = 74;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get vault_two_proof_size(): bigint {
    return this.get_vault_two_proof_size();
  }

  set vault_two_proof_size(value: bigint) {
    this.set_vault_two_proof_size(value);
  }

  get_pool_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("pool_proof_size"));
  }

  get_pool_proof_at(index: number): number {
    const offset = 82;
    return this.view.getUint8(offset + index * 1);
  }

  get_pool_proof(): number[] {
    const len = this.get_pool_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_pool_proof_at(i));
    }
    return result;
  }

  set_pool_proof_at(index: number, value: number): void {
    const offset = 82;
    this.view.setUint8((offset + index * 1), value);
  }

  set_pool_proof(value: number[]): void {
    const len = Math.min(this.get_pool_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_pool_proof_at(i, value[i]);
    }
  }

  get pool_proof(): number[] {
    return this.get_pool_proof();
  }

  set pool_proof(value: number[]) {
    this.set_pool_proof(value);
  }

  get_lp_mint_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("lp_mint_proof_size"));
  }

  get_lp_mint_proof_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("lp_mint_proof");
    return this.view.getUint8(offset + index * 1);
  }

  get_lp_mint_proof(): number[] {
    const len = this.get_lp_mint_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_lp_mint_proof_at(i));
    }
    return result;
  }

  set_lp_mint_proof_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("lp_mint_proof");
    this.view.setUint8((offset + index * 1), value);
  }

  set_lp_mint_proof(value: number[]): void {
    const len = Math.min(this.get_lp_mint_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_lp_mint_proof_at(i, value[i]);
    }
  }

  get lp_mint_proof(): number[] {
    return this.get_lp_mint_proof();
  }

  set lp_mint_proof(value: number[]) {
    this.set_lp_mint_proof(value);
  }

  get_vault_one_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("vault_one_proof_size"));
  }

  get_vault_one_proof_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("vault_one_proof");
    return this.view.getUint8(offset + index * 1);
  }

  get_vault_one_proof(): number[] {
    const len = this.get_vault_one_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_vault_one_proof_at(i));
    }
    return result;
  }

  set_vault_one_proof_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("vault_one_proof");
    this.view.setUint8((offset + index * 1), value);
  }

  set_vault_one_proof(value: number[]): void {
    const len = Math.min(this.get_vault_one_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_vault_one_proof_at(i, value[i]);
    }
  }

  get vault_one_proof(): number[] {
    return this.get_vault_one_proof();
  }

  set vault_one_proof(value: number[]) {
    this.set_vault_one_proof(value);
  }

  get_vault_two_proof_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("vault_two_proof_size"));
  }

  get_vault_two_proof_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("vault_two_proof");
    return this.view.getUint8(offset + index * 1);
  }

  get_vault_two_proof(): number[] {
    const len = this.get_vault_two_proof_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_vault_two_proof_at(i));
    }
    return result;
  }

  set_vault_two_proof_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("vault_two_proof");
    this.view.setUint8((offset + index * 1), value);
  }

  set_vault_two_proof(value: number[]): void {
    const len = Math.min(this.get_vault_two_proof_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_vault_two_proof_at(i, value[i]);
    }
  }

  get vault_two_proof(): number[] {
    return this.get_vault_two_proof();
  }

  set vault_two_proof(value: number[]) {
    this.set_vault_two_proof(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AmmInitPoolInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AmmInitPoolInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(lp_mint_proof_lp_mint_proof_size: number | bigint, pool_proof_pool_proof_size: number | bigint, vault_one_proof_vault_one_proof_size: number | bigint, vault_two_proof_vault_two_proof_size: number | bigint): bigint {
    const params = AmmInitPoolInstruction.Params.fromValues({
      lp_mint_proof_lp_mint_proof_size: lp_mint_proof_lp_mint_proof_size,
      pool_proof_pool_proof_size: pool_proof_pool_proof_size,
      vault_one_proof_vault_one_proof_size: vault_one_proof_vault_one_proof_size,
      vault_two_proof_vault_two_proof_size: vault_two_proof_vault_two_proof_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: AmmInitPoolInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["lp_mint_proof.lp_mint_proof_size"] = params.lp_mint_proof_lp_mint_proof_size;
    record["pool_proof.pool_proof_size"] = params.pool_proof_pool_proof_size;
    record["vault_one_proof.vault_one_proof_size"] = params.vault_one_proof_vault_one_proof_size;
    record["vault_two_proof.vault_two_proof_size"] = params.vault_two_proof_vault_two_proof_size;
    return record;
  }

  static footprintIrFromParams(params: AmmInitPoolInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: AmmInitPoolInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AmmInitPoolInstruction');
    return __tnBigIntToNumber(irResult, 'AmmInitPoolInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { lp_mint_proof_lp_mint_proof_size: number | bigint, pool_proof_pool_proof_size: number | bigint, vault_one_proof_vault_one_proof_size: number | bigint, vault_two_proof_vault_two_proof_size: number | bigint }): number {
    const params = AmmInitPoolInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: AmmInitPoolInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: AmmInitPoolInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: AmmInitPoolInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'AmmInitPoolInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'AmmInitPoolInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: AmmInitPoolInstruction.Params }): AmmInitPoolInstruction | null {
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
    const state = new AmmInitPoolInstruction(buffer, cached);
    return state;
  }


}

export namespace AmmInitPoolInstruction {
  export type Params = {
    /** ABI path: lp_mint_proof.lp_mint_proof_size */
    readonly lp_mint_proof_lp_mint_proof_size: bigint;
    /** ABI path: pool_proof.pool_proof_size */
    readonly pool_proof_pool_proof_size: bigint;
    /** ABI path: vault_one_proof.vault_one_proof_size */
    readonly vault_one_proof_vault_one_proof_size: bigint;
    /** ABI path: vault_two_proof.vault_two_proof_size */
    readonly vault_two_proof_vault_two_proof_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    lp_mint_proof_lp_mint_proof_size: "lp_mint_proof.lp_mint_proof_size",
    pool_proof_pool_proof_size: "pool_proof.pool_proof_size",
    vault_one_proof_vault_one_proof_size: "vault_one_proof.vault_one_proof_size",
    vault_two_proof_vault_two_proof_size: "vault_two_proof.vault_two_proof_size",
  } as const);

  export const Params = {
    fromValues(input: { lp_mint_proof_lp_mint_proof_size: number | bigint, pool_proof_pool_proof_size: number | bigint, vault_one_proof_vault_one_proof_size: number | bigint, vault_two_proof_vault_two_proof_size: number | bigint }): Params {
      return {
        lp_mint_proof_lp_mint_proof_size: __tnToBigInt(input.lp_mint_proof_lp_mint_proof_size),
        pool_proof_pool_proof_size: __tnToBigInt(input.pool_proof_pool_proof_size),
        vault_one_proof_vault_one_proof_size: __tnToBigInt(input.vault_one_proof_vault_one_proof_size),
        vault_two_proof_vault_two_proof_size: __tnToBigInt(input.vault_two_proof_vault_two_proof_size),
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

  export function params(input: { lp_mint_proof_lp_mint_proof_size: number | bigint, pool_proof_pool_proof_size: number | bigint, vault_one_proof_vault_one_proof_size: number | bigint, vault_two_proof_vault_two_proof_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class AmmInitPoolInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: AmmInitPoolInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: AmmInitPoolInstruction.Params | null = null;
  private __tnFam_pool_proof: Uint8Array | null = null;
  private __tnFam_pool_proofCount: number | null = null;
  private __tnFamWriter_pool_proof?: __TnFamWriterResult<AmmInitPoolInstructionBuilder>;
  private __tnFam_lp_mint_proof: Uint8Array | null = null;
  private __tnFam_lp_mint_proofCount: number | null = null;
  private __tnFamWriter_lp_mint_proof?: __TnFamWriterResult<AmmInitPoolInstructionBuilder>;
  private __tnFam_vault_one_proof: Uint8Array | null = null;
  private __tnFam_vault_one_proofCount: number | null = null;
  private __tnFamWriter_vault_one_proof?: __TnFamWriterResult<AmmInitPoolInstructionBuilder>;
  private __tnFam_vault_two_proof: Uint8Array | null = null;
  private __tnFam_vault_two_proofCount: number | null = null;
  private __tnFamWriter_vault_two_proof?: __TnFamWriterResult<AmmInitPoolInstructionBuilder>;

  constructor() {
    this.buffer = new Uint8Array(82);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_payer_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_pool_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_lp_mint_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_vault_one_account_idx(value: number): this {
    this.view.setUint16(6, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_vault_two_account_idx(value: number): this {
    this.view.setUint16(8, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_mint_one_account_idx(value: number): this {
    this.view.setUint16(10, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_mint_two_account_idx(value: number): this {
    this.view.setUint16(12, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_token_program_account_idx(value: number): this {
    this.view.setUint16(14, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_swap_fee_bps(value: number): this {
    this.view.setUint16(16, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_lp_mint_seed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("lp_mint_seed expects 32 bytes");
    this.buffer.set(value, 18);
    this.__tnInvalidate();
    return this;
  }

  set_pool_proof_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(50, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_lp_mint_proof_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(58, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_vault_one_proof_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(66, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_vault_two_proof_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(74, cast, true);
    this.__tnInvalidate();
    return this;
  }

  pool_proof(): __TnFamWriterResult<AmmInitPoolInstructionBuilder> {
    if (!this.__tnFamWriter_pool_proof) {
      this.__tnFamWriter_pool_proof = __tnCreateFamWriter(this, "pool_proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_pool_proof = bytes;
        this.__tnFam_pool_proofCount = elementCount;
        this.set_pool_proof_size(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_pool_proof!;
  }

  lp_mint_proof(): __TnFamWriterResult<AmmInitPoolInstructionBuilder> {
    if (!this.__tnFamWriter_lp_mint_proof) {
      this.__tnFamWriter_lp_mint_proof = __tnCreateFamWriter(this, "lp_mint_proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_lp_mint_proof = bytes;
        this.__tnFam_lp_mint_proofCount = elementCount;
        this.set_lp_mint_proof_size(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_lp_mint_proof!;
  }

  vault_one_proof(): __TnFamWriterResult<AmmInitPoolInstructionBuilder> {
    if (!this.__tnFamWriter_vault_one_proof) {
      this.__tnFamWriter_vault_one_proof = __tnCreateFamWriter(this, "vault_one_proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_vault_one_proof = bytes;
        this.__tnFam_vault_one_proofCount = elementCount;
        this.set_vault_one_proof_size(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_vault_one_proof!;
  }

  vault_two_proof(): __TnFamWriterResult<AmmInitPoolInstructionBuilder> {
    if (!this.__tnFamWriter_vault_two_proof) {
      this.__tnFamWriter_vault_two_proof = __tnCreateFamWriter(this, "vault_two_proof", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        this.__tnFam_vault_two_proof = bytes;
        this.__tnFam_vault_two_proofCount = elementCount;
        this.set_vault_two_proof_size(__tnToBigInt(elementCount));
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_vault_two_proof!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_pool_proofCount !== null) this.set_pool_proof_size(__tnToBigInt(this.__tnFam_pool_proofCount));
    if (this.__tnFam_lp_mint_proofCount !== null) this.set_lp_mint_proof_size(__tnToBigInt(this.__tnFam_lp_mint_proofCount));
    if (this.__tnFam_vault_one_proofCount !== null) this.set_vault_one_proof_size(__tnToBigInt(this.__tnFam_vault_one_proofCount));
    if (this.__tnFam_vault_two_proofCount !== null) this.set_vault_two_proof_size(__tnToBigInt(this.__tnFam_vault_two_proofCount));
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = AmmInitPoolInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = AmmInitPoolInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("AmmInitPoolInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): AmmInitPoolInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = AmmInitPoolInstruction.from_array(buffer, { params });
    if (!view) throw new Error("AmmInitPoolInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): AmmInitPoolInstruction {
    return this.finish();
  }

  dynamicParams(): AmmInitPoolInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): AmmInitPoolInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = AmmInitPoolInstruction.Params.fromValues({
      lp_mint_proof_lp_mint_proof_size: (() => { if (this.__tnFam_lp_mint_proofCount === null) throw new Error("AmmInitPoolInstructionBuilder: field 'lp_mint_proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_lp_mint_proofCount); })(),
      pool_proof_pool_proof_size: (() => { if (this.__tnFam_pool_proofCount === null) throw new Error("AmmInitPoolInstructionBuilder: field 'pool_proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_pool_proofCount); })(),
      vault_one_proof_vault_one_proof_size: (() => { if (this.__tnFam_vault_one_proofCount === null) throw new Error("AmmInitPoolInstructionBuilder: field 'vault_one_proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_vault_one_proofCount); })(),
      vault_two_proof_vault_two_proof_size: (() => { if (this.__tnFam_vault_two_proofCount === null) throw new Error("AmmInitPoolInstructionBuilder: field 'vault_two_proof' must be written before computing params"); return __tnToBigInt(this.__tnFam_vault_two_proofCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_pool_proof_bytes = this.__tnFam_pool_proof;
    if (!__tnLocal_pool_proof_bytes) throw new Error("AmmInitPoolInstructionBuilder: field 'pool_proof' must be written before build");
    target.set(__tnLocal_pool_proof_bytes, cursor);
    cursor += __tnLocal_pool_proof_bytes.length;
    const __tnLocal_lp_mint_proof_bytes = this.__tnFam_lp_mint_proof;
    if (!__tnLocal_lp_mint_proof_bytes) throw new Error("AmmInitPoolInstructionBuilder: field 'lp_mint_proof' must be written before build");
    target.set(__tnLocal_lp_mint_proof_bytes, cursor);
    cursor += __tnLocal_lp_mint_proof_bytes.length;
    const __tnLocal_vault_one_proof_bytes = this.__tnFam_vault_one_proof;
    if (!__tnLocal_vault_one_proof_bytes) throw new Error("AmmInitPoolInstructionBuilder: field 'vault_one_proof' must be written before build");
    target.set(__tnLocal_vault_one_proof_bytes, cursor);
    cursor += __tnLocal_vault_one_proof_bytes.length;
    const __tnLocal_vault_two_proof_bytes = this.__tnFam_vault_two_proof;
    if (!__tnLocal_vault_two_proof_bytes) throw new Error("AmmInitPoolInstructionBuilder: field 'vault_two_proof' must be written before build");
    target.set(__tnLocal_vault_two_proof_bytes, cursor);
    cursor += __tnLocal_vault_two_proof_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: AmmInitPoolInstruction.Params): void {
    const result = AmmInitPoolInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ AmmInitPoolInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("AmmInitPoolInstruction", (params) => AmmInitPoolInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("AmmInitPoolInstruction", (buffer, params) => AmmInitPoolInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AmmInitPoolInstruction", (buffer) => { const result = AmmInitPoolInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
