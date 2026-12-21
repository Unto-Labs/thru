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

/* ----- TYPE DEFINITION FOR PlatformAdminProposeInstruction ----- */

const __tn_ir_PlatformAdminProposeInstruction = {
  typeName: "PlatformAdminProposeInstruction",
  root: { op: "const", value: 7n }
} as const;

export class PlatformAdminProposeInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformAdminProposeInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformAdminProposeInstruction.__tnCreateView requires a Uint8Array");
    return new PlatformAdminProposeInstruction(new Uint8Array(buffer));
  }

  static builder(): PlatformAdminProposeInstructionBuilder {
    return new PlatformAdminProposeInstructionBuilder();
  }

  static fromBuilder(builder: PlatformAdminProposeInstructionBuilder): PlatformAdminProposeInstruction | null {
    const buffer = builder.build();
    return PlatformAdminProposeInstruction.from_array(buffer);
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

  get_new_admin_account_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_new_admin_account_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get new_admin_account_idx(): number {
    return this.get_new_admin_account_idx();
  }

  set new_admin_account_idx(value: number) {
    this.set_new_admin_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformAdminProposeInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformAdminProposeInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformAdminProposeInstruction');
    }
    return __tnBigIntToNumber(irResult, 'PlatformAdminProposeInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 7) return { ok: false, code: "tn.buffer_too_small", consumed: 7 };
    return { ok: true, consumed: 7 };
  }

  static new(reserved0: number, platform_config_account_idx: number, admin_account_idx: number, new_admin_account_idx: number): PlatformAdminProposeInstruction {
    const buffer = new Uint8Array(7);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, reserved0); /* reserved0 */
    view.setUint16(1, platform_config_account_idx, true); /* platform_config_account_idx (little-endian) */
    view.setUint16(3, admin_account_idx, true); /* admin_account_idx (little-endian) */
    view.setUint16(5, new_admin_account_idx, true); /* new_admin_account_idx (little-endian) */

    return new PlatformAdminProposeInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): PlatformAdminProposeInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformAdminProposeInstruction(buffer);
  }

}

export class PlatformAdminProposeInstructionBuilder {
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

  set_admin_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_new_admin_account_idx(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformAdminProposeInstruction", PlatformAdminProposeInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformAdminProposeInstruction", PlatformAdminProposeInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformAdminProposeInstruction {
    const view = PlatformAdminProposeInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformAdminProposeInstruction");
    return view;
  }
}

__tnRegisterFootprint("PlatformAdminProposeInstruction", (params) => PlatformAdminProposeInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformAdminProposeInstruction", (buffer, params) => PlatformAdminProposeInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformAdminProposeInstruction", (buffer) => { const result = PlatformAdminProposeInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
