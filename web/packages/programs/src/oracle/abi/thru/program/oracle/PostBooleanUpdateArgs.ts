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

/* ----- TYPE DEFINITION FOR PostBooleanUpdateArgs ----- */

const __tn_ir_PostBooleanUpdateArgs = {
  typeName: "PostBooleanUpdateArgs",
  root: { op: "const", value: 11n }
} as const;

export class PostBooleanUpdateArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PostBooleanUpdateArgs {
    if (!buffer || buffer.length === undefined) throw new Error("PostBooleanUpdateArgs.__tnCreateView requires a Uint8Array");
    return new PostBooleanUpdateArgs(new Uint8Array(buffer));
  }

  static builder(): PostBooleanUpdateArgsBuilder {
    return new PostBooleanUpdateArgsBuilder();
  }

  static fromBuilder(builder: PostBooleanUpdateArgsBuilder): PostBooleanUpdateArgs | null {
    const buffer = builder.build();
    return PostBooleanUpdateArgs.from_array(buffer);
  }

  get_value(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_value(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get value(): number {
    return this.get_value();
  }

  set value(value: number) {
    this.set_value(value);
  }

  get_timestamp_ns(): bigint {
    const offset = 1;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_timestamp_ns(value: bigint): void {
    const offset = 1;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get timestamp_ns(): bigint {
    return this.get_timestamp_ns();
  }

  set timestamp_ns(value: bigint) {
    this.set_timestamp_ns(value);
  }

  get_feed_account_idx(): number {
    const offset = 9;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_feed_account_idx(value: number): void {
    const offset = 9;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get feed_account_idx(): number {
    return this.get_feed_account_idx();
  }

  set feed_account_idx(value: number) {
    this.set_feed_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PostBooleanUpdateArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PostBooleanUpdateArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PostBooleanUpdateArgs');
    }
    return __tnBigIntToNumber(irResult, 'PostBooleanUpdateArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 11) return { ok: false, code: "tn.buffer_too_small", consumed: 11 };
    return { ok: true, consumed: 11 };
  }

  static new(value: number, timestamp_ns: bigint, feed_account_idx: number): PostBooleanUpdateArgs {
    const buffer = new Uint8Array(11);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, value); /* value */
    view.setBigUint64(1, timestamp_ns, true); /* timestamp_ns (little-endian) */
    view.setUint16(9, feed_account_idx, true); /* feed_account_idx (little-endian) */

    return new PostBooleanUpdateArgs(buffer);
  }

  static from_array(buffer: Uint8Array): PostBooleanUpdateArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PostBooleanUpdateArgs(buffer);
  }

}

export class PostBooleanUpdateArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(11);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_value(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_timestamp_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(1, cast, true);
    return this;
  }

  set_feed_account_idx(value: number): this {
    this.view.setUint16(9, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PostBooleanUpdateArgs", PostBooleanUpdateArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PostBooleanUpdateArgs", PostBooleanUpdateArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PostBooleanUpdateArgs {
    const view = PostBooleanUpdateArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PostBooleanUpdateArgs");
    return view;
  }
}

__tnRegisterFootprint("PostBooleanUpdateArgs", (params) => PostBooleanUpdateArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("PostBooleanUpdateArgs", (buffer, params) => PostBooleanUpdateArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PostBooleanUpdateArgs", (buffer) => { const result = PostBooleanUpdateArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
