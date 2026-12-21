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

/* ----- TYPE DEFINITION FOR RemoveAuthorityArgs ----- */

const __tn_ir_RemoveAuthorityArgs = {
  typeName: "RemoveAuthorityArgs",
  root: { op: "const", value: 3n }
} as const;

export class RemoveAuthorityArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): RemoveAuthorityArgs {
    if (!buffer || buffer.length === undefined) throw new Error("RemoveAuthorityArgs.__tnCreateView requires a Uint8Array");
    return new RemoveAuthorityArgs(new Uint8Array(buffer));
  }

  static builder(): RemoveAuthorityArgsBuilder {
    return new RemoveAuthorityArgsBuilder();
  }

  static fromBuilder(builder: RemoveAuthorityArgsBuilder): RemoveAuthorityArgs | null {
    const buffer = builder.build();
    return RemoveAuthorityArgs.from_array(buffer);
  }

  get_wallet_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_wallet_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get wallet_account_idx(): number {
    return this.get_wallet_account_idx();
  }

  set wallet_account_idx(value: number) {
    this.set_wallet_account_idx(value);
  }

  get_auth_idx(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_auth_idx(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get auth_idx(): number {
    return this.get_auth_idx();
  }

  set auth_idx(value: number) {
    this.set_auth_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_RemoveAuthorityArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_RemoveAuthorityArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for RemoveAuthorityArgs');
    }
    return __tnBigIntToNumber(irResult, 'RemoveAuthorityArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 3) return { ok: false, code: "tn.buffer_too_small", consumed: 3 };
    return { ok: true, consumed: 3 };
  }

  static new(wallet_account_idx: number, auth_idx: number): RemoveAuthorityArgs {
    const buffer = new Uint8Array(3);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, wallet_account_idx, true); /* wallet_account_idx (little-endian) */
    view.setUint8(2, auth_idx); /* auth_idx */

    return new RemoveAuthorityArgs(buffer);
  }

  static from_array(buffer: Uint8Array): RemoveAuthorityArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new RemoveAuthorityArgs(buffer);
  }

}

export class RemoveAuthorityArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(3);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_wallet_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_auth_idx(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("RemoveAuthorityArgs", RemoveAuthorityArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("RemoveAuthorityArgs", RemoveAuthorityArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): RemoveAuthorityArgs {
    const view = RemoveAuthorityArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build RemoveAuthorityArgs");
    return view;
  }
}

__tnRegisterFootprint("RemoveAuthorityArgs", (params) => RemoveAuthorityArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("RemoveAuthorityArgs", (buffer, params) => RemoveAuthorityArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("RemoveAuthorityArgs", (buffer) => { const result = RemoveAuthorityArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
