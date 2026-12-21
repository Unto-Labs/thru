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

/* ----- TYPE DEFINITION FOR ImageCommitment ----- */

const __tn_ir_ImageCommitment = {
  typeName: "ImageCommitment",
  root: { op: "const", value: 74n }
} as const;

export class ImageCommitment {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): ImageCommitment {
    if (!buffer || buffer.length === undefined) throw new Error("ImageCommitment.__tnCreateView requires a Uint8Array");
    return new ImageCommitment(new Uint8Array(buffer));
  }

  static builder(): ImageCommitmentBuilder {
    return new ImageCommitmentBuilder();
  }

  static fromBuilder(builder: ImageCommitmentBuilder): ImageCommitment | null {
    const buffer = builder.build();
    return ImageCommitment.from_array(buffer);
  }

  get_source(): BoundAccount {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_source(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get source(): BoundAccount {
    return this.get_source();
  }

  set source(value: BoundAccount) {
    this.set_source(value);
  }

  get_offset(): number {
    const offset = 34;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_offset(value: number): void {
    const offset = 34;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get offset(): number {
    return this.get_offset();
  }

  set offset(value: number) {
    this.set_offset(value);
  }

  get_length(): number {
    const offset = 38;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_length(value: number): void {
    const offset = 38;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get length(): number {
    return this.get_length();
  }

  set length(value: number) {
    this.set_length(value);
  }

  get_sha256(): number[] {
    const offset = 42;
    const result: number[] = [];
    for (let i = 0; i < 32; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_sha256(value: number[]): void {
    const offset = 42;
    if (value.length !== 32) {
      throw new Error('Array length must be 32');
    }
    for (let i = 0; i < 32; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get sha256(): number[] {
    return this.get_sha256();
  }

  set sha256(value: number[]) {
    this.set_sha256(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_ImageCommitment.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_ImageCommitment, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for ImageCommitment');
    }
    return __tnBigIntToNumber(irResult, 'ImageCommitment::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 74) return { ok: false, code: "tn.buffer_too_small", consumed: 74 };
    return { ok: true, consumed: 74 };
  }

  static from_array(buffer: Uint8Array): ImageCommitment | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new ImageCommitment(buffer);
  }

}

export class ImageCommitmentBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(74);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_source(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("source expects 34 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_offset(value: number): this {
    this.view.setUint32(34, value, true);
    return this;
  }

  set_length(value: number): this {
    this.view.setUint32(38, value, true);
    return this;
  }

  set_sha256(values: number[]): this {
    if (values.length !== 32) throw new Error("sha256 expects 32 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 42 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("ImageCommitment", ImageCommitment.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("ImageCommitment", ImageCommitment.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): ImageCommitment {
    const view = ImageCommitment.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build ImageCommitment");
    return view;
  }
}

__tnRegisterFootprint("ImageCommitment", (params) => ImageCommitment.__tnInvokeFootprint(params));
__tnRegisterValidate("ImageCommitment", (buffer, params) => ImageCommitment.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("ImageCommitment", (buffer) => { const result = ImageCommitment.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
