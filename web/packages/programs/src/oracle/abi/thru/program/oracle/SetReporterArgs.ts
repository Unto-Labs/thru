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

/* ----- TYPE DEFINITION FOR SetReporterArgs ----- */

const __tn_ir_SetReporterArgs = {
  typeName: "SetReporterArgs",
  root: { op: "const", value: 4n }
} as const;

export class SetReporterArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SetReporterArgs {
    if (!buffer || buffer.length === undefined) throw new Error("SetReporterArgs.__tnCreateView requires a Uint8Array");
    return new SetReporterArgs(new Uint8Array(buffer));
  }

  static builder(): SetReporterArgsBuilder {
    return new SetReporterArgsBuilder();
  }

  static fromBuilder(builder: SetReporterArgsBuilder): SetReporterArgs | null {
    const buffer = builder.build();
    return SetReporterArgs.from_array(buffer);
  }

  get_feed_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_feed_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get feed_account_idx(): number {
    return this.get_feed_account_idx();
  }

  set feed_account_idx(value: number) {
    this.set_feed_account_idx(value);
  }

  get_new_reporter_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_new_reporter_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get new_reporter_account_idx(): number {
    return this.get_new_reporter_account_idx();
  }

  set new_reporter_account_idx(value: number) {
    this.set_new_reporter_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SetReporterArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SetReporterArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SetReporterArgs');
    }
    return __tnBigIntToNumber(irResult, 'SetReporterArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 4) return { ok: false, code: "tn.buffer_too_small", consumed: 4 };
    return { ok: true, consumed: 4 };
  }

  static new(feed_account_idx: number, new_reporter_account_idx: number): SetReporterArgs {
    const buffer = new Uint8Array(4);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, feed_account_idx, true); /* feed_account_idx (little-endian) */
    view.setUint16(2, new_reporter_account_idx, true); /* new_reporter_account_idx (little-endian) */

    return new SetReporterArgs(buffer);
  }

  static from_array(buffer: Uint8Array): SetReporterArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SetReporterArgs(buffer);
  }

}

export class SetReporterArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(4);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_feed_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_new_reporter_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SetReporterArgs", SetReporterArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SetReporterArgs", SetReporterArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SetReporterArgs {
    const view = SetReporterArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SetReporterArgs");
    return view;
  }
}

__tnRegisterFootprint("SetReporterArgs", (params) => SetReporterArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("SetReporterArgs", (buffer, params) => SetReporterArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SetReporterArgs", (buffer) => { const result = SetReporterArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
