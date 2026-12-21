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

/* ----- TYPE DEFINITION FOR MarginTransferInstruction ----- */

const __tn_ir_MarginTransferInstruction = {
  typeName: "MarginTransferInstruction",
  root: { op: "const", value: 15n }
} as const;

export class MarginTransferInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarginTransferInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarginTransferInstruction.__tnCreateView requires a Uint8Array");
    return new MarginTransferInstruction(new Uint8Array(buffer));
  }

  static builder(): MarginTransferInstructionBuilder {
    return new MarginTransferInstructionBuilder();
  }

  static fromBuilder(builder: MarginTransferInstructionBuilder): MarginTransferInstruction | null {
    const buffer = builder.build();
    return MarginTransferInstruction.from_array(buffer);
  }

  get_margin_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_margin_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get margin_record_idx(): number {
    return this.get_margin_record_idx();
  }

  set margin_record_idx(value: number) {
    this.set_margin_record_idx(value);
  }

  get_from_link(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_from_link(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get from_link(): number {
    return this.get_from_link();
  }

  set from_link(value: number) {
    this.set_from_link(value);
  }

  get_to_link(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_to_link(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get to_link(): number {
    return this.get_to_link();
  }

  set to_link(value: number) {
    this.set_to_link(value);
  }

  get_owner_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_owner_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get owner_account_idx(): number {
    return this.get_owner_account_idx();
  }

  set owner_account_idx(value: number) {
    this.set_owner_account_idx(value);
  }

  get_reserved0(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  get_amount(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarginTransferInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarginTransferInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarginTransferInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarginTransferInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 15) return { ok: false, code: "tn.buffer_too_small", consumed: 15 };
    return { ok: true, consumed: 15 };
  }

  static new(margin_record_idx: number, from_link: number, to_link: number, owner_account_idx: number, reserved0: number, amount: bigint): MarginTransferInstruction {
    const buffer = new Uint8Array(15);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, margin_record_idx); /* margin_record_idx */
    view.setUint8(1, from_link); /* from_link */
    view.setUint8(2, to_link); /* to_link */
    view.setUint16(3, owner_account_idx, true); /* owner_account_idx (little-endian) */
    view.setUint16(5, reserved0, true); /* reserved0 (little-endian) */
    view.setBigUint64(7, amount, true); /* amount (little-endian) */

    return new MarginTransferInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MarginTransferInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarginTransferInstruction(buffer);
  }

}

export class MarginTransferInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(15);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_margin_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_from_link(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_to_link(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_owner_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint16(5, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarginTransferInstruction", MarginTransferInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarginTransferInstruction", MarginTransferInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarginTransferInstruction {
    const view = MarginTransferInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarginTransferInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarginTransferInstruction", (params) => MarginTransferInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarginTransferInstruction", (buffer, params) => MarginTransferInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarginTransferInstruction", (buffer) => { const result = MarginTransferInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
