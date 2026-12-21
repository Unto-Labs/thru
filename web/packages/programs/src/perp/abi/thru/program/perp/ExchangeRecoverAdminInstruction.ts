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

/* ----- TYPE DEFINITION FOR ExchangeRecoverAdminInstruction ----- */

const __tn_ir_ExchangeRecoverAdminInstruction = {
  typeName: "ExchangeRecoverAdminInstruction",
  root: { op: "const", value: 15n }
} as const;

export class ExchangeRecoverAdminInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ExchangeRecoverAdminInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("ExchangeRecoverAdminInstruction.__tnCreateView requires a Uint8Array");
    return new ExchangeRecoverAdminInstruction(new Uint8Array(buffer));
  }

  static builder(): ExchangeRecoverAdminInstructionBuilder {
    return new ExchangeRecoverAdminInstructionBuilder();
  }

  static fromBuilder(builder: ExchangeRecoverAdminInstructionBuilder): ExchangeRecoverAdminInstruction | null {
    const buffer = builder.build();
    return ExchangeRecoverAdminInstruction.from_array(buffer);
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

  get_program_meta_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_program_meta_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get program_meta_account_idx(): number {
    return this.get_program_meta_account_idx();
  }

  set program_meta_account_idx(value: number) {
    this.set_program_meta_account_idx(value);
  }

  get_authority_account_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_authority_account_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get authority_account_idx(): number {
    return this.get_authority_account_idx();
  }

  set authority_account_idx(value: number) {
    this.set_authority_account_idx(value);
  }

  get_new_admin_account_idx(): number {
    const offset = 7;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_new_admin_account_idx(value: number): void {
    const offset = 7;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get new_admin_account_idx(): number {
    return this.get_new_admin_account_idx();
  }

  set new_admin_account_idx(value: number) {
    this.set_new_admin_account_idx(value);
  }

  get_reserved1(): number[] {
    const offset = 9;
    const result: number[] = [];
    for (let i = 0; i < 6; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved1(value: number[]): void {
    const offset = 9;
    if (value.length !== 6) {
      throw new Error('Array length must be 6');
    }
    for (let i = 0; i < 6; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved1(): number[] {
    return this.get_reserved1();
  }

  set reserved1(value: number[]) {
    this.set_reserved1(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ExchangeRecoverAdminInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ExchangeRecoverAdminInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ExchangeRecoverAdminInstruction');
    }
    return __tnBigIntToNumber(irResult, 'ExchangeRecoverAdminInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 15) return { ok: false, code: "tn.buffer_too_small", consumed: 15 };
    return { ok: true, consumed: 15 };
  }

  static from_array(buffer: Uint8Array): ExchangeRecoverAdminInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ExchangeRecoverAdminInstruction(buffer);
  }

}

export class ExchangeRecoverAdminInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(15);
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

  set_program_meta_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_authority_account_idx(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_new_admin_account_idx(value: number): this {
    this.view.setUint16(7, value, true);
    return this;
  }

  set_reserved1(values: number[]): this {
    if (values.length !== 6) throw new Error("reserved1 expects 6 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 9 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ExchangeRecoverAdminInstruction", ExchangeRecoverAdminInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ExchangeRecoverAdminInstruction", ExchangeRecoverAdminInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ExchangeRecoverAdminInstruction {
    const view = ExchangeRecoverAdminInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ExchangeRecoverAdminInstruction");
    return view;
  }
}

__tnRegisterFootprint("ExchangeRecoverAdminInstruction", (params) => ExchangeRecoverAdminInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("ExchangeRecoverAdminInstruction", (buffer, params) => ExchangeRecoverAdminInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ExchangeRecoverAdminInstruction", (buffer) => { const result = ExchangeRecoverAdminInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
