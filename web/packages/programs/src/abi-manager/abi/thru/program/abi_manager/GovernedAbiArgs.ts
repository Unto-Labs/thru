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
import {
  AbiBoundAccount,
} from "./AbiBoundAccount";

/* ----- TYPE DEFINITION FOR GovernedAbiArgs ----- */

const __tn_ir_GovernedAbiArgs = {
  typeName: "GovernedAbiArgs",
  root: { op: "const", value: 278n }
} as const;

export class GovernedAbiArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): GovernedAbiArgs {
    if (!buffer || buffer.length === undefined) throw new Error("GovernedAbiArgs.__tnCreateView requires a Uint8Array");
    return new GovernedAbiArgs(new Uint8Array(buffer));
  }

  static builder(): GovernedAbiArgsBuilder {
    return new GovernedAbiArgsBuilder();
  }

  static fromBuilder(builder: GovernedAbiArgsBuilder): GovernedAbiArgs | null {
    const buffer = builder.build();
    return GovernedAbiArgs.from_array(buffer);
  }

  get_config(): AbiBoundAccount {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_config(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get config(): AbiBoundAccount {
    return this.get_config();
  }

  set config(value: AbiBoundAccount) {
    this.set_config(value);
  }

  get_admin(): AbiBoundAccount {
    const offset = 34;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_admin(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 34;
    this.buffer.set(sourceBytes, offset);
  }

  get admin(): AbiBoundAccount {
    return this.get_admin();
  }

  set admin(value: AbiBoundAccount) {
    this.set_admin(value);
  }

  get_subject(): AbiBoundAccount {
    const offset = 68;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_subject(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 68;
    this.buffer.set(sourceBytes, offset);
  }

  get subject(): AbiBoundAccount {
    return this.get_subject();
  }

  set subject(value: AbiBoundAccount) {
    this.set_subject(value);
  }

  get_program_metadata(): AbiBoundAccount {
    const offset = 102;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_program_metadata(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 102;
    this.buffer.set(sourceBytes, offset);
  }

  get program_metadata(): AbiBoundAccount {
    return this.get_program_metadata();
  }

  set program_metadata(value: AbiBoundAccount) {
    this.set_program_metadata(value);
  }

  get_abi_metadata(): AbiBoundAccount {
    const offset = 136;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_abi_metadata(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 136;
    this.buffer.set(sourceBytes, offset);
  }

  get abi_metadata(): AbiBoundAccount {
    return this.get_abi_metadata();
  }

  set abi_metadata(value: AbiBoundAccount) {
    this.set_abi_metadata(value);
  }

  get_abi_content(): AbiBoundAccount {
    const offset = 170;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_abi_content(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 170;
    this.buffer.set(sourceBytes, offset);
  }

  get abi_content(): AbiBoundAccount {
    return this.get_abi_content();
  }

  set abi_content(value: AbiBoundAccount) {
    this.set_abi_content(value);
  }

  get_source(): AbiBoundAccount {
    const offset = 204;
    const slice = this.buffer.subarray(offset, offset + 34);
    return AbiBoundAccount.from_array(slice)!;
  }

  set_source(value: AbiBoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 204;
    this.buffer.set(sourceBytes, offset);
  }

  get source(): AbiBoundAccount {
    return this.get_source();
  }

  set source(value: AbiBoundAccount) {
    this.set_source(value);
  }

  get_source_offset(): number {
    const offset = 238;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_source_offset(value: number): void {
    const offset = 238;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get source_offset(): number {
    return this.get_source_offset();
  }

  set source_offset(value: number) {
    this.set_source_offset(value);
  }

  get_source_size(): number {
    const offset = 242;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_source_size(value: number): void {
    const offset = 242;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get source_size(): number {
    return this.get_source_size();
  }

  set source_size(value: number) {
    this.set_source_size(value);
  }

  get_content_sha256(): Seed32 {
    const offset = 246;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_content_sha256(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 246;
    this.buffer.set(sourceBytes, offset);
  }

  get content_sha256(): Seed32 {
    return this.get_content_sha256();
  }

  set content_sha256(value: Seed32) {
    this.set_content_sha256(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_GovernedAbiArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_GovernedAbiArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for GovernedAbiArgs');
    }
    return __tnBigIntToNumber(irResult, 'GovernedAbiArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 278) return { ok: false, code: "tn.buffer_too_small", consumed: 278 };
    return { ok: true, consumed: 278 };
  }

  static from_array(buffer: Uint8Array): GovernedAbiArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new GovernedAbiArgs(buffer);
  }

}

export class GovernedAbiArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(278);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_config(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("config expects 34 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_admin(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("admin expects 34 bytes");
    this.buffer.set(value, 34);
    return this;
  }

  set_subject(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("subject expects 34 bytes");
    this.buffer.set(value, 68);
    return this;
  }

  set_program_metadata(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("program_metadata expects 34 bytes");
    this.buffer.set(value, 102);
    return this;
  }

  set_abi_metadata(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("abi_metadata expects 34 bytes");
    this.buffer.set(value, 136);
    return this;
  }

  set_abi_content(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("abi_content expects 34 bytes");
    this.buffer.set(value, 170);
    return this;
  }

  set_source(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("source expects 34 bytes");
    this.buffer.set(value, 204);
    return this;
  }

  set_source_offset(value: number): this {
    this.view.setUint32(238, value, true);
    return this;
  }

  set_source_size(value: number): this {
    this.view.setUint32(242, value, true);
    return this;
  }

  set_content_sha256(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("content_sha256 expects 32 bytes");
    this.buffer.set(value, 246);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("GovernedAbiArgs", GovernedAbiArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("GovernedAbiArgs", GovernedAbiArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): GovernedAbiArgs {
    const view = GovernedAbiArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build GovernedAbiArgs");
    return view;
  }
}

__tnRegisterFootprint("GovernedAbiArgs", (params) => GovernedAbiArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("GovernedAbiArgs", (buffer, params) => GovernedAbiArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("GovernedAbiArgs", (buffer) => { const result = GovernedAbiArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
