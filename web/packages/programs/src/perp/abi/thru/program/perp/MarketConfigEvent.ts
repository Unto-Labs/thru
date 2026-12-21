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
  MarketConfigBundle,
} from "./MarketConfigBundle";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR MarketConfigEvent ----- */

const __tn_ir_MarketConfigEvent = {
  typeName: "MarketConfigEvent",
  root: { op: "const", value: 288n }
} as const;

export class MarketConfigEvent {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketConfigEvent {
    if (!buffer || buffer.length === undefined) throw new Error("MarketConfigEvent.__tnCreateView requires a Uint8Array");
    return new MarketConfigEvent(new Uint8Array(buffer));
  }

  static builder(): MarketConfigEventBuilder {
    return new MarketConfigEventBuilder();
  }

  static fromBuilder(builder: MarketConfigEventBuilder): MarketConfigEvent | null {
    const buffer = builder.build();
    return MarketConfigEvent.from_array(buffer);
  }

  get_kind(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_kind(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get kind(): number {
    return this.get_kind();
  }

  set kind(value: number) {
    this.set_kind(value);
  }

  get_status(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_status(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get status(): number {
    return this.get_status();
  }

  set status(value: number) {
    this.set_status(value);
  }

  get_reserved0(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_reserved1(): number {
    const offset = 4;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 4;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  get_market(): Pubkey {
    const offset = 8;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_market(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 8;
    this.buffer.set(sourceBytes, offset);
  }

  get market(): Pubkey {
    return this.get_market();
  }

  set market(value: Pubkey) {
    this.set_market(value);
  }

  get_actor(): Pubkey {
    const offset = 40;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_actor(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 40;
    this.buffer.set(sourceBytes, offset);
  }

  get actor(): Pubkey {
    return this.get_actor();
  }

  set actor(value: Pubkey) {
    this.set_actor(value);
  }

  get_subject(): Pubkey {
    const offset = 72;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_subject(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 72;
    this.buffer.set(sourceBytes, offset);
  }

  get subject(): Pubkey {
    return this.get_subject();
  }

  set subject(value: Pubkey) {
    this.set_subject(value);
  }

  get_effective_ns(): bigint {
    const offset = 104;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_effective_ns(value: bigint): void {
    const offset = 104;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get effective_ns(): bigint {
    return this.get_effective_ns();
  }

  set effective_ns(value: bigint) {
    this.set_effective_ns(value);
  }

  get_seq(): bigint {
    const offset = 112;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_seq(value: bigint): void {
    const offset = 112;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get seq(): bigint {
    return this.get_seq();
  }

  set seq(value: bigint) {
    this.set_seq(value);
  }

  get_bundle(): MarketConfigBundle {
    const offset = 120;
    const slice = this.buffer.subarray(offset, offset + 168);
    return MarketConfigBundle.from_array(slice)!;
  }

  set_bundle(value: MarketConfigBundle): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 120;
    this.buffer.set(sourceBytes, offset);
  }

  get bundle(): MarketConfigBundle {
    return this.get_bundle();
  }

  set bundle(value: MarketConfigBundle) {
    this.set_bundle(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketConfigEvent.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketConfigEvent, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketConfigEvent');
    }
    return __tnBigIntToNumber(irResult, 'MarketConfigEvent::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 288) return { ok: false, code: "tn.buffer_too_small", consumed: 288 };
    return { ok: true, consumed: 288 };
  }

  static from_array(buffer: Uint8Array): MarketConfigEvent | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketConfigEvent(buffer);
  }

}

export class MarketConfigEventBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(288);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_kind(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_status(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  set_market(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("market expects 32 bytes");
    this.buffer.set(value, 8);
    return this;
  }

  set_actor(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("actor expects 32 bytes");
    this.buffer.set(value, 40);
    return this;
  }

  set_subject(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("subject expects 32 bytes");
    this.buffer.set(value, 72);
    return this;
  }

  set_effective_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(104, cast, true);
    return this;
  }

  set_seq(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(112, cast, true);
    return this;
  }

  set_bundle(value: Uint8Array): this {
    if (value.length !== 168) throw new Error("bundle expects 168 bytes");
    this.buffer.set(value, 120);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketConfigEvent", MarketConfigEvent.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketConfigEvent", MarketConfigEvent.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketConfigEvent {
    const view = MarketConfigEvent.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketConfigEvent");
    return view;
  }
}

__tnRegisterFootprint("MarketConfigEvent", (params) => MarketConfigEvent.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketConfigEvent", (buffer, params) => MarketConfigEvent.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketConfigEvent", (buffer) => { const result = MarketConfigEvent.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
