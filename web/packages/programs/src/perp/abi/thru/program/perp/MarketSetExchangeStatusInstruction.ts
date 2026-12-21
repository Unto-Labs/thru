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

/* ----- TYPE DEFINITION FOR MarketSetExchangeStatusInstruction ----- */

const __tn_ir_MarketSetExchangeStatusInstruction = {
  typeName: "MarketSetExchangeStatusInstruction",
  root: { op: "const", value: 7n }
} as const;

export class MarketSetExchangeStatusInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarketSetExchangeStatusInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarketSetExchangeStatusInstruction.__tnCreateView requires a Uint8Array");
    return new MarketSetExchangeStatusInstruction(new Uint8Array(buffer));
  }

  static builder(): MarketSetExchangeStatusInstructionBuilder {
    return new MarketSetExchangeStatusInstructionBuilder();
  }

  static fromBuilder(builder: MarketSetExchangeStatusInstructionBuilder): MarketSetExchangeStatusInstruction | null {
    const buffer = builder.build();
    return MarketSetExchangeStatusInstruction.from_array(buffer);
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

  get_status_flags(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_status_flags(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get status_flags(): number {
    return this.get_status_flags();
  }

  set status_flags(value: number) {
    this.set_status_flags(value);
  }

  get_reserved0(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_reserved0(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_exchange_admin_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_admin_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_admin_account_idx(): number {
    return this.get_exchange_admin_account_idx();
  }

  set exchange_admin_account_idx(value: number) {
    this.set_exchange_admin_account_idx(value);
  }

  get_reserved1(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketSetExchangeStatusInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketSetExchangeStatusInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketSetExchangeStatusInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarketSetExchangeStatusInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 7) return { ok: false, code: "tn.buffer_too_small", consumed: 7 };
    return { ok: true, consumed: 7 };
  }

  static new(market_record_idx: number, status_flags: number, reserved0: number, exchange_admin_account_idx: number, reserved1: number): MarketSetExchangeStatusInstruction {
    const buffer = new Uint8Array(7);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint8(1, status_flags); /* status_flags */
    view.setUint8(2, reserved0); /* reserved0 */
    view.setUint16(3, exchange_admin_account_idx, true); /* exchange_admin_account_idx (little-endian) */
    view.setUint16(5, reserved1, true); /* reserved1 (little-endian) */

    return new MarketSetExchangeStatusInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MarketSetExchangeStatusInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarketSetExchangeStatusInstruction(buffer);
  }

}

export class MarketSetExchangeStatusInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(7);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_status_flags(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_exchange_admin_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarketSetExchangeStatusInstruction", MarketSetExchangeStatusInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarketSetExchangeStatusInstruction", MarketSetExchangeStatusInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarketSetExchangeStatusInstruction {
    const view = MarketSetExchangeStatusInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarketSetExchangeStatusInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarketSetExchangeStatusInstruction", (params) => MarketSetExchangeStatusInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketSetExchangeStatusInstruction", (buffer, params) => MarketSetExchangeStatusInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketSetExchangeStatusInstruction", (buffer) => { const result = MarketSetExchangeStatusInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
