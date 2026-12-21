/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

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

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR MarketAccount ----- */

const __tn_ir_MarketAccount = {
  typeName: "MarketAccount",
  root: { op: "const", value: 223n }
} as const;

export class MarketAccount {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketAccount {
    if (!buffer || buffer.length === undefined) throw new Error("MarketAccount.__tnCreateView requires a Uint8Array");
    return new MarketAccount(new Uint8Array(buffer));
  }

  static builder(): MarketAccountBuilder {
    return new MarketAccountBuilder();
  }

  static fromBuilder(builder: MarketAccountBuilder): MarketAccount | null {
    const buffer = builder.build();
    return MarketAccount.from_array(buffer);
  }

  get_status_flags(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_status_flags(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get status_flags(): number {
    return this.get_status_flags();
  }

  set status_flags(value: number) {
    this.set_status_flags(value);
  }

  get_exchange_status_flags(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_exchange_status_flags(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get exchange_status_flags(): number {
    return this.get_exchange_status_flags();
  }

  set exchange_status_flags(value: number) {
    this.set_exchange_status_flags(value);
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

  get_lot_size(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_lot_size(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get lot_size(): bigint {
    return this.get_lot_size();
  }

  set lot_size(value: bigint) {
    this.set_lot_size(value);
  }

  get_tick_size(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_tick_size(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get tick_size(): bigint {
    return this.get_tick_size();
  }

  set tick_size(value: bigint) {
    this.set_tick_size(value);
  }

  get_next_order_id(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_next_order_id(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get next_order_id(): bigint {
    return this.get_next_order_id();
  }

  set next_order_id(value: bigint) {
    this.set_next_order_id(value);
  }

  get_order_entry_pubkey(): Pubkey {
    const offset = 31;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_order_entry_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 31;
    this.buffer.set(sourceBytes, offset);
  }

  get order_entry_pubkey(): Pubkey {
    return this.get_order_entry_pubkey();
  }

  set order_entry_pubkey(value: Pubkey) {
    this.set_order_entry_pubkey(value);
  }

  get_bids_cbook_pubkey(): Pubkey {
    const offset = 63;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_bids_cbook_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 63;
    this.buffer.set(sourceBytes, offset);
  }

  get bids_cbook_pubkey(): Pubkey {
    return this.get_bids_cbook_pubkey();
  }

  set bids_cbook_pubkey(value: Pubkey) {
    this.set_bids_cbook_pubkey(value);
  }

  get_asks_cbook_pubkey(): Pubkey {
    const offset = 95;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_asks_cbook_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 95;
    this.buffer.set(sourceBytes, offset);
  }

  get asks_cbook_pubkey(): Pubkey {
    return this.get_asks_cbook_pubkey();
  }

  set asks_cbook_pubkey(value: Pubkey) {
    this.set_asks_cbook_pubkey(value);
  }

  get_base_vault_pubkey(): Pubkey {
    const offset = 127;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_base_vault_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 127;
    this.buffer.set(sourceBytes, offset);
  }

  get base_vault_pubkey(): Pubkey {
    return this.get_base_vault_pubkey();
  }

  set base_vault_pubkey(value: Pubkey) {
    this.set_base_vault_pubkey(value);
  }

  get_quote_vault_pubkey(): Pubkey {
    const offset = 159;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_quote_vault_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 159;
    this.buffer.set(sourceBytes, offset);
  }

  get quote_vault_pubkey(): Pubkey {
    return this.get_quote_vault_pubkey();
  }

  set quote_vault_pubkey(value: Pubkey) {
    this.set_quote_vault_pubkey(value);
  }

  get_market_authority_pubkey(): Pubkey {
    const offset = 191;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market_authority_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 191;
    this.buffer.set(sourceBytes, offset);
  }

  get market_authority_pubkey(): Pubkey {
    return this.get_market_authority_pubkey();
  }

  set market_authority_pubkey(value: Pubkey) {
    this.set_market_authority_pubkey(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketAccount, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketAccount');
    }
    return __tnBigIntToNumber(irResult, 'MarketAccount::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 223) return { ok: false, code: "tn.buffer_too_small", consumed: 223 };
    return { ok: true, consumed: 223 };
  }

  static from_array(buffer: Uint8Array): MarketAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketAccount(buffer);
  }

}

export class MarketAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(223);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_status_flags(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_exchange_status_flags(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 5) throw new Error("reserved0 expects 5 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 2 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_lot_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  set_tick_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    return this;
  }

  set_next_order_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    return this;
  }

  set_order_entry_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("order_entry_pubkey expects 32 bytes");
    this.buffer.set(value, 31);
    return this;
  }

  set_bids_cbook_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("bids_cbook_pubkey expects 32 bytes");
    this.buffer.set(value, 63);
    return this;
  }

  set_asks_cbook_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("asks_cbook_pubkey expects 32 bytes");
    this.buffer.set(value, 95);
    return this;
  }

  set_base_vault_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("base_vault_pubkey expects 32 bytes");
    this.buffer.set(value, 127);
    return this;
  }

  set_quote_vault_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("quote_vault_pubkey expects 32 bytes");
    this.buffer.set(value, 159);
    return this;
  }

  set_market_authority_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market_authority_pubkey expects 32 bytes");
    this.buffer.set(value, 191);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketAccount", MarketAccount.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketAccount", MarketAccount.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketAccount {
    const view = MarketAccount.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketAccount");
    return view;
  }
}

__tnRegisterFootprint("MarketAccount", (params) => MarketAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketAccount", (buffer, params) => MarketAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketAccount", (buffer) => { const result = MarketAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
