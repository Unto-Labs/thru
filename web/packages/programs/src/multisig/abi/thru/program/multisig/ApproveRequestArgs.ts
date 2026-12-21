/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Hash } from "../../common/primitives/types";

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

__tnRegisterFootprint("Hash", (params) => Hash.__tnInvokeFootprint(params));
__tnRegisterValidate("Hash", (buffer, params) => Hash.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Hash", (buffer) => { const result = Hash.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR ApproveRequestArgs ----- */

const __tn_ir_ApproveRequestArgs = {
  typeName: "ApproveRequestArgs",
  root: { op: "const", value: 46n }
} as const;

export class ApproveRequestArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ApproveRequestArgs {
    if (!buffer || buffer.length === undefined) throw new Error("ApproveRequestArgs.__tnCreateView requires a Uint8Array");
    return new ApproveRequestArgs(new Uint8Array(buffer));
  }

  static builder(): ApproveRequestArgsBuilder {
    return new ApproveRequestArgsBuilder();
  }

  static fromBuilder(builder: ApproveRequestArgsBuilder): ApproveRequestArgs | null {
    const buffer = builder.build();
    return ApproveRequestArgs.from_array(buffer);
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

  get_approver_account_idx(): number {
    const offset = 4;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_approver_account_idx(value: number): void {
    const offset = 4;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get approver_account_idx(): number {
    return this.get_approver_account_idx();
  }

  set approver_account_idx(value: number) {
    this.set_approver_account_idx(value);
  }

  get_expected_request_id(): bigint {
    const offset = 6;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_expected_request_id(value: bigint): void {
    const offset = 6;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get expected_request_id(): bigint {
    return this.get_expected_request_id();
  }

  set expected_request_id(value: bigint) {
    this.set_expected_request_id(value);
  }

  get_expected_request_hash(): Hash {
    const offset = 14;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Hash.from_array(slice)!;
  }

  set_expected_request_hash(value: Hash): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 14;
    this.buffer.set(sourceBytes, offset);
  }

  get expected_request_hash(): Hash {
    return this.get_expected_request_hash();
  }

  set expected_request_hash(value: Hash) {
    this.set_expected_request_hash(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ApproveRequestArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ApproveRequestArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ApproveRequestArgs');
    }
    return __tnBigIntToNumber(irResult, 'ApproveRequestArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 46) return { ok: false, code: "tn.buffer_too_small", consumed: 46 };
    return { ok: true, consumed: 46 };
  }

  static from_array(buffer: Uint8Array): ApproveRequestArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ApproveRequestArgs(buffer);
  }

}

export class ApproveRequestArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(46);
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

  set_approver_account_idx(value: number): this {
    this.view.setUint16(4, value, true);
    return this;
  }

  set_expected_request_id(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(6, cast, true);
    return this;
  }

  set_expected_request_hash(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("expected_request_hash expects 32 bytes");
    this.buffer.set(value, 14);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ApproveRequestArgs", ApproveRequestArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ApproveRequestArgs", ApproveRequestArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ApproveRequestArgs {
    const view = ApproveRequestArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ApproveRequestArgs");
    return view;
  }
}

__tnRegisterFootprint("ApproveRequestArgs", (params) => ApproveRequestArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("ApproveRequestArgs", (buffer, params) => ApproveRequestArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ApproveRequestArgs", (buffer) => { const result = ApproveRequestArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
