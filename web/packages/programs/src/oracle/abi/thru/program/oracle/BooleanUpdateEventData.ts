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
  FeedName64,
} from "./FeedName64";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR BooleanUpdateEventData ----- */

const __tn_ir_BooleanUpdateEventData = {
  typeName: "BooleanUpdateEventData",
  root: { op: "const", value: 106n }
} as const;

export class BooleanUpdateEventData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): BooleanUpdateEventData {
    if (!buffer || buffer.length === undefined) throw new Error("BooleanUpdateEventData.__tnCreateView requires a Uint8Array");
    return new BooleanUpdateEventData(new Uint8Array(buffer));
  }

  static builder(): BooleanUpdateEventDataBuilder {
    return new BooleanUpdateEventDataBuilder();
  }

  static fromBuilder(builder: BooleanUpdateEventDataBuilder): BooleanUpdateEventData | null {
    const buffer = builder.build();
    return BooleanUpdateEventData.from_array(buffer);
  }

  get_feed_name(): FeedName64 {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 64);
    return FeedName64.from_array(slice)!;
  }

  set_feed_name(value: FeedName64): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get feed_name(): FeedName64 {
    return this.get_feed_name();
  }

  set feed_name(value: FeedName64) {
    this.set_feed_name(value);
  }

  get_feed_address(): Pubkey {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_feed_address(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get feed_address(): Pubkey {
    return this.get_feed_address();
  }

  set feed_address(value: Pubkey) {
    this.set_feed_address(value);
  }

  get_old_value(): number {
    const offset = 96;
    return this.view.getUint8(offset);
  }

  set_old_value(value: number): void {
    const offset = 96;
    this.view.setUint8(offset, value);
  }

  get old_value(): number {
    return this.get_old_value();
  }

  set old_value(value: number) {
    this.set_old_value(value);
  }

  get_new_value(): number {
    const offset = 97;
    return this.view.getUint8(offset);
  }

  set_new_value(value: number): void {
    const offset = 97;
    this.view.setUint8(offset, value);
  }

  get new_value(): number {
    return this.get_new_value();
  }

  set new_value(value: number) {
    this.set_new_value(value);
  }

  get_timestamp_ns(): bigint {
    const offset = 98;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_timestamp_ns(value: bigint): void {
    const offset = 98;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get timestamp_ns(): bigint {
    return this.get_timestamp_ns();
  }

  set timestamp_ns(value: bigint) {
    this.set_timestamp_ns(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_BooleanUpdateEventData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_BooleanUpdateEventData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for BooleanUpdateEventData');
    }
    return __tnBigIntToNumber(irResult, 'BooleanUpdateEventData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 106) return { ok: false, code: "tn.buffer_too_small", consumed: 106 };
    return { ok: true, consumed: 106 };
  }

  static from_array(buffer: Uint8Array): BooleanUpdateEventData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new BooleanUpdateEventData(buffer);
  }

}

export class BooleanUpdateEventDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(106);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_feed_name(value: Uint8Array): this {
    if (value.length !== 64) throw new Error("feed_name expects 64 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_feed_address(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("feed_address expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  set_old_value(value: number): this {
    this.view.setUint8(96, value);
    return this;
  }

  set_new_value(value: number): this {
    this.view.setUint8(97, value);
    return this;
  }

  set_timestamp_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(98, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("BooleanUpdateEventData", BooleanUpdateEventData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("BooleanUpdateEventData", BooleanUpdateEventData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): BooleanUpdateEventData {
    const view = BooleanUpdateEventData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build BooleanUpdateEventData");
    return view;
  }
}

__tnRegisterFootprint("BooleanUpdateEventData", (params) => BooleanUpdateEventData.__tnInvokeFootprint(params));
__tnRegisterValidate("BooleanUpdateEventData", (buffer, params) => BooleanUpdateEventData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("BooleanUpdateEventData", (buffer) => { const result = BooleanUpdateEventData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
