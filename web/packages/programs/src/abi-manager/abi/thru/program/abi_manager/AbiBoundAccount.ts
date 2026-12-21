/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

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

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR AbiBoundAccount ----- */

const __tn_ir_AbiBoundAccount = {
  typeName: "AbiBoundAccount",
  root: { op: "const", value: 34n }
} as const;

export class AbiBoundAccount {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AbiBoundAccount {
    if (!buffer || buffer.length === undefined) throw new Error("AbiBoundAccount.__tnCreateView requires a Uint8Array");
    return new AbiBoundAccount(new Uint8Array(buffer));
  }

  static builder(): AbiBoundAccountBuilder {
    return new AbiBoundAccountBuilder();
  }

  static fromBuilder(builder: AbiBoundAccountBuilder): AbiBoundAccount | null {
    const buffer = builder.build();
    return AbiBoundAccount.from_array(buffer);
  }

  get_index(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_index(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get index(): number {
    return this.get_index();
  }

  set index(value: number) {
    this.set_index(value);
  }

  get_address(): Pubkey {
    const offset = 2;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_address(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 2;
    this.buffer.set(sourceBytes, offset);
  }

  get address(): Pubkey {
    return this.get_address();
  }

  set address(value: Pubkey) {
    this.set_address(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AbiBoundAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AbiBoundAccount, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AbiBoundAccount');
    }
    return __tnBigIntToNumber(irResult, 'AbiBoundAccount::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 34) return { ok: false, code: "tn.buffer_too_small", consumed: 34 };
    return { ok: true, consumed: 34 };
  }

  static from_array(buffer: Uint8Array): AbiBoundAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AbiBoundAccount(buffer);
  }

}

export class AbiBoundAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(34);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_index(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_address(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("address expects 32 bytes");
    this.buffer.set(value, 2);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AbiBoundAccount", AbiBoundAccount.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AbiBoundAccount", AbiBoundAccount.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AbiBoundAccount {
    const view = AbiBoundAccount.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AbiBoundAccount");
    return view;
  }
}

__tnRegisterFootprint("AbiBoundAccount", (params) => AbiBoundAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("AbiBoundAccount", (buffer, params) => AbiBoundAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AbiBoundAccount", (buffer) => { const result = AbiBoundAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
