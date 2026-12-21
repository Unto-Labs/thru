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

/* ----- TYPE DEFINITION FOR AmmAddLiquidityInstruction ----- */

const __tn_ir_AmmAddLiquidityInstruction = {
  typeName: "AmmAddLiquidityInstruction",
  root: { op: "const", value: 42n }
} as const;

export class AmmAddLiquidityInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AmmAddLiquidityInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("AmmAddLiquidityInstruction.__tnCreateView requires a Uint8Array");
    return new AmmAddLiquidityInstruction(new Uint8Array(buffer));
  }

  static builder(): AmmAddLiquidityInstructionBuilder {
    return new AmmAddLiquidityInstructionBuilder();
  }

  static fromBuilder(builder: AmmAddLiquidityInstructionBuilder): AmmAddLiquidityInstruction | null {
    const buffer = builder.build();
    return AmmAddLiquidityInstruction.from_array(buffer);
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

  get_depositor_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_depositor_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get depositor_account_idx(): number {
    return this.get_depositor_account_idx();
  }

  set depositor_account_idx(value: number) {
    this.set_depositor_account_idx(value);
  }

  get_depositor_token_one_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_depositor_token_one_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get depositor_token_one_account_idx(): number {
    return this.get_depositor_token_one_account_idx();
  }

  set depositor_token_one_account_idx(value: number) {
    this.set_depositor_token_one_account_idx(value);
  }

  get_depositor_token_two_account_idx(): number {
    const offset = 6;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_depositor_token_two_account_idx(value: number): void {
    const offset = 6;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get depositor_token_two_account_idx(): number {
    return this.get_depositor_token_two_account_idx();
  }

  set depositor_token_two_account_idx(value: number) {
    this.set_depositor_token_two_account_idx(value);
  }

  get_depositor_lp_account_idx(): number {
    const offset = 8;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_depositor_lp_account_idx(value: number): void {
    const offset = 8;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get depositor_lp_account_idx(): number {
    return this.get_depositor_lp_account_idx();
  }

  set depositor_lp_account_idx(value: number) {
    this.set_depositor_lp_account_idx(value);
  }

  get_vault_one_account_idx(): number {
    const offset = 10;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_one_account_idx(value: number): void {
    const offset = 10;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_one_account_idx(): number {
    return this.get_vault_one_account_idx();
  }

  set vault_one_account_idx(value: number) {
    this.set_vault_one_account_idx(value);
  }

  get_vault_two_account_idx(): number {
    const offset = 12;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_vault_two_account_idx(value: number): void {
    const offset = 12;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get vault_two_account_idx(): number {
    return this.get_vault_two_account_idx();
  }

  set vault_two_account_idx(value: number) {
    this.set_vault_two_account_idx(value);
  }

  get_lp_mint_account_idx(): number {
    const offset = 14;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_lp_mint_account_idx(value: number): void {
    const offset = 14;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get lp_mint_account_idx(): number {
    return this.get_lp_mint_account_idx();
  }

  set lp_mint_account_idx(value: number) {
    this.set_lp_mint_account_idx(value);
  }

  get_token_program_account_idx(): number {
    const offset = 16;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_token_program_account_idx(value: number): void {
    const offset = 16;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get token_program_account_idx(): number {
    return this.get_token_program_account_idx();
  }

  set token_program_account_idx(value: number) {
    this.set_token_program_account_idx(value);
  }

  get_max_amount_mint_one(): bigint {
    const offset = 18;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_amount_mint_one(value: bigint): void {
    const offset = 18;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_amount_mint_one(): bigint {
    return this.get_max_amount_mint_one();
  }

  set max_amount_mint_one(value: bigint) {
    this.set_max_amount_mint_one(value);
  }

  get_max_amount_mint_two(): bigint {
    const offset = 26;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_amount_mint_two(value: bigint): void {
    const offset = 26;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_amount_mint_two(): bigint {
    return this.get_max_amount_mint_two();
  }

  set max_amount_mint_two(value: bigint) {
    this.set_max_amount_mint_two(value);
  }

  get_min_lp_out(): bigint {
    const offset = 34;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_min_lp_out(value: bigint): void {
    const offset = 34;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get min_lp_out(): bigint {
    return this.get_min_lp_out();
  }

  set min_lp_out(value: bigint) {
    this.set_min_lp_out(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AmmAddLiquidityInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AmmAddLiquidityInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AmmAddLiquidityInstruction');
    }
    return __tnBigIntToNumber(irResult, 'AmmAddLiquidityInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 42) return { ok: false, code: "tn.buffer_too_small", consumed: 42 };
    return { ok: true, consumed: 42 };
  }

  static new(pool_account_idx: number, depositor_account_idx: number, depositor_token_one_account_idx: number, depositor_token_two_account_idx: number, depositor_lp_account_idx: number, vault_one_account_idx: number, vault_two_account_idx: number, lp_mint_account_idx: number, token_program_account_idx: number, max_amount_mint_one: bigint, max_amount_mint_two: bigint, min_lp_out: bigint): AmmAddLiquidityInstruction {
    const buffer = new Uint8Array(42);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, pool_account_idx, true); /* pool_account_idx (little-endian) */
    view.setUint16(2, depositor_account_idx, true); /* depositor_account_idx (little-endian) */
    view.setUint16(4, depositor_token_one_account_idx, true); /* depositor_token_one_account_idx (little-endian) */
    view.setUint16(6, depositor_token_two_account_idx, true); /* depositor_token_two_account_idx (little-endian) */
    view.setUint16(8, depositor_lp_account_idx, true); /* depositor_lp_account_idx (little-endian) */
    view.setUint16(10, vault_one_account_idx, true); /* vault_one_account_idx (little-endian) */
    view.setUint16(12, vault_two_account_idx, true); /* vault_two_account_idx (little-endian) */
    view.setUint16(14, lp_mint_account_idx, true); /* lp_mint_account_idx (little-endian) */
    view.setUint16(16, token_program_account_idx, true); /* token_program_account_idx (little-endian) */
    view.setBigUint64(18, max_amount_mint_one, true); /* max_amount_mint_one (little-endian) */
    view.setBigUint64(26, max_amount_mint_two, true); /* max_amount_mint_two (little-endian) */
    view.setBigUint64(34, min_lp_out, true); /* min_lp_out (little-endian) */

    return new AmmAddLiquidityInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): AmmAddLiquidityInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AmmAddLiquidityInstruction(buffer);
  }

}

export class AmmAddLiquidityInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(42);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_pool_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_depositor_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_depositor_token_one_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_depositor_token_two_account_idx(value: number): this {
    this.view.setUint16(6, value, true);
    return this;
  }

  set_depositor_lp_account_idx(value: number): this {
    this.view.setUint16(8, value, true);
    return this;
  }

  set_vault_one_account_idx(value: number): this {
    this.view.setUint16(10, value, true);
    return this;
  }

  set_vault_two_account_idx(value: number): this {
    this.view.setUint16(12, value, true);
    return this;
  }

  set_lp_mint_account_idx(value: number): this {
    this.view.setUint16(14, value, true);
    return this;
  }

  set_token_program_account_idx(value: number): this {
    this.view.setUint16(16, value, true);
    return this;
  }

  set_max_amount_mint_one(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(18, cast, true);
    return this;
  }

  set_max_amount_mint_two(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(26, cast, true);
    return this;
  }

  set_min_lp_out(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(34, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AmmAddLiquidityInstruction", AmmAddLiquidityInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AmmAddLiquidityInstruction", AmmAddLiquidityInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AmmAddLiquidityInstruction {
    const view = AmmAddLiquidityInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AmmAddLiquidityInstruction");
    return view;
  }
}

__tnRegisterFootprint("AmmAddLiquidityInstruction", (params) => AmmAddLiquidityInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("AmmAddLiquidityInstruction", (buffer, params) => AmmAddLiquidityInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AmmAddLiquidityInstruction", (buffer) => { const result = AmmAddLiquidityInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
