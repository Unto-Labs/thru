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
import {
  TickerField,
} from "./TickerField";

/* ----- TYPE DEFINITION FOR TransferCheckedInstruction ----- */

const __tn_ir_TransferCheckedInstruction = {
  typeName: "TransferCheckedInstruction",
  root: { op: "const", value: 24n }
} as const;

export class TransferCheckedInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): TransferCheckedInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("TransferCheckedInstruction.__tnCreateView requires a Uint8Array");
    return new TransferCheckedInstruction(new Uint8Array(buffer));
  }

  static builder(): TransferCheckedInstructionBuilder {
    return new TransferCheckedInstructionBuilder();
  }

  static fromBuilder(builder: TransferCheckedInstructionBuilder): TransferCheckedInstruction | null {
    const buffer = builder.build();
    return TransferCheckedInstruction.from_array(buffer);
  }

  get_source_account_index(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_source_account_index(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get source_account_index(): number {
    return this.get_source_account_index();
  }

  set source_account_index(value: number) {
    this.set_source_account_index(value);
  }

  get_dest_account_index(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_dest_account_index(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get dest_account_index(): number {
    return this.get_dest_account_index();
  }

  set dest_account_index(value: number) {
    this.set_dest_account_index(value);
  }

  get_mint_account_index(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_mint_account_index(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get mint_account_index(): number {
    return this.get_mint_account_index();
  }

  set mint_account_index(value: number) {
    this.set_mint_account_index(value);
  }

  get_amount(): bigint {
    const offset = 6;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_amount(value: bigint): void {
    const offset = 6;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get amount(): bigint {
    return this.get_amount();
  }

  set amount(value: bigint) {
    this.set_amount(value);
  }

  get_decimals(): number {
    const offset = 14;
    return this.view.getUint8(offset);
  }

  set_decimals(value: number): void {
    const offset = 14;
    this.view.setUint8(offset, value);
  }

  get decimals(): number {
    return this.get_decimals();
  }

  set decimals(value: number) {
    this.set_decimals(value);
  }

  get_ticker(): TickerField {
    const offset = 15;
    const slice = this.buffer.subarray(offset, offset + 9);
    return TickerField.from_array(slice)!;
  }

  set_ticker(value: TickerField): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 15;
    this.buffer.set(sourceBytes, offset);
  }

  get ticker(): TickerField {
    return this.get_ticker();
  }

  set ticker(value: TickerField) {
    this.set_ticker(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_TransferCheckedInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_TransferCheckedInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for TransferCheckedInstruction');
    }
    return __tnBigIntToNumber(irResult, 'TransferCheckedInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 24) return { ok: false, code: "tn.buffer_too_small", consumed: 24 };
    return { ok: true, consumed: 24 };
  }

  static from_array(buffer: Uint8Array): TransferCheckedInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new TransferCheckedInstruction(buffer);
  }

}

export class TransferCheckedInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(24);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_source_account_index(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_dest_account_index(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_mint_account_index(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(6, cast, true);
    return this;
  }

  set_decimals(value: number): this {
    this.view.setUint8(14, value);
    return this;
  }

  set_ticker(value: Uint8Array): this {
    if (value.length !== 9) throw new Error("ticker expects 9 bytes");
    this.buffer.set(value, 15);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("TransferCheckedInstruction", TransferCheckedInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("TransferCheckedInstruction", TransferCheckedInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): TransferCheckedInstruction {
    const view = TransferCheckedInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build TransferCheckedInstruction");
    return view;
  }
}

__tnRegisterFootprint("TransferCheckedInstruction", (params) => TransferCheckedInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("TransferCheckedInstruction", (buffer, params) => TransferCheckedInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("TransferCheckedInstruction", (buffer) => { const result = TransferCheckedInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
