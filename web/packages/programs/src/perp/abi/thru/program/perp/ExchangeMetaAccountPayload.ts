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
import {
  ConfigBounds,
} from "./ConfigBounds";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR ExchangeMetaAccountPayload ----- */

const __tn_ir_ExchangeMetaAccountPayload = {
  typeName: "ExchangeMetaAccountPayload",
  root: { op: "const", value: 87n }
} as const;

export class ExchangeMetaAccountPayload {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ExchangeMetaAccountPayload {
    if (!buffer || buffer.length === undefined) throw new Error("ExchangeMetaAccountPayload.__tnCreateView requires a Uint8Array");
    return new ExchangeMetaAccountPayload(new Uint8Array(buffer));
  }

  static builder(): ExchangeMetaAccountPayloadBuilder {
    return new ExchangeMetaAccountPayloadBuilder();
  }

  static fromBuilder(builder: ExchangeMetaAccountPayloadBuilder): ExchangeMetaAccountPayload | null {
    const buffer = builder.build();
    return ExchangeMetaAccountPayload.from_array(buffer);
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

  get_config_bounds(): ConfigBounds {
    const offset = 71;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ConfigBounds.from_array(slice)!;
  }

  set_config_bounds(value: ConfigBounds): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 71;
    this.buffer.set(sourceBytes, offset);
  }

  get config_bounds(): ConfigBounds {
    return this.get_config_bounds();
  }

  set config_bounds(value: ConfigBounds) {
    this.set_config_bounds(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ExchangeMetaAccountPayload.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ExchangeMetaAccountPayload, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ExchangeMetaAccountPayload');
    }
    return __tnBigIntToNumber(irResult, 'ExchangeMetaAccountPayload::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 87) return { ok: false, code: "tn.buffer_too_small", consumed: 87 };
    return { ok: true, consumed: 87 };
  }

  static from_array(buffer: Uint8Array): ExchangeMetaAccountPayload | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ExchangeMetaAccountPayload(buffer);
  }

}

export class ExchangeMetaAccountPayloadBuilder {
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

  set_config_bounds(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("config_bounds expects 16 bytes");
    this.buffer.set(value, 71);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ExchangeMetaAccountPayload", ExchangeMetaAccountPayload.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ExchangeMetaAccountPayload", ExchangeMetaAccountPayload.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ExchangeMetaAccountPayload {
    const view = ExchangeMetaAccountPayload.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ExchangeMetaAccountPayload");
    return view;
  }
}

__tnRegisterFootprint("ExchangeMetaAccountPayload", (params) => ExchangeMetaAccountPayload.__tnInvokeFootprint(params));
__tnRegisterValidate("ExchangeMetaAccountPayload", (buffer, params) => ExchangeMetaAccountPayload.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ExchangeMetaAccountPayload", (buffer) => { const result = ExchangeMetaAccountPayload.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
