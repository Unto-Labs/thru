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
  PlatformParams,
} from "./PlatformParams";

/* ----- TYPE DEFINITION FOR PlatformConfigSetInstruction ----- */

const __tn_ir_PlatformConfigSetInstruction = {
  typeName: "PlatformConfigSetInstruction",
  root: { op: "const", value: 39n }
} as const;

export class PlatformConfigSetInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformConfigSetInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformConfigSetInstruction.__tnCreateView requires a Uint8Array");
    return new PlatformConfigSetInstruction(new Uint8Array(buffer));
  }

  static builder(): PlatformConfigSetInstructionBuilder {
    return new PlatformConfigSetInstructionBuilder();
  }

  static fromBuilder(builder: PlatformConfigSetInstructionBuilder): PlatformConfigSetInstruction | null {
    const buffer = builder.build();
    return PlatformConfigSetInstruction.from_array(buffer);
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

  get_params(): PlatformParams {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 32);
    return PlatformParams.from_array(slice)!;
  }

  set_params(value: PlatformParams): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get params(): PlatformParams {
    return this.get_params();
  }

  set params(value: PlatformParams) {
    this.set_params(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformConfigSetInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformConfigSetInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformConfigSetInstruction');
    }
    return __tnBigIntToNumber(irResult, 'PlatformConfigSetInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 39) return { ok: false, code: "tn.buffer_too_small", consumed: 39 };
    return { ok: true, consumed: 39 };
  }

  static from_array(buffer: Uint8Array): PlatformConfigSetInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformConfigSetInstruction(buffer);
  }

}

export class PlatformConfigSetInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(39);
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

  set_params(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("params expects 32 bytes");
    this.buffer.set(value, 7);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformConfigSetInstruction", PlatformConfigSetInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformConfigSetInstruction", PlatformConfigSetInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformConfigSetInstruction {
    const view = PlatformConfigSetInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformConfigSetInstruction");
    return view;
  }
}

__tnRegisterFootprint("PlatformConfigSetInstruction", (params) => PlatformConfigSetInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformConfigSetInstruction", (buffer, params) => PlatformConfigSetInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformConfigSetInstruction", (buffer) => { const result = PlatformConfigSetInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
