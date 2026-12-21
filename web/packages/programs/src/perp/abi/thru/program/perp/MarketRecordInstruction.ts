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

/* ----- TYPE DEFINITION FOR MarketRecordInstruction ----- */

const __tn_ir_MarketRecordInstruction = {
  typeName: "MarketRecordInstruction",
  root: { op: "const", value: 31n }
} as const;

export class MarketRecordInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketRecordInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarketRecordInstruction.__tnCreateView requires a Uint8Array");
    return new MarketRecordInstruction(new Uint8Array(buffer));
  }

  static builder(): MarketRecordInstructionBuilder {
    return new MarketRecordInstructionBuilder();
  }

  static fromBuilder(builder: MarketRecordInstructionBuilder): MarketRecordInstruction | null {
    const buffer = builder.build();
    return MarketRecordInstruction.from_array(buffer);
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

  get_seat_arena_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_seat_arena_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get seat_arena_account_idx(): number {
    return this.get_seat_arena_account_idx();
  }

  set seat_arena_account_idx(value: number) {
    this.set_seat_arena_account_idx(value);
  }

  get_order_arena_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_order_arena_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get order_arena_account_idx(): number {
    return this.get_order_arena_account_idx();
  }

  set order_arena_account_idx(value: number) {
    this.set_order_arena_account_idx(value);
  }

  get_bids_cbook_account_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_bids_cbook_account_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get bids_cbook_account_idx(): number {
    return this.get_bids_cbook_account_idx();
  }

  set bids_cbook_account_idx(value: number) {
    this.set_bids_cbook_account_idx(value);
  }

  get_asks_cbook_account_idx(): number {
    const offset = 7;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_asks_cbook_account_idx(value: number): void {
    const offset = 7;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get asks_cbook_account_idx(): number {
    return this.get_asks_cbook_account_idx();
  }

  set asks_cbook_account_idx(value: number) {
    this.set_asks_cbook_account_idx(value);
  }

  get_seat_authority_account_idx(): number {
    const offset = 9;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_seat_authority_account_idx(value: number): void {
    const offset = 9;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get seat_authority_account_idx(): number {
    return this.get_seat_authority_account_idx();
  }

  set seat_authority_account_idx(value: number) {
    this.set_seat_authority_account_idx(value);
  }

  get_seat_idx(): number {
    const offset = 11;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_seat_idx(value: number): void {
    const offset = 11;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get seat_idx(): number {
    return this.get_seat_idx();
  }

  set seat_idx(value: number) {
    this.set_seat_idx(value);
  }

  get_exchange_meta_account_idx(): number {
    const offset = 15;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_meta_account_idx(value: number): void {
    const offset = 15;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_meta_account_idx(): number {
    return this.get_exchange_meta_account_idx();
  }

  set exchange_meta_account_idx(value: number) {
    this.set_exchange_meta_account_idx(value);
  }

  get_token_program_idx(): number {
    const offset = 17;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_token_program_idx(value: number): void {
    const offset = 17;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get token_program_idx(): number {
    return this.get_token_program_idx();
  }

  set token_program_idx(value: number) {
    this.set_token_program_idx(value);
  }

  get_quote_vault_account_idx(): number {
    const offset = 19;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_quote_vault_account_idx(value: number): void {
    const offset = 19;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get quote_vault_account_idx(): number {
    return this.get_quote_vault_account_idx();
  }

  set quote_vault_account_idx(value: number) {
    this.set_quote_vault_account_idx(value);
  }

  get_market_authority_account_idx(): number {
    const offset = 21;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_market_authority_account_idx(value: number): void {
    const offset = 21;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get market_authority_account_idx(): number {
    return this.get_market_authority_account_idx();
  }

  set market_authority_account_idx(value: number) {
    this.set_market_authority_account_idx(value);
  }

  get_oracle_feed_account_idx(): number {
    const offset = 23;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_oracle_feed_account_idx(value: number): void {
    const offset = 23;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get oracle_feed_account_idx(): number {
    return this.get_oracle_feed_account_idx();
  }

  set oracle_feed_account_idx(value: number) {
    this.set_oracle_feed_account_idx(value);
  }

  get_builder_seat_idx(): number {
    const offset = 25;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_builder_seat_idx(value: number): void {
    const offset = 25;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get builder_seat_idx(): number {
    return this.get_builder_seat_idx();
  }

  set builder_seat_idx(value: number) {
    this.set_builder_seat_idx(value);
  }

  get_builder_fee_ppm(): number {
    const offset = 27;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_builder_fee_ppm(value: number): void {
    const offset = 27;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get builder_fee_ppm(): number {
    return this.get_builder_fee_ppm();
  }

  set builder_fee_ppm(value: number) {
    this.set_builder_fee_ppm(value);
  }

  get_platform_config_account_idx(): number {
    const offset = 29;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_platform_config_account_idx(value: number): void {
    const offset = 29;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get platform_config_account_idx(): number {
    return this.get_platform_config_account_idx();
  }

  set platform_config_account_idx(value: number) {
    this.set_platform_config_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketRecordInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketRecordInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketRecordInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarketRecordInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 31) return { ok: false, code: "tn.buffer_too_small", consumed: 31 };
    return { ok: true, consumed: 31 };
  }

  static new(market_record_idx: number, seat_arena_account_idx: number, order_arena_account_idx: number, bids_cbook_account_idx: number, asks_cbook_account_idx: number, seat_authority_account_idx: number, seat_idx: number, exchange_meta_account_idx: number, token_program_idx: number, quote_vault_account_idx: number, market_authority_account_idx: number, oracle_feed_account_idx: number, builder_seat_idx: number, builder_fee_ppm: number, platform_config_account_idx: number): MarketRecordInstruction {
    const buffer = new Uint8Array(31);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, seat_arena_account_idx, true); /* seat_arena_account_idx (little-endian) */
    view.setUint16(3, order_arena_account_idx, true); /* order_arena_account_idx (little-endian) */
    view.setUint16(5, bids_cbook_account_idx, true); /* bids_cbook_account_idx (little-endian) */
    view.setUint16(7, asks_cbook_account_idx, true); /* asks_cbook_account_idx (little-endian) */
    view.setUint16(9, seat_authority_account_idx, true); /* seat_authority_account_idx (little-endian) */
    view.setUint32(11, seat_idx, true); /* seat_idx (little-endian) */
    view.setUint16(15, exchange_meta_account_idx, true); /* exchange_meta_account_idx (little-endian) */
    view.setUint16(17, token_program_idx, true); /* token_program_idx (little-endian) */
    view.setUint16(19, quote_vault_account_idx, true); /* quote_vault_account_idx (little-endian) */
    view.setUint16(21, market_authority_account_idx, true); /* market_authority_account_idx (little-endian) */
    view.setUint16(23, oracle_feed_account_idx, true); /* oracle_feed_account_idx (little-endian) */
    view.setUint16(25, builder_seat_idx, true); /* builder_seat_idx (little-endian) */
    view.setUint16(27, builder_fee_ppm, true); /* builder_fee_ppm (little-endian) */
    view.setUint16(29, platform_config_account_idx, true); /* platform_config_account_idx (little-endian) */

    return new MarketRecordInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MarketRecordInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketRecordInstruction(buffer);
  }

}

export class MarketRecordInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(31);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_seat_arena_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_order_arena_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_bids_cbook_account_idx(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_asks_cbook_account_idx(value: number): this {
    this.view.setUint16(7, value, true);
    return this;
  }

  set_seat_authority_account_idx(value: number): this {
    this.view.setUint16(9, value, true);
    return this;
  }

  set_seat_idx(value: number): this {
    this.view.setUint32(11, value, true);
    return this;
  }

  set_exchange_meta_account_idx(value: number): this {
    this.view.setUint16(15, value, true);
    return this;
  }

  set_token_program_idx(value: number): this {
    this.view.setUint16(17, value, true);
    return this;
  }

  set_quote_vault_account_idx(value: number): this {
    this.view.setUint16(19, value, true);
    return this;
  }

  set_market_authority_account_idx(value: number): this {
    this.view.setUint16(21, value, true);
    return this;
  }

  set_oracle_feed_account_idx(value: number): this {
    this.view.setUint16(23, value, true);
    return this;
  }

  set_builder_seat_idx(value: number): this {
    this.view.setUint16(25, value, true);
    return this;
  }

  set_builder_fee_ppm(value: number): this {
    this.view.setUint16(27, value, true);
    return this;
  }

  set_platform_config_account_idx(value: number): this {
    this.view.setUint16(29, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketRecordInstruction", MarketRecordInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketRecordInstruction", MarketRecordInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketRecordInstruction {
    const view = MarketRecordInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketRecordInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarketRecordInstruction", (params) => MarketRecordInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketRecordInstruction", (buffer, params) => MarketRecordInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketRecordInstruction", (buffer) => { const result = MarketRecordInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
