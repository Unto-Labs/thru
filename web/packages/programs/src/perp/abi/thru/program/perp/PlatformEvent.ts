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
  PlatformParams,
} from "./PlatformParams";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR PlatformEvent ----- */

const __tn_ir_PlatformEvent = {
  typeName: "PlatformEvent",
  root: { op: "const", value: 192n }
} as const;

export class PlatformEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformEvent {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformEvent.__tnCreateView requires a Uint8Array");
    return new PlatformEvent(new Uint8Array(buffer));
  }

  static builder(): PlatformEventBuilder {
    return new PlatformEventBuilder();
  }

  static fromBuilder(builder: PlatformEventBuilder): PlatformEvent | null {
    const buffer = builder.build();
    return PlatformEvent.from_array(buffer);
  }

  get_config(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_config(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get config(): Pubkey {
    return this.get_config();
  }

  set config(value: Pubkey) {
    this.set_config(value);
  }

  get_signer(): Pubkey {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_signer(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get signer(): Pubkey {
    return this.get_signer();
  }

  set signer(value: Pubkey) {
    this.set_signer(value);
  }

  get_subject(): Pubkey {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_subject(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get subject(): Pubkey {
    return this.get_subject();
  }

  set subject(value: Pubkey) {
    this.set_subject(value);
  }

  get_kind(): number {
    const offset = 96;
    return this.view.getUint8(offset);
  }

  set_kind(value: number): void {
    const offset = 96;
    this.view.setUint8(offset, value);
  }

  get kind(): number {
    return this.get_kind();
  }

  set kind(value: number) {
    this.set_kind(value);
  }

  get_reserved(): number[] {
    const offset = 97;
    const result: number[] = [];
    for (let i = 0; i < 7; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved(value: number[]): void {
    const offset = 97;
    if (value.length !== 7) {
      throw new Error('Array length must be 7');
    }
    for (let i = 0; i < 7; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved(): number[] {
    return this.get_reserved();
  }

  set reserved(value: number[]) {
    this.set_reserved(value);
  }

  get_live(): PlatformParams {
    const offset = 104;
    const slice = this.buffer.subarray(offset, offset + 32);
    return PlatformParams.from_array(slice)!;
  }

  set_live(value: PlatformParams): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 104;
    this.buffer.set(sourceBytes, offset);
  }

  get live(): PlatformParams {
    return this.get_live();
  }

  set live(value: PlatformParams) {
    this.set_live(value);
  }

  get_pending(): PlatformParams {
    const offset = 136;
    const slice = this.buffer.subarray(offset, offset + 32);
    return PlatformParams.from_array(slice)!;
  }

  set_pending(value: PlatformParams): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 136;
    this.buffer.set(sourceBytes, offset);
  }

  get pending(): PlatformParams {
    return this.get_pending();
  }

  set pending(value: PlatformParams) {
    this.set_pending(value);
  }

  get_activation_ns(): bigint {
    const offset = 168;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_activation_ns(value: bigint): void {
    const offset = 168;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get activation_ns(): bigint {
    return this.get_activation_ns();
  }

  set activation_ns(value: bigint) {
    this.set_activation_ns(value);
  }

  get_amount(): bigint {
    const offset = 176;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 176;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  get_balance(): bigint {
    const offset = 184;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_balance(value: bigint): void {
    const offset = 184;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get balance(): bigint {
    return this.get_balance();
  }

  set balance(value: bigint) {
    this.set_balance(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformEvent');
    }
    return __tnBigIntToNumber(irResult, 'PlatformEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 192) return { ok: false, code: "tn.buffer_too_small", consumed: 192 };
    return { ok: true, consumed: 192 };
  }

  static from_array(buffer: Uint8Array): PlatformEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformEvent(buffer);
  }

}

export class PlatformEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(192);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_config(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("config expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_signer(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("signer expects 32 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_subject(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("subject expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  set_kind(value: number): this {
    this.view.setUint8(96, value);
    return this;
  }

  set_reserved(values: number[]): this {
    if (values.length !== 7) throw new Error("reserved expects 7 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 97 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_live(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("live expects 32 bytes");
    this.buffer.set(value, 104);
    return this;
  }

  set_pending(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pending expects 32 bytes");
    this.buffer.set(value, 136);
    return this;
  }

  set_activation_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(168, cast, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(176, cast, true);
    return this;
  }

  set_balance(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(184, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformEvent", PlatformEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformEvent", PlatformEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformEvent {
    const view = PlatformEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformEvent");
    return view;
  }
}

__tnRegisterFootprint("PlatformEvent", (params) => PlatformEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformEvent", (buffer, params) => PlatformEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformEvent", (buffer) => { const result = PlatformEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
