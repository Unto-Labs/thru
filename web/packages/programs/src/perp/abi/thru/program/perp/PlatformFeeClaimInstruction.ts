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

/* ----- TYPE DEFINITION FOR PlatformFeeClaimInstruction ----- */

const __tn_ir_PlatformFeeClaimInstruction = {
  typeName: "PlatformFeeClaimInstruction",
  root: { op: "const", value: 15n }
} as const;

export class PlatformFeeClaimInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformFeeClaimInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformFeeClaimInstruction.__tnCreateView requires a Uint8Array");
    return new PlatformFeeClaimInstruction(new Uint8Array(buffer));
  }

  static builder(): PlatformFeeClaimInstructionBuilder {
    return new PlatformFeeClaimInstructionBuilder();
  }

  static fromBuilder(builder: PlatformFeeClaimInstructionBuilder): PlatformFeeClaimInstruction | null {
    const buffer = builder.build();
    return PlatformFeeClaimInstruction.from_array(buffer);
  }

  get_market_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
  }

  get_admin_account_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_admin_account_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get admin_account_idx(): number {
    return this.get_admin_account_idx();
  }

  set admin_account_idx(value: number) {
    this.set_admin_account_idx(value);
  }

  get_reserved0(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_amount(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformFeeClaimInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformFeeClaimInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformFeeClaimInstruction');
    }
    return __tnBigIntToNumber(irResult, 'PlatformFeeClaimInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 15) return { ok: false, code: "tn.buffer_too_small", consumed: 15 };
    return { ok: true, consumed: 15 };
  }

  static new(market_record_idx: number, admin_account_idx: number, reserved0: number, amount: bigint): PlatformFeeClaimInstruction {
    const buffer = new Uint8Array(15);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, admin_account_idx, true); /* admin_account_idx (little-endian) */
    view.setUint32(3, reserved0, true); /* reserved0 (little-endian) */
    view.setBigUint64(7, amount, true); /* amount (little-endian) */

    return new PlatformFeeClaimInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): PlatformFeeClaimInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformFeeClaimInstruction(buffer);
  }

}

export class PlatformFeeClaimInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(15);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_admin_account_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformFeeClaimInstruction", PlatformFeeClaimInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformFeeClaimInstruction", PlatformFeeClaimInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformFeeClaimInstruction {
    const view = PlatformFeeClaimInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformFeeClaimInstruction");
    return view;
  }
}

__tnRegisterFootprint("PlatformFeeClaimInstruction", (params) => PlatformFeeClaimInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformFeeClaimInstruction", (buffer, params) => PlatformFeeClaimInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformFeeClaimInstruction", (buffer) => { const result = PlatformFeeClaimInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
