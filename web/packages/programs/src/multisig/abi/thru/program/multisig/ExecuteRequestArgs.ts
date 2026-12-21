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

/* ----- TYPE DEFINITION FOR ExecuteRequestArgs ----- */

const __tn_ir_ExecuteRequestArgs = {
  typeName: "ExecuteRequestArgs",
  root: { op: "const", value: 4n }
} as const;

export class ExecuteRequestArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ExecuteRequestArgs {
    if (!buffer || buffer.length === undefined) throw new Error("ExecuteRequestArgs.__tnCreateView requires a Uint8Array");
    return new ExecuteRequestArgs(new Uint8Array(buffer));
  }

  static builder(): ExecuteRequestArgsBuilder {
    return new ExecuteRequestArgsBuilder();
  }

  static fromBuilder(builder: ExecuteRequestArgsBuilder): ExecuteRequestArgs | null {
    const buffer = builder.build();
    return ExecuteRequestArgs.from_array(buffer);
  }

  get_multisig_account_idx(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_multisig_account_idx(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get multisig_account_idx(): number {
    return this.get_multisig_account_idx();
  }

  set multisig_account_idx(value: number) {
    this.set_multisig_account_idx(value);
  }

  get_request_account_idx(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_request_account_idx(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get request_account_idx(): number {
    return this.get_request_account_idx();
  }

  set request_account_idx(value: number) {
    this.set_request_account_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ExecuteRequestArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ExecuteRequestArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ExecuteRequestArgs');
    }
    return __tnBigIntToNumber(irResult, 'ExecuteRequestArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 4) return { ok: false, code: "tn.buffer_too_small", consumed: 4 };
    return { ok: true, consumed: 4 };
  }

  static new(multisig_account_idx: number, request_account_idx: number): ExecuteRequestArgs {
    const buffer = new Uint8Array(4);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, multisig_account_idx, true); /* multisig_account_idx (little-endian) */
    view.setUint16(2, request_account_idx, true); /* request_account_idx (little-endian) */

    return new ExecuteRequestArgs(buffer);
  }

  static from_array(buffer: Uint8Array): ExecuteRequestArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ExecuteRequestArgs(buffer);
  }

}

export class ExecuteRequestArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(4);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_multisig_account_idx(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_request_account_idx(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ExecuteRequestArgs", ExecuteRequestArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ExecuteRequestArgs", ExecuteRequestArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ExecuteRequestArgs {
    const view = ExecuteRequestArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ExecuteRequestArgs");
    return view;
  }
}

__tnRegisterFootprint("ExecuteRequestArgs", (params) => ExecuteRequestArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("ExecuteRequestArgs", (buffer, params) => ExecuteRequestArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ExecuteRequestArgs", (buffer) => { const result = ExecuteRequestArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
