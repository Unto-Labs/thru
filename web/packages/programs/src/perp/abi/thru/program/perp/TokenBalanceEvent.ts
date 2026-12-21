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

/* ----- TYPE DEFINITION FOR TokenBalanceEvent ----- */

const __tn_ir_TokenBalanceEvent = {
  typeName: "TokenBalanceEvent",
  root: { op: "const", value: 168n }
} as const;

export class TokenBalanceEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): TokenBalanceEvent {
    if (!buffer || buffer.length === undefined) throw new Error("TokenBalanceEvent.__tnCreateView requires a Uint8Array");
    return new TokenBalanceEvent(new Uint8Array(buffer));
  }

  static builder(): TokenBalanceEventBuilder {
    return new TokenBalanceEventBuilder();
  }

  static fromBuilder(builder: TokenBalanceEventBuilder): TokenBalanceEvent | null {
    const buffer = builder.build();
    return TokenBalanceEvent.from_array(buffer);
  }

  get_seat_idx(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_seat_idx(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get seat_idx(): number {
    return this.get_seat_idx();
  }

  set seat_idx(value: number) {
    this.set_seat_idx(value);
  }

  get_reserved0(): number[] {
    const offset = 4;
    const result: number[] = [];
    for (let i = 0; i < 4; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 4;
    if (value.length !== 4) {
      throw new Error('Array length must be 4');
    }
    for (let i = 0; i < 4; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_amount(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  get_quantity_quote(): bigint {
    const offset = 16;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_quantity_quote(value: bigint): void {
    const offset = 16;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get quantity_quote(): bigint {
    return this.get_quantity_quote();
  }

  set quantity_quote(value: bigint) {
    this.set_quantity_quote(value);
  }

  get_long_lots(): bigint {
    const offset = 24;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_long_lots(value: bigint): void {
    const offset = 24;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get long_lots(): bigint {
    return this.get_long_lots();
  }

  set long_lots(value: bigint) {
    this.set_long_lots(value);
  }

  get_short_lots(): bigint {
    const offset = 32;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_short_lots(value: bigint): void {
    const offset = 32;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get short_lots(): bigint {
    return this.get_short_lots();
  }

  set short_lots(value: bigint) {
    this.set_short_lots(value);
  }

  get_market(): Pubkey {
    const offset = 40;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 40;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_seat_authority(): Pubkey {
    const offset = 72;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_seat_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 72;
    this.buffer.set(sourceBytes, offset);
  }

  get seat_authority(): Pubkey {
    return this.get_seat_authority();
  }

  set seat_authority(value: Pubkey) {
    this.set_seat_authority(value);
  }

  get_wallet(): Pubkey {
    const offset = 104;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_wallet(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 104;
    this.buffer.set(sourceBytes, offset);
  }

  get wallet(): Pubkey {
    return this.get_wallet();
  }

  set wallet(value: Pubkey) {
    this.set_wallet(value);
  }

  get_vault(): Pubkey {
    const offset = 136;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_vault(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 136;
    this.buffer.set(sourceBytes, offset);
  }

  get vault(): Pubkey {
    return this.get_vault();
  }

  set vault(value: Pubkey) {
    this.set_vault(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_TokenBalanceEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_TokenBalanceEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for TokenBalanceEvent');
    }
    return __tnBigIntToNumber(irResult, 'TokenBalanceEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 168) return { ok: false, code: "tn.buffer_too_small", consumed: 168 };
    return { ok: true, consumed: 168 };
  }

  static from_array(buffer: Uint8Array): TokenBalanceEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new TokenBalanceEvent(buffer);
  }

}

export class TokenBalanceEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(168);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_seat_idx(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 4) throw new Error("reserved0 expects 4 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 4 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_quantity_quote(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(16, cast, true);
    return this;
  }

  set_long_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(24, cast, true);
    return this;
  }

  set_short_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(32, cast, true);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 40);
    return this;
  }

  set_seat_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seat_authority expects 32 bytes");
    this.buffer.set(value, 72);
    return this;
  }

  set_wallet(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("wallet expects 32 bytes");
    this.buffer.set(value, 104);
    return this;
  }

  set_vault(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("vault expects 32 bytes");
    this.buffer.set(value, 136);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("TokenBalanceEvent", TokenBalanceEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("TokenBalanceEvent", TokenBalanceEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): TokenBalanceEvent {
    const view = TokenBalanceEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build TokenBalanceEvent");
    return view;
  }
}

__tnRegisterFootprint("TokenBalanceEvent", (params) => TokenBalanceEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("TokenBalanceEvent", (buffer, params) => TokenBalanceEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("TokenBalanceEvent", (buffer) => { const result = TokenBalanceEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
