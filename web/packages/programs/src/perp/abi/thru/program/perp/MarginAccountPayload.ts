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
  MarginLink,
} from "./MarginLink";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR MarginAccountPayload ----- */

const __tn_ir_MarginAccountPayload = {
  typeName: "MarginAccountPayload",
  root: { op: "const", value: 431n }
} as const;

export class MarginAccountPayload {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarginAccountPayload {
    if (!buffer || buffer.length === undefined) throw new Error("MarginAccountPayload.__tnCreateView requires a Uint8Array");
    return new MarginAccountPayload(new Uint8Array(buffer));
  }

  static builder(): MarginAccountPayloadBuilder {
    return new MarginAccountPayloadBuilder();
  }

  static fromBuilder(builder: MarginAccountPayloadBuilder): MarginAccountPayload | null {
    const buffer = builder.build();
    return MarginAccountPayload.from_array(buffer);
  }

  get_link_cnt(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_link_cnt(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get link_cnt(): number {
    return this.get_link_cnt();
  }

  set link_cnt(value: number) {
    this.set_link_cnt(value);
  }

  get_reserved0(): number[] {
    const offset = 1;
    const result: number[] = [];
    for (let i = 0; i < 6; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 1;
    if (value.length !== 6) {
      throw new Error('Array length must be 6');
    }
    for (let i = 0; i < 6; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  get_account_id(): number {
    const offset = 7;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_account_id(value: number): void {
    const offset = 7;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get account_id(): number {
    return this.get_account_id();
  }

  set account_id(value: number) {
    this.set_account_id(value);
  }

  get_reserved1(): number {
    const offset = 11;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_reserved1(value: number): void {
    const offset = 11;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get reserved1(): number {
    return this.get_reserved1();
  }

  set reserved1(value: number) {
    this.set_reserved1(value);
  }

  get_owner(): Pubkey {
    const offset = 15;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_owner(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 15;
    this.buffer.set(sourceBytes, offset);
  }

  get owner(): Pubkey {
    return this.get_owner();
  }

  set owner(value: Pubkey) {
    this.set_owner(value);
  }

  get_vault(): Pubkey {
    const offset = 47;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_vault(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 47;
    this.buffer.set(sourceBytes, offset);
  }

  get vault(): Pubkey {
    return this.get_vault();
  }

  set vault(value: Pubkey) {
    this.set_vault(value);
  }

  get_links(): MarginLink[] {
    const offset = 79;
    const result: MarginLink[] = [];
    for (let i = 0; i < 8; i++) {
      const slice = this.buffer.subarray((offset + i * 40), (offset + (i + 1) * 40));
      result.push(MarginLink.from_array(slice)!);
    }
    return result;
  }

  set_links(value: MarginLink[]): void {
    const offset = 79;
    if (value.length !== 8) {
      throw new Error('Array length must be 8');
    }
    for (let i = 0; i < 8; i++) {
      const slice = this.buffer.subarray(offset + i * 40, offset + (i + 1) * 40);
      slice.set(value[i]['buffer']);
    }
  }

  get links(): MarginLink[] {
    return this.get_links();
  }

  set links(value: MarginLink[]) {
    this.set_links(value);
  }

  get_reserved2(): bigint[] {
    const offset = 399;
    const result: bigint[] = [];
    for (let i = 0; i < 4; i++) {
      result.push(this.view.getBigUint64((offset + i * 8), true));
    }
    return result;
  }

  set_reserved2(value: bigint[]): void {
    const offset = 399;
    if (value.length !== 4) {
      throw new Error('Array length must be 4');
    }
    for (let i = 0; i < 4; i++) {
      this.view.setBigUint64((offset + i * 8), value[i], true);
    }
  }

  get reserved2(): bigint[] {
    return this.get_reserved2();
  }

  set reserved2(value: bigint[]) {
    this.set_reserved2(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarginAccountPayload.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarginAccountPayload, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarginAccountPayload');
    }
    return __tnBigIntToNumber(irResult, 'MarginAccountPayload::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 431) return { ok: false, code: "tn.buffer_too_small", consumed: 431 };
    return { ok: true, consumed: 431 };
  }

  static from_array(buffer: Uint8Array): MarginAccountPayload | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarginAccountPayload(buffer);
  }

}

export class MarginAccountPayloadBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(431);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_link_cnt(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 6) throw new Error("reserved0 expects 6 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 1 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  set_account_id(value: number): this {
    this.view.setUint32(7, value, true);
    return this;
  }

  set_reserved1(value: number): this {
    this.view.setUint32(11, value, true);
    return this;
  }

  set_owner(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("owner expects 32 bytes");
    this.buffer.set(value, 15);
    return this;
  }

  set_vault(value: Uint8Array): this {
    if (value.length !== 32) throw new Error("vault expects 32 bytes");
    this.buffer.set(value, 47);
    return this;
  }

  set_links(values: MarginLink[]): this {
    if (values.length !== 8) throw new Error("links expects 8 elements");
    for (let i = 0; i < values.length; i++) {
      const slice = this.buffer.subarray(79 + i * 40, 79 + (i + 1) * 40);
      const source = values[i] as unknown as { buffer?: ArrayBufferLike; byteOffset?: number; byteLength?: number };
      const raw = source.buffer ? new Uint8Array(source.buffer, source.byteOffset ?? 0, 40) : (values[i] as unknown as Uint8Array);
      slice.set(raw);
    }
    return this;
  }

  set_reserved2(values: bigint[]): this {
    if (values.length !== 4) throw new Error("reserved2 expects 4 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 399 + i * 8;
      this.view.setBigUint64(byteOffset, values[i], true);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarginAccountPayload", MarginAccountPayload.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarginAccountPayload", MarginAccountPayload.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarginAccountPayload {
    const view = MarginAccountPayload.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarginAccountPayload");
    return view;
  }
}

__tnRegisterFootprint("MarginAccountPayload", (params) => MarginAccountPayload.__tnInvokeFootprint(params));
__tnRegisterValidate("MarginAccountPayload", (buffer, params) => MarginAccountPayload.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarginAccountPayload", (buffer) => { const result = MarginAccountPayload.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
