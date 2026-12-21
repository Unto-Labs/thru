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

/* ----- TYPE DEFINITION FOR PlatformBoundsSetInstruction ----- */

const __tn_ir_PlatformBoundsSetInstruction = {
  typeName: "PlatformBoundsSetInstruction",
  root: { op: "const", value: 23n }
} as const;

export class PlatformBoundsSetInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformBoundsSetInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformBoundsSetInstruction.__tnCreateView requires a Uint8Array");
    return new PlatformBoundsSetInstruction(new Uint8Array(buffer));
  }

  static builder(): PlatformBoundsSetInstructionBuilder {
    return new PlatformBoundsSetInstructionBuilder();
  }

  static fromBuilder(builder: PlatformBoundsSetInstructionBuilder): PlatformBoundsSetInstruction | null {
    const buffer = builder.build();
    return PlatformBoundsSetInstruction.from_array(buffer);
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

  get_platform_config_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_platform_config_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get platform_config_account_idx(): number {
    return this.get_platform_config_account_idx();
  }

  set platform_config_account_idx(value: number) {
    this.set_platform_config_account_idx(value);
  }

  get_admin_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_admin_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get admin_account_idx(): number {
    return this.get_admin_account_idx();
  }

  set admin_account_idx(value: number) {
    this.set_admin_account_idx(value);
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
    return __tnEvalFootprint(__tn_ir_PlatformBoundsSetInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformBoundsSetInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformBoundsSetInstruction');
    }
    return __tnBigIntToNumber(irResult, 'PlatformBoundsSetInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 23) return { ok: false, code: "tn.buffer_too_small", consumed: 23 };
    return { ok: true, consumed: 23 };
  }

  static from_array(buffer: Uint8Array): PlatformBoundsSetInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformBoundsSetInstruction(buffer);
  }

}

export class PlatformBoundsSetInstructionBuilder {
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

  set_platform_config_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_admin_account_idx(value: number): this {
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
    __tnBuilderValidateOrThrow("PlatformBoundsSetInstruction", PlatformBoundsSetInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformBoundsSetInstruction", PlatformBoundsSetInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformBoundsSetInstruction {
    const view = PlatformBoundsSetInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformBoundsSetInstruction");
    return view;
  }
}

__tnRegisterFootprint("PlatformBoundsSetInstruction", (params) => PlatformBoundsSetInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformBoundsSetInstruction", (buffer, params) => PlatformBoundsSetInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformBoundsSetInstruction", (buffer) => { const result = PlatformBoundsSetInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
