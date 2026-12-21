/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnToBigInt,
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR PostUpdateArgs ----- */

const __tn_ir_PostUpdateArgs = {
  typeName: "PostUpdateArgs",
  root: { op: "align", alignment: 1, node: { op: "align", alignment: 1, node: { op: "switch", tag: "PostUpdateArgs::update.payload_size", cases: [{ value: 18, node: { op: "align", alignment: 1, node: { op: "const", value: 18n } } }, { value: 11, node: { op: "align", alignment: 1, node: { op: "const", value: 11n } } }] } } }
} as const;

export class PostUpdateArgs {
  private view: DataView;
  private __tnParams: PostUpdateArgs.Params;

  private constructor(private buffer: Uint8Array, params?: PostUpdateArgs.Params) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = PostUpdateArgs.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("PostUpdateArgs: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: PostUpdateArgs.Params, fieldContext?: Record<string, number | bigint> }): PostUpdateArgs {
    if (!buffer || buffer.length === undefined) throw new Error("PostUpdateArgs.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = PostUpdateArgs.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("PostUpdateArgs.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new PostUpdateArgs(new Uint8Array(buffer), params);
    return instance;
  }

  dynamicParams(): PostUpdateArgs.Params {
    return this.__tnParams;
  }

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const __tnLength = buffer.length;
    let __tnParamSeq_update_payload_size: bigint | null = null;
    let __tnCursorMutable = 0;
    const __tnSduAvailable_update = __tnLength - __tnCursorMutable;
    let __tnSduSize_update = -1;
    switch (__tnSduAvailable_update) {
      case 18: __tnSduSize_update = 18; break;
      case 11: __tnSduSize_update = 11; break;
      default: return null;
    }
    __tnParamSeq_update_payload_size = __tnToBigInt(__tnSduSize_update);
    __tnCursorMutable += __tnSduSize_update;
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_update_payload_size === null) return null;
    params["update_payload_size"] = __tnParamSeq_update_payload_size as bigint;
    return { params, offsets: null, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: PostUpdateArgs.Params; derived: Record<string, bigint> | null } | null {
    const __tnLayout = PostUpdateArgs.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_update_payload_size = __tnSeqParams["update_payload_size"];
    if (__tnParamSeq_update_payload_size === undefined) return null;
    const __tnExtractedParams = PostUpdateArgs.Params.fromValues({
      update_payload_size: __tnParamSeq_update_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: null };
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PostUpdateArgs.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PostUpdateArgs, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(update_payload_size: number | bigint): bigint {
    const params = PostUpdateArgs.Params.fromValues({
      update_payload_size: update_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: PostUpdateArgs.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["update.payload_size"] = params.update_payload_size;
    record["PostUpdateArgs::update.payload_size"] = params.update_payload_size;
    return record;
  }

  static footprintIrFromParams(params: PostUpdateArgs.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: PostUpdateArgs.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PostUpdateArgs');
    return __tnBigIntToNumber(irResult, 'PostUpdateArgs::footprintFromParams');
  }

  static footprintFromValues(input: { update_payload_size: number | bigint }): number {
    const params = PostUpdateArgs.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: PostUpdateArgs.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: PostUpdateArgs.Params }): { ok: boolean; code?: string; consumed?: number; params?: PostUpdateArgs.Params } {
    if (!buffer || buffer.length === undefined) {
      return { ok: false, code: "tn.invalid_buffer" };
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    if (!params) {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      params = extracted.params;
    } else {
      const extracted = this.__tnExtractParams(view, buffer);
      if (!extracted) return { ok: false, code: "tn.param_extraction_failed" };
      const supplied = params as unknown as Record<string, bigint>;
      for (const [key, value] of Object.entries(extracted.params as unknown as Record<string, bigint>)) {
        if (supplied[key] === undefined || __tnToBigInt(supplied[key]) !== __tnToBigInt(value)) return { ok: false, code: "tn.param_mismatch" };
      }
    }
    const __tnParamsRec = this.__tnPackParams(params);
    const irResult = this.__tnValidateInternal(buffer, __tnParamsRec);
    if (!irResult.ok) {
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PostUpdateArgs::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'PostUpdateArgs::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
const a2 = b.length - c; if (![18, 11].includes(a2)) return null;
c += a2;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: PostUpdateArgs.Params }): PostUpdateArgs | null {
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
    const state = new PostUpdateArgs(buffer, cached);
    return state;
  }


}

export namespace PostUpdateArgs {
  export type Params = {
    /** ABI path: update.payload_size */
    readonly update_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    update_payload_size: "update.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { update_payload_size: number | bigint }): Params {
      return {
        update_payload_size: __tnToBigInt(input.update_payload_size),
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

  export function params(input: { update_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

__tnRegisterFootprint("PostUpdateArgs", (params) => PostUpdateArgs.__tnInvokeFootprint(params));
__tnRegisterValidate("PostUpdateArgs", (buffer, params) => PostUpdateArgs.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PostUpdateArgs", (buffer) => { const result = PostUpdateArgs.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
