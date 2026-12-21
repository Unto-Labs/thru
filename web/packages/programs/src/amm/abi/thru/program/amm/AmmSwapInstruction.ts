/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnBuilderValidateOrThrow,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnToBigInt,
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR AmmSwapInstruction ----- */

const __tn_ir_AmmSwapInstruction = {
  typeName: "AmmSwapInstruction",
  root: { op: "const", value: 32n }
} as const;

export class AmmSwapInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AmmSwapInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("AmmSwapInstruction.__tnCreateView requires a Uint8Array");
    return new AmmSwapInstruction(new Uint8Array(buffer));
  }

  static builder(): AmmSwapInstructionBuilder {
    return new AmmSwapInstructionBuilder();
  }

  static fromBuilder(builder: AmmSwapInstructionBuilder): AmmSwapInstruction | null {
    const buffer = builder.build();
    return AmmSwapInstruction.from_array(buffer);
  }

  get_pool_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_pool_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get pool_account_idx(): number {
    return this.get_pool_account_idx();
  }

  set pool_account_idx(value: number) {
    this.set_pool_account_idx(value);
  }

  get_user_transfer_authority_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_user_transfer_authority_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get user_transfer_authority_idx(): number {
    return this.get_user_transfer_authority_idx();
  }

  set user_transfer_authority_idx(value: number) {
    this.set_user_transfer_authority_idx(value);
  }

  get_user_input_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_user_input_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get user_input_account_idx(): number {
    return this.get_user_input_account_idx();
  }

  set user_input_account_idx(value: number) {
    this.set_user_input_account_idx(value);
  }

  get_user_output_account_idx(): number {
    const offset = 6;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_user_output_account_idx(value: number): void {
    const offset = 6;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get user_output_account_idx(): number {
    return this.get_user_output_account_idx();
  }

  set user_output_account_idx(value: number) {
    this.set_user_output_account_idx(value);
  }

  get_vault_input_account_idx(): number {
    const offset = 8;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_input_account_idx(value: number): void {
    const offset = 8;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_input_account_idx(): number {
    return this.get_vault_input_account_idx();
  }

  set vault_input_account_idx(value: number) {
    this.set_vault_input_account_idx(value);
  }

  get_vault_output_account_idx(): number {
    const offset = 10;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_output_account_idx(value: number): void {
    const offset = 10;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_output_account_idx(): number {
    return this.get_vault_output_account_idx();
  }

  set vault_output_account_idx(value: number) {
    this.set_vault_output_account_idx(value);
  }

  get_lp_mint_account_idx(): number {
    const offset = 12;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_lp_mint_account_idx(value: number): void {
    const offset = 12;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get lp_mint_account_idx(): number {
    return this.get_lp_mint_account_idx();
  }

  set lp_mint_account_idx(value: number) {
    this.set_lp_mint_account_idx(value);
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

  get_amount_in(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount_in(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount_in(): bigint {
    return this.get_amount_in();
  }

  set amount_in(value: bigint) {
    this.set_amount_in(value);
  }

  get_min_amount_out(): bigint {
    const offset = 24;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_min_amount_out(value: bigint): void {
    const offset = 24;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get min_amount_out(): bigint {
    return this.get_min_amount_out();
  }

  set min_amount_out(value: bigint) {
    this.set_min_amount_out(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AmmSwapInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AmmSwapInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(): bigint {
    return this.__tnFootprintInternal(Object.create(null));
  }

  static footprint(): number {
    const irResult = this.footprintIr();
      const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) {
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AmmSwapInstruction');
    }
    return __tnBigIntToNumber(irResult, 'AmmSwapInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 32) return { ok: false, code: "tn.buffer_too_small", consumed: 32 };
    return { ok: true, consumed: 32 };
  }

  static new(pool_account_idx: number, user_transfer_authority_idx: number, user_input_account_idx: number, user_output_account_idx: number, vault_input_account_idx: number, vault_output_account_idx: number, lp_mint_account_idx: number, token_program_account_idx: number, amount_in: bigint, min_amount_out: bigint): AmmSwapInstruction {
    const buffer = new Uint8Array(32);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, pool_account_idx, true); /* pool_account_idx (little-endian) */
    view.setUint16(2, user_transfer_authority_idx, true); /* user_transfer_authority_idx (little-endian) */
    view.setUint16(4, user_input_account_idx, true); /* user_input_account_idx (little-endian) */
    view.setUint16(6, user_output_account_idx, true); /* user_output_account_idx (little-endian) */
    view.setUint16(8, vault_input_account_idx, true); /* vault_input_account_idx (little-endian) */
    view.setUint16(10, vault_output_account_idx, true); /* vault_output_account_idx (little-endian) */
    view.setUint16(12, lp_mint_account_idx, true); /* lp_mint_account_idx (little-endian) */
    view.setUint16(14, token_program_account_idx, true); /* token_program_account_idx (little-endian) */
    view.setBigUint64(16, amount_in, true); /* amount_in (little-endian) */
    view.setBigUint64(24, min_amount_out, true); /* min_amount_out (little-endian) */

    return new AmmSwapInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): AmmSwapInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AmmSwapInstruction(buffer);
  }

}

export class AmmSwapInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(32);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_pool_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_user_transfer_authority_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_user_input_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_user_output_account_idx(value: number): this {
    this.view.setUint16(6, value, true);
    return this;
  }

  set_vault_input_account_idx(value: number): this {
    this.view.setUint16(8, value, true);
    return this;
  }

  set_vault_output_account_idx(value: number): this {
    this.view.setUint16(10, value, true);
    return this;
  }

  set_lp_mint_account_idx(value: number): this {
    this.view.setUint16(12, value, true);
    return this;
  }

  set_token_program_account_idx(value: number): this {
    this.view.setUint16(14, value, true);
    return this;
  }

  set_amount_in(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(16, cast, true);
    return this;
  }

  set_min_amount_out(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(24, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AmmSwapInstruction", AmmSwapInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AmmSwapInstruction", AmmSwapInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AmmSwapInstruction {
    const view = AmmSwapInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AmmSwapInstruction");
    return view;
  }
}

__tnRegisterFootprint("AmmSwapInstruction", (params) => AmmSwapInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("AmmSwapInstruction", (buffer, params) => AmmSwapInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AmmSwapInstruction", (buffer) => { const result = AmmSwapInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
