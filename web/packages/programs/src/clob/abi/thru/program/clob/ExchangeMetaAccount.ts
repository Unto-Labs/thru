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

/* ----- TYPE DEFINITION FOR ExchangeMetaAccount ----- */

const __tn_ir_ExchangeMetaAccount = {
  typeName: "ExchangeMetaAccount",
  root: { op: "const", value: 87n }
} as const;

export class ExchangeMetaAccount {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ExchangeMetaAccount {
    if (!buffer || buffer.length === undefined) throw new Error("ExchangeMetaAccount.__tnCreateView requires a Uint8Array");
    return new ExchangeMetaAccount(new Uint8Array(buffer));
  }

  static builder(): ExchangeMetaAccountBuilder {
    return new ExchangeMetaAccountBuilder();
  }

  static fromBuilder(builder: ExchangeMetaAccountBuilder): ExchangeMetaAccount | null {
    const buffer = builder.build();
    return ExchangeMetaAccount.from_array(buffer);
  }

  get_status_flags(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_status_flags(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get status_flags(): number {
    return this.get_status_flags();
  }

  set status_flags(value: number) {
    this.set_status_flags(value);
  }

  get_reserved0(): number[] {
    const offset = 1;
    const result: number[] = [];
    for (let i = 0; i < 6; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 1;
    if (value.length !== 6) {
      throw new Error('Array length must be 6');
    }
    for (let i = 0; i < 6; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_token_program_pubkey(): Pubkey {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_token_program_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get token_program_pubkey(): Pubkey {
    return this.get_token_program_pubkey();
  }

  set token_program_pubkey(value: Pubkey) {
    this.set_token_program_pubkey(value);
  }

  get_exchange_admin_pubkey(): Pubkey {
    const offset = 39;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_exchange_admin_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 39;
    this.buffer.set(sourceBytes, offset);
  }

  get exchange_admin_pubkey(): Pubkey {
    return this.get_exchange_admin_pubkey();
  }

  set exchange_admin_pubkey(value: Pubkey) {
    this.set_exchange_admin_pubkey(value);
  }

  get_reserved1(): number[] {
    const offset = 71;
    const result: number[] = [];
    for (let i = 0; i < 16; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved1(value: number[]): void {
    const offset = 71;
    if (value.length !== 16) {
      throw new Error('Array length must be 16');
    }
    for (let i = 0; i < 16; i++) {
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
    return __tnEvalFootprint(__tn_ir_ExchangeMetaAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ExchangeMetaAccount, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ExchangeMetaAccount');
    }
    return __tnBigIntToNumber(irResult, 'ExchangeMetaAccount::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 87) return { ok: false, code: "tn.buffer_too_small", consumed: 87 };
    return { ok: true, consumed: 87 };
  }

  static from_array(buffer: Uint8Array): ExchangeMetaAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ExchangeMetaAccount(buffer);
  }

}

export class ExchangeMetaAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(87);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_status_flags(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 6) throw new Error("reserved0 expects 6 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 1 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_token_program_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("token_program_pubkey expects 32 bytes");
    this.buffer.set(value, 7);
    return this;
  }

  set_exchange_admin_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("exchange_admin_pubkey expects 32 bytes");
    this.buffer.set(value, 39);
    return this;
  }

  set_reserved1(values: number[]): this {
    if (values.length !== 16) throw new Error("reserved1 expects 16 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 71 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ExchangeMetaAccount", ExchangeMetaAccount.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ExchangeMetaAccount", ExchangeMetaAccount.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ExchangeMetaAccount {
    const view = ExchangeMetaAccount.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ExchangeMetaAccount");
    return view;
  }
}

__tnRegisterFootprint("ExchangeMetaAccount", (params) => ExchangeMetaAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("ExchangeMetaAccount", (buffer, params) => ExchangeMetaAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ExchangeMetaAccount", (buffer) => { const result = ExchangeMetaAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
