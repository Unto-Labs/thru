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

/* ----- TYPE DEFINITION FOR WithdrawArgs ----- */

const __tn_ir_WithdrawArgs = {
  typeName: "WithdrawArgs",
  root: { op: "const", value: 12n }
} as const;

export class WithdrawArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): WithdrawArgs {
    if (!buffer || buffer.length === undefined) throw new Error("WithdrawArgs.__tnCreateView requires a Uint8Array");
    return new WithdrawArgs(new Uint8Array(buffer));
  }

  static builder(): WithdrawArgsBuilder {
    return new WithdrawArgsBuilder();
  }

  static fromBuilder(builder: WithdrawArgsBuilder): WithdrawArgs | null {
    const buffer = builder.build();
    return WithdrawArgs.from_array(buffer);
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

  get_recipient_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_recipient_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get recipient_account_idx(): number {
    return this.get_recipient_account_idx();
  }

  set recipient_account_idx(value: number) {
    this.set_recipient_account_idx(value);
  }

  get_amount(): bigint {
    const offset = 4;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 4;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_WithdrawArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_WithdrawArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for WithdrawArgs');
    }
    return __tnBigIntToNumber(irResult, 'WithdrawArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 12) return { ok: false, code: "tn.buffer_too_small", consumed: 12 };
    return { ok: true, consumed: 12 };
  }

  static new(faucet_account_idx: number, recipient_account_idx: number, amount: bigint): WithdrawArgs {
    const buffer = new Uint8Array(12);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, faucet_account_idx, true); /* faucet_account_idx (little-endian) */
    view.setUint16(2, recipient_account_idx, true); /* recipient_account_idx (little-endian) */
    view.setBigUint64(4, amount, true); /* amount (little-endian) */

    return new WithdrawArgs(buffer);
  }

  static from_array(buffer: Uint8Array): WithdrawArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new WithdrawArgs(buffer);
  }

}

export class WithdrawArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(12);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_faucet_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_recipient_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(4, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("WithdrawArgs", WithdrawArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("WithdrawArgs", WithdrawArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): WithdrawArgs {
    const view = WithdrawArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build WithdrawArgs");
    return view;
  }
}

__tnRegisterFootprint("WithdrawArgs", (params) => WithdrawArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("WithdrawArgs", (buffer, params) => WithdrawArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("WithdrawArgs", (buffer) => { const result = WithdrawArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
