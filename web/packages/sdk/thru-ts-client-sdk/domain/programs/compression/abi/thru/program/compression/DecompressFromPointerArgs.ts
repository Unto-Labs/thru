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

/* ----- TYPE DEFINITION FOR DecompressFromPointerArgs ----- */

const __tn_ir_DecompressFromPointerArgs = {
  typeName: "DecompressFromPointerArgs",
  root: { op: "const", value: 42n }
} as const;

export class DecompressFromPointerArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): DecompressFromPointerArgs {
    if (!buffer || buffer.length === undefined) throw new Error("DecompressFromPointerArgs.__tnCreateView requires a Uint8Array");
    return new DecompressFromPointerArgs(new Uint8Array(buffer));
  }

  static builder(): DecompressFromPointerArgsBuilder {
    return new DecompressFromPointerArgsBuilder();
  }

  static fromBuilder(builder: DecompressFromPointerArgsBuilder): DecompressFromPointerArgs | null {
    const buffer = builder.build();
    return DecompressFromPointerArgs.from_array(buffer);
  }

  get_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get account_idx(): number {
    return this.get_account_idx();
  }

  set account_idx(value: number) {
    this.set_account_idx(value);
  }

  get_account_data_sz(): bigint {
    const offset = 2;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_account_data_sz(value: bigint): void {
    const offset = 2;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get account_data_sz(): bigint {
    return this.get_account_data_sz();
  }

  set account_data_sz(value: bigint) {
    this.set_account_data_sz(value);
  }

  get_account_meta_address(): bigint {
    const offset = 10;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_account_meta_address(value: bigint): void {
    const offset = 10;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get account_meta_address(): bigint {
    return this.get_account_meta_address();
  }

  set account_meta_address(value: bigint) {
    this.set_account_meta_address(value);
  }

  get_account_data_address(): bigint {
    const offset = 18;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_account_data_address(value: bigint): void {
    const offset = 18;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get account_data_address(): bigint {
    return this.get_account_data_address();
  }

  set account_data_address(value: bigint) {
    this.set_account_data_address(value);
  }

  get_proof_address(): bigint {
    const offset = 26;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_address(value: bigint): void {
    const offset = 26;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_address(): bigint {
    return this.get_proof_address();
  }

  set proof_address(value: bigint) {
    this.set_proof_address(value);
  }

  get_proof_sz(): bigint {
    const offset = 34;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_sz(value: bigint): void {
    const offset = 34;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_sz(): bigint {
    return this.get_proof_sz();
  }

  set proof_sz(value: bigint) {
    this.set_proof_sz(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_DecompressFromPointerArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_DecompressFromPointerArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for DecompressFromPointerArgs');
    }
    return __tnBigIntToNumber(irResult, 'DecompressFromPointerArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 42) return { ok: false, code: "tn.buffer_too_small", consumed: 42 };
    return { ok: true, consumed: 42 };
  }

  static new(account_idx: number, account_data_sz: bigint, account_meta_address: bigint, account_data_address: bigint, proof_address: bigint, proof_sz: bigint): DecompressFromPointerArgs {
    const buffer = new Uint8Array(42);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, account_idx, true); /* account_idx (little-endian) */
    view.setBigUint64(2, account_data_sz, true); /* account_data_sz (little-endian) */
    view.setBigUint64(10, account_meta_address, true); /* account_meta_address (little-endian) */
    view.setBigUint64(18, account_data_address, true); /* account_data_address (little-endian) */
    view.setBigUint64(26, proof_address, true); /* proof_address (little-endian) */
    view.setBigUint64(34, proof_sz, true); /* proof_sz (little-endian) */

    return new DecompressFromPointerArgs(buffer);
  }

  static from_array(buffer: Uint8Array): DecompressFromPointerArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new DecompressFromPointerArgs(buffer);
  }

}

export class DecompressFromPointerArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(42);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_account_data_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(2, cast, true);
    return this;
  }

  set_account_meta_address(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(10, cast, true);
    return this;
  }

  set_account_data_address(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(18, cast, true);
    return this;
  }

  set_proof_address(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(26, cast, true);
    return this;
  }

  set_proof_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(34, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("DecompressFromPointerArgs", DecompressFromPointerArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("DecompressFromPointerArgs", DecompressFromPointerArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): DecompressFromPointerArgs {
    const view = DecompressFromPointerArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build DecompressFromPointerArgs");
    return view;
  }
}

__tnRegisterFootprint("DecompressFromPointerArgs", (params) => DecompressFromPointerArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("DecompressFromPointerArgs", (buffer, params) => DecompressFromPointerArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("DecompressFromPointerArgs", (buffer) => { const result = DecompressFromPointerArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
