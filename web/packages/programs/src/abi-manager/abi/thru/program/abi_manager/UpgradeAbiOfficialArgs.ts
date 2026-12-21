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
  Seed32,
} from "./Seed32";

/* ----- TYPE DEFINITION FOR UpgradeAbiOfficialArgs ----- */

const __tn_ir_UpgradeAbiOfficialArgs = {
  typeName: "UpgradeAbiOfficialArgs",
  root: { op: "const", value: 50n }
} as const;

export class UpgradeAbiOfficialArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UpgradeAbiOfficialArgs {
    if (!buffer || buffer.length === undefined) throw new Error("UpgradeAbiOfficialArgs.__tnCreateView requires a Uint8Array");
    return new UpgradeAbiOfficialArgs(new Uint8Array(buffer));
  }

  static builder(): UpgradeAbiOfficialArgsBuilder {
    return new UpgradeAbiOfficialArgsBuilder();
  }

  static fromBuilder(builder: UpgradeAbiOfficialArgsBuilder): UpgradeAbiOfficialArgs | null {
    const buffer = builder.build();
    return UpgradeAbiOfficialArgs.from_array(buffer);
  }

  get_abi_meta_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_abi_meta_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get abi_meta_account_idx(): number {
    return this.get_abi_meta_account_idx();
  }

  set abi_meta_account_idx(value: number) {
    this.set_abi_meta_account_idx(value);
  }

  get_program_meta_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_program_meta_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get program_meta_account_idx(): number {
    return this.get_program_meta_account_idx();
  }

  set program_meta_account_idx(value: number) {
    this.set_program_meta_account_idx(value);
  }

  get_abi_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_abi_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get abi_account_idx(): number {
    return this.get_abi_account_idx();
  }

  set abi_account_idx(value: number) {
    this.set_abi_account_idx(value);
  }

  get_srcbuf_account_idx(): number {
    const offset = 6;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_srcbuf_account_idx(value: number): void {
    const offset = 6;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get srcbuf_account_idx(): number {
    return this.get_srcbuf_account_idx();
  }

  set srcbuf_account_idx(value: number) {
    this.set_srcbuf_account_idx(value);
  }

  get_srcbuf_offset(): number {
    const offset = 8;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_srcbuf_offset(value: number): void {
    const offset = 8;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get srcbuf_offset(): number {
    return this.get_srcbuf_offset();
  }

  set srcbuf_offset(value: number) {
    this.set_srcbuf_offset(value);
  }

  get_srcbuf_size(): number {
    const offset = 12;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_srcbuf_size(value: number): void {
    const offset = 12;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get srcbuf_size(): number {
    return this.get_srcbuf_size();
  }

  set srcbuf_size(value: number) {
    this.set_srcbuf_size(value);
  }

  get_srcbuf_sha256(): Seed32 {
    const offset = 16;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_srcbuf_sha256(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 16;
    this.buffer.set(sourceBytes, offset);
  }

  get srcbuf_sha256(): Seed32 {
    return this.get_srcbuf_sha256();
  }

  set srcbuf_sha256(value: Seed32) {
    this.set_srcbuf_sha256(value);
  }

  get_authority_account_idx(): number {
    const offset = 48;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_authority_account_idx(value: number): void {
    const offset = 48;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get authority_account_idx(): number {
    return this.get_authority_account_idx();
  }

  set authority_account_idx(value: number) {
    this.set_authority_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_UpgradeAbiOfficialArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_UpgradeAbiOfficialArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for UpgradeAbiOfficialArgs');
    }
    return __tnBigIntToNumber(irResult, 'UpgradeAbiOfficialArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 50) return { ok: false, code: "tn.buffer_too_small", consumed: 50 };
    return { ok: true, consumed: 50 };
  }

  static from_array(buffer: Uint8Array): UpgradeAbiOfficialArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new UpgradeAbiOfficialArgs(buffer);
  }

}

export class UpgradeAbiOfficialArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(50);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_abi_meta_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_program_meta_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_abi_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_srcbuf_account_idx(value: number): this {
    this.view.setUint16(6, value, true);
    return this;
  }

  set_srcbuf_offset(value: number): this {
    this.view.setUint32(8, value, true);
    return this;
  }

  set_srcbuf_size(value: number): this {
    this.view.setUint32(12, value, true);
    return this;
  }

  set_srcbuf_sha256(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("srcbuf_sha256 expects 32 bytes");
    this.buffer.set(value, 16);
    return this;
  }

  set_authority_account_idx(value: number): this {
    this.view.setUint16(48, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("UpgradeAbiOfficialArgs", UpgradeAbiOfficialArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("UpgradeAbiOfficialArgs", UpgradeAbiOfficialArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): UpgradeAbiOfficialArgs {
    const view = UpgradeAbiOfficialArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build UpgradeAbiOfficialArgs");
    return view;
  }
}

__tnRegisterFootprint("UpgradeAbiOfficialArgs", (params) => UpgradeAbiOfficialArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("UpgradeAbiOfficialArgs", (buffer, params) => UpgradeAbiOfficialArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("UpgradeAbiOfficialArgs", (buffer) => { const result = UpgradeAbiOfficialArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
