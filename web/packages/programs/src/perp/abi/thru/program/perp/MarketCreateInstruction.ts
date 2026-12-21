/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnFamWriterResult,
  __TnValidateResult,
} from "./types.runtime";
import {
  __tnBigIntGreaterThan,
  __tnBigIntToNumber,
  __tnCountNumber,
  __tnCreateFamWriter,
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

/* ----- TYPE DEFINITION FOR MarketCreateInstruction ----- */

const __tn_ir_MarketCreateInstruction = {
  typeName: "MarketCreateInstruction",
  root: { op: "align", alignment: 1, node: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "add", left: { op: "align", alignment: 1, node: { op: "const", value: 1n } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 2n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 4n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "const", value: 8n } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof_seat_arena.proof_sz_seat_arena" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof_order_arena.proof_sz_order_arena" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof_bids_cbook.proof_sz_bids_cbook" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof_asks_cbook.proof_sz_asks_cbook" }, right: { op: "const", value: 1n } } } }, right: { op: "align", alignment: 1, node: { op: "mul", left: { op: "field", param: "proof_quote_vault.proof_sz_quote_vault" }, right: { op: "const", value: 1n } } } } }
} as const;

export class MarketCreateInstruction {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private __tnParams: MarketCreateInstruction.Params;

  private constructor(private buffer: Uint8Array, params?: MarketCreateInstruction.Params, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
    if (params) {
      this.__tnParams = params;
    } else {
      const derived = MarketCreateInstruction.__tnExtractParams(this.view, buffer);
      if (!derived) {
        throw new Error("MarketCreateInstruction: failed to derive dynamic parameters");
      }
      this.__tnParams = derived.params;
    }
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { params?: MarketCreateInstruction.Params, fieldContext?: Record<string, number | bigint> }): MarketCreateInstruction {
    if (!buffer || buffer.length === undefined) throw new Error("MarketCreateInstruction.__tnCreateView requires a Uint8Array");
    let params = opts?.params ?? null;
    if (!params) {
      const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
      const derived = MarketCreateInstruction.__tnExtractParams(view, buffer);
      if (!derived) throw new Error("MarketCreateInstruction.__tnCreateView: failed to derive params");
      params = derived.params;
    }
    const instance = new MarketCreateInstruction(new Uint8Array(buffer), params, opts?.fieldContext);
    return instance;
  }

  dynamicParams(): MarketCreateInstruction.Params {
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
    throw new Error("MarketCreateInstruction: field reference '" + path + "' is not available; provide fieldContext when creating this view");
  }

  private __tnResolveFieldRef(path: string): number {
    const value = this.__tnResolveFieldRefRaw(path);
    return typeof value === "bigint" ? __tnBigIntToNumber(value, "MarketCreateInstruction::__tnResolveFieldRef") : value;
  }

  private __tnResolveFieldRefU64(path: string): bigint {
    return __tnU64(__tnToBigInt(this.__tnResolveFieldRefRaw(path)));
  }

  private __tnResolveContextU64(path: string): bigint {
    if (this.__tnFieldContext && Object.prototype.hasOwnProperty.call(this.__tnFieldContext, path)) return __tnU64(__tnToBigInt(this.__tnFieldContext[path]));
    throw new Error("MarketCreateInstruction: enclosing field '" + path + "' is not available; provide fieldContext when creating this view");
  }

  static builder(): MarketCreateInstructionBuilder {
    return new MarketCreateInstructionBuilder();
  }

  static fromBuilder(builder: MarketCreateInstructionBuilder): MarketCreateInstruction | null {
    const buffer = builder.build();
    const params = builder.dynamicParams();
    return MarketCreateInstruction.from_array(buffer, { params });
  }

  static readonly flexibleArrayWriters = Object.freeze([
    { field: "proof_seat_arena", method: "proof_seat_arena", sizeField: "proof_sz_seat_arena", paramKey: "proof_sz_seat_arena", elementSize: 1 },
    { field: "proof_order_arena", method: "proof_order_arena", sizeField: "proof_sz_order_arena", paramKey: "proof_sz_order_arena", elementSize: 1 },
    { field: "proof_bids_cbook", method: "proof_bids_cbook", sizeField: "proof_sz_bids_cbook", paramKey: "proof_sz_bids_cbook", elementSize: 1 },
    { field: "proof_asks_cbook", method: "proof_asks_cbook", sizeField: "proof_sz_asks_cbook", paramKey: "proof_sz_asks_cbook", elementSize: 1 },
    { field: "proof_quote_vault", method: "proof_quote_vault", sizeField: "proof_sz_quote_vault", paramKey: "proof_sz_quote_vault", elementSize: 1 },
  ] as const);

  static __tnComputeSequentialLayout(view: DataView, buffer: Uint8Array): { params: Record<string, bigint> | null; offsets: Record<string, number> | null; derived: Record<string, bigint> | null } | null {
    const offsets: Record<string, number> = Object.create(null);
    const __tnLength = buffer.length;
    let __tnFieldValue_market_record_idx: number | null = null;
    let __tnFieldValue_token_program_idx: number | null = null;
    let __tnFieldValue_exchange_meta_account_idx: number | null = null;
    let __tnFieldValue_quote_mint_idx: number | null = null;
    let __tnFieldValue_lot_size: bigint | null = null;
    let __tnFieldValue_tick_size: bigint | null = null;
    let __tnFieldValue_price_cap: bigint | null = null;
    let __tnFieldValue_max_position_lots: bigint | null = null;
    let __tnFieldValue_seat_arena_account_idx: number | null = null;
    let __tnFieldValue_order_arena_account_idx: number | null = null;
    let __tnFieldValue_bids_cbook_account_idx: number | null = null;
    let __tnFieldValue_asks_cbook_account_idx: number | null = null;
    let __tnFieldValue_quote_vault_account_idx: number | null = null;
    let __tnFieldValue_market_authority_account_idx: number | null = null;
    let __tnFieldValue_proof_sz_seat_arena: number | null = null;
    let __tnFieldValue_proof_sz_order_arena: number | null = null;
    let __tnFieldValue_proof_sz_bids_cbook: number | null = null;
    let __tnFieldValue_proof_sz_asks_cbook: number | null = null;
    let __tnFieldValue_proof_sz_quote_vault: number | null = null;
    let __tnFieldValue_oracle_feed_account_idx: number | null = null;
    let __tnFieldValue_initial_margin_bps: number | null = null;
    let __tnFieldValue_maintenance_margin_bps: number | null = null;
    let __tnFieldValue_liquidation_fee_bps: number | null = null;
    let __tnFieldValue_mark_num: bigint | null = null;
    let __tnFieldValue_mark_den: bigint | null = null;
    let __tnFieldValue_oracle_exponent: number | null = null;
    let __tnFieldValue_max_orders_per_seat: number | null = null;
    let __tnFieldValue_max_mark_age_ns: bigint | null = null;
    let __tnFieldValue_seat_bond: bigint | null = null;
    let __tnCursorMutable = 0;
    if (__tnCursorMutable + 1 > __tnLength) return null;
    const __tnRead_market_record_idx = view.getUint8(__tnCursorMutable);
    __tnFieldValue_market_record_idx = __tnRead_market_record_idx;
    __tnCursorMutable += 1;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_token_program_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_token_program_idx = __tnRead_token_program_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_exchange_meta_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_exchange_meta_account_idx = __tnRead_exchange_meta_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_quote_mint_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_quote_mint_idx = __tnRead_quote_mint_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_lot_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_lot_size = __tnRead_lot_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_tick_size = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_tick_size = __tnRead_tick_size;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_price_cap = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_price_cap = __tnRead_price_cap;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_max_position_lots = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_max_position_lots = __tnRead_max_position_lots;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_seat_arena_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_seat_arena_account_idx = __tnRead_seat_arena_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_order_arena_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_order_arena_account_idx = __tnRead_order_arena_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_bids_cbook_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_bids_cbook_account_idx = __tnRead_bids_cbook_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_asks_cbook_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_asks_cbook_account_idx = __tnRead_asks_cbook_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_quote_vault_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_quote_vault_account_idx = __tnRead_quote_vault_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_market_authority_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_market_authority_account_idx = __tnRead_market_authority_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_proof_sz_seat_arena = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_proof_sz_seat_arena = __tnRead_proof_sz_seat_arena;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_proof_sz_order_arena = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_proof_sz_order_arena = __tnRead_proof_sz_order_arena;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_proof_sz_bids_cbook = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_proof_sz_bids_cbook = __tnRead_proof_sz_bids_cbook;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_proof_sz_asks_cbook = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_proof_sz_asks_cbook = __tnRead_proof_sz_asks_cbook;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_proof_sz_quote_vault = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_proof_sz_quote_vault = __tnRead_proof_sz_quote_vault;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_oracle_feed_account_idx = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_oracle_feed_account_idx = __tnRead_oracle_feed_account_idx;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_initial_margin_bps = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_initial_margin_bps = __tnRead_initial_margin_bps;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_maintenance_margin_bps = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_maintenance_margin_bps = __tnRead_maintenance_margin_bps;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 2 > __tnLength) return null;
    const __tnRead_liquidation_fee_bps = view.getUint16(__tnCursorMutable, true);
    __tnFieldValue_liquidation_fee_bps = __tnRead_liquidation_fee_bps;
    __tnCursorMutable += 2;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_mark_num = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_mark_num = __tnRead_mark_num;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_mark_den = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_mark_den = __tnRead_mark_den;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_oracle_exponent = view.getInt32(__tnCursorMutable, true);
    __tnFieldValue_oracle_exponent = __tnRead_oracle_exponent;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 4 > __tnLength) return null;
    const __tnRead_max_orders_per_seat = view.getUint32(__tnCursorMutable, true);
    __tnFieldValue_max_orders_per_seat = __tnRead_max_orders_per_seat;
    __tnCursorMutable += 4;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_max_mark_age_ns = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_max_mark_age_ns = __tnRead_max_mark_age_ns;
    __tnCursorMutable += 8;
    if (__tnCursorMutable + 8 > __tnLength) return null;
    const __tnRead_seat_bond = view.getBigUint64(__tnCursorMutable, true);
    __tnFieldValue_seat_bond = __tnRead_seat_bond;
    __tnCursorMutable += 8;
    if (__tnFieldValue_proof_sz_seat_arena === null) return null;
    const __tnArrayCount_proof_seat_arena = __tnU64(__tnToBigInt(__tnFieldValue_proof_sz_seat_arena as number | bigint));
    if (__tnArrayCount_proof_seat_arena === null) return null;
    const __tnArrayBytesBig_proof_seat_arena = __tnArrayCount_proof_seat_arena * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof_seat_arena > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof_seat_arena = Number(__tnArrayBytesBig_proof_seat_arena);
    if (__tnCursorMutable + __tnArrayBytes_proof_seat_arena > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof_seat_arena;
    if (__tnFieldValue_proof_sz_order_arena === null) return null;
    const __tnArrayCount_proof_order_arena = __tnU64(__tnToBigInt(__tnFieldValue_proof_sz_order_arena as number | bigint));
    if (__tnArrayCount_proof_order_arena === null) return null;
    const __tnArrayBytesBig_proof_order_arena = __tnArrayCount_proof_order_arena * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof_order_arena > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof_order_arena = Number(__tnArrayBytesBig_proof_order_arena);
    offsets["proof_order_arena"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_proof_order_arena > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof_order_arena;
    if (__tnFieldValue_proof_sz_bids_cbook === null) return null;
    const __tnArrayCount_proof_bids_cbook = __tnU64(__tnToBigInt(__tnFieldValue_proof_sz_bids_cbook as number | bigint));
    if (__tnArrayCount_proof_bids_cbook === null) return null;
    const __tnArrayBytesBig_proof_bids_cbook = __tnArrayCount_proof_bids_cbook * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof_bids_cbook > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof_bids_cbook = Number(__tnArrayBytesBig_proof_bids_cbook);
    offsets["proof_bids_cbook"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_proof_bids_cbook > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof_bids_cbook;
    if (__tnFieldValue_proof_sz_asks_cbook === null) return null;
    const __tnArrayCount_proof_asks_cbook = __tnU64(__tnToBigInt(__tnFieldValue_proof_sz_asks_cbook as number | bigint));
    if (__tnArrayCount_proof_asks_cbook === null) return null;
    const __tnArrayBytesBig_proof_asks_cbook = __tnArrayCount_proof_asks_cbook * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof_asks_cbook > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof_asks_cbook = Number(__tnArrayBytesBig_proof_asks_cbook);
    offsets["proof_asks_cbook"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_proof_asks_cbook > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof_asks_cbook;
    if (__tnFieldValue_proof_sz_quote_vault === null) return null;
    const __tnArrayCount_proof_quote_vault = __tnU64(__tnToBigInt(__tnFieldValue_proof_sz_quote_vault as number | bigint));
    if (__tnArrayCount_proof_quote_vault === null) return null;
    const __tnArrayBytesBig_proof_quote_vault = __tnArrayCount_proof_quote_vault * BigInt(1);
    if (BigInt(__tnCursorMutable) + __tnArrayBytesBig_proof_quote_vault > BigInt(__tnLength)) return null;
    const __tnArrayBytes_proof_quote_vault = Number(__tnArrayBytesBig_proof_quote_vault);
    offsets["proof_quote_vault"] = __tnCursorMutable;
    if (__tnCursorMutable + __tnArrayBytes_proof_quote_vault > __tnLength) return null;
    __tnCursorMutable += __tnArrayBytes_proof_quote_vault;
    return { params: null, offsets: offsets, derived: null };
  }

  private static __tnExtractParams(view: DataView, buffer: Uint8Array): { params: MarketCreateInstruction.Params; derived: Record<string, bigint> | null } | null {
    if (buffer.length < 67) {
      return null;
    }
    const __tnParam_proof_asks_cbook_proof_sz_asks_cbook = __tnToBigInt(view.getUint32(63, true));
    if (buffer.length < 63) {
      return null;
    }
    const __tnParam_proof_bids_cbook_proof_sz_bids_cbook = __tnToBigInt(view.getUint32(59, true));
    if (buffer.length < 59) {
      return null;
    }
    const __tnParam_proof_order_arena_proof_sz_order_arena = __tnToBigInt(view.getUint32(55, true));
    if (buffer.length < 71) {
      return null;
    }
    const __tnParam_proof_quote_vault_proof_sz_quote_vault = __tnToBigInt(view.getUint32(67, true));
    if (buffer.length < 55) {
      return null;
    }
    const __tnParam_proof_seat_arena_proof_sz_seat_arena = __tnToBigInt(view.getUint32(51, true));
    const __tnExtractedParams = MarketCreateInstruction.Params.fromValues({
      proof_asks_cbook_proof_sz_asks_cbook: __tnParam_proof_asks_cbook_proof_sz_asks_cbook,
      proof_bids_cbook_proof_sz_bids_cbook: __tnParam_proof_bids_cbook_proof_sz_bids_cbook,
      proof_order_arena_proof_sz_order_arena: __tnParam_proof_order_arena_proof_sz_order_arena,
      proof_quote_vault_proof_sz_quote_vault: __tnParam_proof_quote_vault_proof_sz_quote_vault,
      proof_seat_arena_proof_sz_seat_arena: __tnParam_proof_seat_arena_proof_sz_seat_arena,
    });
    return { params: __tnExtractedParams, derived: null };
  }

  /* Dynamic offsets are derived once per view; mutating length fields later does not invalidate this cache. */
  private __tnDynamicOffsetCache: Record<string, number> | null = null;
  private __tnGetDynamicOffset(field: string): number {
    if (!this.__tnDynamicOffsetCache) {
      this.__tnDynamicOffsetCache = this.__tnComputeDynamicOffsets();
    }
    const offset = this.__tnDynamicOffsetCache[field];
    if (offset === undefined) {
      throw new Error("MarketCreateInstruction: field '" + field + "' does not have a dynamic offset");
    }
    return offset;
  }

  private __tnComputeDynamicOffsets(): Record<string, number> {
    const layout = MarketCreateInstruction.__tnComputeSequentialLayout(this.view, this.buffer);
    if (!layout || !layout.offsets) {
      throw new Error("MarketCreateInstruction: failed to compute dynamic offsets");
    }
    return layout.offsets;
  }

  get_market_record_idx(): number {
    const offset = 0;
    return this.view.getUint8(offset);
  }

  set_market_record_idx(value: number): void {
    const offset = 0;
    this.view.setUint8(offset, value);
  }

  get market_record_idx(): number {
    return this.get_market_record_idx();
  }

  set market_record_idx(value: number) {
    this.set_market_record_idx(value);
  }

  get_token_program_idx(): number {
    const offset = 1;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_token_program_idx(value: number): void {
    const offset = 1;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get token_program_idx(): number {
    return this.get_token_program_idx();
  }

  set token_program_idx(value: number) {
    this.set_token_program_idx(value);
  }

  get_exchange_meta_account_idx(): number {
    const offset = 3;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_exchange_meta_account_idx(value: number): void {
    const offset = 3;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get exchange_meta_account_idx(): number {
    return this.get_exchange_meta_account_idx();
  }

  set exchange_meta_account_idx(value: number) {
    this.set_exchange_meta_account_idx(value);
  }

  get_quote_mint_idx(): number {
    const offset = 5;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_quote_mint_idx(value: number): void {
    const offset = 5;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get quote_mint_idx(): number {
    return this.get_quote_mint_idx();
  }

  set quote_mint_idx(value: number) {
    this.set_quote_mint_idx(value);
  }

  get_lot_size(): bigint {
    const offset = 7;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_lot_size(value: bigint): void {
    const offset = 7;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get lot_size(): bigint {
    return this.get_lot_size();
  }

  set lot_size(value: bigint) {
    this.set_lot_size(value);
  }

  get_tick_size(): bigint {
    const offset = 15;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_tick_size(value: bigint): void {
    const offset = 15;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get tick_size(): bigint {
    return this.get_tick_size();
  }

  set tick_size(value: bigint) {
    this.set_tick_size(value);
  }

  get_price_cap(): bigint {
    const offset = 23;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_price_cap(value: bigint): void {
    const offset = 23;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get price_cap(): bigint {
    return this.get_price_cap();
  }

  set price_cap(value: bigint) {
    this.set_price_cap(value);
  }

  get_max_position_lots(): bigint {
    const offset = 31;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_position_lots(value: bigint): void {
    const offset = 31;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_position_lots(): bigint {
    return this.get_max_position_lots();
  }

  set max_position_lots(value: bigint) {
    this.set_max_position_lots(value);
  }

  get_seat_arena_account_idx(): number {
    const offset = 39;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_seat_arena_account_idx(value: number): void {
    const offset = 39;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get seat_arena_account_idx(): number {
    return this.get_seat_arena_account_idx();
  }

  set seat_arena_account_idx(value: number) {
    this.set_seat_arena_account_idx(value);
  }

  get_order_arena_account_idx(): number {
    const offset = 41;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_order_arena_account_idx(value: number): void {
    const offset = 41;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get order_arena_account_idx(): number {
    return this.get_order_arena_account_idx();
  }

  set order_arena_account_idx(value: number) {
    this.set_order_arena_account_idx(value);
  }

  get_bids_cbook_account_idx(): number {
    const offset = 43;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_bids_cbook_account_idx(value: number): void {
    const offset = 43;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get bids_cbook_account_idx(): number {
    return this.get_bids_cbook_account_idx();
  }

  set bids_cbook_account_idx(value: number) {
    this.set_bids_cbook_account_idx(value);
  }

  get_asks_cbook_account_idx(): number {
    const offset = 45;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_asks_cbook_account_idx(value: number): void {
    const offset = 45;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get asks_cbook_account_idx(): number {
    return this.get_asks_cbook_account_idx();
  }

  set asks_cbook_account_idx(value: number) {
    this.set_asks_cbook_account_idx(value);
  }

  get_quote_vault_account_idx(): number {
    const offset = 47;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_quote_vault_account_idx(value: number): void {
    const offset = 47;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get quote_vault_account_idx(): number {
    return this.get_quote_vault_account_idx();
  }

  set quote_vault_account_idx(value: number) {
    this.set_quote_vault_account_idx(value);
  }

  get_market_authority_account_idx(): number {
    const offset = 49;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_market_authority_account_idx(value: number): void {
    const offset = 49;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get market_authority_account_idx(): number {
    return this.get_market_authority_account_idx();
  }

  set market_authority_account_idx(value: number) {
    this.set_market_authority_account_idx(value);
  }

  get_proof_sz_seat_arena(): number {
    const offset = 51;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_proof_sz_seat_arena(value: number): void {
    const offset = 51;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get proof_sz_seat_arena(): number {
    return this.get_proof_sz_seat_arena();
  }

  set proof_sz_seat_arena(value: number) {
    this.set_proof_sz_seat_arena(value);
  }

  get_proof_sz_order_arena(): number {
    const offset = 55;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_proof_sz_order_arena(value: number): void {
    const offset = 55;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get proof_sz_order_arena(): number {
    return this.get_proof_sz_order_arena();
  }

  set proof_sz_order_arena(value: number) {
    this.set_proof_sz_order_arena(value);
  }

  get_proof_sz_bids_cbook(): number {
    const offset = 59;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_proof_sz_bids_cbook(value: number): void {
    const offset = 59;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get proof_sz_bids_cbook(): number {
    return this.get_proof_sz_bids_cbook();
  }

  set proof_sz_bids_cbook(value: number) {
    this.set_proof_sz_bids_cbook(value);
  }

  get_proof_sz_asks_cbook(): number {
    const offset = 63;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_proof_sz_asks_cbook(value: number): void {
    const offset = 63;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get proof_sz_asks_cbook(): number {
    return this.get_proof_sz_asks_cbook();
  }

  set proof_sz_asks_cbook(value: number) {
    this.set_proof_sz_asks_cbook(value);
  }

  get_proof_sz_quote_vault(): number {
    const offset = 67;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_proof_sz_quote_vault(value: number): void {
    const offset = 67;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get proof_sz_quote_vault(): number {
    return this.get_proof_sz_quote_vault();
  }

  set proof_sz_quote_vault(value: number) {
    this.set_proof_sz_quote_vault(value);
  }

  get_oracle_feed_account_idx(): number {
    const offset = 71;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_oracle_feed_account_idx(value: number): void {
    const offset = 71;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get oracle_feed_account_idx(): number {
    return this.get_oracle_feed_account_idx();
  }

  set oracle_feed_account_idx(value: number) {
    this.set_oracle_feed_account_idx(value);
  }

  get_initial_margin_bps(): number {
    const offset = 73;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_initial_margin_bps(value: number): void {
    const offset = 73;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get initial_margin_bps(): number {
    return this.get_initial_margin_bps();
  }

  set initial_margin_bps(value: number) {
    this.set_initial_margin_bps(value);
  }

  get_maintenance_margin_bps(): number {
    const offset = 75;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_maintenance_margin_bps(value: number): void {
    const offset = 75;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get maintenance_margin_bps(): number {
    return this.get_maintenance_margin_bps();
  }

  set maintenance_margin_bps(value: number) {
    this.set_maintenance_margin_bps(value);
  }

  get_liquidation_fee_bps(): number {
    const offset = 77;
    return this.view.getUint16(offset, true); /* little-endian */
  }

  set_liquidation_fee_bps(value: number): void {
    const offset = 77;
    this.view.setUint16(offset, value, true); /* little-endian */
  }

  get liquidation_fee_bps(): number {
    return this.get_liquidation_fee_bps();
  }

  set liquidation_fee_bps(value: number) {
    this.set_liquidation_fee_bps(value);
  }

  get_mark_num(): bigint {
    const offset = 79;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_num(value: bigint): void {
    const offset = 79;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_num(): bigint {
    return this.get_mark_num();
  }

  set mark_num(value: bigint) {
    this.set_mark_num(value);
  }

  get_mark_den(): bigint {
    const offset = 87;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_mark_den(value: bigint): void {
    const offset = 87;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get mark_den(): bigint {
    return this.get_mark_den();
  }

  set mark_den(value: bigint) {
    this.set_mark_den(value);
  }

  get_oracle_exponent(): number {
    const offset = 95;
    return this.view.getInt32(offset, true); /* little-endian */
  }

  set_oracle_exponent(value: number): void {
    const offset = 95;
    this.view.setInt32(offset, value, true); /* little-endian */
  }

  get oracle_exponent(): number {
    return this.get_oracle_exponent();
  }

  set oracle_exponent(value: number) {
    this.set_oracle_exponent(value);
  }

  get_max_orders_per_seat(): number {
    const offset = 99;
    return this.view.getUint32(offset, true); /* little-endian */
  }

  set_max_orders_per_seat(value: number): void {
    const offset = 99;
    this.view.setUint32(offset, value, true); /* little-endian */
  }

  get max_orders_per_seat(): number {
    return this.get_max_orders_per_seat();
  }

  set max_orders_per_seat(value: number) {
    this.set_max_orders_per_seat(value);
  }

  get_max_mark_age_ns(): bigint {
    const offset = 103;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_max_mark_age_ns(value: bigint): void {
    const offset = 103;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get max_mark_age_ns(): bigint {
    return this.get_max_mark_age_ns();
  }

  set max_mark_age_ns(value: bigint) {
    this.set_max_mark_age_ns(value);
  }

  get_seat_bond(): bigint {
    const offset = 111;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_seat_bond(value: bigint): void {
    const offset = 111;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get seat_bond(): bigint {
    return this.get_seat_bond();
  }

  set seat_bond(value: bigint) {
    this.set_seat_bond(value);
  }

  get_proof_seat_arena_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz_seat_arena"));
  }

  get_proof_seat_arena_at(index: number): number {
    const offset = 119;
    return this.view.getUint8(offset + index * 1);
  }

  get_proof_seat_arena(): number[] {
    const len = this.get_proof_seat_arena_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_proof_seat_arena_at(i));
    }
    return result;
  }

  set_proof_seat_arena_at(index: number, value: number): void {
    const offset = 119;
    this.view.setUint8((offset + index * 1), value);
  }

  set_proof_seat_arena(value: number[]): void {
    const len = Math.min(this.get_proof_seat_arena_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_proof_seat_arena_at(i, value[i]);
    }
  }

  get proof_seat_arena(): number[] {
    return this.get_proof_seat_arena();
  }

  set proof_seat_arena(value: number[]) {
    this.set_proof_seat_arena(value);
  }

  get_proof_order_arena_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz_order_arena"));
  }

  get_proof_order_arena_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("proof_order_arena");
    return this.view.getUint8(offset + index * 1);
  }

  get_proof_order_arena(): number[] {
    const len = this.get_proof_order_arena_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_proof_order_arena_at(i));
    }
    return result;
  }

  set_proof_order_arena_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("proof_order_arena");
    this.view.setUint8((offset + index * 1), value);
  }

  set_proof_order_arena(value: number[]): void {
    const len = Math.min(this.get_proof_order_arena_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_proof_order_arena_at(i, value[i]);
    }
  }

  get proof_order_arena(): number[] {
    return this.get_proof_order_arena();
  }

  set proof_order_arena(value: number[]) {
    this.set_proof_order_arena(value);
  }

  get_proof_bids_cbook_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz_bids_cbook"));
  }

  get_proof_bids_cbook_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("proof_bids_cbook");
    return this.view.getUint8(offset + index * 1);
  }

  get_proof_bids_cbook(): number[] {
    const len = this.get_proof_bids_cbook_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_proof_bids_cbook_at(i));
    }
    return result;
  }

  set_proof_bids_cbook_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("proof_bids_cbook");
    this.view.setUint8((offset + index * 1), value);
  }

  set_proof_bids_cbook(value: number[]): void {
    const len = Math.min(this.get_proof_bids_cbook_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_proof_bids_cbook_at(i, value[i]);
    }
  }

  get proof_bids_cbook(): number[] {
    return this.get_proof_bids_cbook();
  }

  set proof_bids_cbook(value: number[]) {
    this.set_proof_bids_cbook(value);
  }

  get_proof_asks_cbook_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz_asks_cbook"));
  }

  get_proof_asks_cbook_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("proof_asks_cbook");
    return this.view.getUint8(offset + index * 1);
  }

  get_proof_asks_cbook(): number[] {
    const len = this.get_proof_asks_cbook_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_proof_asks_cbook_at(i));
    }
    return result;
  }

  set_proof_asks_cbook_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("proof_asks_cbook");
    this.view.setUint8((offset + index * 1), value);
  }

  set_proof_asks_cbook(value: number[]): void {
    const len = Math.min(this.get_proof_asks_cbook_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_proof_asks_cbook_at(i, value[i]);
    }
  }

  get proof_asks_cbook(): number[] {
    return this.get_proof_asks_cbook();
  }

  set proof_asks_cbook(value: number[]) {
    this.set_proof_asks_cbook(value);
  }

  get_proof_quote_vault_length(): number {
    return __tnCountNumber(this.__tnResolveFieldRefU64("proof_sz_quote_vault"));
  }

  get_proof_quote_vault_at(index: number): number {
    const offset = this.__tnGetDynamicOffset("proof_quote_vault");
    return this.view.getUint8(offset + index * 1);
  }

  get_proof_quote_vault(): number[] {
    const len = this.get_proof_quote_vault_length();
    const result: number[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.get_proof_quote_vault_at(i));
    }
    return result;
  }

  set_proof_quote_vault_at(index: number, value: number): void {
    const offset = this.__tnGetDynamicOffset("proof_quote_vault");
    this.view.setUint8((offset + index * 1), value);
  }

  set_proof_quote_vault(value: number[]): void {
    const len = Math.min(this.get_proof_quote_vault_length(), value.length);
    for (let i = 0; i < len; i++) {
      this.set_proof_quote_vault_at(i, value[i]);
    }
  }

  get proof_quote_vault(): number[] {
    return this.get_proof_quote_vault();
  }

  set proof_quote_vault(value: number[]) {
    this.set_proof_quote_vault(value);
  }
  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_MarketCreateInstruction.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_MarketCreateInstruction, buffer, __tnParams);
  }

  static __tnInvokeFootprint(__tnParams: Record<string, bigint>): bigint {
    return this.__tnFootprintInternal(__tnParams);
  }

  static __tnInvokeValidate(buffer: Uint8Array, __tnParams: Record<string, bigint>): __TnValidateResult {
    return this.__tnValidateInternal(buffer, __tnParams);
  }

  static footprintIr(proof_asks_cbook_proof_sz_asks_cbook: number | bigint, proof_bids_cbook_proof_sz_bids_cbook: number | bigint, proof_order_arena_proof_sz_order_arena: number | bigint, proof_quote_vault_proof_sz_quote_vault: number | bigint, proof_seat_arena_proof_sz_seat_arena: number | bigint): bigint {
    const params = MarketCreateInstruction.Params.fromValues({
      proof_asks_cbook_proof_sz_asks_cbook: proof_asks_cbook_proof_sz_asks_cbook,
      proof_bids_cbook_proof_sz_bids_cbook: proof_bids_cbook_proof_sz_bids_cbook,
      proof_order_arena_proof_sz_order_arena: proof_order_arena_proof_sz_order_arena,
      proof_quote_vault_proof_sz_quote_vault: proof_quote_vault_proof_sz_quote_vault,
      proof_seat_arena_proof_sz_seat_arena: proof_seat_arena_proof_sz_seat_arena,
    });
    return this.footprintIrFromParams(params);
  }

  private static __tnPackParams(params: MarketCreateInstruction.Params): Record<string, bigint> {
    const record: Record<string, bigint> = Object.create(null);
    record["proof_asks_cbook.proof_sz_asks_cbook"] = params.proof_asks_cbook_proof_sz_asks_cbook;
    record["proof_bids_cbook.proof_sz_bids_cbook"] = params.proof_bids_cbook_proof_sz_bids_cbook;
    record["proof_order_arena.proof_sz_order_arena"] = params.proof_order_arena_proof_sz_order_arena;
    record["proof_quote_vault.proof_sz_quote_vault"] = params.proof_quote_vault_proof_sz_quote_vault;
    record["proof_seat_arena.proof_sz_seat_arena"] = params.proof_seat_arena_proof_sz_seat_arena;
    return record;
  }

  static footprintIrFromParams(params: MarketCreateInstruction.Params): bigint {
    const __tnParams = this.__tnPackParams(params);
    return this.__tnFootprintInternal(__tnParams);
  }

  static footprintFromParams(params: MarketCreateInstruction.Params): number {
    const irResult = this.footprintIrFromParams(params);
    const maxSafe = __tnToBigInt(Number.MAX_SAFE_INTEGER);
    if (__tnBigIntGreaterThan(irResult, maxSafe)) throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for MarketCreateInstruction');
    return __tnBigIntToNumber(irResult, 'MarketCreateInstruction::footprintFromParams');
  }

  static footprintFromValues(input: { proof_asks_cbook_proof_sz_asks_cbook: number | bigint, proof_bids_cbook_proof_sz_bids_cbook: number | bigint, proof_order_arena_proof_sz_order_arena: number | bigint, proof_quote_vault_proof_sz_quote_vault: number | bigint, proof_seat_arena_proof_sz_seat_arena: number | bigint }): number {
    const params = MarketCreateInstruction.params(input);
    return this.footprintFromParams(params);
  }

  static footprint(params: MarketCreateInstruction.Params): number {
    return this.footprintFromParams(params);
  }

  static validate(buffer: Uint8Array, opts?: { params?: MarketCreateInstruction.Params }): { ok: boolean; code?: string; consumed?: number; params?: MarketCreateInstruction.Params } {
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
      return { ok: false, code: irResult.code, consumed: irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarketCreateInstruction::validate') : undefined, params };
    }
    const consumed = irResult.consumed ? __tnBigIntToNumber(irResult.consumed, 'MarketCreateInstruction::validate') : undefined;
    return { ok: true, consumed, params };
  }

  static from_array(buffer: Uint8Array, opts?: { params?: MarketCreateInstruction.Params }): MarketCreateInstruction | null {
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
    const state = new MarketCreateInstruction(buffer, cached);
    return state;
  }


}

export namespace MarketCreateInstruction {
  export type Params = {
    /** ABI path: proof_asks_cbook.proof_sz_asks_cbook */
    readonly proof_asks_cbook_proof_sz_asks_cbook: bigint;
    /** ABI path: proof_bids_cbook.proof_sz_bids_cbook */
    readonly proof_bids_cbook_proof_sz_bids_cbook: bigint;
    /** ABI path: proof_order_arena.proof_sz_order_arena */
    readonly proof_order_arena_proof_sz_order_arena: bigint;
    /** ABI path: proof_quote_vault.proof_sz_quote_vault */
    readonly proof_quote_vault_proof_sz_quote_vault: bigint;
    /** ABI path: proof_seat_arena.proof_sz_seat_arena */
    readonly proof_seat_arena_proof_sz_seat_arena: bigint;
  };

  export const ParamKeys = Object.freeze({
    proof_asks_cbook_proof_sz_asks_cbook: "proof_asks_cbook.proof_sz_asks_cbook",
    proof_bids_cbook_proof_sz_bids_cbook: "proof_bids_cbook.proof_sz_bids_cbook",
    proof_order_arena_proof_sz_order_arena: "proof_order_arena.proof_sz_order_arena",
    proof_quote_vault_proof_sz_quote_vault: "proof_quote_vault.proof_sz_quote_vault",
    proof_seat_arena_proof_sz_seat_arena: "proof_seat_arena.proof_sz_seat_arena",
  } as const);

  export const Params = {
    fromValues(input: { proof_asks_cbook_proof_sz_asks_cbook: number | bigint, proof_bids_cbook_proof_sz_bids_cbook: number | bigint, proof_order_arena_proof_sz_order_arena: number | bigint, proof_quote_vault_proof_sz_quote_vault: number | bigint, proof_seat_arena_proof_sz_seat_arena: number | bigint }): Params {
      return {
        proof_asks_cbook_proof_sz_asks_cbook: __tnToBigInt(input.proof_asks_cbook_proof_sz_asks_cbook),
        proof_bids_cbook_proof_sz_bids_cbook: __tnToBigInt(input.proof_bids_cbook_proof_sz_bids_cbook),
        proof_order_arena_proof_sz_order_arena: __tnToBigInt(input.proof_order_arena_proof_sz_order_arena),
        proof_quote_vault_proof_sz_quote_vault: __tnToBigInt(input.proof_quote_vault_proof_sz_quote_vault),
        proof_seat_arena_proof_sz_seat_arena: __tnToBigInt(input.proof_seat_arena_proof_sz_seat_arena),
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

  export function params(input: { proof_asks_cbook_proof_sz_asks_cbook: number | bigint, proof_bids_cbook_proof_sz_bids_cbook: number | bigint, proof_order_arena_proof_sz_order_arena: number | bigint, proof_quote_vault_proof_sz_quote_vault: number | bigint, proof_seat_arena_proof_sz_seat_arena: number | bigint }): Params {
    return Params.fromValues(input);
  }
}

export class MarketCreateInstructionBuilder {
  private buffer: Uint8Array;
  private view: DataView;
  private __tnCachedParams: MarketCreateInstruction.Params | null = null;
  private __tnLastBuffer: Uint8Array | null = null;
  private __tnLastParams: MarketCreateInstruction.Params | null = null;
  private __tnFam_proof_seat_arena: Uint8Array | null = null;
  private __tnFam_proof_seat_arenaCount: number | null = null;
  private __tnFamWriter_proof_seat_arena?: __TnFamWriterResult<MarketCreateInstructionBuilder>;
  private __tnFam_proof_order_arena: Uint8Array | null = null;
  private __tnFam_proof_order_arenaCount: number | null = null;
  private __tnFamWriter_proof_order_arena?: __TnFamWriterResult<MarketCreateInstructionBuilder>;
  private __tnFam_proof_bids_cbook: Uint8Array | null = null;
  private __tnFam_proof_bids_cbookCount: number | null = null;
  private __tnFamWriter_proof_bids_cbook?: __TnFamWriterResult<MarketCreateInstructionBuilder>;
  private __tnFam_proof_asks_cbook: Uint8Array | null = null;
  private __tnFam_proof_asks_cbookCount: number | null = null;
  private __tnFamWriter_proof_asks_cbook?: __TnFamWriterResult<MarketCreateInstructionBuilder>;
  private __tnFam_proof_quote_vault: Uint8Array | null = null;
  private __tnFam_proof_quote_vaultCount: number | null = null;
  private __tnFamWriter_proof_quote_vault?: __TnFamWriterResult<MarketCreateInstructionBuilder>;

  constructor() {
    this.buffer = new Uint8Array(119);
    this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
  }

  private __tnInvalidate(): void {
    this.__tnCachedParams = null;
    this.__tnLastBuffer = null;
    this.__tnLastParams = null;
  }

  set_market_record_idx(value: number): this {
    this.view.setUint8(0, value);
    this.__tnInvalidate();
    return this;
  }

  set_token_program_idx(value: number): this {
    this.view.setUint16(1, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_exchange_meta_account_idx(value: number): this {
    this.view.setUint16(3, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_quote_mint_idx(value: number): this {
    this.view.setUint16(5, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_lot_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(7, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_tick_size(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(15, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_price_cap(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(23, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_max_position_lots(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(31, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_seat_arena_account_idx(value: number): this {
    this.view.setUint16(39, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_order_arena_account_idx(value: number): this {
    this.view.setUint16(41, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_bids_cbook_account_idx(value: number): this {
    this.view.setUint16(43, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_asks_cbook_account_idx(value: number): this {
    this.view.setUint16(45, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_quote_vault_account_idx(value: number): this {
    this.view.setUint16(47, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_market_authority_account_idx(value: number): this {
    this.view.setUint16(49, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz_seat_arena(value: number): this {
    this.view.setUint32(51, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz_order_arena(value: number): this {
    this.view.setUint32(55, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz_bids_cbook(value: number): this {
    this.view.setUint32(59, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz_asks_cbook(value: number): this {
    this.view.setUint32(63, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_proof_sz_quote_vault(value: number): this {
    this.view.setUint32(67, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_oracle_feed_account_idx(value: number): this {
    this.view.setUint16(71, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_initial_margin_bps(value: number): this {
    this.view.setUint16(73, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_maintenance_margin_bps(value: number): this {
    this.view.setUint16(75, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_liquidation_fee_bps(value: number): this {
    this.view.setUint16(77, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_mark_num(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(79, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_mark_den(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(87, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_oracle_exponent(value: number): this {
    this.view.setInt32(95, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_max_orders_per_seat(value: number): this {
    this.view.setUint32(99, value, true);
    this.__tnInvalidate();
    return this;
  }

  set_max_mark_age_ns(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(103, cast, true);
    this.__tnInvalidate();
    return this;
  }

  set_seat_bond(value: bigint): this {
    const cast = __tnToBigInt(value);
    this.view.setBigUint64(111, cast, true);
    this.__tnInvalidate();
    return this;
  }

  proof_seat_arena(): __TnFamWriterResult<MarketCreateInstructionBuilder> {
    if (!this.__tnFamWriter_proof_seat_arena) {
      this.__tnFamWriter_proof_seat_arena = __tnCreateFamWriter(this, "proof_seat_arena", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarketCreateInstructionBuilder: proof_seat_arena has more than 4294967295 elements");
        this.__tnFam_proof_seat_arena = bytes;
        this.__tnFam_proof_seat_arenaCount = elementCount;
        this.set_proof_sz_seat_arena(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof_seat_arena!;
  }

  proof_order_arena(): __TnFamWriterResult<MarketCreateInstructionBuilder> {
    if (!this.__tnFamWriter_proof_order_arena) {
      this.__tnFamWriter_proof_order_arena = __tnCreateFamWriter(this, "proof_order_arena", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarketCreateInstructionBuilder: proof_order_arena has more than 4294967295 elements");
        this.__tnFam_proof_order_arena = bytes;
        this.__tnFam_proof_order_arenaCount = elementCount;
        this.set_proof_sz_order_arena(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof_order_arena!;
  }

  proof_bids_cbook(): __TnFamWriterResult<MarketCreateInstructionBuilder> {
    if (!this.__tnFamWriter_proof_bids_cbook) {
      this.__tnFamWriter_proof_bids_cbook = __tnCreateFamWriter(this, "proof_bids_cbook", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarketCreateInstructionBuilder: proof_bids_cbook has more than 4294967295 elements");
        this.__tnFam_proof_bids_cbook = bytes;
        this.__tnFam_proof_bids_cbookCount = elementCount;
        this.set_proof_sz_bids_cbook(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof_bids_cbook!;
  }

  proof_asks_cbook(): __TnFamWriterResult<MarketCreateInstructionBuilder> {
    if (!this.__tnFamWriter_proof_asks_cbook) {
      this.__tnFamWriter_proof_asks_cbook = __tnCreateFamWriter(this, "proof_asks_cbook", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarketCreateInstructionBuilder: proof_asks_cbook has more than 4294967295 elements");
        this.__tnFam_proof_asks_cbook = bytes;
        this.__tnFam_proof_asks_cbookCount = elementCount;
        this.set_proof_sz_asks_cbook(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof_asks_cbook!;
  }

  proof_quote_vault(): __TnFamWriterResult<MarketCreateInstructionBuilder> {
    if (!this.__tnFamWriter_proof_quote_vault) {
      this.__tnFamWriter_proof_quote_vault = __tnCreateFamWriter(this, "proof_quote_vault", (payload) => {
        const bytes = new Uint8Array(payload);
        const elementCount = bytes.length;
        if (elementCount > 4294967295) throw new Error("MarketCreateInstructionBuilder: proof_quote_vault has more than 4294967295 elements");
        this.__tnFam_proof_quote_vault = bytes;
        this.__tnFam_proof_quote_vaultCount = elementCount;
        this.set_proof_sz_quote_vault(elementCount);
        this.__tnInvalidate();
      });
    }
    return this.__tnFamWriter_proof_quote_vault!;
  }

  private __tnSyncLengths(): void {
    if (this.__tnFam_proof_seat_arenaCount !== null) this.set_proof_sz_seat_arena(this.__tnFam_proof_seat_arenaCount);
    if (this.__tnFam_proof_order_arenaCount !== null) this.set_proof_sz_order_arena(this.__tnFam_proof_order_arenaCount);
    if (this.__tnFam_proof_bids_cbookCount !== null) this.set_proof_sz_bids_cbook(this.__tnFam_proof_bids_cbookCount);
    if (this.__tnFam_proof_asks_cbookCount !== null) this.set_proof_sz_asks_cbook(this.__tnFam_proof_asks_cbookCount);
    if (this.__tnFam_proof_quote_vaultCount !== null) this.set_proof_sz_quote_vault(this.__tnFam_proof_quote_vaultCount);
  }

  build(): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MarketCreateInstruction.footprintFromParams(params);
    const buffer = new Uint8Array(size);
    this.__tnWriteInto(buffer);
    this.__tnValidateOrThrow(buffer, params);
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    this.__tnSyncLengths();
    const params = this.__tnComputeParams();
    const size = MarketCreateInstruction.footprintFromParams(params);
    if (target.length - offset < size) throw new Error("MarketCreateInstructionBuilder: target buffer too small");
    const slice = target.subarray(offset, offset + size);
    this.__tnWriteInto(slice);
    this.__tnValidateOrThrow(slice, params);
    return target;
  }

  finish(): MarketCreateInstruction {
    const buffer = this.build();
    const params = this.__tnLastParams ?? this.__tnComputeParams();
    const view = MarketCreateInstruction.from_array(buffer, { params });
    if (!view) throw new Error("MarketCreateInstructionBuilder: failed to finalize view");
    return view;
  }

  finishView(): MarketCreateInstruction {
    return this.finish();
  }

  dynamicParams(): MarketCreateInstruction.Params {
    return this.__tnComputeParams();
  }

  private __tnComputeParams(): MarketCreateInstruction.Params {
    if (this.__tnCachedParams) return this.__tnCachedParams;
    const params = MarketCreateInstruction.Params.fromValues({
      proof_asks_cbook_proof_sz_asks_cbook: (() => { if (this.__tnFam_proof_asks_cbookCount === null) throw new Error("MarketCreateInstructionBuilder: field 'proof_asks_cbook' must be written before computing params"); return __tnToBigInt(this.__tnFam_proof_asks_cbookCount); })(),
      proof_bids_cbook_proof_sz_bids_cbook: (() => { if (this.__tnFam_proof_bids_cbookCount === null) throw new Error("MarketCreateInstructionBuilder: field 'proof_bids_cbook' must be written before computing params"); return __tnToBigInt(this.__tnFam_proof_bids_cbookCount); })(),
      proof_order_arena_proof_sz_order_arena: (() => { if (this.__tnFam_proof_order_arenaCount === null) throw new Error("MarketCreateInstructionBuilder: field 'proof_order_arena' must be written before computing params"); return __tnToBigInt(this.__tnFam_proof_order_arenaCount); })(),
      proof_quote_vault_proof_sz_quote_vault: (() => { if (this.__tnFam_proof_quote_vaultCount === null) throw new Error("MarketCreateInstructionBuilder: field 'proof_quote_vault' must be written before computing params"); return __tnToBigInt(this.__tnFam_proof_quote_vaultCount); })(),
      proof_seat_arena_proof_sz_seat_arena: (() => { if (this.__tnFam_proof_seat_arenaCount === null) throw new Error("MarketCreateInstructionBuilder: field 'proof_seat_arena' must be written before computing params"); return __tnToBigInt(this.__tnFam_proof_seat_arenaCount); })(),
    });
    this.__tnCachedParams = params;
    return params;
  }

  private __tnWriteInto(target: Uint8Array): void {
    target.set(this.buffer, 0);
    let cursor = this.buffer.length;
    const __tnLocal_proof_seat_arena_bytes = this.__tnFam_proof_seat_arena;
    if (!__tnLocal_proof_seat_arena_bytes) throw new Error("MarketCreateInstructionBuilder: field 'proof_seat_arena' must be written before build");
    target.set(__tnLocal_proof_seat_arena_bytes, cursor);
    cursor += __tnLocal_proof_seat_arena_bytes.length;
    const __tnLocal_proof_order_arena_bytes = this.__tnFam_proof_order_arena;
    if (!__tnLocal_proof_order_arena_bytes) throw new Error("MarketCreateInstructionBuilder: field 'proof_order_arena' must be written before build");
    target.set(__tnLocal_proof_order_arena_bytes, cursor);
    cursor += __tnLocal_proof_order_arena_bytes.length;
    const __tnLocal_proof_bids_cbook_bytes = this.__tnFam_proof_bids_cbook;
    if (!__tnLocal_proof_bids_cbook_bytes) throw new Error("MarketCreateInstructionBuilder: field 'proof_bids_cbook' must be written before build");
    target.set(__tnLocal_proof_bids_cbook_bytes, cursor);
    cursor += __tnLocal_proof_bids_cbook_bytes.length;
    const __tnLocal_proof_asks_cbook_bytes = this.__tnFam_proof_asks_cbook;
    if (!__tnLocal_proof_asks_cbook_bytes) throw new Error("MarketCreateInstructionBuilder: field 'proof_asks_cbook' must be written before build");
    target.set(__tnLocal_proof_asks_cbook_bytes, cursor);
    cursor += __tnLocal_proof_asks_cbook_bytes.length;
    const __tnLocal_proof_quote_vault_bytes = this.__tnFam_proof_quote_vault;
    if (!__tnLocal_proof_quote_vault_bytes) throw new Error("MarketCreateInstructionBuilder: field 'proof_quote_vault' must be written before build");
    target.set(__tnLocal_proof_quote_vault_bytes, cursor);
    cursor += __tnLocal_proof_quote_vault_bytes.length;
  }

  private __tnValidateOrThrow(buffer: Uint8Array, params: MarketCreateInstruction.Params): void {
    const result = MarketCreateInstruction.validate(buffer, { params });
    if (!result.ok) {
      throw new Error(`${ MarketCreateInstruction }Builder: builder produced invalid buffer (code=${result.code ?? "unknown"})`);
    }
    this.__tnLastParams = result.params ?? params;
    this.__tnLastBuffer = buffer;
  }
}

__tnRegisterFootprint("MarketCreateInstruction", (params) => MarketCreateInstruction.__tnInvokeFootprint(params));
__tnRegisterValidate("MarketCreateInstruction", (buffer, params) => MarketCreateInstruction.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("MarketCreateInstruction", (buffer) => { const result = MarketCreateInstruction.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
