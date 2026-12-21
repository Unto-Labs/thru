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

/* ----- TYPE DEFINITION FOR MintToInstruction ----- */

const __tn_ir_MintToInstruction = {
  typeName: "MintToInstruction",
  root: { op: "const", value: 14n }
} as const;

export class MintToInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MintToInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MintToInstruction.__tnCreateView requires a Uint8Array");
    return new MintToInstruction(new Uint8Array(buffer));
  }

  static builder(): MintToInstructionBuilder {
    return new MintToInstructionBuilder();
  }

  static fromBuilder(builder: MintToInstructionBuilder): MintToInstruction | null {
    const buffer = builder.build();
    return MintToInstruction.from_array(buffer);
  }

  get_mint_account_index(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_mint_account_index(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get mint_account_index(): number {
    return this.get_mint_account_index();
  }

  set mint_account_index(value: number) {
    this.set_mint_account_index(value);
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

  get_authority_account_index(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_authority_account_index(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get authority_account_index(): number {
    return this.get_authority_account_index();
  }

  set authority_account_index(value: number) {
    this.set_authority_account_index(value);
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

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MintToInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MintToInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MintToInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MintToInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 14) return { ok: false, code: "tn.buffer_too_small", consumed: 14 };
    return { ok: true, consumed: 14 };
  }

  static new(mint_account_index: number, dest_account_index: number, authority_account_index: number, amount: bigint): MintToInstruction {
    const buffer = new Uint8Array(14);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, mint_account_index, true); /* mint_account_index (little-endian) */
    view.setUint16(2, dest_account_index, true); /* dest_account_index (little-endian) */
    view.setUint16(4, authority_account_index, true); /* authority_account_index (little-endian) */
    view.setBigUint64(6, amount, true); /* amount (little-endian) */

    return new MintToInstruction(buffer);
  }

  static from_array(buffer: Uint8Array): MintToInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MintToInstruction(buffer);
  }

}

export class MintToInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(14);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_mint_account_index(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_dest_account_index(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  set_authority_account_index(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_amount(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(6, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MintToInstruction", MintToInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MintToInstruction", MintToInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MintToInstruction {
    const view = MintToInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MintToInstruction");
    return view;
  }
}

__tnRegisterFootprint("MintToInstruction", (params) => MintToInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MintToInstruction", (buffer, params) => MintToInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MintToInstruction", (buffer) => { const result = MintToInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
