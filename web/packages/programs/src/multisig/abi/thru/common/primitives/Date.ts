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

/* ----- TYPE DEFINITION FOR Date ----- */

const __tn_ir_Date = {
  typeName: "Date",
  root: { op: "const", value: 6n }
} as const;

export class Date {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): Date {
    if (!buffer || buffer.length === undefined) throw new Error("Date.__tnCreateView requires a Uint8Array");
    return new Date(new Uint8Array(buffer));
  }

  static builder(): DateBuilder {
    return new DateBuilder();
  }

  static fromBuilder(builder: DateBuilder): Date | null {
    const buffer = builder.build();
    return Date.from_array(buffer);
  }

  get_year(): number {
    const offset = 0;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_year(value: number): void {
    const offset = 0;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get year(): number {
    return this.get_year();
  }

  set year(value: number) {
    this.set_year(value);
  }

  get_month(): number {
    const offset = 4;
    return this.view.getUint8(offset);
  }

  set_month(value: number): void {
    const offset = 4;
    this.view.setUint8(offset, value);
  }

  get month(): number {
    return this.get_month();
  }

  set month(value: number) {
    this.set_month(value);
  }

  get_day(): number {
    const offset = 5;
    return this.view.getUint8(offset);
  }

  set_day(value: number): void {
    const offset = 5;
    this.view.setUint8(offset, value);
  }

  get day(): number {
    return this.get_day();
  }

  set day(value: number) {
    this.set_day(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_Date.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_Date, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for Date');
    }
    return __tnBigIntToNumber(irResult, 'Date::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 6) return { ok: false, code: "tn.buffer_too_small", consumed: 6 };
    return { ok: true, consumed: 6 };
  }

  static new(year: number, month: number, day: number): Date {
    const buffer = new Uint8Array(6);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setInt32(0, year, true); /* year (little-endian) */
    view.setUint8(4, month); /* month */
    view.setUint8(5, day); /* day */

    return new Date(buffer);
  }

  static from_array(buffer: Uint8Array): Date | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new Date(buffer);
  }

}

export class DateBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(6);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_year(value: number): this {
    this.view.setInt32(0, value, true);
    return this;
  }

  set_month(value: number): this {
    this.view.setUint8(4, value);
    return this;
  }

  set_day(value: number): this {
    this.view.setUint8(5, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("Date", Date.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("Date", Date.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): Date {
    const view = Date.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build Date");
    return view;
  }
}

__tnRegisterFootprint("Date", (params) => Date.__tnInvokeFootprint(params));
__tnRegisterValidate("Date", (buffer, params) => Date.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Date", (buffer) => { const result = Date.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
