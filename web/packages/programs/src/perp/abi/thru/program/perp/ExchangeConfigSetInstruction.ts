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
import {
  ConfigBounds,
} from "./ConfigBounds";

/* ----- TYPE DEFINITION FOR ExchangeConfigSetInstruction ----- */

const __tn_ir_ExchangeConfigSetInstruction = {
  typeName: "ExchangeConfigSetInstruction",
  root: { op: "const", value: 23n }
} as const;

export class ExchangeConfigSetInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ExchangeConfigSetInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("ExchangeConfigSetInstruction.__tnCreateView requires a Uint8Array");
    return new ExchangeConfigSetInstruction(new Uint8Array(buffer));
  }

  static builder(): ExchangeConfigSetInstructionBuilder {
    return new ExchangeConfigSetInstructionBuilder();
  }

  static fromBuilder(builder: ExchangeConfigSetInstructionBuilder): ExchangeConfigSetInstruction | null {
    const buffer = builder.build();
    return ExchangeConfigSetInstruction.from_array(buffer);
  }

  get_reserved0(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_reserved0(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_exchange_meta_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_meta_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_meta_account_idx(): number {
    return this.get_exchange_meta_account_idx();
  }

  set exchange_meta_account_idx(value: number) {
    this.set_exchange_meta_account_idx(value);
  }

  get_exchange_admin_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_admin_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_admin_account_idx(): number {
    return this.get_exchange_admin_account_idx();
  }

  set exchange_admin_account_idx(value: number) {
    this.set_exchange_admin_account_idx(value);
  }

  get_reserved1(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  get_bounds(): ConfigBounds {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ConfigBounds.from_array(slice)!;
  }

  set_bounds(value: ConfigBounds): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get bounds(): ConfigBounds {
    return this.get_bounds();
  }

  set bounds(value: ConfigBounds) {
    this.set_bounds(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ExchangeConfigSetInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ExchangeConfigSetInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ExchangeConfigSetInstruction');
    }
    return __tnBigIntToNumber(irResult, 'ExchangeConfigSetInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 23) return { ok: false, code: "tn.buffer_too_small", consumed: 23 };
    return { ok: true, consumed: 23 };
  }

  static from_array(buffer: Uint8Array): ExchangeConfigSetInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ExchangeConfigSetInstruction(buffer);
  }

}

export class ExchangeConfigSetInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(23);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_reserved0(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_exchange_meta_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_exchange_admin_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_bounds(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("bounds expects 16 bytes");
    this.buffer.set(value, 7);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ExchangeConfigSetInstruction", ExchangeConfigSetInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ExchangeConfigSetInstruction", ExchangeConfigSetInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ExchangeConfigSetInstruction {
    const view = ExchangeConfigSetInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ExchangeConfigSetInstruction");
    return view;
  }
}

__tnRegisterFootprint("ExchangeConfigSetInstruction", (params) => ExchangeConfigSetInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("ExchangeConfigSetInstruction", (buffer, params) => ExchangeConfigSetInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ExchangeConfigSetInstruction", (buffer) => { const result = ExchangeConfigSetInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
