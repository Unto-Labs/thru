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

/* ----- TYPE DEFINITION FOR MarketSetVaultInstruction ----- */

const __tn_ir_MarketSetVaultInstruction = {
  typeName: "MarketSetVaultInstruction",
  root: { op: "const", value: 7n }
} as const;

export class MarketSetVaultInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketSetVaultInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarketSetVaultInstruction.__tnCreateView requires a Uint8Array");
    return new MarketSetVaultInstruction(new Uint8Array(buffer));
  }

  static builder(): MarketSetVaultInstructionBuilder {
    return new MarketSetVaultInstructionBuilder();
  }

  static fromBuilder(builder: MarketSetVaultInstructionBuilder): MarketSetVaultInstruction | null {
    const buffer = builder.build();
    return MarketSetVaultInstruction.from_array(buffer);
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

  get_exchange_admin_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_admin_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_admin_account_idx(): number {
    return this.get_exchange_admin_account_idx();
  }

  set exchange_admin_account_idx(value: number) {
    this.set_exchange_admin_account_idx(value);
  }

  get_new_vault_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_new_vault_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get new_vault_account_idx(): number {
    return this.get_new_vault_account_idx();
  }

  set new_vault_account_idx(value: number) {
    this.set_new_vault_account_idx(value);
  }

  get_donor_arena_account_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_donor_arena_account_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get donor_arena_account_idx(): number {
    return this.get_donor_arena_account_idx();
  }

  set donor_arena_account_idx(value: number) {
    this.set_donor_arena_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketSetVaultInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketSetVaultInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketSetVaultInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarketSetVaultInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 7) return { ok: false, code: "tn.buffer_too_small", consumed: 7 };
    return { ok: true, consumed: 7 };
  }

  static new(market_record_idx: number, exchange_admin_account_idx: number, new_vault_account_idx: number, donor_arena_account_idx: number): MarketSetVaultInstruction {
    const buffer = new Uint8Array(7);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, exchange_admin_account_idx, true); /* exchange_admin_account_idx (little-endian) */
    view.setUint16(3, new_vault_account_idx, true); /* new_vault_account_idx (little-endian) */
    view.setUint16(5, donor_arena_account_idx, true); /* donor_arena_account_idx (little-endian) */

    return new MarketSetVaultInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MarketSetVaultInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketSetVaultInstruction(buffer);
  }

}

export class MarketSetVaultInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(7);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_exchange_admin_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_new_vault_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_donor_arena_account_idx(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketSetVaultInstruction", MarketSetVaultInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketSetVaultInstruction", MarketSetVaultInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketSetVaultInstruction {
    const view = MarketSetVaultInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketSetVaultInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarketSetVaultInstruction", (params) => MarketSetVaultInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketSetVaultInstruction", (buffer, params) => MarketSetVaultInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketSetVaultInstruction", (buffer) => { const result = MarketSetVaultInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
