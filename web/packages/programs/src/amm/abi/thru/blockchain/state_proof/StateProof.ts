/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import { Hash, Pubkey } from "../../common/primitives/types";

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
  __TnVariantSelectorResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnCreateVariantSelector,
  __tnEvalFootprint,
  __tnInvokeFootprint,
  __tnInvokeValidate,
  __tnRegisterDynamicValidate,
  __tnRegisterFootprint,
  __tnRegisterValidate,
  __tnTagEquals,
  __tnTagNumber,
  __tnToBigInt,
  __tnU64,
  __tnU64Op,
  __tnU64Unary,
  __tnValidateIrTree,
} from "./types.runtime";
import {
  StateProofHeader,
} from "./StateProofHeader";

__tnRegisterFootprint("Hash", (params) => Hash.__tnInvokeFootprint(params));
__tnRegisterValidate("Hash", (buffer, params) => Hash.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Hash", (buffer) => { const result = Hash.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

__tnRegisterFootprint("Pubkey", (params) => Pubkey.__tnInvokeFootprint(params));
__tnRegisterValidate("Pubkey", (buffer, params) => Pubkey.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("Pubkey", (buffer) => { const result = Pubkey.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });

/* ----- TYPE DEFINITION FOR StateProof ----- */

const __tn_ir_StateProof = {
  typeName: "StateProof",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 40n } }, right: { op: "align", alignment: 1, node: { op: "field", param: "proof_body.payload_size" } } } }
} as const;

export class StateProof_proof_body_existing_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;

  private constructor(private buffer: Uint8Array, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): StateProof_proof_body_existing_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("StateProof_proof_body_existing_Inner.__tnCreateView requires a Uint8Array");
    return new StateProof_proof_body_existing_Inner(new Uint8Array(buffer), opts?.fieldContext);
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
    throw new Error("StateProof_proof_body_existing_Inner: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "StateProof_proof_body_existing_Inner::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("StateProof_proof_body_existing_Inner: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  get_sibling_hashes_length(): number {
    return __tnCountNumber(__tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.0")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.1"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.2")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.3")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.4")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.5"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.6")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.7"))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.8")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.9"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.10")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.11")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.12")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.13"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.14")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.15")))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.16")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.17"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.18")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.19")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.20")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.21"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.22")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.23"))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.24")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.25"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.26")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.27")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.28")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.29"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.30")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.31"))))))));
  }

  get_sibling_hashes_at(index: number): Hash {
    const offset = 0;
    const slice = this.buffer.subarray((offset + index * 32), (offset + (index + 1) * 32));
    return Hash.from_array(slice)!;
  }

  get_sibling_hashes(): Hash[] {
    const len = this.get_sibling_hashes_length();
    const result: Hash[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_sibling_hashes_at(i));
    }
    return result;
  }

  set_sibling_hashes_at(index: number, value: Hash): void {
    const offset = 0;
    const slice = this.buffer.subarray(offset + index * 32, offset + (index + 1) * 32);
    slice.set(value['buffer']);
  }

  set_sibling_hashes(value: Hash[]): void {
    const len = Math.min(this.get_sibling_hashes_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_sibling_hashes_at(i, value[i]);
    }
  }

  get sibling_hashes(): Hash[] {
    return this.get_sibling_hashes();
  }

  set sibling_hashes(value: Hash[]) {
    this.set_sibling_hashes(value);
  }

}

export class StateProof_proof_body_updating_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;

  private constructor(private buffer: Uint8Array, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): StateProof_proof_body_updating_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("StateProof_proof_body_updating_Inner.__tnCreateView requires a Uint8Array");
    return new StateProof_proof_body_updating_Inner(new Uint8Array(buffer), opts?.fieldContext);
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
    throw new Error("StateProof_proof_body_updating_Inner: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "StateProof_proof_body_updating_Inner::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("StateProof_proof_body_updating_Inner: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  get_existing_leaf_hash(): Hash {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Hash.from_array(slice)!;
  }

  set_existing_leaf_hash(value: Hash): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get existing_leaf_hash(): Hash {
    return this.get_existing_leaf_hash();
  }

  set existing_leaf_hash(value: Hash) {
    this.set_existing_leaf_hash(value);
  }

  get_sibling_hashes_length(): number {
    return __tnCountNumber(__tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.0")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.1"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.2")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.3")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.4")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.5"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.6")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.7"))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.8")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.9"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.10")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.11")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.12")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.13"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.14")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.15")))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.16")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.17"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.18")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.19")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.20")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.21"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.22")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.23"))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.24")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.25"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.26")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.27")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.28")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.29"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.30")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.31"))))))));
  }

  get_sibling_hashes_at(index: number): Hash {
    const offset = 32;
    const slice = this.buffer.subarray((offset + index * 32), (offset + (index + 1) * 32));
    return Hash.from_array(slice)!;
  }

  get_sibling_hashes(): Hash[] {
    const len = this.get_sibling_hashes_length();
    const result: Hash[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_sibling_hashes_at(i));
    }
    return result;
  }

  set_sibling_hashes_at(index: number, value: Hash): void {
    const offset = 32;
    const slice = this.buffer.subarray(offset + index * 32, offset + (index + 1) * 32);
    slice.set(value['buffer']);
  }

  set_sibling_hashes(value: Hash[]): void {
    const len = Math.min(this.get_sibling_hashes_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_sibling_hashes_at(i, value[i]);
    }
  }

  get sibling_hashes(): Hash[] {
    return this.get_sibling_hashes();
  }

  set sibling_hashes(value: Hash[]) {
    this.set_sibling_hashes(value);
  }

}

export class StateProof_proof_body_creation_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;

  private constructor(private buffer: Uint8Array, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): StateProof_proof_body_creation_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("StateProof_proof_body_creation_Inner.__tnCreateView requires a Uint8Array");
    return new StateProof_proof_body_creation_Inner(new Uint8Array(buffer), opts?.fieldContext);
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
    throw new Error("StateProof_proof_body_creation_Inner: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "StateProof_proof_body_creation_Inner::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("StateProof_proof_body_creation_Inner: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  get_existing_leaf_pubkey(): Pubkey {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Pubkey.from_array(slice)!;
  }

  set_existing_leaf_pubkey(value: Pubkey): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get existing_leaf_pubkey(): Pubkey {
    return this.get_existing_leaf_pubkey();
  }

  set existing_leaf_pubkey(value: Pubkey) {
    this.set_existing_leaf_pubkey(value);
  }

  get_existing_leaf_hash(): Hash {
    const offset = 32;
    const slice = this.buffer.subarray(offset, offset + 32);
    return Hash.from_array(slice)!;
  }

  set_existing_leaf_hash(value: Hash): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 32;
    this.buffer.set(sourceBytes, offset);
  }

  get existing_leaf_hash(): Hash {
    return this.get_existing_leaf_hash();
  }

  set existing_leaf_hash(value: Hash) {
    this.set_existing_leaf_hash(value);
  }

  get_sibling_hashes_length(): number {
    return __tnCountNumber(__tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.0")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.1"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.2")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.3")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.4")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.5"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.6")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.7"))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.8")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.9"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.10")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.11")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.12")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.13"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.14")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.15")))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.16")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.17"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.18")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.19")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.20")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.21"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.22")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.23"))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.24")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.25"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.26")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.27")))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.28")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.29"))), __tnU64Op("add", __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.30")), __tnU64Unary("popcount", this.__tnResolveFieldRefU64("hdr.path_bitset.bytes.31"))))))));
  }

  get_sibling_hashes_at(index: number): Hash {
    const offset = 64;
    const slice = this.buffer.subarray((offset + index * 32), (offset + (index + 1) * 32));
    return Hash.from_array(slice)!;
  }

  get_sibling_hashes(): Hash[] {
    const len = this.get_sibling_hashes_length();
    const result: Hash[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_sibling_hashes_at(i));
    }
    return result;
  }

  set_sibling_hashes_at(index: number, value: Hash): void {
    const offset = 64;
    const slice = this.buffer.subarray(offset + index * 32, offset + (index + 1) * 32);
    slice.set(value['buffer']);
  }

  set_sibling_hashes(value: Hash[]): void {
    const len = Math.min(this.get_sibling_hashes_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_sibling_hashes_at(i, value[i]);
    }
  }

  get sibling_hashes(): Hash[] {
    return this.get_sibling_hashes();
  }

  set sibling_hashes(value: Hash[]) {
    this.set_sibling_hashes(value);
  }

}

export class StateProof_proof_body_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): StateProof_proof_body_Inner {
    return new StateProof_proof_body_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): StateProof_proof_body_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    return new StateProof_proof_body_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asExisting(): StateProof_proof_body_existing_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 0)) return null;
    return StateProof_proof_body_existing_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUpdating(): StateProof_proof_body_updating_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 1)) return null;
    return StateProof_proof_body_updating_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCreation(): StateProof_proof_body_creation_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 2)) return null;
    return StateProof_proof_body_creation_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class StateProof {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private static readonly __tnFieldOffset_proof_body = 40;
  private __tnParams: StateProof.Params;
  private __tnDerivedParams: Record<string, bigint> | null = null;

  private constructor(private buffer: Uint8Array, params?: StateProof.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = StateProof.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("StateProof: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
      this.__tnDerivedParams = derived.derived;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: StateProof.Params, fieldContext?: Record<string, number | bigint> }): StateProof {
    if (!buffer || buffer.length === undefined) throw new Error("StateProof.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    let derivedRecord: Record<string, bigint> | null = null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = StateProof.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("StateProof.__tnCreateView: failed to derive params");
      params = derived.params;
      derivedRecord = derived.derived;
    }
    const instance = new StateProof(new Uint8Array(buffer), params, opts?.fieldContext);
    if (derivedRecord) instance.__tnDerivedParams = derivedRecord;
    return instance;
  }

  dynamicParams(): StateProof.Params {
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
    throw new Error("StateProof: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "StateProof::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("StateProof: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): StateProofBuilder {
    return new StateProofBuilder();
  }

  static fromBuilder(builder: StateProofBuilder): StateProof | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return StateProof.from_array(buffer, { params });
  }

  static readonly proof_bodyVariantDescriptors = Object.freeze([
    {
      name: "existing",
      tag: 0,
      payloadSize: null,
      payloadType: "StateProof::proof_body::existing",
      createPayloadBuilder: () => null,
    },
    {
      name: "updating",
      tag: 1,
      payloadSize: null,
      payloadType: "StateProof::proof_body::updating",
      createPayloadBuilder: () => null,
    },
    {
      name: "creation",
      tag: 2,
      payloadSize: null,
      payloadType: "StateProof::proof_body::creation",
      createPayloadBuilder: () => null,
    },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const derived: Record<string, bigint> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnParamSeq_proof_body_payload_size: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnLength < 8) return null;
    const __tnRef_hdr_type_slot = view.getBigUint64(0, true);
    if (__tnCursorMutable + 40 > __tnLength) return null;
    __tnCursorMutable += 40;
    const __tnEnumTagChecked_proof_body = __tnU64Op("and", __tnU64Op("shr", __tnU64(__tnToBigInt(__tnRef_hdr_type_slot)), 62n), 3n);
    if (__tnEnumTagChecked_proof_body === null) return null;
    const __tnEnumTagValue_proof_body = __tnEnumTagChecked_proof_body;
    let __tnEnumSize_proof_body = 0;
    switch (__tnToBigInt(__tnEnumTagValue_proof_body)) {
      case 0n: break;
      case 1n: break;
      case 2n: break;
      default: return null;
    }
    if (__tnCursorMutable > __tnLength) return null;
    __tnEnumSize_proof_body = __tnLength - __tnCursorMutable;
    __tnCursorMutable = __tnLength;
    derived["StateProof__proof_body_computed_tag"] = __tnToBigInt(__tnEnumTagValue_proof_body);
    __tnParamSeq_proof_body_payload_size = __tnToBigInt(__tnEnumSize_proof_body);
    const params: Record<string, bigint> = Object.create(null);
    if (__tnParamSeq_proof_body_payload_size === null) return null;
    params["proof_body_payload_size"] = __tnParamSeq_proof_body_payload_size as bigint;
    return { params, offsets: null, derived: derived };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: StateProof.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 8) {
      return null;
    }
    const __tnParam_proof_body_hdr_type_slot = __tnToBigInt(view.getBigUint64(0, true));
    const __tnLayout = StateProof.__tnComputeSequentialLayout(view, buffer);
    if (!__tnLayout || !__tnLayout.params) return null;
    const __tnSeqParams = __tnLayout.params;
    const __tnParamSeq_proof_body_payload_size = __tnSeqParams["proof_body_payload_size"];
    if (__tnParamSeq_proof_body_payload_size === undefined) return null;
    const __tnExtractedParams = StateProof.Params.fromValues({
      proof_body_hdr_type_slot: __tnParam_proof_body_hdr_type_slot,
      proof_body_payload_size: __tnParamSeq_proof_body_payload_size as bigint,
    });
    return { params: __tnExtractedParams, derived: (__tnLayout && __tnLayout.derived ? __tnLayout.derived : null) };
  }

  private __tnEnsureDerivedParams(): Record<string, bigint> | null {
    if (this.__tnDerivedParams) return this.__tnDerivedParams;
    const layout = StateProof.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.derived) return null;
    this.__tnDerivedParams = layout.derived;
    return this.__tnDerivedParams;
  }

  private __tnReadDerivedParam(key: string): number | null {
    const params = this.__tnEnsureDerivedParams();
    if (!params) return null;
    const value = params[key];
    if (value === undefined) return null;
    return __tnBigIntToNumber(value, "StateProof::__tnReadDerivedParam");
  }

  private __tnReadDerivedParamU64(key: string): bigint | null {
    const params = this.__tnEnsureDerivedParams();
    const value = params ? params[key] : undefined;
    return value === undefined ? null : value;
  }

  get_hdr(): StateProofHeader {
    const offset = 0;
    const slice = this.buffer.subarray(offset, offset + 40);
    return StateProofHeader.from_array(slice)!;
  }

  set_hdr(value: StateProofHeader): void {
    /* Copy bytes from source struct to this field */
    const sourceBytes = (value as any).buffer as Uint8Array;
    const offset = 0;
    this.buffer.set(sourceBytes, offset);
  }

  get hdr(): StateProofHeader {
    return this.get_hdr();
  }

  set hdr(value: StateProofHeader) {
    this.set_hdr(value);
  }

  get_proof_body_computed_tag(): number {
    let tag = this.__tnReadDerivedParam("StateProof__proof_body_computed_tag");
    if (tag === null) {
      tag = (__tnTagNumber(__tnU64Op("and", __tnU64Op("shr", this.__tnResolveFieldRefU64("hdr.type_slot"), 62n), 3n)));
    }
    return tag;
  }

  proofBodyVariant(): typeof StateProof.proof_bodyVariantDescriptors[number] | null {
    let tag: number | bigint | null = this.__tnReadDerivedParamU64("StateProof__proof_body_computed_tag");
    if (tag === null) tag = __tnU64Op("and", __tnU64Op("shr", this.__tnResolveFieldRefU64("hdr.type_slot"), 62n), 3n);
    return StateProof.proof_bodyVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  proof_body(): StateProof_proof_body_Inner {
    const descriptor = this.proofBodyVariant();
    if (!descriptor) throw new Error("StateProof: unknown proof_body variant");
    const offset = StateProof.__tnFieldOffset_proof_body;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("StateProof: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    const __tnAutoContext: Record<string, number | bigint> = {
      "hdr.path_bitset.bytes.0": this.view.getUint8(8),
      "hdr.path_bitset.bytes.1": this.view.getUint8(9),
      "hdr.path_bitset.bytes.10": this.view.getUint8(18),
      "hdr.path_bitset.bytes.11": this.view.getUint8(19),
      "hdr.path_bitset.bytes.12": this.view.getUint8(20),
      "hdr.path_bitset.bytes.13": this.view.getUint8(21),
      "hdr.path_bitset.bytes.14": this.view.getUint8(22),
      "hdr.path_bitset.bytes.15": this.view.getUint8(23),
      "hdr.path_bitset.bytes.16": this.view.getUint8(24),
      "hdr.path_bitset.bytes.17": this.view.getUint8(25),
      "hdr.path_bitset.bytes.18": this.view.getUint8(26),
      "hdr.path_bitset.bytes.19": this.view.getUint8(27),
      "hdr.path_bitset.bytes.2": this.view.getUint8(10),
      "hdr.path_bitset.bytes.20": this.view.getUint8(28),
      "hdr.path_bitset.bytes.21": this.view.getUint8(29),
      "hdr.path_bitset.bytes.22": this.view.getUint8(30),
      "hdr.path_bitset.bytes.23": this.view.getUint8(31),
      "hdr.path_bitset.bytes.24": this.view.getUint8(32),
      "hdr.path_bitset.bytes.25": this.view.getUint8(33),
      "hdr.path_bitset.bytes.26": this.view.getUint8(34),
      "hdr.path_bitset.bytes.27": this.view.getUint8(35),
      "hdr.path_bitset.bytes.28": this.view.getUint8(36),
      "hdr.path_bitset.bytes.29": this.view.getUint8(37),
      "hdr.path_bitset.bytes.3": this.view.getUint8(11),
      "hdr.path_bitset.bytes.30": this.view.getUint8(38),
      "hdr.path_bitset.bytes.31": this.view.getUint8(39),
      "hdr.path_bitset.bytes.4": this.view.getUint8(12),
      "hdr.path_bitset.bytes.5": this.view.getUint8(13),
      "hdr.path_bitset.bytes.6": this.view.getUint8(14),
      "hdr.path_bitset.bytes.7": this.view.getUint8(15),
      "hdr.path_bitset.bytes.8": this.view.getUint8(16),
      "hdr.path_bitset.bytes.9": this.view.getUint8(17),
    };
    const __tnMergedContext = this.__tnFieldContext ? { ...__tnAutoContext, ...this.__tnFieldContext } : __tnAutoContext;
    return StateProof_proof_body_Inner.__tnCreate(slice, descriptor, __tnMergedContext);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_StateProof.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_StateProof, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint): bigint {
    const params = StateProof.Params.fromValues({
      proof_body_hdr_type_slot: proof_body_hdr_type_slot,
      proof_body_payload_size: proof_body_payload_size,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: StateProof.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_body.hdr.type_slot"] = params.proof_body_hdr_type_slot;
    record["proof_body.payload_size"] = params.proof_body_payload_size;
    return record;
  }

  static footprintIrFromParams(params: StateProof.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: StateProof.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for StateProof');
    return __tnBigIntToNumber(irResult, 'StateProof::footprintFromParams');
  }

  static footprintFromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): number {
    const params = StateProof.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: StateProof.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: StateProof.Params }): { ok: boolean; code?: string; consumed?: number; params?: StateProof.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'StateProof::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'StateProof::validate') : undefined;
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed, params };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
const s2 = c;
if (c + 8 > b.length) return null; const x3 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
const s4 = c;
const av5 = v; const ao6 = c;
if (c + 32 > b.length) return null; c += 32;
void s4;
void s2;
let t7: number | null = null;
switch ((__tnU64Op("and", __tnU64Op("shr", x3, 62n), 3n)) as bigint | null) {
  case 0n: t7 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s8 = c;
const n9 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 31))))))))); if (n9 === null || n9 < 0n) return null;
if (BigInt(c) + n9 * 32n > BigInt(b.length)) return null; c += Number(n9 * 32n);
void s8;
return c; })(b.subarray(c)); break;
  case 1n: t7 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s10 = c;
const s11 = c;
const av12 = v; const ao13 = c;
if (c + 32 > b.length) return null; c += 32;
void s11;
const n14 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 31))))))))); if (n14 === null || n14 < 0n) return null;
if (BigInt(c) + n14 * 32n > BigInt(b.length)) return null; c += Number(n14 * 32n);
void s10;
return c; })(b.subarray(c)); break;
  case 2n: t7 = ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s15 = c;
const s16 = c;
const av17 = v; const ao18 = c;
if (c + 32 > b.length) return null; c += 32;
void s16;
const s19 = c;
const av20 = v; const ao21 = c;
if (c + 32 > b.length) return null; c += 32;
void s19;
const n22 = __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 0)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 1))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 2)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 3)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 4)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 5))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 6)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 7))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 8)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 9))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 10)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 11)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 12)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 13))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 14)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 15)))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 16)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 17))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 18)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 19)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 20)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 21))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 22)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 23))))))), __tnU64Op("add", __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 24)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 25))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 26)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 27)))))), __tnU64Op("add", __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 28)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 29))))), __tnU64Op("add", __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 30)))), __tnU64Unary("popcount", __tnU64(__tnToBigInt(av5.getUint8(ao6 + 31))))))))); if (n22 === null || n22 < 0n) return null;
if (BigInt(c) + n22 * 32n > BigInt(b.length)) return null; c += Number(n22 * 32n);
void s15;
return c; })(b.subarray(c)); break;
  default: return null;
}
if (t7 === null || c + t7 > b.length) return null; c += t7;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array, opts?: { params?: StateProof.Params }): StateProof | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let params = opts?.params ?? null;
    let derivedRecord: Record<string, bigint> | null = null;
    if (!params) {
      const derived = this.__tnExtractParams(view, buffer);
      if (!derived) return null;
      params = derived.params;
      derivedRecord = derived.derived;
    }
    const validation = this.validate(buffer, { params });
    if (!validation.ok) {
      return null;
    }
    const cached = validation.params ?? params;
    const state = new StateProof(buffer, cached);
    if (derivedRecord) state.__tnDerivedParams = derivedRecord;
    return state;
  }


}

export namespace StateProof {
  export type Params = {
    /** ABI path: proof_body.hdr.type_slot */
    readonly proof_body_hdr_type_slot: bigint;
    /** ABI path: proof_body.payload_size */
    readonly proof_body_payload_size: bigint;
  };

  export const ParamKeys = Object.freeze({
    proof_body_hdr_type_slot: "proof_body.hdr.type_slot",
    proof_body_payload_size: "proof_body.payload_size",
  } as const);

  export const Params = {
    fromValues(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
      return {
        proof_body_hdr_type_slot: __tnToBigInt(input.proof_body_hdr_type_slot),
        proof_body_payload_size: __tnToBigInt(input.proof_body_payload_size),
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

  export function params(input: { proof_body_hdr_type_slot: number | bigint, proof_body_payload_size: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class StateProofBuilder {
  private __tnPrefixBuffer: Uint8Array;
  private __tnPrefixView: DataView;
  private __tnPayload_proof_body: { descriptor: typeof StateProof.proof_bodyVariantDescriptors[number]; bytes: Uint8Array } | null = null;
  private __tnCachedParams: StateProof.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: StateProof.Params | null = null;
  private __tnVariantSelector_proof_body?: __TnVariantSelectorResult<StateProofBuilder>;

  constructor() {
    this.__tnPrefixBuffer = new Uint8Array(40);
    this.__tnPrefixView = new DataView(this.__tnPrefixBuffer.buffer, this.__tnPrefixBuffer.byteOffset, this.__tnPrefixBuffer.byteLength);
  }

  set_hdr(value: Uint8Array): this {
    if (value.length !== 40) throw new Error("hdr expects 40 bytes");
    this.__tnPrefixBuffer.set(value, 0);
    this.__tnInvalidate();
    return this;
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  proof_body(): __TnVariantSelectorResult<StateProofBuilder> {
    if (!this.__tnVariantSelector_proof_body) {
      this.__tnVariantSelector_proof_body = __tnCreateVariantSelector(this, StateProof.proof_bodyVariantDescriptors, (descriptor, payload) => {
        this.__tnPayload_proof_body = { descriptor, bytes: new Uint8Array(payload) };
        this.__tnInvalidate();
      });
    }
    return this.__tnVariantSelector_proof_body!;
  }

  build(): Uint8Array {
    const params = this.__tnComputeParams();
    if (!this.__tnPayload_proof_body) throw new Error("StateProofBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_proof_body.bytes.length;
    const requiredSize = 40 + payloadLength;
    const footprintSize = StateProof.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const params = this.__tnComputeParams();
    if (!this.__tnPayload_proof_body) throw new Error("StateProofBuilder: payload variant not selected");
    const payloadLength = this.__tnPayload_proof_body.bytes.length;
    const requiredSize = 40 + payloadLength;
    const footprintSize = StateProof.footprintFromParams(params);
    const size = Math.max(requiredSize, footprintSize);
    if (target.length - offset < size) throw new Error("StateProofBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): StateProof {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = StateProof.from_array(buffer, { params });
    if (!view) throw new Error("StateProofBuilder: failed to finalize view");
    return view;
  }

  finishView(): StateProof {
    return this.finish();
  }

  dynamicParams(): StateProof.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): StateProof.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = StateProof.Params.fromValues({
      proof_body_hdr_type_slot: (() => { const slice = this.__tnPrefixBuffer.subarray(0, 40); const header = StateProofHeader.from_array(slice); if (!header) throw new Error("StateProofBuilder: field 'hdr' must be set before build"); return __tnToBigInt(header.get_type_slot()); })(),
      proof_body_payload_size: (() => { if (!this.__tnPayload_proof_body) throw new Error("StateProofBuilder: payload 'proof_body' must be selected before build"); return __tnToBigInt(this.__tnPayload_proof_body.bytes.length); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    if (!this.__tnPayload_proof_body) throw new Error("StateProofBuilder: payload variant not selected");
    const view = new DataView(target.buffer, target.byteOffset, target.byteLength);
    target.set(this.__tnPrefixBuffer, 0);
    target.set(this.__tnPayload_proof_body.bytes, 40);
    const __tnLayout = StateProof.__tnComputeSequentialLayout(view, target);
    if (!__tnLayout || !__tnLayout.derived) throw new Error("StateProofBuilder: failed to derive enum tag");
    const __tnDerivedTagValue = __tnLayout.derived["StateProof__proof_body_computed_tag"];
    if (__tnDerivedTagValue === undefined) throw new Error("StateProofBuilder: computed enum tag missing");
    const __tnDerivedTag = __tnBigIntToNumber(__tnDerivedTagValue, "StateProofBuilder::__tnWriteInto");
    const __tnExpectedTag = this.__tnPayload_proof_body!.descriptor.tag;
    if (__tnDerivedTag !== __tnExpectedTag) throw new Error("StateProofBuilder: computed enum tag does not match selected variant");
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: StateProof.Params): void {
    const result = StateProof.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ StateProof }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("StateProof", (params) => StateProof.__tnInvokeFootprint(params));
__tnRegisterValidate("StateProof", (buffer, params) => StateProof.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("StateProof", (buffer) => { const result = StateProof.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
