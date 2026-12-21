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

/* ----- TYPE DEFINITION FOR ExchangeAdminEvent ----- */

const __tn_ir_ExchangeAdminEvent = {
  typeName: "ExchangeAdminEvent",
  root: { op: "const", value: 136n }
} as const;

export class ExchangeAdminEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ExchangeAdminEvent {
    if (!buffer || buffer.length === undefined) throw new Error("ExchangeAdminEvent.__tnCreateView requires a Uint8Array");
    return new ExchangeAdminEvent(new Uint8Array(buffer));
  }

  static builder(): ExchangeAdminEventBuilder {
    return new ExchangeAdminEventBuilder();
  }

  static fromBuilder(builder: ExchangeAdminEventBuilder): ExchangeAdminEvent | null {
    const buffer = builder.build();
    return ExchangeAdminEvent.from_array(buffer);
  }

  get_is_recovery(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_is_recovery(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get is_recovery(): number {
    return this.get_is_recovery();
  }

  set is_recovery(value: number) {
    this.set_is_recovery(value);
  }

  get_reserved0(): number[] {
    const offset = 1;
    const result: number[] = [];
    for (let i = 0; i < 7; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 1;
    if (value.length !== 7) {
      throw new Error('Array length must be 7');
    }
    for (let i = 0; i < 7; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_exchange_meta(): Pubkey {
    const offset = 8;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_exchange_meta(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 8;
    this.buffer.set(sourceBytes, offset);
  }

  get exchange_meta(): Pubkey {
    return this.get_exchange_meta();
  }

  set exchange_meta(value: Pubkey) {
    this.set_exchange_meta(value);
  }

  get_old_admin(): Pubkey {
    const offset = 40;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_old_admin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 40;
    this.buffer.set(sourceBytes, offset);
  }

  get old_admin(): Pubkey {
    return this.get_old_admin();
  }

  set old_admin(value: Pubkey) {
    this.set_old_admin(value);
  }

  get_new_admin(): Pubkey {
    const offset = 72;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_new_admin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 72;
    this.buffer.set(sourceBytes, offset);
  }

  get new_admin(): Pubkey {
    return this.get_new_admin();
  }

  set new_admin(value: Pubkey) {
    this.set_new_admin(value);
  }

  get_authority(): Pubkey {
    const offset = 104;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 104;
    this.buffer.set(sourceBytes, offset);
  }

  get authority(): Pubkey {
    return this.get_authority();
  }

  set authority(value: Pubkey) {
    this.set_authority(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ExchangeAdminEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ExchangeAdminEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ExchangeAdminEvent');
    }
    return __tnBigIntToNumber(irResult, 'ExchangeAdminEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 136) return { ok: false, code: "tn.buffer_too_small", consumed: 136 };
    return { ok: true, consumed: 136 };
  }

  static from_array(buffer: Uint8Array): ExchangeAdminEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ExchangeAdminEvent(buffer);
  }

}

export class ExchangeAdminEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(136);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_is_recovery(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 7) throw new Error("reserved0 expects 7 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 1 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_exchange_meta(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("exchange_meta expects 32 bytes");
    this.buffer.set(value, 8);
    return this;
  }

  set_old_admin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("old_admin expects 32 bytes");
    this.buffer.set(value, 40);
    return this;
  }

  set_new_admin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("new_admin expects 32 bytes");
    this.buffer.set(value, 72);
    return this;
  }

  set_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("authority expects 32 bytes");
    this.buffer.set(value, 104);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ExchangeAdminEvent", ExchangeAdminEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ExchangeAdminEvent", ExchangeAdminEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ExchangeAdminEvent {
    const view = ExchangeAdminEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ExchangeAdminEvent");
    return view;
  }
}

__tnRegisterFootprint("ExchangeAdminEvent", (params) => ExchangeAdminEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("ExchangeAdminEvent", (buffer, params) => ExchangeAdminEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ExchangeAdminEvent", (buffer) => { const result = ExchangeAdminEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
