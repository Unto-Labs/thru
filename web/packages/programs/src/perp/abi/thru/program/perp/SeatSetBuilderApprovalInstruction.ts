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

/* ----- TYPE DEFINITION FOR SeatSetBuilderApprovalInstruction ----- */

const __tn_ir_SeatSetBuilderApprovalInstruction = {
  typeName: "SeatSetBuilderApprovalInstruction",
  root: { op: "const", value: 7n }
} as const;

export class SeatSetBuilderApprovalInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): SeatSetBuilderApprovalInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("SeatSetBuilderApprovalInstruction.__tnCreateView requires a Uint8Array");
    return new SeatSetBuilderApprovalInstruction(new Uint8Array(buffer));
  }

  static builder(): SeatSetBuilderApprovalInstructionBuilder {
    return new SeatSetBuilderApprovalInstructionBuilder();
  }

  static fromBuilder(builder: SeatSetBuilderApprovalInstructionBuilder): SeatSetBuilderApprovalInstruction | null {
    const buffer = builder.build();
    return SeatSetBuilderApprovalInstruction.from_array(buffer);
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

  get_max_fee_ppm(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_max_fee_ppm(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get max_fee_ppm(): number {
    return this.get_max_fee_ppm();
  }

  set max_fee_ppm(value: number) {
    this.set_max_fee_ppm(value);
  }

  get_builder_seat_idx(): number {
    const offset = 3;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_builder_seat_idx(value: number): void {
    const offset = 3;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get builder_seat_idx(): number {
    return this.get_builder_seat_idx();
  }

  set builder_seat_idx(value: number) {
    this.set_builder_seat_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_SeatSetBuilderApprovalInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_SeatSetBuilderApprovalInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for SeatSetBuilderApprovalInstruction');
    }
    return __tnBigIntToNumber(irResult, 'SeatSetBuilderApprovalInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 7) return { ok: false, code: "tn.buffer_too_small", consumed: 7 };
    return { ok: true, consumed: 7 };
  }

  static new(market_record_idx: number, max_fee_ppm: number, builder_seat_idx: number): SeatSetBuilderApprovalInstruction {
    const buffer = new Uint8Array(7);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, market_record_idx); /* market_record_idx */
    view.setUint16(1, max_fee_ppm, true); /* max_fee_ppm (little-endian) */
    view.setUint32(3, builder_seat_idx, true); /* builder_seat_idx (little-endian) */

    return new SeatSetBuilderApprovalInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): SeatSetBuilderApprovalInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new SeatSetBuilderApprovalInstruction(buffer);
  }

}

export class SeatSetBuilderApprovalInstructionBuilder {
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

  set_max_fee_ppm(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_builder_seat_idx(value: number): this {
    this.view.setUint32(3, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("SeatSetBuilderApprovalInstruction", SeatSetBuilderApprovalInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("SeatSetBuilderApprovalInstruction", SeatSetBuilderApprovalInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): SeatSetBuilderApprovalInstruction {
    const view = SeatSetBuilderApprovalInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build SeatSetBuilderApprovalInstruction");
    return view;
  }
}

__tnRegisterFootprint("SeatSetBuilderApprovalInstruction", (params) => SeatSetBuilderApprovalInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("SeatSetBuilderApprovalInstruction", (buffer, params) => SeatSetBuilderApprovalInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("SeatSetBuilderApprovalInstruction", (buffer) => { const result = SeatSetBuilderApprovalInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
