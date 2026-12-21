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

/* ----- TYPE DEFINITION FOR SetParamsArgs ----- */

const __tn_ir_SetParamsArgs = {
  typeName: "SetParamsArgs",
  root: { op: "const", value: 14n }
} as const;

export class SetParamsArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SetParamsArgs {
    if (!buffer || buffer.length === undefined) throw new Error("SetParamsArgs.__tnCreateView requires a Uint8Array");
    return new SetParamsArgs(new Uint8Array(buffer));
  }

  static builder(): SetParamsArgsBuilder {
    return new SetParamsArgsBuilder();
  }

  static fromBuilder(builder: SetParamsArgsBuilder): SetParamsArgs | null {
    const buffer = builder.build();
    return SetParamsArgs.from_array(buffer);
  }

  get_max_staleness_ns(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_staleness_ns(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_staleness_ns(): bigint {
    return this.get_max_staleness_ns();
  }

  set max_staleness_ns(value: bigint) {
    this.set_max_staleness_ns(value);
  }

  get_max_variance_bps(): number {
    const offset = 8;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_variance_bps(value: number): void {
    const offset = 8;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_variance_bps(): number {
    return this.get_max_variance_bps();
  }

  set max_variance_bps(value: number) {
    this.set_max_variance_bps(value);
  }

  get_feed_account_idx(): number {
    const offset = 12;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_feed_account_idx(value: number): void {
    const offset = 12;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get feed_account_idx(): number {
    return this.get_feed_account_idx();
  }

  set feed_account_idx(value: number) {
    this.set_feed_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SetParamsArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SetParamsArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SetParamsArgs');
    }
    return __tnBigIntToNumber(irResult, 'SetParamsArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 14) return { ok: false, code: "tn.buffer_too_small", consumed: 14 };
    return { ok: true, consumed: 14 };
  }

  static new(max_staleness_ns: bigint, max_variance_bps: number, feed_account_idx: number): SetParamsArgs {
    const buffer = new Uint8Array(14);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setBigUint64(0, max_staleness_ns, true); /* max_staleness_ns (little-endian) */
    view.setUint32(8, max_variance_bps, true); /* max_variance_bps (little-endian) */
    view.setUint16(12, feed_account_idx, true); /* feed_account_idx (little-endian) */

    return new SetParamsArgs(buffer);
  }

  static from_array(buffer: Uint8Array): SetParamsArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SetParamsArgs(buffer);
  }

}

export class SetParamsArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(14);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_max_staleness_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(0, cast, true);
    return this;
  }

  set_max_variance_bps(value: number): this {
    this.view.setUint32(8, value, true);
    return this;
  }

  set_feed_account_idx(value: number): this {
    this.view.setUint16(12, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SetParamsArgs", SetParamsArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SetParamsArgs", SetParamsArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SetParamsArgs {
    const view = SetParamsArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SetParamsArgs");
    return view;
  }
}

__tnRegisterFootprint("SetParamsArgs", (params) => SetParamsArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("SetParamsArgs", (buffer, params) => SetParamsArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SetParamsArgs", (buffer) => { const result = SetParamsArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
