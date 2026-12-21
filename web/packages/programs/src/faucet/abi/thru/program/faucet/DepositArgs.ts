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

/* ----- TYPE DEFINITION FOR DepositArgs ----- */

const __tn_ir_DepositArgs = {
  typeName: "DepositArgs",
  root: { op: "const", value: 14n }
} as const;

export class DepositArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): DepositArgs {
    if (!buffer || buffer.length === undefined) throw new Error("DepositArgs.__tnCreateView requires a Uint8Array");
    return new DepositArgs(new Uint8Array(buffer));
  }

  static builder(): DepositArgsBuilder {
    return new DepositArgsBuilder();
  }

  static fromBuilder(builder: DepositArgsBuilder): DepositArgs | null {
    const buffer = builder.build();
    return DepositArgs.from_array(buffer);
  }

  get_faucet_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_faucet_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get faucet_account_idx(): number {
    return this.get_faucet_account_idx();
  }

  set faucet_account_idx(value: number) {
    this.set_faucet_account_idx(value);
  }

  get_depositor_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_depositor_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get depositor_account_idx(): number {
    return this.get_depositor_account_idx();
  }

  set depositor_account_idx(value: number) {
    this.set_depositor_account_idx(value);
  }

  get_eoa_program_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_eoa_program_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get eoa_program_idx(): number {
    return this.get_eoa_program_idx();
  }

  set eoa_program_idx(value: number) {
    this.set_eoa_program_idx(value);
  }

  get_amount(): bigint {
    const offset = 6;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 6;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_DepositArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_DepositArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for DepositArgs');
    }
    return __tnBigIntToNumber(irResult, 'DepositArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 14) return { ok: false, code: "tn.buffer_too_small", consumed: 14 };
    return { ok: true, consumed: 14 };
  }

  static new(faucet_account_idx: number, depositor_account_idx: number, eoa_program_idx: number, amount: bigint): DepositArgs {
    const buffer = new Uint8Array(14);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, faucet_account_idx, true); /* faucet_account_idx (little-endian) */
    view.setUint16(2, depositor_account_idx, true); /* depositor_account_idx (little-endian) */
    view.setUint16(4, eoa_program_idx, true); /* eoa_program_idx (little-endian) */
    view.setBigUint64(6, amount, true); /* amount (little-endian) */

    return new DepositArgs(buffer);
  }

  static from_array(buffer: Uint8Array): DepositArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new DepositArgs(buffer);
  }

}

export class DepositArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(14);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_faucet_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_depositor_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_eoa_program_idx(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(6, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("DepositArgs", DepositArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("DepositArgs", DepositArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): DepositArgs {
    const view = DepositArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build DepositArgs");
    return view;
  }
}

__tnRegisterFootprint("DepositArgs", (params) => DepositArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("DepositArgs", (buffer, params) => DepositArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("DepositArgs", (buffer) => { const result = DepositArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
