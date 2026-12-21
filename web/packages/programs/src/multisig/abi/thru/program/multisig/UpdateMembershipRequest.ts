/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Pubkey } from "../../common/primitives/types";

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
  __tnValidateIrTree,
} from "./types.runtime";

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR UpdateMembershipRequest ----- */

const __tn_ir_UpdateMembershipRequest = {
  typeName: "UpdateMembershipRequest",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 2n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "new_members.new_member_cnt" }, right: { op: "const", value: 32n } } } } }
} as const;

export class UpdateMembershipRequest {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: UpdateMembershipRequest.Params;

  private constructor(private buffer: Uint8Array, params?: UpdateMembershipRequest.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = UpdateMembershipRequest.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("UpdateMembershipRequest: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: UpdateMembershipRequest.Params, fieldContext?: Record<string, number | bigint> }): UpdateMembershipRequest {
    if (!buffer || buffer.length === undefined) throw new Error("UpdateMembershipRequest.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = UpdateMembershipRequest.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("UpdateMembershipRequest.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new UpdateMembershipRequest(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): UpdateMembershipRequest.Params {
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
    throw new Error("UpdateMembershipRequest: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "UpdateMembershipRequest::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("UpdateMembershipRequest: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: UpdateMembershipRequest.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 2) {
      return null;
    }
    const __tnParam_new_members_new_member_cnt = __tnToBigInt(view.getUint16(0, true));
    const __tnExtractedParams = UpdateMembershipRequest.Params.fromValues({
      new_members_new_member_cnt: __tnParam_new_members_new_member_cnt,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_new_member_cnt(): number {
    const offset = 0;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_new_member_cnt(value: number): void {
    const offset = 0;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get new_member_cnt(): number {
    return this.get_new_member_cnt();
  }

  set new_member_cnt(value: number) {
    this.set_new_member_cnt(value);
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

  get_new_members_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("new_member_cnt"));
  }

  get_new_members_at(index: number): Pubkey {
    const offset = 4;
    const slice = this.buffer.subarray((offset + index * 32), (offset + (index + 1) * 32));
    return Pubkey.from_array(slice)!;
  }

  get_new_members(): Pubkey[] {
    const len = this.get_new_members_length();
    const result: Pubkey[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_new_members_at(i));
    }
    return result;
  }

  set_new_members_at(index: number, value: Pubkey): void {
    const offset = 4;
    const slice = this.buffer.subarray(offset + index * 32, offset + (index + 1) * 32);
    slice.set(value['buffer']);
  }

  set_new_members(value: Pubkey[]): void {
    const len = Math.min(this.get_new_members_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_new_members_at(i, value[i]);
    }
  }

  get new_members(): Pubkey[] {
    return this.get_new_members();
  }

  set new_members(value: Pubkey[]) {
    this.set_new_members(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_UpdateMembershipRequest.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_UpdateMembershipRequest, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(new_members_new_member_cnt: number | bigint): bigint {
    const params = UpdateMembershipRequest.Params.fromValues({
      new_members_new_member_cnt: new_members_new_member_cnt,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: UpdateMembershipRequest.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["new_members.new_member_cnt"] = params.new_members_new_member_cnt;
    return record;
  }

  static footprintIrFromParams(params: UpdateMembershipRequest.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: UpdateMembershipRequest.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for UpdateMembershipRequest');
    return __tnBigIntToNumber(irResult, 'UpdateMembershipRequest::footprintFromParams');
  }

  static footprintFromValues(input: { new_members_new_member_cnt: number | bigint }): number {
    const params = UpdateMembershipRequest.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: UpdateMembershipRequest.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: UpdateMembershipRequest.Params }): { ok: boolean; code?: string; consumed?: number; params?: UpdateMembershipRequest.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'UpdateMembershipRequest::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'UpdateMembershipRequest::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: UpdateMembershipRequest.Params }): UpdateMembershipRequest | null {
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
    const state = new UpdateMembershipRequest(buffer, cached);
    return state;
  }


}

export namespace UpdateMembershipRequest {
  export type Params = {
    /** ABI path: new_members.new_member_cnt */
    readonly new_members_new_member_cnt: bigint;
  };

  export const ParamKeys = Object.freeze({
    new_members_new_member_cnt: "new_members.new_member_cnt",
  } as const);

  export const Params = {
    fromValues(input: { new_members_new_member_cnt: number | bigint }): Params {
      return {
        new_members_new_member_cnt: __tnToBigInt(input.new_members_new_member_cnt),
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

  export function params(input: { new_members_new_member_cnt: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("UpdateMembershipRequest", (params) => UpdateMembershipRequest.__tnInvokeFootprint(params));
__tnRegisterValidate("UpdateMembershipRequest", (buffer, params) => UpdateMembershipRequest.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("UpdateMembershipRequest", (buffer) => { const result = UpdateMembershipRequest.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
