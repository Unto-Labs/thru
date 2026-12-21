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

/* ----- TYPE DEFINITION FOR SetPauseArgs ----- */

const __tn_ir_SetPauseArgs = {
  typeName: "SetPauseArgs",
  root: { op: "const", value: 5n }
} as const;

export class SetPauseArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SetPauseArgs {
    if (!buffer || buffer.length === undefined) throw new Error("SetPauseArgs.__tnCreateView requires a Uint8Array");
    return new SetPauseArgs(new Uint8Array(buffer));
  }

  static builder(): SetPauseArgsBuilder {
    return new SetPauseArgsBuilder();
  }

  static fromBuilder(builder: SetPauseArgsBuilder): SetPauseArgs | null {
    const buffer = builder.build();
    return SetPauseArgs.from_array(buffer);
  }

  get_meta_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_meta_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get meta_account_idx(): number {
    return this.get_meta_account_idx();
  }

  set meta_account_idx(value: number) {
    this.set_meta_account_idx(value);
  }

  get_program_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_program_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get program_account_idx(): number {
    return this.get_program_account_idx();
  }

  set program_account_idx(value: number) {
    this.set_program_account_idx(value);
  }

  get_is_paused(): number {
    const offset = 4;
    return this.view.getUint8(offset);
  }

  set_is_paused(value: number): void {
    const offset = 4;
    this.view.setUint8(offset, value);
  }

  get is_paused(): number {
    return this.get_is_paused();
  }

  set is_paused(value: number) {
    this.set_is_paused(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SetPauseArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SetPauseArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SetPauseArgs');
    }
    return __tnBigIntToNumber(irResult, 'SetPauseArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 5) return { ok: false, code: "tn.buffer_too_small", consumed: 5 };
    return { ok: true, consumed: 5 };
  }

  static new(meta_account_idx: number, program_account_idx: number, is_paused: number): SetPauseArgs {
    const buffer = new Uint8Array(5);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, meta_account_idx, true); /* meta_account_idx (little-endian) */
    view.setUint16(2, program_account_idx, true); /* program_account_idx (little-endian) */
    view.setUint8(4, is_paused); /* is_paused */

    return new SetPauseArgs(buffer);
  }

  static from_array(buffer: Uint8Array): SetPauseArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SetPauseArgs(buffer);
  }

}

export class SetPauseArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(5);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_meta_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_program_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_is_paused(value: number): this {
    this.view.setUint8(4, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SetPauseArgs", SetPauseArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SetPauseArgs", SetPauseArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SetPauseArgs {
    const view = SetPauseArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SetPauseArgs");
    return view;
  }
}

__tnRegisterFootprint("SetPauseArgs", (params) => SetPauseArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("SetPauseArgs", (buffer, params) => SetPauseArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SetPauseArgs", (buffer) => { const result = SetPauseArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
