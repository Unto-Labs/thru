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

/* ----- TYPE DEFINITION FOR DeleteMultisigRequest ----- */

const __tn_ir_DeleteMultisigRequest = {
  typeName: "DeleteMultisigRequest",
  root: { op: "const", value: 0n }
} as const;

export class DeleteMultisigRequest {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): DeleteMultisigRequest {
    if (!buffer || buffer.length === undefined) throw new Error("DeleteMultisigRequest.__tnCreateView requires a Uint8Array");
    return new DeleteMultisigRequest(new Uint8Array(buffer));
  }

  static builder(): DeleteMultisigRequestBuilder {
    return new DeleteMultisigRequestBuilder();
  }

  static fromBuilder(builder: DeleteMultisigRequestBuilder): DeleteMultisigRequest | null {
    const buffer = builder.build();
    return DeleteMultisigRequest.from_array(buffer);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_DeleteMultisigRequest.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_DeleteMultisigRequest, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for DeleteMultisigRequest');
    }
    return __tnBigIntToNumber(irResult, 'DeleteMultisigRequest::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 0) return { ok: false, code: "tn.buffer_too_small", consumed: 0 };
    return { ok: true, consumed: 0 };
  }

  static new(): DeleteMultisigRequest {
    const buffer = new Uint8Array(0);
    const view = new DataView(buffer.buffer);

    let offset = 0;

    return new DeleteMultisigRequest(buffer);
  }

  static from_array(buffer: Uint8Array): DeleteMultisigRequest | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new DeleteMultisigRequest(buffer);
  }

}

export class DeleteMultisigRequestBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(0);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("DeleteMultisigRequest", DeleteMultisigRequest.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("DeleteMultisigRequest", DeleteMultisigRequest.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): DeleteMultisigRequest {
    const view = DeleteMultisigRequest.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build DeleteMultisigRequest");
    return view;
  }
}

__tnRegisterFootprint("DeleteMultisigRequest", (params) => DeleteMultisigRequest.__tnInvokeFootprint(params));
__tnRegisterValidate("DeleteMultisigRequest", (buffer, params) => DeleteMultisigRequest.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("DeleteMultisigRequest", (buffer) => { const result = DeleteMultisigRequest.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
