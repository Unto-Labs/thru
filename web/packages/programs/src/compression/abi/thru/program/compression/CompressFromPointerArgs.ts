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

/* ----- TYPE DEFINITION FOR CompressFromPointerArgs ----- */

const __tn_ir_CompressFromPointerArgs = {
  typeName: "CompressFromPointerArgs",
  root: { op: "const", value: 18n }
} as const;

export class CompressFromPointerArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CompressFromPointerArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CompressFromPointerArgs.__tnCreateView requires a Uint8Array");
    return new CompressFromPointerArgs(new Uint8Array(buffer));
  }

  static builder(): CompressFromPointerArgsBuilder {
    return new CompressFromPointerArgsBuilder();
  }

  static fromBuilder(builder: CompressFromPointerArgsBuilder): CompressFromPointerArgs | null {
    const buffer = builder.build();
    return CompressFromPointerArgs.from_array(buffer);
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

  get_proof_address(): bigint {
    const offset = 2;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_address(value: bigint): void {
    const offset = 2;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_address(): bigint {
    return this.get_proof_address();
  }

  set proof_address(value: bigint) {
    this.set_proof_address(value);
  }

  get_proof_sz(): bigint {
    const offset = 10;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_proof_sz(value: bigint): void {
    const offset = 10;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get proof_sz(): bigint {
    return this.get_proof_sz();
  }

  set proof_sz(value: bigint) {
    this.set_proof_sz(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CompressFromPointerArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CompressFromPointerArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CompressFromPointerArgs');
    }
    return __tnBigIntToNumber(irResult, 'CompressFromPointerArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 18) return { ok: false, code: "tn.buffer_too_small", consumed: 18 };
    return { ok: true, consumed: 18 };
  }

  static new(account_idx: number, proof_address: bigint, proof_sz: bigint): CompressFromPointerArgs {
    const buffer = new Uint8Array(18);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, account_idx, true); /* account_idx (little-endian) */
    view.setBigUint64(2, proof_address, true); /* proof_address (little-endian) */
    view.setBigUint64(10, proof_sz, true); /* proof_sz (little-endian) */

    return new CompressFromPointerArgs(buffer);
  }

  static from_array(buffer: Uint8Array): CompressFromPointerArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CompressFromPointerArgs(buffer);
  }

}

export class CompressFromPointerArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(18);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_proof_address(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(2, cast, true);
    return this;
  }

  set_proof_sz(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(10, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CompressFromPointerArgs", CompressFromPointerArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CompressFromPointerArgs", CompressFromPointerArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CompressFromPointerArgs {
    const view = CompressFromPointerArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CompressFromPointerArgs");
    return view;
  }
}

__tnRegisterFootprint("CompressFromPointerArgs", (params) => CompressFromPointerArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CompressFromPointerArgs", (buffer, params) => CompressFromPointerArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CompressFromPointerArgs", (buffer) => { const result = CompressFromPointerArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
