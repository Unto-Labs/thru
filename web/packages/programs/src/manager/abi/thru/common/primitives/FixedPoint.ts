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

/* ----- TYPE DEFINITION FOR FixedPoint ----- */

const __tn_ir_FixedPoint = {
  typeName: "FixedPoint",
  root: { op: "const", value: 9n }
} as const;

export class FixedPoint {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): FixedPoint {
    if (!buffer || buffer.length === undefined) throw new Error("FixedPoint.__tnCreateView requires a Uint8Array");
    return new FixedPoint(new Uint8Array(buffer));
  }

  static builder(): FixedPointBuilder {
    return new FixedPointBuilder();
  }

  static fromBuilder(builder: FixedPointBuilder): FixedPoint | null {
    const buffer = builder.build();
    return FixedPoint.from_array(buffer);
  }

  get_mantissa(): bigint {
    const offset = 0;
    return this.view.getBigInt64(offset, true); /* little-endian */
  }

  set_mantissa(value: bigint): void {
    const offset = 0;
    this.view.setBigInt64(offset, value, true); /* little-endian */
  }

  get mantissa(): bigint {
    return this.get_mantissa();
  }

  set mantissa(value: bigint) {
    this.set_mantissa(value);
  }

  get_scale(): number {
    const offset = 8;
    return this.view.getUint8(offset);
  }

  set_scale(value: number): void {
    const offset = 8;
    this.view.setUint8(offset, value);
  }

  get scale(): number {
    return this.get_scale();
  }

  set scale(value: number) {
    this.set_scale(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_FixedPoint.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_FixedPoint, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for FixedPoint');
    }
    return __tnBigIntToNumber(irResult, 'FixedPoint::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 9) return { ok: false, code: "tn.buffer_too_small", consumed: 9 };
    return { ok: true, consumed: 9 };
  }

  static new(mantissa: bigint, scale: number): FixedPoint {
    const buffer = new Uint8Array(9);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setBigInt64(0, mantissa, true); /* mantissa (little-endian) */
    view.setUint8(8, scale); /* scale */

    return new FixedPoint(buffer);
  }

  static from_array(buffer: Uint8Array): FixedPoint | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new FixedPoint(buffer);
  }

}

export class FixedPointBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(9);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_mantissa(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigInt64(0, cast, true);
    return this;
  }

  set_scale(value: number): this {
    this.view.setUint8(8, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("FixedPoint", FixedPoint.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("FixedPoint", FixedPoint.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): FixedPoint {
    const view = FixedPoint.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build FixedPoint");
    return view;
  }
}

__tnRegisterFootprint("FixedPoint", (params) => FixedPoint.__tnInvokeFootprint(params));
__tnRegisterValidate("FixedPoint", (buffer, params) => FixedPoint.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("FixedPoint", (buffer) => { const result = FixedPoint.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
