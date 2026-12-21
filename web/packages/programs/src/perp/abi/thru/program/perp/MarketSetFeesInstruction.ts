/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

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

/* ----- TYPE DEFINITION FOR MarketSetFeesInstruction ----- */

const __tn_ir_MarketSetFeesInstruction = {
  typeName: "MarketSetFeesInstruction",
  root: { op: "const", value: 23n }
} as const;

export class MarketSetFeesInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketSetFeesInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarketSetFeesInstruction.__tnCreateView requires a Uint8Array");
    return new MarketSetFeesInstruction(new Uint8Array(buffer));
  }

  static builder(): MarketSetFeesInstructionBuilder {
    return new MarketSetFeesInstructionBuilder();
  }

  static fromBuilder(builder: MarketSetFeesInstructionBuilder): MarketSetFeesInstruction | null {
    const buffer = builder.build();
    return MarketSetFeesInstruction.from_array(buffer);
  }

  get_market_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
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

  get_taker_fee_ppm(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_taker_fee_ppm(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get taker_fee_ppm(): number {
    return this.get_taker_fee_ppm();
  }

  set taker_fee_ppm(value: number) {
    this.set_taker_fee_ppm(value);
  }

  get_maker_fee_ppm(): number {
    const offset = 7;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_maker_fee_ppm(value: number): void {
    const offset = 7;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get maker_fee_ppm(): number {
    return this.get_maker_fee_ppm();
  }

  set maker_fee_ppm(value: number) {
    this.set_maker_fee_ppm(value);
  }

  get_builder_fee_cap_ppm(): number {
    const offset = 11;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_builder_fee_cap_ppm(value: number): void {
    const offset = 11;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get builder_fee_cap_ppm(): number {
    return this.get_builder_fee_cap_ppm();
  }

  set builder_fee_cap_ppm(value: number) {
    this.set_builder_fee_cap_ppm(value);
  }

  get_fee_insurance_share_ppm(): number {
    const offset = 15;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_fee_insurance_share_ppm(value: number): void {
    const offset = 15;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get fee_insurance_share_ppm(): number {
    return this.get_fee_insurance_share_ppm();
  }

  set fee_insurance_share_ppm(value: number) {
    this.set_fee_insurance_share_ppm(value);
  }

  get_liq_insurance_share_ppm(): number {
    const offset = 19;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_liq_insurance_share_ppm(value: number): void {
    const offset = 19;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get liq_insurance_share_ppm(): number {
    return this.get_liq_insurance_share_ppm();
  }

  set liq_insurance_share_ppm(value: number) {
    this.set_liq_insurance_share_ppm(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketSetFeesInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketSetFeesInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketSetFeesInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarketSetFeesInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 23) return { ok: false, code: "tn.buffer_too_small", consumed: 23 };
    return { ok: true, consumed: 23 };
  }

  static new(market_record_idx: number, reserved0: number, taker_fee_ppm: number, maker_fee_ppm: number, builder_fee_cap_ppm: number, fee_insurance_share_ppm: number, liq_insurance_share_ppm: number): MarketSetFeesInstruction {
    const buffer = new Uint8Array(23);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, reserved0, true); /* reserved0 (little-endian) */
    view.setUint32(3, taker_fee_ppm, true); /* taker_fee_ppm (little-endian) */
    view.setInt32(7, maker_fee_ppm, true); /* maker_fee_ppm (little-endian) */
    view.setUint32(11, builder_fee_cap_ppm, true); /* builder_fee_cap_ppm (little-endian) */
    view.setUint32(15, fee_insurance_share_ppm, true); /* fee_insurance_share_ppm (little-endian) */
    view.setUint32(19, liq_insurance_share_ppm, true); /* liq_insurance_share_ppm (little-endian) */

    return new MarketSetFeesInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MarketSetFeesInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketSetFeesInstruction(buffer);
  }

}

export class MarketSetFeesInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(23);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_taker_fee_ppm(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  set_maker_fee_ppm(value: number): this {
    this.view.setInt32(7, value, true);
    return this;
  }

  set_builder_fee_cap_ppm(value: number): this {
    this.view.setUint32(11, value, true);
    return this;
  }

  set_fee_insurance_share_ppm(value: number): this {
    this.view.setUint32(15, value, true);
    return this;
  }

  set_liq_insurance_share_ppm(value: number): this {
    this.view.setUint32(19, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketSetFeesInstruction", MarketSetFeesInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketSetFeesInstruction", MarketSetFeesInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketSetFeesInstruction {
    const view = MarketSetFeesInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketSetFeesInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarketSetFeesInstruction", (params) => MarketSetFeesInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketSetFeesInstruction", (buffer, params) => MarketSetFeesInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketSetFeesInstruction", (buffer) => { const result = MarketSetFeesInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
