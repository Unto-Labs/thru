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

/* ----- TYPE DEFINITION FOR PlatformParams ----- */

const __tn_ir_PlatformParams = {
  typeName: "PlatformParams",
  root: { op: "const", value: 32n }
} as const;

export class PlatformParams {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformParams {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformParams.__tnCreateView requires a Uint8Array");
    return new PlatformParams(new Uint8Array(buffer));
  }

  static builder(): PlatformParamsBuilder {
    return new PlatformParamsBuilder();
  }

  static fromBuilder(builder: PlatformParamsBuilder): PlatformParams | null {
    const buffer = builder.build();
    return PlatformParams.from_array(buffer);
  }

  get_taker_fee_ppm(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_taker_fee_ppm(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get taker_fee_ppm(): number {
    return this.get_taker_fee_ppm();
  }

  set taker_fee_ppm(value: number) {
    this.set_taker_fee_ppm(value);
  }

  get_maker_fee_ppm(): number {
    const offset = 4;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_maker_fee_ppm(value: number): void {
    const offset = 4;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get maker_fee_ppm(): number {
    return this.get_maker_fee_ppm();
  }

  set maker_fee_ppm(value: number) {
    this.set_maker_fee_ppm(value);
  }

  get_max_market_taker_ppm(): number {
    const offset = 8;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_market_taker_ppm(value: number): void {
    const offset = 8;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_market_taker_ppm(): number {
    return this.get_max_market_taker_ppm();
  }

  set max_market_taker_ppm(value: number) {
    this.set_max_market_taker_ppm(value);
  }

  get_max_market_maker_ppm(): number {
    const offset = 12;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_max_market_maker_ppm(value: number): void {
    const offset = 12;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get max_market_maker_ppm(): number {
    return this.get_max_market_maker_ppm();
  }

  set max_market_maker_ppm(value: number) {
    this.set_max_market_maker_ppm(value);
  }

  get_min_market_maker_ppm(): number {
    const offset = 16;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_min_market_maker_ppm(value: number): void {
    const offset = 16;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get min_market_maker_ppm(): number {
    return this.get_min_market_maker_ppm();
  }

  set min_market_maker_ppm(value: number) {
    this.set_min_market_maker_ppm(value);
  }

  get_reserved0(): number {
    const offset = 20;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 20;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_timelock_ns(): bigint {
    const offset = 24;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_timelock_ns(value: bigint): void {
    const offset = 24;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get timelock_ns(): bigint {
    return this.get_timelock_ns();
  }

  set timelock_ns(value: bigint) {
    this.set_timelock_ns(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformParams.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformParams, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformParams');
    }
    return __tnBigIntToNumber(irResult, 'PlatformParams::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 32) return { ok: false, code: "tn.buffer_too_small", consumed: 32 };
    return { ok: true, consumed: 32 };
  }

  static new(taker_fee_ppm: number, maker_fee_ppm: number, max_market_taker_ppm: number, max_market_maker_ppm: number, min_market_maker_ppm: number, reserved0: number, timelock_ns: bigint): PlatformParams {
    const buffer = new Uint8Array(32);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint32(0, taker_fee_ppm, true); /* taker_fee_ppm (little-endian) */
    view.setInt32(4, maker_fee_ppm, true); /* maker_fee_ppm (little-endian) */
    view.setUint32(8, max_market_taker_ppm, true); /* max_market_taker_ppm (little-endian) */
    view.setInt32(12, max_market_maker_ppm, true); /* max_market_maker_ppm (little-endian) */
    view.setInt32(16, min_market_maker_ppm, true); /* min_market_maker_ppm (little-endian) */
    view.setUint32(20, reserved0, true); /* reserved0 (little-endian) */
    view.setBigUint64(24, timelock_ns, true); /* timelock_ns (little-endian) */

    return new PlatformParams(buffer);
  }

  static from_array(buffer: Uint8Array): PlatformParams | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformParams(buffer);
  }

}

export class PlatformParamsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(32);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_taker_fee_ppm(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_maker_fee_ppm(value: number): this {
    this.view.setInt32(4, value, true);
    return this;
  }

  set_max_market_taker_ppm(value: number): this {
    this.view.setUint32(8, value, true);
    return this;
  }

  set_max_market_maker_ppm(value: number): this {
    this.view.setInt32(12, value, true);
    return this;
  }

  set_min_market_maker_ppm(value: number): this {
    this.view.setInt32(16, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(20, value, true);
    return this;
  }

  set_timelock_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(24, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformParams", PlatformParams.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformParams", PlatformParams.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformParams {
    const view = PlatformParams.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformParams");
    return view;
  }
}

__tnRegisterFootprint("PlatformParams", (params) => PlatformParams.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformParams", (buffer, params) => PlatformParams.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformParams", (buffer) => { const result = PlatformParams.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
