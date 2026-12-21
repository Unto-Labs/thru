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
import {
  TickerField,
} from "./TickerField";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR TokenMintAccount ----- */

const __tn_ir_TokenMintAccount = {
  typeName: "TokenMintAccount",
  root: { op: "const", value: 115n }
} as const;

export class TokenMintAccount {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): TokenMintAccount {
    if (!buffer || buffer.length === undefined) throw new Error("TokenMintAccount.__tnCreateView requires a Uint8Array");
    return new TokenMintAccount(new Uint8Array(buffer));
  }

  static builder(): TokenMintAccountBuilder {
    return new TokenMintAccountBuilder();
  }

  static fromBuilder(builder: TokenMintAccountBuilder): TokenMintAccount | null {
    const buffer = builder.build();
    return TokenMintAccount.from_array(buffer);
  }

  get_decimals(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_decimals(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get decimals(): number {
    return this.get_decimals();
  }

  set decimals(value: number) {
    this.set_decimals(value);
  }

  get_supply(): bigint {
    const offset = 1;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_supply(value: bigint): void {
    const offset = 1;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get supply(): bigint {
    return this.get_supply();
  }

  set supply(value: bigint) {
    this.set_supply(value);
  }

  get_creator(): Pubkey {
    const offset = 9;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_creator(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 9;
    this.buffer.set(sourceBytes, offset);
  }

  get creator(): Pubkey {
    return this.get_creator();
  }

  set creator(value: Pubkey) {
    this.set_creator(value);
  }

  get_mint_authority(): Pubkey {
    const offset = 41;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 41;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_authority(): Pubkey {
    return this.get_mint_authority();
  }

  set mint_authority(value: Pubkey) {
    this.set_mint_authority(value);
  }

  get_freeze_authority(): Pubkey {
    const offset = 73;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_freeze_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 73;
    this.buffer.set(sourceBytes, offset);
  }

  get freeze_authority(): Pubkey {
    return this.get_freeze_authority();
  }

  set freeze_authority(value: Pubkey) {
    this.set_freeze_authority(value);
  }

  get_has_freeze_authority(): number {
    const offset = 105;
    return this.view.getUint8(offset);
  }

  set_has_freeze_authority(value: number): void {
    const offset = 105;
    this.view.setUint8(offset, value);
  }

  get has_freeze_authority(): number {
    return this.get_has_freeze_authority();
  }

  set has_freeze_authority(value: number) {
    this.set_has_freeze_authority(value);
  }

  get_ticker(): TickerField {
    const offset = 106;
    const slice = this.buffer.subarray(offset, offset + 9);
    return TickerField.from_array(slice)!;
  }

  set_ticker(value: TickerField): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 106;
    this.buffer.set(sourceBytes, offset);
  }

  get ticker(): TickerField {
    return this.get_ticker();
  }

  set ticker(value: TickerField) {
    this.set_ticker(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_TokenMintAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_TokenMintAccount, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for TokenMintAccount');
    }
    return __tnBigIntToNumber(irResult, 'TokenMintAccount::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 115) return { ok: false, code: "tn.buffer_too_small", consumed: 115 };
    return { ok: true, consumed: 115 };
  }

  static from_array(buffer: Uint8Array): TokenMintAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new TokenMintAccount(buffer);
  }

}

export class TokenMintAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(115);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_decimals(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_supply(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(1, cast, true);
    return this;
  }

  set_creator(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("creator expects 32 bytes");
    this.buffer.set(value, 9);
    return this;
  }

  set_mint_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_authority expects 32 bytes");
    this.buffer.set(value, 41);
    return this;
  }

  set_freeze_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("freeze_authority expects 32 bytes");
    this.buffer.set(value, 73);
    return this;
  }

  set_has_freeze_authority(value: number): this {
    this.view.setUint8(105, value);
    return this;
  }

  set_ticker(value: Uint8Array): this {
    if (value.length !== 9) throw new Error("ticker expects 9 bytes");
    this.buffer.set(value, 106);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("TokenMintAccount", TokenMintAccount.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("TokenMintAccount", TokenMintAccount.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): TokenMintAccount {
    const view = TokenMintAccount.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build TokenMintAccount");
    return view;
  }
}

__tnRegisterFootprint("TokenMintAccount", (params) => TokenMintAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("TokenMintAccount", (buffer, params) => TokenMintAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("TokenMintAccount", (buffer) => { const result = TokenMintAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
