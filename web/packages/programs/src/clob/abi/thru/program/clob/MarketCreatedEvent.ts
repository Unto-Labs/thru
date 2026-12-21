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

/* ----- TYPE DEFINITION FOR MarketCreatedEvent ----- */

const __tn_ir_MarketCreatedEvent = {
  typeName: "MarketCreatedEvent",
  root: { op: "const", value: 304n }
} as const;

export class MarketCreatedEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketCreatedEvent {
    if (!buffer || buffer.length === undefined) throw new Error("MarketCreatedEvent.__tnCreateView requires a Uint8Array");
    return new MarketCreatedEvent(new Uint8Array(buffer));
  }

  static builder(): MarketCreatedEventBuilder {
    return new MarketCreatedEventBuilder();
  }

  static fromBuilder(builder: MarketCreatedEventBuilder): MarketCreatedEvent | null {
    const buffer = builder.build();
    return MarketCreatedEvent.from_array(buffer);
  }

  get_lot_size(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_lot_size(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get lot_size(): bigint {
    return this.get_lot_size();
  }

  set lot_size(value: bigint) {
    this.set_lot_size(value);
  }

  get_tick_size(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_tick_size(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get tick_size(): bigint {
    return this.get_tick_size();
  }

  set tick_size(value: bigint) {
    this.set_tick_size(value);
  }

  get_base_mint(): Pubkey {
    const offset = 16;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_base_mint(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 16;
    this.buffer.set(sourceBytes, offset);
  }

  get base_mint(): Pubkey {
    return this.get_base_mint();
  }

  set base_mint(value: Pubkey) {
    this.set_base_mint(value);
  }

  get_quote_mint(): Pubkey {
    const offset = 48;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_quote_mint(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 48;
    this.buffer.set(sourceBytes, offset);
  }

  get quote_mint(): Pubkey {
    return this.get_quote_mint();
  }

  set quote_mint(value: Pubkey) {
    this.set_quote_mint(value);
  }

  get_market_authority(): Pubkey {
    const offset = 80;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 80;
    this.buffer.set(sourceBytes, offset);
  }

  get market_authority(): Pubkey {
    return this.get_market_authority();
  }

  set market_authority(value: Pubkey) {
    this.set_market_authority(value);
  }

  get_market(): Pubkey {
    const offset = 112;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 112;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_order_arena(): Pubkey {
    const offset = 144;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_order_arena(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 144;
    this.buffer.set(sourceBytes, offset);
  }

  get order_arena(): Pubkey {
    return this.get_order_arena();
  }

  set order_arena(value: Pubkey) {
    this.set_order_arena(value);
  }

  get_bids_cbook(): Pubkey {
    const offset = 176;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_bids_cbook(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 176;
    this.buffer.set(sourceBytes, offset);
  }

  get bids_cbook(): Pubkey {
    return this.get_bids_cbook();
  }

  set bids_cbook(value: Pubkey) {
    this.set_bids_cbook(value);
  }

  get_asks_cbook(): Pubkey {
    const offset = 208;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_asks_cbook(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 208;
    this.buffer.set(sourceBytes, offset);
  }

  get asks_cbook(): Pubkey {
    return this.get_asks_cbook();
  }

  set asks_cbook(value: Pubkey) {
    this.set_asks_cbook(value);
  }

  get_base_vault(): Pubkey {
    const offset = 240;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_base_vault(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 240;
    this.buffer.set(sourceBytes, offset);
  }

  get base_vault(): Pubkey {
    return this.get_base_vault();
  }

  set base_vault(value: Pubkey) {
    this.set_base_vault(value);
  }

  get_quote_vault(): Pubkey {
    const offset = 272;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_quote_vault(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 272;
    this.buffer.set(sourceBytes, offset);
  }

  get quote_vault(): Pubkey {
    return this.get_quote_vault();
  }

  set quote_vault(value: Pubkey) {
    this.set_quote_vault(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketCreatedEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketCreatedEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketCreatedEvent');
    }
    return __tnBigIntToNumber(irResult, 'MarketCreatedEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 304) return { ok: false, code: "tn.buffer_too_small", consumed: 304 };
    return { ok: true, consumed: 304 };
  }

  static from_array(buffer: Uint8Array): MarketCreatedEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketCreatedEvent(buffer);
  }

}

export class MarketCreatedEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(304);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_lot_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(0, cast, true);
    return this;
  }

  set_tick_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_base_mint(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("base_mint expects 32 bytes");
    this.buffer.set(value, 16);
    return this;
  }

  set_quote_mint(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("quote_mint expects 32 bytes");
    this.buffer.set(value, 48);
    return this;
  }

  set_market_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market_authority expects 32 bytes");
    this.buffer.set(value, 80);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 112);
    return this;
  }

  set_order_arena(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("order_arena expects 32 bytes");
    this.buffer.set(value, 144);
    return this;
  }

  set_bids_cbook(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("bids_cbook expects 32 bytes");
    this.buffer.set(value, 176);
    return this;
  }

  set_asks_cbook(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("asks_cbook expects 32 bytes");
    this.buffer.set(value, 208);
    return this;
  }

  set_base_vault(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("base_vault expects 32 bytes");
    this.buffer.set(value, 240);
    return this;
  }

  set_quote_vault(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("quote_vault expects 32 bytes");
    this.buffer.set(value, 272);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketCreatedEvent", MarketCreatedEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketCreatedEvent", MarketCreatedEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketCreatedEvent {
    const view = MarketCreatedEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketCreatedEvent");
    return view;
  }
}

__tnRegisterFootprint("MarketCreatedEvent", (params) => MarketCreatedEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketCreatedEvent", (buffer, params) => MarketCreatedEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketCreatedEvent", (buffer) => { const result = MarketCreatedEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
