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

/* ----- TYPE DEFINITION FOR UpgradePeerArgs ----- */

const __tn_ir_UpgradePeerArgs = {
  typeName: "UpgradePeerArgs",
  root: { op: "const", value: 176n }
} as const;

export class UpgradePeerArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UpgradePeerArgs {
    if (!buffer || buffer.length === undefined) throw new Error("UpgradePeerArgs.__tnCreateView requires a Uint8Array");
    return new UpgradePeerArgs(new Uint8Array(buffer));
  }

  static builder(): UpgradePeerArgsBuilder {
    return new UpgradePeerArgsBuilder();
  }

  static fromBuilder(builder: UpgradePeerArgsBuilder): UpgradePeerArgs | null {
    const buffer = builder.build();
    return UpgradePeerArgs.from_array(buffer);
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

  get_peer(): BoundAccount {
    const offset = 68;
    const slice = this.buffer.subarray(offset, offset + 34);
    return BoundAccount.from_array(slice)!;
  }

  set_peer(value: BoundAccount): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 68;
    this.buffer.set(sourceBytes, offset);
  }

  get peer(): BoundAccount {
    return this.get_peer();
  }

  set peer(value: BoundAccount) {
    this.set_peer(value);
  }

  get_image(): ImageCommitment {
    const offset = 102;
    const slice = this.buffer.subarray(offset, offset + 74);
    return ImageCommitment.from_array(slice)!;
  }

  set_image(value: ImageCommitment): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 102;
    this.buffer.set(sourceBytes, offset);
  }

  get image(): ImageCommitment {
    return this.get_image();
  }

  set image(value: ImageCommitment) {
    this.set_image(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_UpgradePeerArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_UpgradePeerArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for UpgradePeerArgs');
    }
    return __tnBigIntToNumber(irResult, 'UpgradePeerArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 176) return { ok: false, code: "tn.buffer_too_small", consumed: 176 };
    return { ok: true, consumed: 176 };
  }

  static from_array(buffer: Uint8Array): UpgradePeerArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new UpgradePeerArgs(buffer);
  }

}

export class UpgradePeerArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(176);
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

  set_peer(value: Uint8Array): this {
    if (value.length !== 34) throw new Error("peer expects 34 bytes");
    this.buffer.set(value, 68);
    return this;
  }

  set_image(value: Uint8Array): this {
    if (value.length !== 74) throw new Error("image expects 74 bytes");
    this.buffer.set(value, 102);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("UpgradePeerArgs", UpgradePeerArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("UpgradePeerArgs", UpgradePeerArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): UpgradePeerArgs {
    const view = UpgradePeerArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build UpgradePeerArgs");
    return view;
  }
}

__tnRegisterFootprint("UpgradePeerArgs", (params) => UpgradePeerArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("UpgradePeerArgs", (buffer, params) => UpgradePeerArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("UpgradePeerArgs", (buffer) => { const result = UpgradePeerArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
