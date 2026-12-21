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

/* ----- TYPE DEFINITION FOR SeatEntry ----- */

const __tn_ir_SeatEntry = {
  typeName: "SeatEntry",
  root: { op: "const", value: 64n }
} as const;

export class SeatEntry {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SeatEntry {
    if (!buffer || buffer.length === undefined) throw new Error("SeatEntry.__tnCreateView requires a Uint8Array");
    return new SeatEntry(new Uint8Array(buffer));
  }

  static builder(): SeatEntryBuilder {
    return new SeatEntryBuilder();
  }

  static fromBuilder(builder: SeatEntryBuilder): SeatEntry | null {
    const buffer = builder.build();
    return SeatEntry.from_array(buffer);
  }

  get_seat_authority_pubkey(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_seat_authority_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get seat_authority_pubkey(): Pubkey {
    return this.get_seat_authority_pubkey();
  }

  set seat_authority_pubkey(value: Pubkey) {
    this.set_seat_authority_pubkey(value);
  }

  get_quantity_base(): bigint {
    const offset = 32;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_quantity_base(value: bigint): void {
    const offset = 32;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get quantity_base(): bigint {
    return this.get_quantity_base();
  }

  set quantity_base(value: bigint) {
    this.set_quantity_base(value);
  }

  get_quantity_quote(): bigint {
    const offset = 40;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_quantity_quote(value: bigint): void {
    const offset = 40;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get quantity_quote(): bigint {
    return this.get_quantity_quote();
  }

  set quantity_quote(value: bigint) {
    this.set_quantity_quote(value);
  }

  get_head_order_entry_idx(): number {
    const offset = 48;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_head_order_entry_idx(value: number): void {
    const offset = 48;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get head_order_entry_idx(): number {
    return this.get_head_order_entry_idx();
  }

  set head_order_entry_idx(value: number) {
    this.set_head_order_entry_idx(value);
  }

  get_reserved0(): number {
    const offset = 52;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 52;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_non_nullable_reserved(): bigint {
    const offset = 56;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_non_nullable_reserved(value: bigint): void {
    const offset = 56;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get non_nullable_reserved(): bigint {
    return this.get_non_nullable_reserved();
  }

  set non_nullable_reserved(value: bigint) {
    this.set_non_nullable_reserved(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SeatEntry.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SeatEntry, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SeatEntry');
    }
    return __tnBigIntToNumber(irResult, 'SeatEntry::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 64) return { ok: false, code: "tn.buffer_too_small", consumed: 64 };
    return { ok: true, consumed: 64 };
  }

  static from_array(buffer: Uint8Array): SeatEntry | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SeatEntry(buffer);
  }

}

export class SeatEntryBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(64);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_seat_authority_pubkey(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seat_authority_pubkey expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_quantity_base(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(32, cast, true);
    return this;
  }

  set_quantity_quote(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(40, cast, true);
    return this;
  }

  set_head_order_entry_idx(value: number): this {
    this.view.setUint32(48, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint32(52, value, true);
    return this;
  }

  set_non_nullable_reserved(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(56, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SeatEntry", SeatEntry.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SeatEntry", SeatEntry.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SeatEntry {
    const view = SeatEntry.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SeatEntry");
    return view;
  }
}

__tnRegisterFootprint("SeatEntry", (params) => SeatEntry.__tnInvokeFootprint(params));
__tnRegisterValidate("SeatEntry", (buffer, params) => SeatEntry.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SeatEntry", (buffer) => { const result = SeatEntry.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
