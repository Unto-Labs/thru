/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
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
  __tnTagEquals,
  __tnToBigInt,
  __tnU64,
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR UploaderError ----- */

const __tn_ir_UploaderError = {
  typeName: "UploaderError",
  root: { op: "const", value: 8n }
} as const;

export class UploaderError_error_not_authorized_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_not_authorized_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_not_authorized_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_not_authorized_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_invalid_args_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_invalid_args_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_invalid_args_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_invalid_args_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_meta_account_missing_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_meta_account_missing_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_meta_account_missing_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_meta_account_missing_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_buffer_account_missing_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_buffer_account_missing_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_buffer_account_missing_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_buffer_account_missing_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_account_not_open_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_account_not_open_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_account_not_open_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_account_not_open_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_hash_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_hash_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_hash_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_hash_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_write_overflow_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_write_overflow_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_write_overflow_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_write_overflow_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_write_out_of_bounds_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_write_out_of_bounds_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_write_out_of_bounds_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_write_out_of_bounds_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_invalid_account_index_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_invalid_account_index_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_invalid_account_index_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_invalid_account_index_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_invalid_meta_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_invalid_meta_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_invalid_meta_size_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_invalid_meta_size_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_account_relationship_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_account_relationship_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_account_relationship_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_account_relationship_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_invalid_instruction_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_invalid_instruction_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError_error_invalid_instruction_Inner.__tnCreateView requires a Uint8Array");
    return new UploaderError_error_invalid_instruction_Inner(new Uint8Array(buffer));
  }

}

export class UploaderError_error_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): UploaderError_error_Inner {
    return new UploaderError_error_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError_error_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["code"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "not_authorized", tag: 1, payloadSize: 0 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "invalid_args", tag: 2, payloadSize: 0 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "meta_account_missing", tag: 3, payloadSize: 0 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "buffer_account_missing", tag: 4, payloadSize: 0 };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "account_not_open", tag: 5, payloadSize: 0 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "hash_mismatch", tag: 6, payloadSize: 0 };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "write_overflow", tag: 7, payloadSize: 0 };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "write_out_of_bounds", tag: 8, payloadSize: 0 };
      if (__tnTagEquals(tag, 9)) descriptor = { name: "invalid_account_index", tag: 9, payloadSize: 0 };
      if (__tnTagEquals(tag, 10)) descriptor = { name: "invalid_meta_size", tag: 10, payloadSize: 0 };
      if (__tnTagEquals(tag, 11)) descriptor = { name: "account_relationship", tag: 11, payloadSize: 0 };
      if (__tnTagEquals(tag, 12)) descriptor = { name: "invalid_instruction", tag: 12, payloadSize: 0 };
    }
    return new UploaderError_error_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asNotAuthorized(): UploaderError_error_not_authorized_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return UploaderError_error_not_authorized_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidArgs(): UploaderError_error_invalid_args_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return UploaderError_error_invalid_args_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMetaAccountMissing(): UploaderError_error_meta_account_missing_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return UploaderError_error_meta_account_missing_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asBufferAccountMissing(): UploaderError_error_buffer_account_missing_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return UploaderError_error_buffer_account_missing_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAccountNotOpen(): UploaderError_error_account_not_open_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return UploaderError_error_account_not_open_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asHashMismatch(): UploaderError_error_hash_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return UploaderError_error_hash_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asWriteOverflow(): UploaderError_error_write_overflow_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return UploaderError_error_write_overflow_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asWriteOutOfBounds(): UploaderError_error_write_out_of_bounds_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return UploaderError_error_write_out_of_bounds_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidAccountIndex(): UploaderError_error_invalid_account_index_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 9)) return null;
    return UploaderError_error_invalid_account_index_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidMetaSize(): UploaderError_error_invalid_meta_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 10)) return null;
    return UploaderError_error_invalid_meta_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAccountRelationship(): UploaderError_error_account_relationship_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 11)) return null;
    return UploaderError_error_account_relationship_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidInstruction(): UploaderError_error_invalid_instruction_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 12)) return null;
    return UploaderError_error_invalid_instruction_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class UploaderError {
  private view: DataView;
  private static readonly __tnFieldOffset_error = 8;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UploaderError {
    if (!buffer || buffer.length === undefined) throw new Error("UploaderError.__tnCreateView requires a Uint8Array");
    return new UploaderError(new Uint8Array(buffer));
  }

  static builder(): UploaderErrorBuilder {
    return new UploaderErrorBuilder();
  }

  static fromBuilder(builder: UploaderErrorBuilder): UploaderError | null {
    const buffer = builder.build();
    return UploaderError.from_array(buffer);
  }

  static readonly errorVariantDescriptors = Object.freeze([
    {
      name: "not_authorized",
      tag: 1,
      payloadSize: 0,
      payloadType: "UploaderError::error::not_authorized",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_args",
      tag: 2,
      payloadSize: 0,
      payloadType: "UploaderError::error::invalid_args",
      createPayloadBuilder: () => null,
    },
    {
      name: "meta_account_missing",
      tag: 3,
      payloadSize: 0,
      payloadType: "UploaderError::error::meta_account_missing",
      createPayloadBuilder: () => null,
    },
    {
      name: "buffer_account_missing",
      tag: 4,
      payloadSize: 0,
      payloadType: "UploaderError::error::buffer_account_missing",
      createPayloadBuilder: () => null,
    },
    {
      name: "account_not_open",
      tag: 5,
      payloadSize: 0,
      payloadType: "UploaderError::error::account_not_open",
      createPayloadBuilder: () => null,
    },
    {
      name: "hash_mismatch",
      tag: 6,
      payloadSize: 0,
      payloadType: "UploaderError::error::hash_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "write_overflow",
      tag: 7,
      payloadSize: 0,
      payloadType: "UploaderError::error::write_overflow",
      createPayloadBuilder: () => null,
    },
    {
      name: "write_out_of_bounds",
      tag: 8,
      payloadSize: 0,
      payloadType: "UploaderError::error::write_out_of_bounds",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_account_index",
      tag: 9,
      payloadSize: 0,
      payloadType: "UploaderError::error::invalid_account_index",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_meta_size",
      tag: 10,
      payloadSize: 0,
      payloadType: "UploaderError::error::invalid_meta_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "account_relationship",
      tag: 11,
      payloadSize: 0,
      payloadType: "UploaderError::error::account_relationship",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_instruction",
      tag: 12,
      payloadSize: 0,
      payloadType: "UploaderError::error::invalid_instruction",
      createPayloadBuilder: () => null,
    },
  ] as const);

  get_code(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_code(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get code(): bigint {
    return this.get_code();
  }

  set code(value: bigint) {
    this.set_code(value);
  }

  errorVariant(): typeof UploaderError.errorVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_code();
    return UploaderError.errorVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  error(): UploaderError_error_Inner {
    const descriptor = this.errorVariant();
    if (!descriptor) throw new Error("UploaderError: unknown error variant");
    const offset = UploaderError.__tnFieldOffset_error;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("UploaderError: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return UploaderError_error_Inner.__tnCreate(slice, descriptor, undefined);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_UploaderError.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_UploaderError, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for UploaderError');
    }
    return __tnBigIntToNumber(irResult, 'UploaderError::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 8) return { ok: false, code: "tn.buffer_too_small", consumed: 8 };
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed: 8 };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 8 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 1n: t3 = 0; break;
  case 2n: t3 = 0; break;
  case 3n: t3 = 0; break;
  case 4n: t3 = 0; break;
  case 5n: t3 = 0; break;
  case 6n: t3 = 0; break;
  case 7n: t3 = 0; break;
  case 8n: t3 = 0; break;
  case 9n: t3 = 0; break;
  case 10n: t3 = 0; break;
  case 11n: t3 = 0; break;
  case 12n: t3 = 0; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array): UploaderError | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new UploaderError(buffer);
  }

}

export class UploaderErrorBuilder {
  private tag: bigint | null = null;
  private payload: Uint8Array | null = null;

  constructor() {}

  select_not_authorized(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_not_authorized expects 0 bytes");
    this.tag = 1n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_args(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_args expects 0 bytes");
    this.tag = 2n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_meta_account_missing(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_meta_account_missing expects 0 bytes");
    this.tag = 3n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_buffer_account_missing(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_buffer_account_missing expects 0 bytes");
    this.tag = 4n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_account_not_open(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_account_not_open expects 0 bytes");
    this.tag = 5n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_hash_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_hash_mismatch expects 0 bytes");
    this.tag = 6n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_write_overflow(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_write_overflow expects 0 bytes");
    this.tag = 7n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_write_out_of_bounds(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_write_out_of_bounds expects 0 bytes");
    this.tag = 8n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_account_index(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_account_index expects 0 bytes");
    this.tag = 9n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_meta_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_meta_size expects 0 bytes");
    this.tag = 10n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_account_relationship(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_account_relationship expects 0 bytes");
    this.tag = 11n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_instruction(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_instruction expects 0 bytes");
    this.tag = 12n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  build(): Uint8Array {
    if (this.tag === null || !this.payload) throw new Error("UploaderError builder missing variant");
    const buffer = new Uint8Array(8 + this.payload.length);
    new DataView(buffer.buffer).setBigUint64(0, this.tag, true);
    buffer.set(this.payload, 8);
    __tnBuilderValidateOrThrow("UploaderError", UploaderError.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const bytes = this.build();
    if (target.length - offset < bytes.length) throw new Error("target buffer too small");
    target.set(bytes, offset);
    return target;
  }

  finish(): UploaderError {
    const view = UploaderError.from_array(this.build());
    if (!view) throw new Error("failed to build UploaderError");
    return view;
  }
}

__tnRegisterFootprint("UploaderError", (params) => UploaderError.__tnInvokeFootprint(params));
__tnRegisterValidate("UploaderError", (buffer, params) => UploaderError.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("UploaderError", (buffer) => { const result = UploaderError.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
