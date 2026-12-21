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

/* ----- TYPE DEFINITION FOR MarketSeedInstruction ----- */

const __tn_ir_MarketSeedInstruction = {
  typeName: "MarketSeedInstruction",
  root: { op: "const", value: 55n }
} as const;

export class MarketSeedInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketSeedInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarketSeedInstruction.__tnCreateView requires a Uint8Array");
    return new MarketSeedInstruction(new Uint8Array(buffer));
  }

  static builder(): MarketSeedInstructionBuilder {
    return new MarketSeedInstructionBuilder();
  }

  static fromBuilder(builder: MarketSeedInstructionBuilder): MarketSeedInstruction | null {
    const buffer = builder.build();
    return MarketSeedInstruction.from_array(buffer);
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

  get_from_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_from_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get from_account_idx(): number {
    return this.get_from_account_idx();
  }

  set from_account_idx(value: number) {
    this.set_from_account_idx(value);
  }

  get_reserved0(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_insurance_amount(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_insurance_amount(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get insurance_amount(): bigint {
    return this.get_insurance_amount();
  }

  set insurance_amount(value: bigint) {
    this.set_insurance_amount(value);
  }

  get_budget_amount(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_budget_amount(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get budget_amount(): bigint {
    return this.get_budget_amount();
  }

  set budget_amount(value: bigint) {
    this.set_budget_amount(value);
  }

  get_origin(): Pubkey {
    const offset = 23;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_origin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 23;
    this.buffer.set(sourceBytes, offset);
  }

  get origin(): Pubkey {
    return this.get_origin();
  }

  set origin(value: Pubkey) {
    this.set_origin(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketSeedInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketSeedInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketSeedInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarketSeedInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 55) return { ok: false, code: "tn.buffer_too_small", consumed: 55 };
    return { ok: true, consumed: 55 };
  }

  static from_array(buffer: Uint8Array): MarketSeedInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketSeedInstruction(buffer);
  }

}

export class MarketSeedInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(55);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_from_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  set_insurance_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  set_budget_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    return this;
  }

  set_origin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("origin expects 32 bytes");
    this.buffer.set(value, 23);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketSeedInstruction", MarketSeedInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketSeedInstruction", MarketSeedInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketSeedInstruction {
    const view = MarketSeedInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketSeedInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarketSeedInstruction", (params) => MarketSeedInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketSeedInstruction", (buffer, params) => MarketSeedInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketSeedInstruction", (buffer) => { const result = MarketSeedInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
