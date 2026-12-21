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

/* ----- TYPE DEFINITION FOR Duration ----- */

const __tn_ir_Duration = {
  typeName: "Duration",
  root: { op: "const", value: 12n }
} as const;

export class Duration {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): Duration {
    if (!buffer || buffer.length === undefined) throw new Error("Duration.__tnCreateView requires a Uint8Array");
    return new Duration(new Uint8Array(buffer));
  }

  static builder(): DurationBuilder {
    return new DurationBuilder();
  }

  static fromBuilder(builder: DurationBuilder): Duration | null {
    const buffer = builder.build();
    return Duration.from_array(buffer);
  }

  get_seconds(): bigint {
    const offset = 0;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_seconds(value: bigint): void {
    const offset = 0;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get seconds(): bigint {
    return this.get_seconds();
  }

  set seconds(value: bigint) {
    this.set_seconds(value);
  }

  get_nanos(): number {
    const offset = 8;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_nanos(value: number): void {
    const offset = 8;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get nanos(): number {
    return this.get_nanos();
  }

  set nanos(value: number) {
    this.set_nanos(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_Duration.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_Duration, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for Duration');
    }
    return __tnBigIntToNumber(irResult, 'Duration::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 12) return { ok: false, code: "tn.buffer_too_small", consumed: 12 };
    return { ok: true, consumed: 12 };
  }

  static new(seconds: bigint, nanos: number): Duration {
    const buffer = new Uint8Array(12);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setBigInt64(0, seconds, true); /* seconds (little-endian) */
    view.setInt32(8, nanos, true); /* nanos (little-endian) */

    return new Duration(buffer);
  }

  static from_array(buffer: Uint8Array): Duration | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new Duration(buffer);
  }

}

export class DurationBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(12);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_seconds(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(0, cast, true);
    return this;
  }

  set_nanos(value: number): this {
    this.view.setInt32(8, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("Duration", Duration.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("Duration", Duration.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): Duration {
    const view = Duration.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build Duration");
    return view;
  }
}

__tnRegisterFootprint("Duration", (params) => Duration.__tnInvokeFootprint(params));
__tnRegisterValidate("Duration", (buffer, params) => Duration.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Duration", (buffer) => { const result = Duration.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
