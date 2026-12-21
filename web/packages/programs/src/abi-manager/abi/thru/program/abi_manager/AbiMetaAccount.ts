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
  AbiMetaBody,
} from "./AbiMetaBody";

/* ----- TYPE DEFINITION FOR AbiMetaAccount ----- */

const __tn_ir_AbiMetaAccount = {
  typeName: "AbiMetaAccount",
  root: { op: "const", value: 99n }
} as const;

export class AbiMetaAccount {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AbiMetaAccount {
    if (!buffer || buffer.length === undefined) throw new Error("AbiMetaAccount.__tnCreateView requires a Uint8Array");
    return new AbiMetaAccount(new Uint8Array(buffer));
  }

  static builder(): AbiMetaAccountBuilder {
    return new AbiMetaAccountBuilder();
  }

  static fromBuilder(builder: AbiMetaAccountBuilder): AbiMetaAccount | null {
    const buffer = builder.build();
    return AbiMetaAccount.from_array(buffer);
  }

  get_kind(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_kind(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get kind(): number {
    return this.get_kind();
  }

  set kind(value: number) {
    this.set_kind(value);
  }

  get_flags(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_flags(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get flags(): number {
    return this.get_flags();
  }

  set flags(value: number) {
    this.set_flags(value);
  }

  get_body(): AbiMetaBody {
    const offset = 3;
    const slice = this.buffer.subarray(offset, offset + 96);
    return AbiMetaBody.from_array(slice)!;
  }

  set_body(value: AbiMetaBody): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 3;
    this.buffer.set(sourceBytes, offset);
  }

  get body(): AbiMetaBody {
    return this.get_body();
  }

  set body(value: AbiMetaBody) {
    this.set_body(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AbiMetaAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AbiMetaAccount, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AbiMetaAccount');
    }
    return __tnBigIntToNumber(irResult, 'AbiMetaAccount::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 99) return { ok: false, code: "tn.buffer_too_small", consumed: 99 };
    return { ok: true, consumed: 99 };
  }

  static from_array(buffer: Uint8Array): AbiMetaAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AbiMetaAccount(buffer);
  }

}

export class AbiMetaAccountBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(99);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_kind(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_flags(value: number): this {
    this.view.setUint16(1, value, true);
    return this;
  }

  set_body(value: Uint8Array): this {
    if (value.length !== 96) throw new Error("body expects 96 bytes");
    this.buffer.set(value, 3);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AbiMetaAccount", AbiMetaAccount.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AbiMetaAccount", AbiMetaAccount.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AbiMetaAccount {
    const view = AbiMetaAccount.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AbiMetaAccount");
    return view;
  }
}

__tnRegisterFootprint("AbiMetaAccount", (params) => AbiMetaAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("AbiMetaAccount", (buffer, params) => AbiMetaAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AbiMetaAccount", (buffer) => { const result = AbiMetaAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
