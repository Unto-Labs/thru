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

/* ----- TYPE DEFINITION FOR ConfigBounds ----- */

const __tn_ir_ConfigBounds = {
  typeName: "ConfigBounds",
  root: { op: "const", value: 16n }
} as const;

export class ConfigBounds {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ConfigBounds {
    if (!buffer || buffer.length === undefined) throw new Error("ConfigBounds.__tnCreateView requires a Uint8Array");
    return new ConfigBounds(new Uint8Array(buffer));
  }

  static builder(): ConfigBoundsBuilder {
    return new ConfigBoundsBuilder();
  }

  static fromBuilder(builder: ConfigBoundsBuilder): ConfigBounds | null {
    const buffer = builder.build();
    return ConfigBounds.from_array(buffer);
  }

  get_timelock_ns(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_timelock_ns(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get timelock_ns(): bigint {
    return this.get_timelock_ns();
  }

  set timelock_ns(value: bigint) {
    this.set_timelock_ns(value);
  }

  get_oracle_band_bps(): number {
    const offset = 8;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_oracle_band_bps(value: number): void {
    const offset = 8;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get oracle_band_bps(): number {
    return this.get_oracle_band_bps();
  }

  set oracle_band_bps(value: number) {
    this.set_oracle_band_bps(value);
  }

  get_min_im_bps(): number {
    const offset = 10;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_min_im_bps(value: number): void {
    const offset = 10;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get min_im_bps(): number {
    return this.get_min_im_bps();
  }

  set min_im_bps(value: number) {
    this.set_min_im_bps(value);
  }

  get_reserved0(): number {
    const offset = 12;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 12;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ConfigBounds.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ConfigBounds, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ConfigBounds');
    }
    return __tnBigIntToNumber(irResult, 'ConfigBounds::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 16) return { ok: false, code: "tn.buffer_too_small", consumed: 16 };
    return { ok: true, consumed: 16 };
  }

  static new(timelock_ns: bigint, oracle_band_bps: number, min_im_bps: number, reserved0: number): ConfigBounds {
    const buffer = new Uint8Array(16);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setBigUint64(0, timelock_ns, true); /* timelock_ns (little-endian) */
    view.setUint16(8, oracle_band_bps, true); /* oracle_band_bps (little-endian) */
    view.setUint16(10, min_im_bps, true); /* min_im_bps (little-endian) */
    view.setUint32(12, reserved0, true); /* reserved0 (little-endian) */

    return new ConfigBounds(buffer);
  }

  static from_array(buffer: Uint8Array): ConfigBounds | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ConfigBounds(buffer);
  }

}

export class ConfigBoundsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(16);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_timelock_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(0, cast, true);
    return this;
  }

  set_oracle_band_bps(value: number): this {
    this.view.setUint16(8, value, true);
    return this;
  }

  set_min_im_bps(value: number): this {
    this.view.setUint16(10, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(12, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ConfigBounds", ConfigBounds.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ConfigBounds", ConfigBounds.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ConfigBounds {
    const view = ConfigBounds.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ConfigBounds");
    return view;
  }
}

__tnRegisterFootprint("ConfigBounds", (params) => ConfigBounds.__tnInvokeFootprint(params));
__tnRegisterValidate("ConfigBounds", (buffer, params) => ConfigBounds.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ConfigBounds", (buffer) => { const result = ConfigBounds.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
