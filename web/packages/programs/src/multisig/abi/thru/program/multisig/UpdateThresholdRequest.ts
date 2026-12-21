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

/* ----- TYPE DEFINITION FOR UpdateThresholdRequest ----- */

const __tn_ir_UpdateThresholdRequest = {
  typeName: "UpdateThresholdRequest",
  root: { op: "const", value: 4n }
} as const;

export class UpdateThresholdRequest {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): UpdateThresholdRequest {
    if (!buffer || buffer.length === undefined) throw new Error("UpdateThresholdRequest.__tnCreateView requires a Uint8Array");
    return new UpdateThresholdRequest(new Uint8Array(buffer));
  }

  static builder(): UpdateThresholdRequestBuilder {
    return new UpdateThresholdRequestBuilder();
  }

  static fromBuilder(builder: UpdateThresholdRequestBuilder): UpdateThresholdRequest | null {
    const buffer = builder.build();
    return UpdateThresholdRequest.from_array(buffer);
  }

  get_new_threshold_m(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_new_threshold_m(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get new_threshold_m(): number {
    return this.get_new_threshold_m();
  }

  set new_threshold_m(value: number) {
    this.set_new_threshold_m(value);
  }

  get_reserved0(): number {
    const offset = 2;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_reserved0(value: number): void {
    const offset = 2;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get reserved0(): number {
    return this.get_reserved0();
  }

  set reserved0(value: number) {
    this.set_reserved0(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_UpdateThresholdRequest.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_UpdateThresholdRequest, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for UpdateThresholdRequest');
    }
    return __tnBigIntToNumber(irResult, 'UpdateThresholdRequest::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 4) return { ok: false, code: "tn.buffer_too_small", consumed: 4 };
    return { ok: true, consumed: 4 };
  }

  static new(new_threshold_m: number, reserved0: number): UpdateThresholdRequest {
    const buffer = new Uint8Array(4);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint16(0, new_threshold_m, true); /* new_threshold_m (little-endian) */
    view.setUint16(2, reserved0, true); /* reserved0 (little-endian) */

    return new UpdateThresholdRequest(buffer);
  }

  static from_array(buffer: Uint8Array): UpdateThresholdRequest | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new UpdateThresholdRequest(buffer);
  }

}

export class UpdateThresholdRequestBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(4);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_new_threshold_m(value: number): this {
    this.view.setUint16(0, value, true);
    return this;
  }

  set_reserved0(value: number): this {
    this.view.setUint16(2, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("UpdateThresholdRequest", UpdateThresholdRequest.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("UpdateThresholdRequest", UpdateThresholdRequest.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): UpdateThresholdRequest {
    const view = UpdateThresholdRequest.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build UpdateThresholdRequest");
    return view;
  }
}

__tnRegisterFootprint("UpdateThresholdRequest", (params) => UpdateThresholdRequest.__tnInvokeFootprint(params));
__tnRegisterValidate("UpdateThresholdRequest", (buffer, params) => UpdateThresholdRequest.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("UpdateThresholdRequest", (buffer) => { const result = UpdateThresholdRequest.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
