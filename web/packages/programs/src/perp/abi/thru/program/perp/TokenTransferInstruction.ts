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

/* ----- TYPE DEFINITION FOR TokenTransferInstruction ----- */

const __tn_ir_TokenTransferInstruction = {
  typeName: "TokenTransferInstruction",
  root: { op: "const", value: 23n }
} as const;

export class TokenTransferInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): TokenTransferInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("TokenTransferInstruction.__tnCreateView requires a Uint8Array");
    return new TokenTransferInstruction(new Uint8Array(buffer));
  }

  static builder(): TokenTransferInstructionBuilder {
    return new TokenTransferInstructionBuilder();
  }

  static fromBuilder(builder: TokenTransferInstructionBuilder): TokenTransferInstruction | null {
    const buffer = builder.build();
    return TokenTransferInstruction.from_array(buffer);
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

  get_token_program_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_token_program_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get token_program_idx(): number {
    return this.get_token_program_idx();
  }

  set token_program_idx(value: number) {
    this.set_token_program_idx(value);
  }

  get_reserved0(): number[] {
    const offset = 3;
    const result: number[] = [];
    for (let i = 0; i < 4; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 3;
    if (value.length !== 4) {
      throw new Error('Array length must be 4');
    }
    for (let i = 0; i < 4; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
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

  get_from_account_idx(): number {
    const offset = 15;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_from_account_idx(value: number): void {
    const offset = 15;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get from_account_idx(): number {
    return this.get_from_account_idx();
  }

  set from_account_idx(value: number) {
    this.set_from_account_idx(value);
  }

  get_to_account_idx(): number {
    const offset = 17;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_to_account_idx(value: number): void {
    const offset = 17;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get to_account_idx(): number {
    return this.get_to_account_idx();
  }

  set to_account_idx(value: number) {
    this.set_to_account_idx(value);
  }

  get_reserved1(): number[] {
    const offset = 19;
    const result: number[] = [];
    for (let i = 0; i < 4; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved1(value: number[]): void {
    const offset = 19;
    if (value.length !== 4) {
      throw new Error('Array length must be 4');
    }
    for (let i = 0; i < 4; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved1(): number[] {
    return this.get_reserved1();
  }

  set reserved1(value: number[]) {
    this.set_reserved1(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_TokenTransferInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_TokenTransferInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for TokenTransferInstruction');
    }
    return __tnBigIntToNumber(irResult, 'TokenTransferInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 23) return { ok: false, code: "tn.buffer_too_small", consumed: 23 };
    return { ok: true, consumed: 23 };
  }

  static from_array(buffer: Uint8Array): TokenTransferInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new TokenTransferInstruction(buffer);
  }

}

export class TokenTransferInstructionBuilder {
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

  set_token_program_idx(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 4) throw new Error("reserved0 expects 4 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 3 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    return this;
  }

  set_from_account_idx(value: number): this {
    this.view.setUint16(15, value, true);
    return this;
  }

  set_to_account_idx(value: number): this {
    this.view.setUint16(17, value, true);
    return this;
  }

  set_reserved1(values: number[]): this {
    if (values.length !== 4) throw new Error("reserved1 expects 4 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 19 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("TokenTransferInstruction", TokenTransferInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("TokenTransferInstruction", TokenTransferInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): TokenTransferInstruction {
    const view = TokenTransferInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build TokenTransferInstruction");
    return view;
  }
}

__tnRegisterFootprint("TokenTransferInstruction", (params) => TokenTransferInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("TokenTransferInstruction", (buffer, params) => TokenTransferInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("TokenTransferInstruction", (buffer) => { const result = TokenTransferInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
