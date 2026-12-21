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
  AuthorityRecord,
} from "./AuthorityRecord";

/* ----- TYPE DEFINITION FOR WalletAccount ----- */

const __tn_ir_WalletAccount = {
  typeName: "WalletAccount",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "add", left: { op: "field", param: "authorities.num_auth" }, right: { op: "const", value: 1n } }, right: { op: "const", value: 73n } } } } }
} as const;

export class WalletAccount {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: WalletAccount.Params;

  private constructor(private buffer: Uint8Array, params?: WalletAccount.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = WalletAccount.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("WalletAccount: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: WalletAccount.Params, fieldContext?: Record<string, number | bigint> }): WalletAccount {
    if (!buffer || buffer.length === undefined) throw new Error("WalletAccount.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = WalletAccount.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("WalletAccount.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new WalletAccount(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): WalletAccount.Params {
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
    throw new Error("WalletAccount: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "WalletAccount::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("WalletAccount: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: WalletAccount.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 1) {
      return null;
    }
    const __tnParam_authorities_num_auth = __tnToBigInt(view.getUint8(0));
    const __tnExtractedParams = WalletAccount.Params.fromValues({
      authorities_num_auth: __tnParam_authorities_num_auth,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  get_num_auth(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_num_auth(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get num_auth(): number {
    return this.get_num_auth();
  }

  set num_auth(value: number) {
    this.set_num_auth(value);
  }

  get_nonce(): bigint {
    const offset = 1;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_nonce(value: bigint): void {
    const offset = 1;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get nonce(): bigint {
    return this.get_nonce();
  }

  set nonce(value: bigint) {
    this.set_nonce(value);
  }

  get_authorities_length(): number {
    return __tnCountNumber(__tnU64Op("add", this.__tnResolveFieldRefU64("num_auth"), 1n));
  }

  get_authorities_at(index: number): AuthorityRecord {
    const offset = 9;
    const slice = this.buffer.subarray((offset + index * 73), (offset + (index + 1) * 73));
    return AuthorityRecord.from_array(slice)!;
  }

  get_authorities(): AuthorityRecord[] {
    const len = this.get_authorities_length();
    const result: AuthorityRecord[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_authorities_at(i));
    }
    return result;
  }

  set_authorities_at(index: number, value: AuthorityRecord): void {
    const offset = 9;
    const slice = this.buffer.subarray(offset + index * 73, offset + (index + 1) * 73);
    slice.set(value['buffer']);
  }

  set_authorities(value: AuthorityRecord[]): void {
    const len = Math.min(this.get_authorities_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_authorities_at(i, value[i]);
    }
  }

  get authorities(): AuthorityRecord[] {
    return this.get_authorities();
  }

  set authorities(value: AuthorityRecord[]) {
    this.set_authorities(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_WalletAccount.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_WalletAccount, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(authorities_num_auth: number | bigint): bigint {
    const params = WalletAccount.Params.fromValues({
      authorities_num_auth: authorities_num_auth,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: WalletAccount.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["authorities.num_auth"] = params.authorities_num_auth;
    return record;
  }

  static footprintIrFromParams(params: WalletAccount.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: WalletAccount.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for WalletAccount');
    return __tnBigIntToNumber(irResult, 'WalletAccount::footprintFromParams');
  }

  static footprintFromValues(input: { authorities_num_auth: number | bigint }): number {
    const params = WalletAccount.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: WalletAccount.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: WalletAccount.Params }): { ok: boolean; code?: string; consumed?: number; params?: WalletAccount.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'WalletAccount::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'WalletAccount::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: WalletAccount.Params }): WalletAccount | null {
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
    const state = new WalletAccount(buffer, cached);
    return state;
  }


}

export namespace WalletAccount {
  export type Params = {
    /** ABI path: authorities.num_auth */
    readonly authorities_num_auth: bigint;
  };

  export const ParamKeys = Object.freeze({
    authorities_num_auth: "authorities.num_auth",
  } as const);

  export const Params = {
    fromValues(input: { authorities_num_auth: number | bigint }): Params {
      return {
        authorities_num_auth: __tnToBigInt(input.authorities_num_auth),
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

  export function params(input: { authorities_num_auth: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("WalletAccount", (params) => WalletAccount.__tnInvokeFootprint(params));
__tnRegisterValidate("WalletAccount", (buffer, params) => WalletAccount.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("WalletAccount", (buffer) => { const result = WalletAccount.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
