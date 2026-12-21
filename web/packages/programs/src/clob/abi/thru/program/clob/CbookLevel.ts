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

/* ----- TYPE DEFINITION FOR CbookLevel ----- */

const __tn_ir_CbookLevel = {
  typeName: "CbookLevel",
  root: { op: "const", value: 8n }
} as const;

export class CbookLevel {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): CbookLevel {
    if (!buffer || buffer.length === undefined) throw new Error("CbookLevel.__tnCreateView requires a Uint8Array");
    return new CbookLevel(new Uint8Array(buffer));
  }

  static builder(): CbookLevelBuilder {
    return new CbookLevelBuilder();
  }

  static fromBuilder(builder: CbookLevelBuilder): CbookLevel | null {
    const buffer = builder.build();
    return CbookLevel.from_array(buffer);
  }

  get_head_entry_idx(): number {
    const offset = 0;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_head_entry_idx(value: number): void {
    const offset = 0;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get head_entry_idx(): number {
    return this.get_head_entry_idx();
  }

  set head_entry_idx(value: number) {
    this.set_head_entry_idx(value);
  }

  get_tail_entry_idx(): number {
    const offset = 4;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_tail_entry_idx(value: number): void {
    const offset = 4;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get tail_entry_idx(): number {
    return this.get_tail_entry_idx();
  }

  set tail_entry_idx(value: number) {
    this.set_tail_entry_idx(value);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_CbookLevel.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_CbookLevel, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for CbookLevel');
    }
    return __tnBigIntToNumber(irResult, 'CbookLevel::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 8) return { ok: false, code: "tn.buffer_too_small", consumed: 8 };
    return { ok: true, consumed: 8 };
  }

  static new(head_entry_idx: number, tail_entry_idx: number): CbookLevel {
    const buffer = new Uint8Array(8);
    const view = new DataView(buffer.buffer);

    let offset = 0;
    view.setUint32(0, head_entry_idx, true); /* head_entry_idx (little-endian) */
    view.setUint32(4, tail_entry_idx, true); /* tail_entry_idx (little-endian) */

    return new CbookLevel(buffer);
  }

  static from_array(buffer: Uint8Array): CbookLevel | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new CbookLevel(buffer);
  }

}

export class CbookLevelBuilder {
  private buffer: Uint8Array;
  private view: DataView;

  constructor() {
    this.buffer = new Uint8Array(8);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  set_head_entry_idx(value: number): this {
    this.view.setUint32(0, value, true);
    return this;
  }

  set_tail_entry_idx(value: number): this {
    this.view.setUint32(4, value, true);
    return this;
  }

  build(): Uint8Array {
    const buffer = this.buffer.slice();
    __tnBuilderValidateOrThrow("CbookLevel", CbookLevel.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    if (target.length - offset < this.buffer.length) throw new Error("target buffer too small");
    __tnBuilderValidateOrThrow("CbookLevel", CbookLevel.validate(this.buffer));
    target.set(this.buffer, offset);
    return target;
  }

  finish(): CbookLevel {
    const view = CbookLevel.from_array(this.buffer.slice());
    if (!view) throw new Error("failed to build CbookLevel");
    return view;
  }
}

__tnRegisterFootprint("CbookLevel", (params) => CbookLevel.__tnInvokeFootprint(params));
__tnRegisterValidate("CbookLevel", (buffer, params) => CbookLevel.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("CbookLevel", (buffer) => { const result = CbookLevel.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
