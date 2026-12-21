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
import {
  Pubkey,
} from "./Pubkey";

/* ----- TYPE DEFINITION FOR AccountMeta ----- */

const __tn_ir_AccountMeta = {
  typeName: "AccountMeta",
  root: { op: "const", value: 64n }
} as const;

export class AccountMeta {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AccountMeta {
    if (!buffer || buffer.length === undefined) throw new Error("AccountMeta.__tnCreateView requires a Uint8Array");
    return new AccountMeta(new Uint8Array(buffer));
  }

  static builder(): AccountMetaBuilder {
    return new AccountMetaBuilder();
  }

  static fromBuilder(builder: AccountMetaBuilder): AccountMeta | null {
    const buffer = builder.build();
    return AccountMeta.from_array(buffer);
  }

  get_magic(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_magic(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get magic(): number {
    return this.get_magic();
  }

  set magic(value: number) {
    this.set_magic(value);
  }

  get_version(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_version(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get version(): number {
    return this.get_version();
  }

  set version(value: number) {
    this.set_version(value);
  }

  get_flags(): number {
    const offset = 3;
    return this.view.getUint8(offset);
  }

  set_flags(value: number): void {
    const offset = 3;
    this.view.setUint8(offset, value);
  }

  get flags(): number {
    return this.get_flags();
  }

  set flags(value: number) {
    this.set_flags(value);
  }

  get_data_sz(): number {
    const offset = 4;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_data_sz(value: number): void {
    const offset = 4;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get data_sz(): number {
    return this.get_data_sz();
  }

  set data_sz(value: number) {
    this.set_data_sz(value);
  }

  get_seq(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_seq(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get seq(): bigint {
    return this.get_seq();
  }

  set seq(value: bigint) {
    this.set_seq(value);
  }

  get_owner(): Pubkey {
    const offset = 16;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_owner(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 16;
    this.buffer.set(sourceBytes, offset);
  }

  get owner(): Pubkey {
    return this.get_owner();
  }

  set owner(value: Pubkey) {
    this.set_owner(value);
  }

  get_balance(): bigint {
    const offset = 48;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_balance(value: bigint): void {
    const offset = 48;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get balance(): bigint {
    return this.get_balance();
  }

  set balance(value: bigint) {
    this.set_balance(value);
  }

  get_nonce(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_nonce(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get nonce(): bigint {
    return this.get_nonce();
  }

  set nonce(value: bigint) {
    this.set_nonce(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AccountMeta.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AccountMeta, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AccountMeta');
    }
    return __tnBigIntToNumber(irResult, 'AccountMeta::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 64) return { ok: false, code: "tn.buffer_too_small", consumed: 64 };
    return { ok: true, consumed: 64 };
  }

  static from_array(buffer: Uint8Array): AccountMeta | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AccountMeta(buffer);
  }

}

export class AccountMetaBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(64);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_magic(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_version(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_flags(value: number): this {
    this.view.setUint8(3, value);
    return this;
  }

  set_data_sz(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  set_seq(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_owner(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("owner expects 32 bytes");
    this.buffer.set(value, 16);
    return this;
  }

  set_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(48, cast, true);
    return this;
  }

  set_nonce(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AccountMeta", AccountMeta.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AccountMeta", AccountMeta.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AccountMeta {
    const view = AccountMeta.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AccountMeta");
    return view;
  }
}

__tnRegisterFootprint("AccountMeta", (params) => AccountMeta.__tnInvokeFootprint(params));
__tnRegisterValidate("AccountMeta", (buffer, params) => AccountMeta.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AccountMeta", (buffer) => { const result = AccountMeta.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
