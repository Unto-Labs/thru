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

/* ----- TYPE DEFINITION FOR OracleFeedCommonData ----- */

const __tn_ir_OracleFeedCommonData = {
  typeName: "OracleFeedCommonData",
  root: { op: "const", value: 144n }
} as const;

export class OracleFeedCommonData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleFeedCommonData {
    if (!buffer || buffer.length === undefined) throw new Error("OracleFeedCommonData.__tnCreateView requires a Uint8Array");
    return new OracleFeedCommonData(new Uint8Array(buffer));
  }

  static builder(): OracleFeedCommonDataBuilder {
    return new OracleFeedCommonDataBuilder();
  }

  static fromBuilder(builder: OracleFeedCommonDataBuilder): OracleFeedCommonData | null {
    const buffer = builder.build();
    return OracleFeedCommonData.from_array(buffer);
  }

  get_max_staleness_ns(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_staleness_ns(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_staleness_ns(): bigint {
    return this.get_max_staleness_ns();
  }

  set max_staleness_ns(value: bigint) {
    this.set_max_staleness_ns(value);
  }

  get_last_update_ns(): bigint {
    const offset = 8;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_last_update_ns(value: bigint): void {
    const offset = 8;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get last_update_ns(): bigint {
    return this.get_last_update_ns();
  }

  set last_update_ns(value: bigint) {
    this.set_last_update_ns(value);
  }

  get_admin_address(): Pubkey {
    const offset = 16;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_admin_address(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 16;
    this.buffer.set(sourceBytes, offset);
  }

  get admin_address(): Pubkey {
    return this.get_admin_address();
  }

  set admin_address(value: Pubkey) {
    this.set_admin_address(value);
  }

  get_reporter_address(): Pubkey {
    const offset = 48;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_reporter_address(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 48;
    this.buffer.set(sourceBytes, offset);
  }

  get reporter_address(): Pubkey {
    return this.get_reporter_address();
  }

  set reporter_address(value: Pubkey) {
    this.set_reporter_address(value);
  }

  get_feed_name(): FeedName64 {
    const offset = 80;
    const slice = this.buffer.subarray(offset, offset + 64);
    return FeedName64.from_array(slice)!;
  }

  set_feed_name(value: FeedName64): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 80;
    this.buffer.set(sourceBytes, offset);
  }

  get feed_name(): FeedName64 {
    return this.get_feed_name();
  }

  set feed_name(value: FeedName64) {
    this.set_feed_name(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OracleFeedCommonData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OracleFeedCommonData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OracleFeedCommonData');
    }
    return __tnBigIntToNumber(irResult, 'OracleFeedCommonData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 144) return { ok: false, code: "tn.buffer_too_small", consumed: 144 };
    return { ok: true, consumed: 144 };
  }

  static from_array(buffer: Uint8Array): OracleFeedCommonData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OracleFeedCommonData(buffer);
  }

}

export class OracleFeedCommonDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(144);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_max_staleness_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(0, cast, true);
    return this;
  }

  set_last_update_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(8, cast, true);
    return this;
  }

  set_admin_address(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("admin_address expects 32 bytes");
    this.buffer.set(value, 16);
    return this;
  }

  set_reporter_address(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("reporter_address expects 32 bytes");
    this.buffer.set(value, 48);
    return this;
  }

  set_feed_name(value: Uint8Array): this {
    if (value.length !== 64) throw new Error("feed_name expects 64 bytes");
    this.buffer.set(value, 80);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("OracleFeedCommonData", OracleFeedCommonData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("OracleFeedCommonData", OracleFeedCommonData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): OracleFeedCommonData {
    const view = OracleFeedCommonData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build OracleFeedCommonData");
    return view;
  }
}

__tnRegisterFootprint("OracleFeedCommonData", (params) => OracleFeedCommonData.__tnInvokeFootprint(params));
__tnRegisterValidate("OracleFeedCommonData", (buffer, params) => OracleFeedCommonData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OracleFeedCommonData", (buffer) => { const result = OracleFeedCommonData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
