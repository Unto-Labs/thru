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
  BoundAccount,
} from "./BoundAccount";

/* ----- TYPE DEFINITION FOR SetPinArgs ----- */

const __tn_ir_SetPinArgs = {
  typeName: "SetPinArgs",
  root: { op: "const", value: 103n }
} as const;

export class SetPinArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SetPinArgs {
    if (!buffer || buffer.length === undefined) throw new Error("SetPinArgs.__tnCreateView requires a Uint8Array");
    return new SetPinArgs(new Uint8Array(buffer));
  }

  static builder(): SetPinArgsBuilder {
    return new SetPinArgsBuilder();
  }

  static fromBuilder(builder: SetPinArgsBuilder): SetPinArgs | null {
    const buffer = builder.build();
    return SetPinArgs.from_array(buffer);
  }

  get_config(): BoundAccount {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_config(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get config(): BoundAccount {
    return this.get_config();
  }

  set config(value: BoundAccount) {
    this.set_config(value);
  }

  get_admin(): BoundAccount {
    const offset = 34;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_admin(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 34;
    this.buffer.set(sourceBytes, offset);
  }

  get admin(): BoundAccount {
    return this.get_admin();
  }

  set admin(value: BoundAccount) {
    this.set_admin(value);
  }

  get_target(): BoundAccount {
    const offset = 68;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_target(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 68;
    this.buffer.set(sourceBytes, offset);
  }

  get target(): BoundAccount {
    return this.get_target();
  }

  set target(value: BoundAccount) {
    this.set_target(value);
  }

  get_pin(): number {
    const offset = 102;
    return this.view.getUint8(offset);
  }

  set_pin(value: number): void {
    const offset = 102;
    this.view.setUint8(offset, value);
  }

  get pin(): number {
    return this.get_pin();
  }

  set pin(value: number) {
    this.set_pin(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SetPinArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SetPinArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SetPinArgs');
    }
    return __tnBigIntToNumber(irResult, 'SetPinArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 103) return { ok: false, code: "tn.buffer_too_small", consumed: 103 };
    return { ok: true, consumed: 103 };
  }

  static from_array(buffer: Uint8Array): SetPinArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SetPinArgs(buffer);
  }

}

export class SetPinArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(103);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_config(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("config expects 34 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_admin(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("admin expects 34 bytes");
    this.buffer.set(value, 34);
    return this;
  }

  set_target(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("target expects 34 bytes");
    this.buffer.set(value, 68);
    return this;
  }

  set_pin(value: number): this {
    this.view.setUint8(102, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SetPinArgs", SetPinArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SetPinArgs", SetPinArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SetPinArgs {
    const view = SetPinArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SetPinArgs");
    return view;
  }
}

__tnRegisterFootprint("SetPinArgs", (params) => SetPinArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("SetPinArgs", (buffer, params) => SetPinArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SetPinArgs", (buffer) => { const result = SetPinArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
