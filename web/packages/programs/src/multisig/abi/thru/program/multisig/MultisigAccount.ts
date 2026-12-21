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

/* ----- TYPE DEFINITION FOR MultisigAccount ----- */

const __tn_ir_MultisigAccount = {
  typeName: "MultisigAccount",
  root: { op: "const", value: 1047n }
} as const;

export class MultisigAccount {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MultisigAccount {
    if (!buffer || buffer.length === undefined) throw new Error("MultisigAccount.__tnCreateView requires a Uint8Array");
    return new MultisigAccount(new Uint8Array(buffer));
  }

  static builder(): MultisigAccountBuilder {
    return new MultisigAccountBuilder();
  }

  static fromBuilder(builder: MultisigAccountBuilder): MultisigAccount | null {
    const buffer = builder.build();
    return MultisigAccount.from_array(buffer);
  }

  get_flags(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_flags(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get flags(): number {
    return this.get_flags();
  }

  set flags(value: number) {
    this.set_flags(value);
  }

  get_member_cnt(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_member_cnt(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get member_cnt(): number {
    return this.get_member_cnt();
  }

  set member_cnt(value: number) {
    this.set_member_cnt(value);
  }

  get_threshold_m(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_threshold_m(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get threshold_m(): number {
    return this.get_threshold_m();
  }

  set threshold_m(value: number) {
    this.set_threshold_m(value);
  }

  get_live_request_cnt(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_live_request_cnt(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get live_request_cnt(): number {
    return this.get_live_request_cnt();
  }

  set live_request_cnt(value: number) {
    this.set_live_request_cnt(value);
  }

  get_config_epoch(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_config_epoch(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get config_epoch(): bigint {
    return this.get_config_epoch();
  }

  set config_epoch(value: bigint) {
    this.set_config_epoch(value);
  }

  get_next_request_id(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_next_request_id(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get next_request_id(): bigint {
    return this.get_next_request_id();
  }

  set next_request_id(value: bigint) {
    this.set_next_request_id(value);
  }

  get_members(): Pubkey[] {
    const offset = 23;
    const result: Pubkey[] = [];
    for (let i = 0; i < 32; i++) {
      const slice = this.buffer.subarray((offset + i * 32), (offset + (i + 1) * 32));
      result.push(Pubkey.from_array(slice)!);
    }
    return result;
  }

  set_members(value: Pubkey[]): void {
    const offset = 23;
    if (value.length !== 32) {
      throw new Error('Array length must be 32');
    }
    for (let i = 0; i < 32; i++) {
      const slice = this.buffer.subarray(offset + i * 32, offset + (i + 1) * 32);
      slice.set(value[i]['buffer']);
    }
  }

  get members(): Pubkey[] {
    return this.get_members();
  }

  set members(value: Pubkey[]) {
    this.set_members(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MultisigAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MultisigAccount, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MultisigAccount');
    }
    return __tnBigIntToNumber(irResult, 'MultisigAccount::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 1047) return { ok: false, code: "tn.buffer_too_small", consumed: 1047 };
    return { ok: true, consumed: 1047 };
  }

  static from_array(buffer: Uint8Array): MultisigAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MultisigAccount(buffer);
  }

}

export class MultisigAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(1047);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_flags(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_member_cnt(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_threshold_m(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_live_request_cnt(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_config_epoch(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  set_next_request_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    return this;
  }

  set_members(values: Pubkey[]): this {
    if (values.length !== 32) throw new Error("members expects 32 elements");
    for (let i = 0; i < values.length; i++) {
      const slice = this.buffer.subarray(23 + i * 32, 23 + (i + 1) * 32);
      const source = values[i] as unknown as { buffer?: ArrayBufferLike; byteOffset?: number; byteLength?: number };
      const raw = source.buffer ? new Uint8Array(source.buffer, source.byteOffset ?? 0, 32) : (values[i] as unknown as Uint8Array);
      slice.set(raw);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MultisigAccount", MultisigAccount.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MultisigAccount", MultisigAccount.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MultisigAccount {
    const view = MultisigAccount.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MultisigAccount");
    return view;
  }
}

__tnRegisterFootprint("MultisigAccount", (params) => MultisigAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("MultisigAccount", (buffer, params) => MultisigAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MultisigAccount", (buffer) => { const result = MultisigAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
