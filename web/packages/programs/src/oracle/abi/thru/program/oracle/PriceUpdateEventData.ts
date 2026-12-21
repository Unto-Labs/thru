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

/* ----- TYPE DEFINITION FOR PriceUpdateEventData ----- */

const __tn_ir_PriceUpdateEventData = {
  typeName: "PriceUpdateEventData",
  root: { op: "const", value: 120n }
} as const;

export class PriceUpdateEventData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PriceUpdateEventData {
    if (!buffer || buffer.length === undefined) throw new Error("PriceUpdateEventData.__tnCreateView requires a Uint8Array");
    return new PriceUpdateEventData(new Uint8Array(buffer));
  }

  static builder(): PriceUpdateEventDataBuilder {
    return new PriceUpdateEventDataBuilder();
  }

  static fromBuilder(builder: PriceUpdateEventDataBuilder): PriceUpdateEventData | null {
    const buffer = builder.build();
    return PriceUpdateEventData.from_array(buffer);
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

  get_old_price(): bigint {
    const offset = 96;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_old_price(value: bigint): void {
    const offset = 96;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get old_price(): bigint {
    return this.get_old_price();
  }

  set old_price(value: bigint) {
    this.set_old_price(value);
  }

  get_new_price(): bigint {
    const offset = 104;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_new_price(value: bigint): void {
    const offset = 104;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get new_price(): bigint {
    return this.get_new_price();
  }

  set new_price(value: bigint) {
    this.set_new_price(value);
  }

  get_timestamp_ns(): bigint {
    const offset = 112;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_timestamp_ns(value: bigint): void {
    const offset = 112;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get timestamp_ns(): bigint {
    return this.get_timestamp_ns();
  }

  set timestamp_ns(value: bigint) {
    this.set_timestamp_ns(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PriceUpdateEventData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PriceUpdateEventData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PriceUpdateEventData');
    }
    return __tnBigIntToNumber(irResult, 'PriceUpdateEventData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 120) return { ok: false, code: "tn.buffer_too_small", consumed: 120 };
    return { ok: true, consumed: 120 };
  }

  static from_array(buffer: Uint8Array): PriceUpdateEventData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PriceUpdateEventData(buffer);
  }

}

export class PriceUpdateEventDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(120);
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

  set_old_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(96, cast, true);
    return this;
  }

  set_new_price(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(104, cast, true);
    return this;
  }

  set_timestamp_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(112, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("PriceUpdateEventData", PriceUpdateEventData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("PriceUpdateEventData", PriceUpdateEventData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): PriceUpdateEventData {
    const view = PriceUpdateEventData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build PriceUpdateEventData");
    return view;
  }
}

__tnRegisterFootprint("PriceUpdateEventData", (params) => PriceUpdateEventData.__tnInvokeFootprint(params));
__tnRegisterValidate("PriceUpdateEventData", (buffer, params) => PriceUpdateEventData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PriceUpdateEventData", (buffer) => { const result = PriceUpdateEventData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
