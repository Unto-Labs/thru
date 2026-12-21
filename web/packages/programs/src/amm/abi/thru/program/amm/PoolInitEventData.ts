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

/* ----- TYPE DEFINITION FOR PoolInitEventData ----- */

const __tn_ir_PoolInitEventData = {
  typeName: "PoolInitEventData",
  root: { op: "const", value: 194n }
} as const;

export class PoolInitEventData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PoolInitEventData {
    if (!buffer || buffer.length === undefined) throw new Error("PoolInitEventData.__tnCreateView requires a Uint8Array");
    return new PoolInitEventData(new Uint8Array(buffer));
  }

  static builder(): PoolInitEventDataBuilder {
    return new PoolInitEventDataBuilder();
  }

  static fromBuilder(builder: PoolInitEventDataBuilder): PoolInitEventData | null {
    const buffer = builder.build();
    return PoolInitEventData.from_array(buffer);
  }

  get_pool(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_pool(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get pool(): Pubkey {
    return this.get_pool();
  }

  set pool(value: Pubkey) {
    this.set_pool(value);
  }

  get_mint_one(): Pubkey {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_one(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_one(): Pubkey {
    return this.get_mint_one();
  }

  set mint_one(value: Pubkey) {
    this.set_mint_one(value);
  }

  get_mint_two(): Pubkey {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_two(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_two(): Pubkey {
    return this.get_mint_two();
  }

  set mint_two(value: Pubkey) {
    this.set_mint_two(value);
  }

  get_lp_mint(): Pubkey {
    const offset = 96;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_lp_mint(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 96;
    this.buffer.set(sourceBytes, offset);
  }

  get lp_mint(): Pubkey {
    return this.get_lp_mint();
  }

  set lp_mint(value: Pubkey) {
    this.set_lp_mint(value);
  }

  get_vault_one(): Pubkey {
    const offset = 128;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_vault_one(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 128;
    this.buffer.set(sourceBytes, offset);
  }

  get vault_one(): Pubkey {
    return this.get_vault_one();
  }

  set vault_one(value: Pubkey) {
    this.set_vault_one(value);
  }

  get_vault_two(): Pubkey {
    const offset = 160;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_vault_two(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 160;
    this.buffer.set(sourceBytes, offset);
  }

  get vault_two(): Pubkey {
    return this.get_vault_two();
  }

  set vault_two(value: Pubkey) {
    this.set_vault_two(value);
  }

  get_swap_fee_bps(): number {
    const offset = 192;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_swap_fee_bps(value: number): void {
    const offset = 192;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get swap_fee_bps(): number {
    return this.get_swap_fee_bps();
  }

  set swap_fee_bps(value: number) {
    this.set_swap_fee_bps(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PoolInitEventData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PoolInitEventData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PoolInitEventData');
    }
    return __tnBigIntToNumber(irResult, 'PoolInitEventData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 194) return { ok: false, code: "tn.buffer_too_small", consumed: 194 };
    return { ok: true, consumed: 194 };
  }

  static from_array(buffer: Uint8Array): PoolInitEventData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PoolInitEventData(buffer);
  }

}

export class PoolInitEventDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(194);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_pool(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pool expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_mint_one(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_one expects 32 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_mint_two(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_two expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  set_lp_mint(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("lp_mint expects 32 bytes");
    this.buffer.set(value, 96);
    return this;
  }

  set_vault_one(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("vault_one expects 32 bytes");
    this.buffer.set(value, 128);
    return this;
  }

  set_vault_two(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("vault_two expects 32 bytes");
    this.buffer.set(value, 160);
    return this;
  }

  set_swap_fee_bps(value: number): this {
    this.view.setUint16(192, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PoolInitEventData", PoolInitEventData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PoolInitEventData", PoolInitEventData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PoolInitEventData {
    const view = PoolInitEventData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PoolInitEventData");
    return view;
  }
}

__tnRegisterFootprint("PoolInitEventData", (params) => PoolInitEventData.__tnInvokeFootprint(params));
__tnRegisterValidate("PoolInitEventData", (buffer, params) => PoolInitEventData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PoolInitEventData", (buffer) => { const result = PoolInitEventData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
