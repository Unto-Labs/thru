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
import {
  Seed32,
} from "./Seed32";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR AbiMetaBodyExternal ----- */

const __tn_ir_AbiMetaBodyExternal = {
  typeName: "AbiMetaBodyExternal",
  root: { op: "const", value: 96n }
} as const;

export class AbiMetaBodyExternal {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AbiMetaBodyExternal {
    if (!buffer || buffer.length === undefined) throw new Error("AbiMetaBodyExternal.__tnCreateView requires a Uint8Array");
    return new AbiMetaBodyExternal(new Uint8Array(buffer));
  }

  static builder(): AbiMetaBodyExternalBuilder {
    return new AbiMetaBodyExternalBuilder();
  }

  static fromBuilder(builder: AbiMetaBodyExternalBuilder): AbiMetaBodyExternal | null {
    const buffer = builder.build();
    return AbiMetaBodyExternal.from_array(buffer);
  }

  get_publisher(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_publisher(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get publisher(): Pubkey {
    return this.get_publisher();
  }

  set publisher(value: Pubkey) {
    this.set_publisher(value);
  }

  get_target_program(): Pubkey {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_target_program(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get target_program(): Pubkey {
    return this.get_target_program();
  }

  set target_program(value: Pubkey) {
    this.set_target_program(value);
  }

  get_seed(): Seed32 {
    const offset = 64;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Seed32.from_array(slice)!;
  }

  set_seed(value: Seed32): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 64;
    this.buffer.set(sourceBytes, offset);
  }

  get seed(): Seed32 {
    return this.get_seed();
  }

  set seed(value: Seed32) {
    this.set_seed(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AbiMetaBodyExternal.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AbiMetaBodyExternal, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AbiMetaBodyExternal');
    }
    return __tnBigIntToNumber(irResult, 'AbiMetaBodyExternal::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 96) return { ok: false, code: "tn.buffer_too_small", consumed: 96 };
    return { ok: true, consumed: 96 };
  }

  static from_array(buffer: Uint8Array): AbiMetaBodyExternal | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AbiMetaBodyExternal(buffer);
  }

}

export class AbiMetaBodyExternalBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(96);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_publisher(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("publisher expects 32 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_target_program(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("target_program expects 32 bytes");
    this.buffer.set(value, 32);
    return this;
  }

  set_seed(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("seed expects 32 bytes");
    this.buffer.set(value, 64);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AbiMetaBodyExternal", AbiMetaBodyExternal.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AbiMetaBodyExternal", AbiMetaBodyExternal.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AbiMetaBodyExternal {
    const view = AbiMetaBodyExternal.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AbiMetaBodyExternal");
    return view;
  }
}

__tnRegisterFootprint("AbiMetaBodyExternal", (params) => AbiMetaBodyExternal.__tnInvokeFootprint(params));
__tnRegisterValidate("AbiMetaBodyExternal", (buffer, params) => AbiMetaBodyExternal.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AbiMetaBodyExternal", (buffer) => { const result = AbiMetaBodyExternal.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
