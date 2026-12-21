/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnToBigInt,
  __tnU64,
  __tnU64Op,
  __tnValidateIrTree,
} from "./types.runtime";
import {
  OrderArenaHeader,
} from "./OrderArenaHeader";
import {
  OrderEntry,
} from "./OrderEntry";

/* ----- TYPE DEFINITION FOR OrderArenaAccount ----- */

const __tn_ir_OrderArenaAccount = {
  typeName: "OrderArenaAccount",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 7n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 64n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "div", left: { op: "sub", left: { op: "field", param: "__buffer_size" }, right: { op: "const", value: 71n } }, right: { op: "const", value: 64n } }, right: { op: "const", value: 64n } } } } }
} as const;

export class OrderArenaAccount {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: OrderArenaAccount.Params;

  private constructor(private buffer: Uint8Array, params?: OrderArenaAccount.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = OrderArenaAccount.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("OrderArenaAccount: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: OrderArenaAccount.Params, fieldContext?: Record<string, number | bigint> }): OrderArenaAccount {
    if (!buffer || buffer.length === undefined) throw new Error("OrderArenaAccount.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = OrderArenaAccount.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("OrderArenaAccount.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new OrderArenaAccount(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): OrderArenaAccount.Params {
    return this.__tnParams;
  }

  withFieldContext(context: Record<string, number | bigint>): this {
    this.__tnFieldContext = context;
    return this;
  }

  private __tnResolveFieldRefRaw(path: string): number | bigint {
    const getterName = `get_${path.replace(/[.]/g, '_')}`;
    const getter = (this as any)[getterName];
    if (typeof getter === "function") {
      const value = getter.call(this);
      return value;
    }
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) {
      const contextValue = this.__tnFieldContext[path];
      return contextValue;
    }
    throw new Error("OrderArenaAccount: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "OrderArenaAccount::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("OrderArenaAccount: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: OrderArenaAccount.Params; derived: Record<string, bigint> | null } | null {
    const __tnParam_buffer_size = __tnToBigInt(buffer.length);
    const __tnExtractedParams = OrderArenaAccount.Params.fromValues({
      buffer_size: __tnParam_buffer_size,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_reserved_header(): number[] {
    const offset = 0;
    const result: number[] = [];
    for (let i = 0; i < 7; i++) {
      result.push(this.view.getUint8((offset + i * 1)));
    }
    return result;
  }

  set_reserved_header(value: number[]): void {
    const offset = 0;
    if (value.length !== 7) {
      throw new Error('Array length must be 7');
    }
    for (let i = 0; i < 7; i++) {
      this.view.setUint8((offset + i * 1), value[i]);
    }
  }

  get reserved_header(): number[] {
    return this.get_reserved_header();
  }

  set reserved_header(value: number[]) {
    this.set_reserved_header(value);
  }

  get_header(): OrderArenaHeader {
    const offset = 7;
    const slice = this.buffer.subarray(offset, offset + 64);
    return OrderArenaHeader.from_array(slice)!;
  }

  set_header(value: OrderArenaHeader): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 7;
    this.buffer.set(sourceBytes, offset);
  }

  get header(): OrderArenaHeader {
    return this.get_header();
  }

  set header(value: OrderArenaHeader) {
    this.set_header(value);
  }

  get_entries_length(): number {
    return __tnCountNumber(__tnU64Op("div", __tnU64Op("sub", __tnToBigInt(this.buffer.length), 71n), 64n));
  }

  get_entries_at(index: number): OrderEntry {
    const offset = 71;
    const slice = this.buffer.subarray((offset + index * 64), (offset + (index + 1) * 64));
    return OrderEntry.from_array(slice)!;
  }

  get_entries(): OrderEntry[] {
    const len = this.get_entries_length();
    const result: OrderEntry[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_entries_at(i));
    }
    return result;
  }

  set_entries_at(index: number, value: OrderEntry): void {
    const offset = 71;
    const slice = this.buffer.subarray(offset + index * 64, offset + (index + 1) * 64);
    slice.set(value['buffer']);
  }

  set_entries(value: OrderEntry[]): void {
    const len = Math.min(this.get_entries_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_entries_at(i, value[i]);
    }
  }

  get entries(): OrderEntry[] {
    return this.get_entries();
  }

  set entries(value: OrderEntry[]) {
    this.set_entries(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_OrderArenaAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_OrderArenaAccount, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(buffer_size: number | bigint): bigint {
    const params = OrderArenaAccount.Params.fromValues({
      buffer_size: buffer_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: OrderArenaAccount.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["__buffer_size"] = params.buffer_size;
    return record;
  }

  static footprintIrFromParams(params: OrderArenaAccount.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: OrderArenaAccount.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for OrderArenaAccount');
    return __tnBigIntToNumber(irResult, 'OrderArenaAccount::footprintFromParams');
  }

  static footprintFromValues(input: { buffer_size: number | bigint }): number {
    const params = OrderArenaAccount.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: OrderArenaAccount.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: OrderArenaAccount.Params }): { ok: boolean; code?: string; consumed?: number; params?: OrderArenaAccount.Params } {
    if (!buffer || buffer.length === undefined) {
      return { ok: false, code: "tn.invalid_buffer" };
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      params = extracted.params;
    }
    const __tnParamsRec = this.__tnPackParams(params);
    const irResult = this.__tnValidateInternal(buffer, __tnParamsRec);
    if (!irResult.ok) {
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'OrderArenaAccount::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'OrderArenaAccount::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: OrderArenaAccount.Params }): OrderArenaAccount | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const derived = this.__tnExtractParams(view, buffer);
      if (!derived) return null;
      params = derived.params;
    }
    const validation = this.validate(buffer, { params });
    if (!validation.ok) {
      return null;
    }
    const cached = validation.params ?? params;
    const state = new OrderArenaAccount(buffer, cached);
    return state;
  }


}

export namespace OrderArenaAccount {
  export type Params = {
    /** Byte size of the buffer the value spans (ABI path: __buffer_size) */
    readonly buffer_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    buffer_size: "__buffer_size",
  } as const);

  export const Params = {
    fromValues(input: { buffer_size: number | bigint }): Params {
      return {
        buffer_size: __tnToBigInt(input.buffer_size),
      };
    },
    fromBuilder(source: { dynamicParams(): Params } | { params: Params } | Params): Params {
      if ((source as { dynamicParams?: () => Params }).dynamicParams) {
        return (source as { dynamicParams(): Params }).dynamicParams();
      }
      if ((source as { params?: Params }).params) {
        return (source as { params: Params }).params;
      }
      return source as Params;
    }
  };

  export function params(input: { buffer_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("OrderArenaAccount", (params) => OrderArenaAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("OrderArenaAccount", (buffer, params) => OrderArenaAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("OrderArenaAccount", (buffer) => { const result = OrderArenaAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
