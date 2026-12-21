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

/* ----- TYPE DEFINITION FOR PlatformConfigActivateInstruction ----- */

const __tn_ir_PlatformConfigActivateInstruction = {
  typeName: "PlatformConfigActivateInstruction",
  root: { op: "const", value: 7n }
} as const;

export class PlatformConfigActivateInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformConfigActivateInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformConfigActivateInstruction.__tnCreateView requires a Uint8Array");
    return new PlatformConfigActivateInstruction(new Uint8Array(buffer));
  }

  static builder(): PlatformConfigActivateInstructionBuilder {
    return new PlatformConfigActivateInstructionBuilder();
  }

  static fromBuilder(builder: PlatformConfigActivateInstructionBuilder): PlatformConfigActivateInstruction | null {
    const buffer = builder.build();
    return PlatformConfigActivateInstruction.from_array(buffer);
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

  get_reserved1(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformConfigActivateInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformConfigActivateInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformConfigActivateInstruction');
    }
    return __tnBigIntToNumber(irResult, 'PlatformConfigActivateInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 7) return { ok: false, code: "tn.buffer_too_small", consumed: 7 };
    return { ok: true, consumed: 7 };
  }

  static new(reserved0: number, platform_config_account_idx: number, reserved1: number): PlatformConfigActivateInstruction {
    const buffer = new Uint8Array(7);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, reserved0); /* reserved0 */
    view.setUint16(1, platform_config_account_idx, true); /* platform_config_account_idx (little-endian) */
    view.setUint32(3, reserved1, true); /* reserved1 (little-endian) */

    return new PlatformConfigActivateInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): PlatformConfigActivateInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformConfigActivateInstruction(buffer);
  }

}

export class PlatformConfigActivateInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(7);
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

  set_reserved1(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformConfigActivateInstruction", PlatformConfigActivateInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformConfigActivateInstruction", PlatformConfigActivateInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformConfigActivateInstruction {
    const view = PlatformConfigActivateInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformConfigActivateInstruction");
    return view;
  }
}

__tnRegisterFootprint("PlatformConfigActivateInstruction", (params) => PlatformConfigActivateInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformConfigActivateInstruction", (buffer, params) => PlatformConfigActivateInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformConfigActivateInstruction", (buffer) => { const result = PlatformConfigActivateInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
