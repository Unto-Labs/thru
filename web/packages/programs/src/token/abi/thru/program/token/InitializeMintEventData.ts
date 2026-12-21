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

/* ----- TYPE DEFINITION FOR InitializeMintEventData ----- */

const __tn_ir_InitializeMintEventData = {
  typeName: "InitializeMintEventData",
  root: { op: "const", value: 115n }
} as const;

export class InitializeMintEventData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): InitializeMintEventData {
    if (!buffer || buffer.length === undefined) throw new Error("InitializeMintEventData.__tnCreateView requires a Uint8Array");
    return new InitializeMintEventData(new Uint8Array(buffer));
  }

  static builder(): InitializeMintEventDataBuilder {
    return new InitializeMintEventDataBuilder();
  }

  static fromBuilder(builder: InitializeMintEventDataBuilder): InitializeMintEventData | null {
    const buffer = builder.build();
    return InitializeMintEventData.from_array(buffer);
  }

  get_mint(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get mint(): Pubkey {
    return this.get_mint();
  }

  set mint(value: Pubkey) {
    this.set_mint(value);
  }

  get_mint_authority(): Pubkey {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_mint_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get mint_authority(): Pubkey {
    return this.get_mint_authority();
  }

  set mint_authority(value: Pubkey) {
    this.set_mint_authority(value);
  }

  get_freeze_authority(): Pubkey {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_freeze_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get freeze_authority(): Pubkey {
    return this.get_freeze_authority();
  }

  set freeze_authority(value: Pubkey) {
    this.set_freeze_authority(value);
  }

  get_supply(): bigint {
    const offset = 96;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_supply(value: bigint): void {
    const offset = 96;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get supply(): bigint {
    return this.get_supply();
  }

  set supply(value: bigint) {
    this.set_supply(value);
  }

  get_decimals(): number {
    const offset = 104;
    return this.view.getUint8(offset);
  }

  set_decimals(value: number): void {
    const offset = 104;
    this.view.setUint8(offset, value);
  }

  get decimals(): number {
    return this.get_decimals();
  }

  set decimals(value: number) {
    this.set_decimals(value);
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
    return __tnEvalFootprint(__tn_ir_InitializeMintEventData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_InitializeMintEventData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for InitializeMintEventData');
    }
    return __tnBigIntToNumber(irResult, 'InitializeMintEventData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 115) return { ok: false, code: "tn.buffer_too_small", consumed: 115 };
    return { ok: true, consumed: 115 };
  }

  static from_array(buffer: Uint8Array): InitializeMintEventData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new InitializeMintEventData(buffer);
  }

}

export class InitializeMintEventDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(115);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_mint(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_mint_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("mint_authority expects 32 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_freeze_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("freeze_authority expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  set_supply(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(96, cast, true);
    return this;
  }

  set_decimals(value: number): this {
    this.view.setUint8(104, value);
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
    __tnBuilderValidateOrThrow("InitializeMintEventData", InitializeMintEventData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("InitializeMintEventData", InitializeMintEventData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): InitializeMintEventData {
    const view = InitializeMintEventData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build InitializeMintEventData");
    return view;
  }
}

__tnRegisterFootprint("InitializeMintEventData", (params) => InitializeMintEventData.__tnInvokeFootprint(params));
__tnRegisterValidate("InitializeMintEventData", (buffer, params) => InitializeMintEventData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("InitializeMintEventData", (buffer) => { const result = InitializeMintEventData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
