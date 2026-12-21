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
  Authority,
} from "./Authority";

/* ----- TYPE DEFINITION FOR AuthorityRecord ----- */

const __tn_ir_AuthorityRecord = {
  typeName: "AuthorityRecord",
  root: { op: "const", value: 73n }
} as const;

export class AuthorityRecord {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): AuthorityRecord {
    if (!buffer || buffer.length === undefined) throw new Error("AuthorityRecord.__tnCreateView requires a Uint8Array");
    return new AuthorityRecord(new Uint8Array(buffer));
  }

  static builder(): AuthorityRecordBuilder {
    return new AuthorityRecordBuilder();
  }

  static fromBuilder(builder: AuthorityRecordBuilder): AuthorityRecord | null {
    const buffer = builder.build();
    return AuthorityRecord.from_array(buffer);
  }

  get_authority(): Authority {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 65);
    return Authority.from_array(slice)!;
  }

  set_authority(value: Authority): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get authority(): Authority {
    return this.get_authority();
  }

  set authority(value: Authority) {
    this.set_authority(value);
  }

  get_expires_at_block_time_seconds(): bigint {
    const offset = 65;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_expires_at_block_time_seconds(value: bigint): void {
    const offset = 65;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get expires_at_block_time_seconds(): bigint {
    return this.get_expires_at_block_time_seconds();
  }

  set expires_at_block_time_seconds(value: bigint) {
    this.set_expires_at_block_time_seconds(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_AuthorityRecord.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_AuthorityRecord, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for AuthorityRecord');
    }
    return __tnBigIntToNumber(irResult, 'AuthorityRecord::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 73) return { ok: false, code: "tn.buffer_too_small", consumed: 73 };
    return { ok: true, consumed: 73 };
  }

  static from_array(buffer: Uint8Array): AuthorityRecord | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new AuthorityRecord(buffer);
  }

}

export class AuthorityRecordBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(73);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_authority(value: Uint8Array): this {
    if (value.length !== 65) throw new Error("authority expects 65 bytes");
    this.buffer.set(value, 0);
    return this;
  }

  set_expires_at_block_time_seconds(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(65, cast, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("AuthorityRecord", AuthorityRecord.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("AuthorityRecord", AuthorityRecord.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): AuthorityRecord {
    const view = AuthorityRecord.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build AuthorityRecord");
    return view;
  }
}

__tnRegisterFootprint("AuthorityRecord", (params) => AuthorityRecord.__tnInvokeFootprint(params));
__tnRegisterValidate("AuthorityRecord", (buffer, params) => AuthorityRecord.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("AuthorityRecord", (buffer) => { const result = AuthorityRecord.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
