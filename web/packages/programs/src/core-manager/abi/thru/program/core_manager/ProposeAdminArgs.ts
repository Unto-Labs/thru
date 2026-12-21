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
  BoundAccount,
} from "./BoundAccount";

/* ----- TYPE DEFINITION FOR ProposeAdminArgs ----- */

const __tn_ir_ProposeAdminArgs = {
  typeName: "ProposeAdminArgs",
  root: { op: "const", value: 171n }
} as const;

export class ProposeAdminArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ProposeAdminArgs {
    if (!buffer || buffer.length === undefined) throw new Error("ProposeAdminArgs.__tnCreateView requires a Uint8Array");
    return new ProposeAdminArgs(new Uint8Array(buffer));
  }

  static builder(): ProposeAdminArgsBuilder {
    return new ProposeAdminArgsBuilder();
  }

  static fromBuilder(builder: ProposeAdminArgsBuilder): ProposeAdminArgs | null {
    const buffer = builder.build();
    return ProposeAdminArgs.from_array(buffer);
  }

  get_config(): BoundAccount {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_config(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get config(): BoundAccount {
    return this.get_config();
  }

  set config(value: BoundAccount) {
    this.set_config(value);
  }

  get_admin(): BoundAccount {
    const offset = 34;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_admin(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 34;
    this.buffer.set(sourceBytes, offset);
  }

  get admin(): BoundAccount {
    return this.get_admin();
  }

  set admin(value: BoundAccount) {
    this.set_admin(value);
  }

  get_candidate(): BoundAccount {
    const offset = 68;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_candidate(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 68;
    this.buffer.set(sourceBytes, offset);
  }

  get candidate(): BoundAccount {
    return this.get_candidate();
  }

  set candidate(value: BoundAccount) {
    this.set_candidate(value);
  }

  get_candidate_kind(): number {
    const offset = 102;
    return this.view.getUint8(offset);
  }

  set_candidate_kind(value: number): void {
    const offset = 102;
    this.view.setUint8(offset, value);
  }

  get candidate_kind(): number {
    return this.get_candidate_kind();
  }

  set candidate_kind(value: number) {
    this.set_candidate_kind(value);
  }

  get_peer_program(): BoundAccount {
    const offset = 103;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_peer_program(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 103;
    this.buffer.set(sourceBytes, offset);
  }

  get peer_program(): BoundAccount {
    return this.get_peer_program();
  }

  set peer_program(value: BoundAccount) {
    this.set_peer_program(value);
  }

  get_peer_config(): BoundAccount {
    const offset = 137;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_peer_config(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 137;
    this.buffer.set(sourceBytes, offset);
  }

  get peer_config(): BoundAccount {
    return this.get_peer_config();
  }

  set peer_config(value: BoundAccount) {
    this.set_peer_config(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ProposeAdminArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ProposeAdminArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ProposeAdminArgs');
    }
    return __tnBigIntToNumber(irResult, 'ProposeAdminArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 171) return { ok: false, code: "tn.buffer_too_small", consumed: 171 };
    return { ok: true, consumed: 171 };
  }

  static from_array(buffer: Uint8Array): ProposeAdminArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ProposeAdminArgs(buffer);
  }

}

export class ProposeAdminArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(171);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_config(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("config expects 34 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_admin(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("admin expects 34 bytes");
    this.buffer.set(value, 34);
    return this;
  }

  set_candidate(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("candidate expects 34 bytes");
    this.buffer.set(value, 68);
    return this;
  }

  set_candidate_kind(value: number): this {
    this.view.setUint8(102, value);
    return this;
  }

  set_peer_program(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("peer_program expects 34 bytes");
    this.buffer.set(value, 103);
    return this;
  }

  set_peer_config(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("peer_config expects 34 bytes");
    this.buffer.set(value, 137);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ProposeAdminArgs", ProposeAdminArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ProposeAdminArgs", ProposeAdminArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ProposeAdminArgs {
    const view = ProposeAdminArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ProposeAdminArgs");
    return view;
  }
}

__tnRegisterFootprint("ProposeAdminArgs", (params) => ProposeAdminArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("ProposeAdminArgs", (buffer, params) => ProposeAdminArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ProposeAdminArgs", (buffer) => { const result = ProposeAdminArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
