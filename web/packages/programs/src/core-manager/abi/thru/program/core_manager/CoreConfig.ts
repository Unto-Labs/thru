/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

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

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CoreConfig ----- */

const __tn_ir_CoreConfig = {
  typeName: "CoreConfig",
  root: { op: "const", value: 71n }
} as const;

export class CoreConfig {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreConfig {
    if (!buffer || buffer.length === undefined) throw new Error("CoreConfig.__tnCreateView requires a Uint8Array");
    return new CoreConfig(new Uint8Array(buffer));
  }

  static builder(): CoreConfigBuilder {
    return new CoreConfigBuilder();
  }

  static fromBuilder(builder: CoreConfigBuilder): CoreConfig | null {
    const buffer = builder.build();
    return CoreConfig.from_array(buffer);
  }

  get_admin_kind(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_admin_kind(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get admin_kind(): number {
    return this.get_admin_kind();
  }

  set admin_kind(value: number) {
    this.set_admin_kind(value);
  }

  get_pending_admin_kind(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_pending_admin_kind(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get pending_admin_kind(): number {
    return this.get_pending_admin_kind();
  }

  set pending_admin_kind(value: number) {
    this.set_pending_admin_kind(value);
  }

  get_pending_present(): number {
    const offset = 2;
    return this.view.getUint8(offset);
  }

  set_pending_present(value: number): void {
    const offset = 2;
    this.view.setUint8(offset, value);
  }

  get pending_present(): number {
    return this.get_pending_present();
  }

  set pending_present(value: number) {
    this.set_pending_present(value);
  }

  get_reserved(): number[] {
    const offset = 3;
    const result: number[] = [];
    for (let i = 0; i < 4; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved(value: number[]): void {
    const offset = 3;
    if (value.length !== 4) {
      throw new Error('Array length must be 4');
    }
    for (let i = 0; i < 4; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved(): number[] {
    return this.get_reserved();
  }

  set reserved(value: number[]) {
    this.set_reserved(value);
  }

  get_admin(): Pubkey {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_admin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get admin(): Pubkey {
    return this.get_admin();
  }

  set admin(value: Pubkey) {
    this.set_admin(value);
  }

  get_pending_admin(): Pubkey {
    const offset = 39;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_pending_admin(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 39;
    this.buffer.set(sourceBytes, offset);
  }

  get pending_admin(): Pubkey {
    return this.get_pending_admin();
  }

  set pending_admin(value: Pubkey) {
    this.set_pending_admin(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CoreConfig.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CoreConfig, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CoreConfig');
    }
    return __tnBigIntToNumber(irResult, 'CoreConfig::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 71) return { ok: false, code: "tn.buffer_too_small", consumed: 71 };
    return { ok: true, consumed: 71 };
  }

  static from_array(buffer: Uint8Array): CoreConfig | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CoreConfig(buffer);
  }

}

export class CoreConfigBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(71);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_admin_kind(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_pending_admin_kind(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_pending_present(value: number): this {
    this.view.setUint8(2, value);
    return this;
  }

  set_reserved(values: number[]): this {
    if (values.length !== 4) throw new Error("reserved expects 4 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 3 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_admin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("admin expects 32 bytes");
    this.buffer.set(value, 7);
    return this;
  }

  set_pending_admin(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("pending_admin expects 32 bytes");
    this.buffer.set(value, 39);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CoreConfig", CoreConfig.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CoreConfig", CoreConfig.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CoreConfig {
    const view = CoreConfig.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CoreConfig");
    return view;
  }
}

__tnRegisterFootprint("CoreConfig", (params) => CoreConfig.__tnInvokeFootprint(params));
__tnRegisterValidate("CoreConfig", (buffer, params) => CoreConfig.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CoreConfig", (buffer) => { const result = CoreConfig.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
