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

/* ----- TYPE DEFINITION FOR OracleError ----- */

const __tn_ir_OracleError = {
  typeName: "OracleError",
  root: { op: "const", value: 8n }
} as const;

export class OracleError_error_invalid_instruction_data_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_instruction_data_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_instruction_data_size_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_instruction_data_size_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_invalid_instruction_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_instruction_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_instruction_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_instruction_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_unauthorized_operation_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_unauthorized_operation_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_unauthorized_operation_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_unauthorized_operation_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_feed_already_exists_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_feed_already_exists_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_feed_already_exists_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_feed_already_exists_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_invalid_feed_account_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_feed_account_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_feed_account_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_feed_account_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_invalid_account_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_account_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_account_idx_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_account_idx_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_invalid_feed_name_length_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_feed_name_length_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_feed_name_length_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_feed_name_length_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_invalid_feed_type_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_feed_type_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_feed_type_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_feed_type_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_update_too_stale_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_update_too_stale_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_update_too_stale_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_update_too_stale_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_feed_type_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_feed_type_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_feed_type_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_feed_type_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_invalid_bool_value_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_invalid_bool_value_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError_error_invalid_bool_value_Inner.__tnCreateView requires a Uint8Array");
    return new OracleError_error_invalid_bool_value_Inner(new Uint8Array(buffer));
  }

}

export class OracleError_error_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): OracleError_error_Inner {
    return new OracleError_error_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError_error_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["code"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 1)) descriptor = { name: "invalid_instruction_data_size", tag: 1, payloadSize: 0 };
      if (__tnTagEquals(tag, 2)) descriptor = { name: "invalid_instruction", tag: 2, payloadSize: 0 };
      if (__tnTagEquals(tag, 3)) descriptor = { name: "unauthorized_operation", tag: 3, payloadSize: 0 };
      if (__tnTagEquals(tag, 4)) descriptor = { name: "feed_already_exists", tag: 4, payloadSize: 0 };
      if (__tnTagEquals(tag, 5)) descriptor = { name: "invalid_feed_account", tag: 5, payloadSize: 0 };
      if (__tnTagEquals(tag, 6)) descriptor = { name: "invalid_account_idx", tag: 6, payloadSize: 0 };
      if (__tnTagEquals(tag, 7)) descriptor = { name: "invalid_feed_name_length", tag: 7, payloadSize: 0 };
      if (__tnTagEquals(tag, 8)) descriptor = { name: "invalid_feed_type", tag: 8, payloadSize: 0 };
      if (__tnTagEquals(tag, 9)) descriptor = { name: "update_too_stale", tag: 9, payloadSize: 0 };
      if (__tnTagEquals(tag, 10)) descriptor = { name: "feed_type_mismatch", tag: 10, payloadSize: 0 };
      if (__tnTagEquals(tag, 11)) descriptor = { name: "invalid_bool_value", tag: 11, payloadSize: 0 };
    }
    return new OracleError_error_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asInvalidInstructionDataSize(): OracleError_error_invalid_instruction_data_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return OracleError_error_invalid_instruction_data_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidInstruction(): OracleError_error_invalid_instruction_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return OracleError_error_invalid_instruction_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUnauthorizedOperation(): OracleError_error_unauthorized_operation_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 3)) return null;
    return OracleError_error_unauthorized_operation_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeedAlreadyExists(): OracleError_error_feed_already_exists_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4)) return null;
    return OracleError_error_feed_already_exists_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidFeedAccount(): OracleError_error_invalid_feed_account_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 5)) return null;
    return OracleError_error_invalid_feed_account_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidAccountIdx(): OracleError_error_invalid_account_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 6)) return null;
    return OracleError_error_invalid_account_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidFeedNameLength(): OracleError_error_invalid_feed_name_length_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 7)) return null;
    return OracleError_error_invalid_feed_name_length_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidFeedType(): OracleError_error_invalid_feed_type_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 8)) return null;
    return OracleError_error_invalid_feed_type_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUpdateTooStale(): OracleError_error_update_too_stale_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 9)) return null;
    return OracleError_error_update_too_stale_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeedTypeMismatch(): OracleError_error_feed_type_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 10)) return null;
    return OracleError_error_feed_type_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidBoolValue(): OracleError_error_invalid_bool_value_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 11)) return null;
    return OracleError_error_invalid_bool_value_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class OracleError {
  private view: DataView;
  private static readonly __tnFieldOffset_error = 8;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): OracleError {
    if (!buffer || buffer.length === undefined) throw new Error("OracleError.__tnCreateView requires a Uint8Array");
    return new OracleError(new Uint8Array(buffer));
  }

  static builder(): OracleErrorBuilder {
    return new OracleErrorBuilder();
  }

  static fromBuilder(builder: OracleErrorBuilder): OracleError | null {
    const buffer = builder.build();
    return OracleError.from_array(buffer);
  }

  static readonly errorVariantDescriptors = Object.freeze([
    {
      name: "invalid_instruction_data_size",
      tag: 1,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_instruction_data_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_instruction",
      tag: 2,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_instruction",
      createPayloadBuilder: () => null,
    },
    {
      name: "unauthorized_operation",
      tag: 3,
      payloadSize: 0,
      payloadType: "OracleError::error::unauthorized_operation",
      createPayloadBuilder: () => null,
    },
    {
      name: "feed_already_exists",
      tag: 4,
      payloadSize: 0,
      payloadType: "OracleError::error::feed_already_exists",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_feed_account",
      tag: 5,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_feed_account",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_account_idx",
      tag: 6,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_account_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_feed_name_length",
      tag: 7,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_feed_name_length",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_feed_type",
      tag: 8,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_feed_type",
      createPayloadBuilder: () => null,
    },
    {
      name: "update_too_stale",
      tag: 9,
      payloadSize: 0,
      payloadType: "OracleError::error::update_too_stale",
      createPayloadBuilder: () => null,
    },
    {
      name: "feed_type_mismatch",
      tag: 10,
      payloadSize: 0,
      payloadType: "OracleError::error::feed_type_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_bool_value",
      tag: 11,
      payloadSize: 0,
      payloadType: "OracleError::error::invalid_bool_value",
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

  errorVariant(): typeof OracleError.errorVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_code();
    return OracleError.errorVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  error(): OracleError_error_Inner {
    const descriptor = this.errorVariant();
    if (!descriptor) throw new Error("OracleError: unknown error variant");
    const offset = OracleError.__tnFieldOffset_error;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("OracleError: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return OracleError_error_Inner.__tnCreate(slice, descriptor, undefined);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OracleError.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OracleError, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OracleError');
    }
    return __tnBigIntToNumber(irResult, 'OracleError::footprint');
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
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array): OracleError | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new OracleError(buffer);
  }

}

export class OracleErrorBuilder {
  private tag: bigint | null = null;
  private payload: Uint8Array | null = null;

  constructor() {}

  select_invalid_instruction_data_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_instruction_data_size expects 0 bytes");
    this.tag = 1n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_instruction(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_instruction expects 0 bytes");
    this.tag = 2n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_unauthorized_operation(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_unauthorized_operation expects 0 bytes");
    this.tag = 3n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_feed_already_exists(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_feed_already_exists expects 0 bytes");
    this.tag = 4n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_feed_account(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_feed_account expects 0 bytes");
    this.tag = 5n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_account_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_account_idx expects 0 bytes");
    this.tag = 6n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_feed_name_length(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_feed_name_length expects 0 bytes");
    this.tag = 7n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_feed_type(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_feed_type expects 0 bytes");
    this.tag = 8n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_update_too_stale(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_update_too_stale expects 0 bytes");
    this.tag = 9n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_feed_type_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_feed_type_mismatch expects 0 bytes");
    this.tag = 10n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_bool_value(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_bool_value expects 0 bytes");
    this.tag = 11n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  build(): Uint8Array {
    if (this.tag === null || !this.payload) throw new Error("OracleError builder missing variant");
    const buffer = new Uint8Array(8 + this.payload.length);
    new DataView(buffer.buffer).setBigUint64(0, this.tag, true);
    buffer.set(this.payload, 8);
    __tnBuilderValidateOrThrow("OracleError", OracleError.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const bytes = this.build();
    if (target.length - offset < bytes.length) throw new Error("target buffer too small");
    target.set(bytes, offset);
    return target;
  }

  finish(): OracleError {
    const view = OracleError.from_array(this.build());
    if (!view) throw new Error("failed to build OracleError");
    return view;
  }
}

__tnRegisterFootprint("OracleError", (params) => OracleError.__tnInvokeFootprint(params));
__tnRegisterValidate("OracleError", (buffer, params) => OracleError.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OracleError", (buffer) => { const result = OracleError.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
