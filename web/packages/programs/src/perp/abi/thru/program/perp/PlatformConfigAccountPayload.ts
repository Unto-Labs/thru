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
import {
  PlatformParams,
} from "./PlatformParams";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR PlatformConfigAccountPayload ----- */

const __tn_ir_PlatformConfigAccountPayload = {
  typeName: "PlatformConfigAccountPayload",
  root: { op: "const", value: 199n }
} as const;

export class PlatformConfigAccountPayload {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PlatformConfigAccountPayload {
    if (!buffer || buffer.length === undefined) throw new Error("PlatformConfigAccountPayload.__tnCreateView requires a Uint8Array");
    return new PlatformConfigAccountPayload(new Uint8Array(buffer));
  }

  static builder(): PlatformConfigAccountPayloadBuilder {
    return new PlatformConfigAccountPayloadBuilder();
  }

  static fromBuilder(builder: PlatformConfigAccountPayloadBuilder): PlatformConfigAccountPayload | null {
    const buffer = builder.build();
    return PlatformConfigAccountPayload.from_array(buffer);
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

  get_reserved0(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_reserved1(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  get_admin(): Pubkey {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_admin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get admin(): Pubkey {
    return this.get_admin();
  }

  set admin(value: Pubkey) {
    this.set_admin(value);
  }

  get_pending_admin(): Pubkey {
    const offset = 39;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_pending_admin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 39;
    this.buffer.set(sourceBytes, offset);
  }

  get pending_admin(): Pubkey {
    return this.get_pending_admin();
  }

  set pending_admin(value: Pubkey) {
    this.set_pending_admin(value);
  }

  get_live(): PlatformParams {
    const offset = 71;
    const slice = this.buffer.subarray(offset, offset + 32);
    return PlatformParams.from_array(slice)!;
  }

  set_live(value: PlatformParams): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 71;
    this.buffer.set(sourceBytes, offset);
  }

  get live(): PlatformParams {
    return this.get_live();
  }

  set live(value: PlatformParams) {
    this.set_live(value);
  }

  get_pending(): PlatformParams {
    const offset = 103;
    const slice = this.buffer.subarray(offset, offset + 32);
    return PlatformParams.from_array(slice)!;
  }

  set_pending(value: PlatformParams): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 103;
    this.buffer.set(sourceBytes, offset);
  }

  get pending(): PlatformParams {
    return this.get_pending();
  }

  set pending(value: PlatformParams) {
    this.set_pending(value);
  }

  get_activation_ns(): bigint {
    const offset = 135;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_activation_ns(value: bigint): void {
    const offset = 135;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get activation_ns(): bigint {
    return this.get_activation_ns();
  }

  set activation_ns(value: bigint) {
    this.set_activation_ns(value);
  }

  get_claimed_total(): bigint {
    const offset = 143;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_claimed_total(value: bigint): void {
    const offset = 143;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get claimed_total(): bigint {
    return this.get_claimed_total();
  }

  set claimed_total(value: bigint) {
    this.set_claimed_total(value);
  }

  get_created_ns(): bigint {
    const offset = 151;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_created_ns(value: bigint): void {
    const offset = 151;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get created_ns(): bigint {
    return this.get_created_ns();
  }

  set created_ns(value: bigint) {
    this.set_created_ns(value);
  }

  get_bounds(): ConfigBounds {
    const offset = 159;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ConfigBounds.from_array(slice)!;
  }

  set_bounds(value: ConfigBounds): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 159;
    this.buffer.set(sourceBytes, offset);
  }

  get bounds(): ConfigBounds {
    return this.get_bounds();
  }

  set bounds(value: ConfigBounds) {
    this.set_bounds(value);
  }

  get_pending_bounds(): ConfigBounds {
    const offset = 175;
    const slice = this.buffer.subarray(offset, offset + 16);
    return ConfigBounds.from_array(slice)!;
  }

  set_pending_bounds(value: ConfigBounds): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 175;
    this.buffer.set(sourceBytes, offset);
  }

  get pending_bounds(): ConfigBounds {
    return this.get_pending_bounds();
  }

  set pending_bounds(value: ConfigBounds) {
    this.set_pending_bounds(value);
  }

  get_bounds_activation_ns(): bigint {
    const offset = 191;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_bounds_activation_ns(value: bigint): void {
    const offset = 191;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get bounds_activation_ns(): bigint {
    return this.get_bounds_activation_ns();
  }

  set bounds_activation_ns(value: bigint) {
    this.set_bounds_activation_ns(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PlatformConfigAccountPayload.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PlatformConfigAccountPayload, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PlatformConfigAccountPayload');
    }
    return __tnBigIntToNumber(irResult, 'PlatformConfigAccountPayload::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 199) return { ok: false, code: "tn.buffer_too_small", consumed: 199 };
    return { ok: true, consumed: 199 };
  }

  static from_array(buffer: Uint8Array): PlatformConfigAccountPayload | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PlatformConfigAccountPayload(buffer);
  }

}

export class PlatformConfigAccountPayloadBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(199);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_flags(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  set_admin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("admin expects 32 bytes");
    this.buffer.set(value, 7);
    return this;
  }

  set_pending_admin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pending_admin expects 32 bytes");
    this.buffer.set(value, 39);
    return this;
  }

  set_live(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("live expects 32 bytes");
    this.buffer.set(value, 71);
    return this;
  }

  set_pending(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pending expects 32 bytes");
    this.buffer.set(value, 103);
    return this;
  }

  set_activation_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(135, cast, true);
    return this;
  }

  set_claimed_total(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(143, cast, true);
    return this;
  }

  set_created_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(151, cast, true);
    return this;
  }

  set_bounds(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("bounds expects 16 bytes");
    this.buffer.set(value, 159);
    return this;
  }

  set_pending_bounds(value: Uint8Array): this {
    if (value.length !== 16) throw new Error("pending_bounds expects 16 bytes");
    this.buffer.set(value, 175);
    return this;
  }

  set_bounds_activation_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(191, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PlatformConfigAccountPayload", PlatformConfigAccountPayload.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PlatformConfigAccountPayload", PlatformConfigAccountPayload.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PlatformConfigAccountPayload {
    const view = PlatformConfigAccountPayload.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PlatformConfigAccountPayload");
    return view;
  }
}

__tnRegisterFootprint("PlatformConfigAccountPayload", (params) => PlatformConfigAccountPayload.__tnInvokeFootprint(params));
__tnRegisterValidate("PlatformConfigAccountPayload", (buffer, params) => PlatformConfigAccountPayload.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PlatformConfigAccountPayload", (buffer) => { const result = PlatformConfigAccountPayload.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
