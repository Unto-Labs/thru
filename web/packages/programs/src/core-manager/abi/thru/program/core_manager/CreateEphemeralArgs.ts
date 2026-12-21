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
  BoundAccount,
} from "./BoundAccount";
import {
  ImageCommitment,
} from "./ImageCommitment";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR CreateEphemeralArgs ----- */

const __tn_ir_CreateEphemeralArgs = {
  typeName: "CreateEphemeralArgs",
  root: { op: "const", value: 275n }
} as const;

export class CreateEphemeralArgs {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CreateEphemeralArgs {
    if (!buffer || buffer.length === undefined) throw new Error("CreateEphemeralArgs.__tnCreateView requires a Uint8Array");
    return new CreateEphemeralArgs(new Uint8Array(buffer));
  }

  static builder(): CreateEphemeralArgsBuilder {
    return new CreateEphemeralArgsBuilder();
  }

  static fromBuilder(builder: CreateEphemeralArgsBuilder): CreateEphemeralArgs | null {
    const buffer = builder.build();
    return CreateEphemeralArgs.from_array(buffer);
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

  get_seed(): number[] {
    const offset = 136;
    const result: number[] = [];
    for (let i = 0; i < 32; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_seed(value: number[]): void {
    const offset = 136;
    if (value.length !== 32) {
      throw new Error('Array length must be 32');
    }
    for (let i = 0; i < 32; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get seed(): number[] {
    return this.get_seed();
  }

  set seed(value: number[]) {
    this.set_seed(value);
  }

  get_image(): ImageCommitment {
    const offset = 168;
    const slice = this.buffer.subarray(offset, offset + 74);
    return ImageCommitment.from_array(slice)!;
  }

  set_image(value: ImageCommitment): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 168;
    this.buffer.set(sourceBytes, offset);
  }

  get image(): ImageCommitment {
    return this.get_image();
  }

  set image(value: ImageCommitment) {
    this.set_image(value);
  }

  get_application_authority(): Pubkey {
    const offset = 242;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_application_authority(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 242;
    this.buffer.set(sourceBytes, offset);
  }

  get application_authority(): Pubkey {
    return this.get_application_authority();
  }

  set application_authority(value: Pubkey) {
    this.set_application_authority(value);
  }

  get_pin(): number {
    const offset = 274;
    return this.view.getUint8(offset);
  }

  set_pin(value: number): void {
    const offset = 274;
    this.view.setUint8(offset, value);
  }

  get pin(): number {
    return this.get_pin();
  }

  set pin(value: number) {
    this.set_pin(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CreateEphemeralArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CreateEphemeralArgs, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CreateEphemeralArgs');
    }
    return __tnBigIntToNumber(irResult, 'CreateEphemeralArgs::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 275) return { ok: false, code: "tn.buffer_too_small", consumed: 275 };
    return { ok: true, consumed: 275 };
  }

  static from_array(buffer: Uint8Array): CreateEphemeralArgs | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CreateEphemeralArgs(buffer);
  }

}

export class CreateEphemeralArgsBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(275);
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

  set_seed(values: number[]): this {
    if (values.length !== 32) throw new Error("seed expects 32 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 136 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_image(value: Uint8Array): this {
    if (value.length !== 74) throw new Error("image expects 74 bytes");
    this.buffer.set(value, 168);
    return this;
  }

  set_application_authority(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("application_authority expects 32 bytes");
    this.buffer.set(value, 242);
    return this;
  }

  set_pin(value: number): this {
    this.view.setUint8(274, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CreateEphemeralArgs", CreateEphemeralArgs.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CreateEphemeralArgs", CreateEphemeralArgs.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CreateEphemeralArgs {
    const view = CreateEphemeralArgs.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CreateEphemeralArgs");
    return view;
  }
}

__tnRegisterFootprint("CreateEphemeralArgs", (params) => CreateEphemeralArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("CreateEphemeralArgs", (buffer, params) => CreateEphemeralArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CreateEphemeralArgs", (buffer) => { const result = CreateEphemeralArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
