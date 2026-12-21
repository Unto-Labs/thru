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
import {
  ImageCommitment,
} from "./ImageCommitment";

/* ----- TYPE DEFINITION FOR UpgradeArgs ----- */

const __tn_ir_UpgradeArgs = {
  typeName: "UpgradeArgs",
  root: { op: "const", value: 210n }
} as const;

export class UpgradeArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UpgradeArgs {
    if (!buffer || buffer.length === undefined) throw new Error("UpgradeArgs.__tnCreateView requires a Uint8Array");
    return new UpgradeArgs(new Uint8Array(buffer));
  }

  static builder(): UpgradeArgsBuilder {
    return new UpgradeArgsBuilder();
  }

  static fromBuilder(builder: UpgradeArgsBuilder): UpgradeArgs | null {
    const buffer = builder.build();
    return UpgradeArgs.from_array(buffer);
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

  get_metadata(): BoundAccount {
    const offset = 68;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_metadata(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 68;
    this.buffer.set(sourceBytes, offset);
  }

  get metadata(): BoundAccount {
    return this.get_metadata();
  }

  set metadata(value: BoundAccount) {
    this.set_metadata(value);
  }

  get_program(): BoundAccount {
    const offset = 102;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_program(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 102;
    this.buffer.set(sourceBytes, offset);
  }

  get program(): BoundAccount {
    return this.get_program();
  }

  set program(value: BoundAccount) {
    this.set_program(value);
  }

  get_image(): ImageCommitment {
    const offset = 136;
    const slice = this.buffer.subarray(offset, offset + 74);
    return ImageCommitment.from_array(slice)!;
  }

  set_image(value: ImageCommitment): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 136;
    this.buffer.set(sourceBytes, offset);
  }

  get image(): ImageCommitment {
    return this.get_image();
  }

  set image(value: ImageCommitment) {
    this.set_image(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_UpgradeArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_UpgradeArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for UpgradeArgs');
    }
    return __tnBigIntToNumber(irResult, 'UpgradeArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 210) return { ok: false, code: "tn.buffer_too_small", consumed: 210 };
    return { ok: true, consumed: 210 };
  }

  static from_array(buffer: Uint8Array): UpgradeArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new UpgradeArgs(buffer);
  }

}

export class UpgradeArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(210);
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

  set_metadata(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("metadata expects 34 bytes");
    this.buffer.set(value, 68);
    return this;
  }

  set_program(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("program expects 34 bytes");
    this.buffer.set(value, 102);
    return this;
  }

  set_image(value: Uint8Array): this {
    if (value.length !== 74) throw new Error("image expects 74 bytes");
    this.buffer.set(value, 136);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("UpgradeArgs", UpgradeArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("UpgradeArgs", UpgradeArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): UpgradeArgs {
    const view = UpgradeArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build UpgradeArgs");
    return view;
  }
}

__tnRegisterFootprint("UpgradeArgs", (params) => UpgradeArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("UpgradeArgs", (buffer, params) => UpgradeArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("UpgradeArgs", (buffer) => { const result = UpgradeArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
