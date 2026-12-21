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

/* ----- TYPE DEFINITION FOR Bool ----- */

const __tn_ir_Bool = {
  typeName: "Bool",
  root: { op: "const", value: 1n }
} as const;

export class Bool {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): Bool {
    if (!buffer || buffer.length === undefined) throw new Error("Bool.__tnCreateView requires a Uint8Array");
    return new Bool(new Uint8Array(buffer));
  }

  static builder(): BoolBuilder {
    return new BoolBuilder();
  }

  static fromBuilder(builder: BoolBuilder): Bool | null {
    const buffer = builder.build();
    return Bool.from_array(buffer);
  }

  get_value(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_value(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get value(): number {
    return this.get_value();
  }

  set value(value: number) {
    this.set_value(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_Bool.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_Bool, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for Bool');
    }
    return __tnBigIntToNumber(irResult, 'Bool::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 1) return { ok: false, code: "tn.buffer_too_small", consumed: 1 };
    return { ok: true, consumed: 1 };
  }

  static new(value: number): Bool {
    const buffer = new Uint8Array(1);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint8(0, value); /* value */

    return new Bool(buffer);
  }

  static from_array(buffer: Uint8Array): Bool | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new Bool(buffer);
  }

}

export class BoolBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(1);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_value(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("Bool", Bool.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("Bool", Bool.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): Bool {
    const view = Bool.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build Bool");
    return view;
  }
}

__tnRegisterFootprint("Bool", (params) => Bool.__tnInvokeFootprint(params));
__tnRegisterValidate("Bool", (buffer, params) => Bool.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Bool", (buffer) => { const result = Bool.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
