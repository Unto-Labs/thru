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

/* ----- TYPE DEFINITION FOR HeaderOnlyArgs ----- */

const __tn_ir_HeaderOnlyArgs = {
  typeName: "HeaderOnlyArgs",
  root: { op: "const", value: 4n }
} as const;

export class HeaderOnlyArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): HeaderOnlyArgs {
    if (!buffer || buffer.length === undefined) throw new Error("HeaderOnlyArgs.__tnCreateView requires a Uint8Array");
    return new HeaderOnlyArgs(new Uint8Array(buffer));
  }

  static builder(): HeaderOnlyArgsBuilder {
    return new HeaderOnlyArgsBuilder();
  }

  static fromBuilder(builder: HeaderOnlyArgsBuilder): HeaderOnlyArgs | null {
    const buffer = builder.build();
    return HeaderOnlyArgs.from_array(buffer);
  }

  get_meta_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_meta_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get meta_account_idx(): number {
    return this.get_meta_account_idx();
  }

  set meta_account_idx(value: number) {
    this.set_meta_account_idx(value);
  }

  get_program_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_program_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get program_account_idx(): number {
    return this.get_program_account_idx();
  }

  set program_account_idx(value: number) {
    this.set_program_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_HeaderOnlyArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_HeaderOnlyArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for HeaderOnlyArgs');
    }
    return __tnBigIntToNumber(irResult, 'HeaderOnlyArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 4) return { ok: false, code: "tn.buffer_too_small", consumed: 4 };
    return { ok: true, consumed: 4 };
  }

  static new(meta_account_idx: number, program_account_idx: number): HeaderOnlyArgs {
    const buffer = new Uint8Array(4);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, meta_account_idx, true); /* meta_account_idx (little-endian) */
    view.setUint16(2, program_account_idx, true); /* program_account_idx (little-endian) */

    return new HeaderOnlyArgs(buffer);
  }

  static from_array(buffer: Uint8Array): HeaderOnlyArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new HeaderOnlyArgs(buffer);
  }

}

export class HeaderOnlyArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(4);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_meta_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_program_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("HeaderOnlyArgs", HeaderOnlyArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("HeaderOnlyArgs", HeaderOnlyArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): HeaderOnlyArgs {
    const view = HeaderOnlyArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build HeaderOnlyArgs");
    return view;
  }
}

__tnRegisterFootprint("HeaderOnlyArgs", (params) => HeaderOnlyArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("HeaderOnlyArgs", (buffer, params) => HeaderOnlyArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("HeaderOnlyArgs", (buffer) => { const result = HeaderOnlyArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
