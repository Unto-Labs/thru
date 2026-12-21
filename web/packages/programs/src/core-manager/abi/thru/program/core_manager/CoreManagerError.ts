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

/* ----- TYPE DEFINITION FOR CoreManagerError ----- */

const __tn_ir_CoreManagerError = {
  typeName: "CoreManagerError",
  root: { op: "const", value: 8n }
} as const;

export class CoreManagerError_error_instruction_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_instruction_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_instruction_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_instruction_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_binding_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_binding_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_binding_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_binding_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_config_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_config_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_config_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_config_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_admin_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_admin_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_admin_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_admin_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_authorization_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_authorization_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_authorization_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_authorization_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_account_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_account_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_account_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_account_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_state_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_state_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_state_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_state_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_protected_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_protected_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_protected_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_protected_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_image_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_image_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_image_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_image_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_proof_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_proof_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_proof_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_proof_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_namespace_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_namespace_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError_error_namespace_Inner.__tnCreateView requires a Uint8Array");
    return new CoreManagerError_error_namespace_Inner(new Uint8Array(buffer));
  }

}

export class CoreManagerError_error_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): CoreManagerError_error_Inner {
    return new CoreManagerError_error_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError_error_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["code"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 4097)) descriptor = { name: "instruction", tag: 4097, payloadSize: 0 };
      if (__tnTagEquals(tag, 4098)) descriptor = { name: "binding", tag: 4098, payloadSize: 0 };
      if (__tnTagEquals(tag, 4099)) descriptor = { name: "config", tag: 4099, payloadSize: 0 };
      if (__tnTagEquals(tag, 4100)) descriptor = { name: "admin", tag: 4100, payloadSize: 0 };
      if (__tnTagEquals(tag, 4101)) descriptor = { name: "authorization", tag: 4101, payloadSize: 0 };
      if (__tnTagEquals(tag, 4102)) descriptor = { name: "account", tag: 4102, payloadSize: 0 };
      if (__tnTagEquals(tag, 4103)) descriptor = { name: "state", tag: 4103, payloadSize: 0 };
      if (__tnTagEquals(tag, 4104)) descriptor = { name: "protected", tag: 4104, payloadSize: 0 };
      if (__tnTagEquals(tag, 4105)) descriptor = { name: "image", tag: 4105, payloadSize: 0 };
      if (__tnTagEquals(tag, 4106)) descriptor = { name: "proof", tag: 4106, payloadSize: 0 };
      if (__tnTagEquals(tag, 4107)) descriptor = { name: "namespace", tag: 4107, payloadSize: 0 };
    }
    return new CoreManagerError_error_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asInstruction(): CoreManagerError_error_instruction_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4097)) return null;
    return CoreManagerError_error_instruction_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asBinding(): CoreManagerError_error_binding_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4098)) return null;
    return CoreManagerError_error_binding_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfig(): CoreManagerError_error_config_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4099)) return null;
    return CoreManagerError_error_config_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAdmin(): CoreManagerError_error_admin_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4100)) return null;
    return CoreManagerError_error_admin_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAuthorization(): CoreManagerError_error_authorization_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4101)) return null;
    return CoreManagerError_error_authorization_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAccount(): CoreManagerError_error_account_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4102)) return null;
    return CoreManagerError_error_account_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asState(): CoreManagerError_error_state_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4103)) return null;
    return CoreManagerError_error_state_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asProtected(): CoreManagerError_error_protected_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4104)) return null;
    return CoreManagerError_error_protected_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asImage(): CoreManagerError_error_image_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4105)) return null;
    return CoreManagerError_error_image_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asProof(): CoreManagerError_error_proof_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4106)) return null;
    return CoreManagerError_error_proof_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asNamespace(): CoreManagerError_error_namespace_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 4107)) return null;
    return CoreManagerError_error_namespace_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class CoreManagerError {
  private view: DataView;
  private static readonly __tnFieldOffset_error = 8;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CoreManagerError {
    if (!buffer || buffer.length === undefined) throw new Error("CoreManagerError.__tnCreateView requires a Uint8Array");
    return new CoreManagerError(new Uint8Array(buffer));
  }

  static builder(): CoreManagerErrorBuilder {
    return new CoreManagerErrorBuilder();
  }

  static fromBuilder(builder: CoreManagerErrorBuilder): CoreManagerError | null {
    const buffer = builder.build();
    return CoreManagerError.from_array(buffer);
  }

  static readonly errorVariantDescriptors = Object.freeze([
    {
      name: "instruction",
      tag: 4097,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::instruction",
      createPayloadBuilder: () => null,
    },
    {
      name: "binding",
      tag: 4098,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::binding",
      createPayloadBuilder: () => null,
    },
    {
      name: "config",
      tag: 4099,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::config",
      createPayloadBuilder: () => null,
    },
    {
      name: "admin",
      tag: 4100,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::admin",
      createPayloadBuilder: () => null,
    },
    {
      name: "authorization",
      tag: 4101,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::authorization",
      createPayloadBuilder: () => null,
    },
    {
      name: "account",
      tag: 4102,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::account",
      createPayloadBuilder: () => null,
    },
    {
      name: "state",
      tag: 4103,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::state",
      createPayloadBuilder: () => null,
    },
    {
      name: "protected",
      tag: 4104,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::protected",
      createPayloadBuilder: () => null,
    },
    {
      name: "image",
      tag: 4105,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::image",
      createPayloadBuilder: () => null,
    },
    {
      name: "proof",
      tag: 4106,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::proof",
      createPayloadBuilder: () => null,
    },
    {
      name: "namespace",
      tag: 4107,
      payloadSize: 0,
      payloadType: "CoreManagerError::error::namespace",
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

  errorVariant(): typeof CoreManagerError.errorVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_code();
    return CoreManagerError.errorVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  error(): CoreManagerError_error_Inner {
    const descriptor = this.errorVariant();
    if (!descriptor) throw new Error("CoreManagerError: unknown error variant");
    const offset = CoreManagerError.__tnFieldOffset_error;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("CoreManagerError: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return CoreManagerError_error_Inner.__tnCreate(slice, descriptor, undefined);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CoreManagerError.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CoreManagerError, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CoreManagerError');
    }
    return __tnBigIntToNumber(irResult, 'CoreManagerError::footprint');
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
  case 4097n: t3 = 0; break;
  case 4098n: t3 = 0; break;
  case 4099n: t3 = 0; break;
  case 4100n: t3 = 0; break;
  case 4101n: t3 = 0; break;
  case 4102n: t3 = 0; break;
  case 4103n: t3 = 0; break;
  case 4104n: t3 = 0; break;
  case 4105n: t3 = 0; break;
  case 4106n: t3 = 0; break;
  case 4107n: t3 = 0; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array): CoreManagerError | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CoreManagerError(buffer);
  }

}

export class CoreManagerErrorBuilder {
  private tag: bigint | null = null;
  private payload: Uint8Array | null = null;

  constructor() {}

  select_instruction(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_instruction expects 0 bytes");
    this.tag = 4097n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_binding(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_binding expects 0 bytes");
    this.tag = 4098n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config expects 0 bytes");
    this.tag = 4099n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_admin(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_admin expects 0 bytes");
    this.tag = 4100n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_authorization(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_authorization expects 0 bytes");
    this.tag = 4101n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_account(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_account expects 0 bytes");
    this.tag = 4102n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_state(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_state expects 0 bytes");
    this.tag = 4103n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_protected(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_protected expects 0 bytes");
    this.tag = 4104n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_image(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_image expects 0 bytes");
    this.tag = 4105n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_proof(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_proof expects 0 bytes");
    this.tag = 4106n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_namespace(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_namespace expects 0 bytes");
    this.tag = 4107n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  build(): Uint8Array {
    if (this.tag === null || !this.payload) throw new Error("CoreManagerError builder missing variant");
    const buffer = new Uint8Array(8 + this.payload.length);
    new DataView(buffer.buffer).setBigUint64(0, this.tag, true);
    buffer.set(this.payload, 8);
    __tnBuilderValidateOrThrow("CoreManagerError", CoreManagerError.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const bytes = this.build();
    if (target.length - offset < bytes.length) throw new Error("target buffer too small");
    target.set(bytes, offset);
    return target;
  }

  finish(): CoreManagerError {
    const view = CoreManagerError.from_array(this.build());
    if (!view) throw new Error("failed to build CoreManagerError");
    return view;
  }
}

__tnRegisterFootprint("CoreManagerError", (params) => CoreManagerError.__tnInvokeFootprint(params));
__tnRegisterValidate("CoreManagerError", (buffer, params) => CoreManagerError.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CoreManagerError", (buffer) => { const result = CoreManagerError.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
