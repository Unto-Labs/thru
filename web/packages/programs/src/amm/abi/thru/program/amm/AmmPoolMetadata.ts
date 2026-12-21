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

/* ----- TYPE DEFINITION FOR AmmPoolMetadata ----- */

const __tn_ir_AmmPoolMetadata = {
  typeName: "AmmPoolMetadata",
  root: { op: "const", value: 203n }
} as const;

export class AmmPoolMetadata {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AmmPoolMetadata {
    if (!buffer || buffer.length === undefined) throw new Error("AmmPoolMetadata.__tnCreateView requires a Uint8Array");
    return new AmmPoolMetadata(new Uint8Array(buffer));
  }

  static builder(): AmmPoolMetadataBuilder {
    return new AmmPoolMetadataBuilder();
  }

  static fromBuilder(builder: AmmPoolMetadataBuilder): AmmPoolMetadata | null {
    const buffer = builder.build();
    return AmmPoolMetadata.from_array(buffer);
  }

  get_is_initialized(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_is_initialized(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get is_initialized(): number {
    return this.get_is_initialized();
  }

  set is_initialized(value: number) {
    this.set_is_initialized(value);
  }

  get_locked_lp_supply(): bigint {
    const offset = 1;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_locked_lp_supply(value: bigint): void {
    const offset = 1;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get locked_lp_supply(): bigint {
    return this.get_locked_lp_supply();
  }

  set locked_lp_supply(value: bigint) {
    this.set_locked_lp_supply(value);
  }

  get_swap_fee_bps(): number {
    const offset = 9;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_swap_fee_bps(value: number): void {
    const offset = 9;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get swap_fee_bps(): number {
    return this.get_swap_fee_bps();
  }

  set swap_fee_bps(value: number) {
    this.set_swap_fee_bps(value);
  }

  get_swap_pool_authority(): Pubkey {
    const offset = 11;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_swap_pool_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 11;
    this.buffer.set(sourceBytes, offset);
  }

  get swap_pool_authority(): Pubkey {
    return this.get_swap_pool_authority();
  }

  set swap_pool_authority(value: Pubkey) {
    this.set_swap_pool_authority(value);
  }

  get_mint_one(): Pubkey {
    const offset = 43;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_one(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 43;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_one(): Pubkey {
    return this.get_mint_one();
  }

  set mint_one(value: Pubkey) {
    this.set_mint_one(value);
  }

  get_mint_two(): Pubkey {
    const offset = 75;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_two(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 75;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_two(): Pubkey {
    return this.get_mint_two();
  }

  set mint_two(value: Pubkey) {
    this.set_mint_two(value);
  }

  get_vault_one(): Pubkey {
    const offset = 107;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_vault_one(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 107;
    this.buffer.set(sourceBytes, offset);
  }

  get vault_one(): Pubkey {
    return this.get_vault_one();
  }

  set vault_one(value: Pubkey) {
    this.set_vault_one(value);
  }

  get_vault_two(): Pubkey {
    const offset = 139;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_vault_two(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 139;
    this.buffer.set(sourceBytes, offset);
  }

  get vault_two(): Pubkey {
    return this.get_vault_two();
  }

  set vault_two(value: Pubkey) {
    this.set_vault_two(value);
  }

  get_lp_mint(): Pubkey {
    const offset = 171;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_lp_mint(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 171;
    this.buffer.set(sourceBytes, offset);
  }

  get lp_mint(): Pubkey {
    return this.get_lp_mint();
  }

  set lp_mint(value: Pubkey) {
    this.set_lp_mint(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AmmPoolMetadata.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AmmPoolMetadata, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AmmPoolMetadata');
    }
    return __tnBigIntToNumber(irResult, 'AmmPoolMetadata::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 203) return { ok: false, code: "tn.buffer_too_small", consumed: 203 };
    return { ok: true, consumed: 203 };
  }

  static from_array(buffer: Uint8Array): AmmPoolMetadata | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AmmPoolMetadata(buffer);
  }

}

export class AmmPoolMetadataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(203);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_is_initialized(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_locked_lp_supply(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(1, cast, true);
    return this;
  }

  set_swap_fee_bps(value: number): this {
    this.view.setUint16(9, value, true);
    return this;
  }

  set_swap_pool_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("swap_pool_authority expects 32 bytes");
    this.buffer.set(value, 11);
    return this;
  }

  set_mint_one(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_one expects 32 bytes");
    this.buffer.set(value, 43);
    return this;
  }

  set_mint_two(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_two expects 32 bytes");
    this.buffer.set(value, 75);
    return this;
  }

  set_vault_one(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("vault_one expects 32 bytes");
    this.buffer.set(value, 107);
    return this;
  }

  set_vault_two(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("vault_two expects 32 bytes");
    this.buffer.set(value, 139);
    return this;
  }

  set_lp_mint(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("lp_mint expects 32 bytes");
    this.buffer.set(value, 171);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AmmPoolMetadata", AmmPoolMetadata.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AmmPoolMetadata", AmmPoolMetadata.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AmmPoolMetadata {
    const view = AmmPoolMetadata.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AmmPoolMetadata");
    return view;
  }
}

__tnRegisterFootprint("AmmPoolMetadata", (params) => AmmPoolMetadata.__tnInvokeFootprint(params));
__tnRegisterValidate("AmmPoolMetadata", (buffer, params) => AmmPoolMetadata.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AmmPoolMetadata", (buffer) => { const result = AmmPoolMetadata.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
