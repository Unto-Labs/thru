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

/* ----- TYPE DEFINITION FOR PostPriceUpdateArgs ----- */

const __tn_ir_PostPriceUpdateArgs = {
  typeName: "PostPriceUpdateArgs",
  root: { op: "const", value: 18n }
} as const;

export class PostPriceUpdateArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PostPriceUpdateArgs {
    if (!buffer || buffer.length === undefined) throw new Error("PostPriceUpdateArgs.__tnCreateView requires a Uint8Array");
    return new PostPriceUpdateArgs(new Uint8Array(buffer));
  }

  static builder(): PostPriceUpdateArgsBuilder {
    return new PostPriceUpdateArgsBuilder();
  }

  static fromBuilder(builder: PostPriceUpdateArgsBuilder): PostPriceUpdateArgs | null {
    const buffer = builder.build();
    return PostPriceUpdateArgs.from_array(buffer);
  }

  get_price(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price(): bigint {
    return this.get_price();
  }

  set price(value: bigint) {
    this.set_price(value);
  }

  get_timestamp_ns(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_timestamp_ns(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get timestamp_ns(): bigint {
    return this.get_timestamp_ns();
  }

  set timestamp_ns(value: bigint) {
    this.set_timestamp_ns(value);
  }

  get_feed_account_idx(): number {
    const offset = 16;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_feed_account_idx(value: number): void {
    const offset = 16;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get feed_account_idx(): number {
    return this.get_feed_account_idx();
  }

  set feed_account_idx(value: number) {
    this.set_feed_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PostPriceUpdateArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PostPriceUpdateArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PostPriceUpdateArgs');
    }
    return __tnBigIntToNumber(irResult, 'PostPriceUpdateArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 18) return { ok: false, code: "tn.buffer_too_small", consumed: 18 };
    return { ok: true, consumed: 18 };
  }

  static new(price: bigint, timestamp_ns: bigint, feed_account_idx: number): PostPriceUpdateArgs {
    const buffer = new Uint8Array(18);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setBigUint64(0, price, true); /* price (little-endian) */
    view.setBigUint64(8, timestamp_ns, true); /* timestamp_ns (little-endian) */
    view.setUint16(16, feed_account_idx, true); /* feed_account_idx (little-endian) */

    return new PostPriceUpdateArgs(buffer);
  }

  static from_array(buffer: Uint8Array): PostPriceUpdateArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PostPriceUpdateArgs(buffer);
  }

}

export class PostPriceUpdateArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(18);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(0, cast, true);
    return this;
  }

  set_timestamp_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_feed_account_idx(value: number): this {
    this.view.setUint16(16, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PostPriceUpdateArgs", PostPriceUpdateArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PostPriceUpdateArgs", PostPriceUpdateArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PostPriceUpdateArgs {
    const view = PostPriceUpdateArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PostPriceUpdateArgs");
    return view;
  }
}

__tnRegisterFootprint("PostPriceUpdateArgs", (params) => PostPriceUpdateArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("PostPriceUpdateArgs", (buffer, params) => PostPriceUpdateArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PostPriceUpdateArgs", (buffer) => { const result = PostPriceUpdateArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
