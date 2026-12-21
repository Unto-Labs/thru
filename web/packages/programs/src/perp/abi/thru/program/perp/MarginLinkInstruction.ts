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

/* ----- TYPE DEFINITION FOR MarginLinkInstruction ----- */

const __tn_ir_MarginLinkInstruction = {
  typeName: "MarginLinkInstruction",
  root: { op: "const", value: 7n }
} as const;

export class MarginLinkInstruction {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): MarginLinkInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarginLinkInstruction.__tnCreateView requires a Uint8Array");
    return new MarginLinkInstruction(new Uint8Array(buffer));
  }

  static builder(): MarginLinkInstructionBuilder {
    return new MarginLinkInstructionBuilder();
  }

  static fromBuilder(builder: MarginLinkInstructionBuilder): MarginLinkInstruction | null {
    const buffer = builder.build();
    return MarginLinkInstruction.from_array(buffer);
  }

  get_margin_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_margin_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get margin_record_idx(): number {
    return this.get_margin_record_idx();
  }

  set margin_record_idx(value: number) {
    this.set_margin_record_idx(value);
  }

  get_market_record_idx(): number {
    const offset = 1;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 1;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
  }

  get_reserved0(): number[] {
    const offset = 2;
    const result: number[] = [];
    for (let i = 0; i < 5; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved0(value: number[]): void {
    const offset = 2;
    if (value.length !== 5) {
      throw new Error('Array length must be 5');
    }
    for (let i = 0; i < 5; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved0(): number[] {
    return this.get_reserved0();
  }

  set reserved0(value: number[]) {
    this.set_reserved0(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarginLinkInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarginLinkInstruction, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarginLinkInstruction');
    }
    return __tnBigIntToNumber(irResult, 'MarginLinkInstruction::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 7) return { ok: false, code: "tn.buffer_too_small", consumed: 7 };
    return { ok: true, consumed: 7 };
  }

  static from_array(buffer: Uint8Array): MarginLinkInstruction | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new MarginLinkInstruction(buffer);
  }

}

export class MarginLinkInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(7);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_margin_record_idx(value: number): this {
    this.view.setUint8(0, value);
    return this;
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(1, value);
    return this;
  }

  set_reserved0(values: number[]): this {
    if (values.length !== 5) throw new Error("reserved0 expects 5 elements");
    for (let i = 0; i < values.length; i++) {
      const byteOffset = 2 + i * 1;
      this.view.setUint8(byteOffset, values[i]);
    }
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("MarginLinkInstruction", MarginLinkInstruction.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("MarginLinkInstruction", MarginLinkInstruction.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): MarginLinkInstruction {
    const view = MarginLinkInstruction.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build MarginLinkInstruction");
    return view;
  }
}

__tnRegisterFootprint("MarginLinkInstruction", (params) => MarginLinkInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarginLinkInstruction", (buffer, params) => MarginLinkInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarginLinkInstruction", (buffer) => { const result = MarginLinkInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
