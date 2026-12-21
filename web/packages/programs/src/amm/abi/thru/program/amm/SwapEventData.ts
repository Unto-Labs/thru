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

/* ----- TYPE DEFINITION FOR SwapEventData ----- */

const __tn_ir_SwapEventData = {
  typeName: "SwapEventData",
  root: { op: "const", value: 113n }
} as const;

export class SwapEventData {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SwapEventData {
    if (!buffer || buffer.length === undefined) throw new Error("SwapEventData.__tnCreateView requires a Uint8Array");
    return new SwapEventData(new Uint8Array(buffer));
  }

  static builder(): SwapEventDataBuilder {
    return new SwapEventDataBuilder();
  }

  static fromBuilder(builder: SwapEventDataBuilder): SwapEventData | null {
    const buffer = builder.build();
    return SwapEventData.from_array(buffer);
  }

  get_pool(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_pool(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get pool(): Pubkey {
    return this.get_pool();
  }

  set pool(value: Pubkey) {
    this.set_pool(value);
  }

  get_sender(): Pubkey {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_sender(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get sender(): Pubkey {
    return this.get_sender();
  }

  set sender(value: Pubkey) {
    this.set_sender(value);
  }

  get_to(): Pubkey {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_to(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get to(): Pubkey {
    return this.get_to();
  }

  set to(value: Pubkey) {
    this.set_to(value);
  }

  get_amount_in(): bigint {
    const offset = 96;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount_in(value: bigint): void {
    const offset = 96;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount_in(): bigint {
    return this.get_amount_in();
  }

  set amount_in(value: bigint) {
    this.set_amount_in(value);
  }

  get_amount_out(): bigint {
    const offset = 104;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount_out(value: bigint): void {
    const offset = 104;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount_out(): bigint {
    return this.get_amount_out();
  }

  set amount_out(value: bigint) {
    this.set_amount_out(value);
  }

  get_swap_direction(): number {
    const offset = 112;
    return this.view.getUint8(offset);
  }

  set_swap_direction(value: number): void {
    const offset = 112;
    this.view.setUint8(offset, value);
  }

  get swap_direction(): number {
    return this.get_swap_direction();
  }

  set swap_direction(value: number) {
    this.set_swap_direction(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SwapEventData.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SwapEventData, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SwapEventData');
    }
    return __tnBigIntToNumber(irResult, 'SwapEventData::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 113) return { ok: false, code: "tn.buffer_too_small", consumed: 113 };
    return { ok: true, consumed: 113 };
  }

  static from_array(buffer: Uint8Array): SwapEventData | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SwapEventData(buffer);
  }

}

export class SwapEventDataBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(113);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_pool(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pool expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_sender(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("sender expects 32 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_to(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("to expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  set_amount_in(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(96, cast, true);
    return this;
  }

  set_amount_out(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(104, cast, true);
    return this;
  }

  set_swap_direction(value: number): this {
    this.view.setUint8(112, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SwapEventData", SwapEventData.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SwapEventData", SwapEventData.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SwapEventData {
    const view = SwapEventData.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SwapEventData");
    return view;
  }
}

__tnRegisterFootprint("SwapEventData", (params) => SwapEventData.__tnInvokeFootprint(params));
__tnRegisterValidate("SwapEventData", (buffer, params) => SwapEventData.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SwapEventData", (buffer) => { const result = SwapEventData.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
