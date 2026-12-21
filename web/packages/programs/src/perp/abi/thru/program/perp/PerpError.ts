/* Auto-generated TypeScript code */
/* WARNING: Do not modify this file directly. It is generated from ABI definitions. */

import type {
  __TnValidateResult,
  __TnVariantDescriptor,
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
  __tnTagEquals,
  __tnToBigInt,
  __tnU64,
  __tnValidateIrTree,
} from "./types.runtime";

/* ----- TYPE DEFINITION FOR PerpError ----- */

const __tn_ir_PerpError = {
  typeName: "PerpError",
  root: { op: "const", value: 8n }
} as const;

export class PerpError_error_invalid_instr_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_instr_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_instr_size_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_instr_size_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_instr_type_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_instr_type_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_instr_type_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_instr_type_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_exchange_init_proof_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_exchange_init_proof_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_exchange_init_proof_size_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_exchange_init_proof_size_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_status_flags_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_status_flags_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_status_flags_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_status_flags_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_indivisible_price_ticks_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_indivisible_price_ticks_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_indivisible_price_ticks_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_indivisible_price_ticks_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_indivisible_qty_lots_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_indivisible_qty_lots_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_indivisible_qty_lots_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_indivisible_qty_lots_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_over_max_price_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_over_max_price_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_over_max_price_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_over_max_price_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_lot_or_tick_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_lot_or_tick_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_lot_or_tick_size_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_lot_or_tick_size_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_gtt_order_expired_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_gtt_order_expired_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_gtt_order_expired_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_gtt_order_expired_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_order_id_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_order_id_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_order_id_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_order_id_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_client_id_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_client_id_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_client_id_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_client_id_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_modify_increase_not_allowed_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_modify_increase_not_allowed_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_modify_increase_not_allowed_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_modify_increase_not_allowed_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_ask_bid_side_undef_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_ask_bid_side_undef_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_ask_bid_side_undef_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_ask_bid_side_undef_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_cbook_full_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_cbook_full_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_cbook_full_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_cbook_full_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_ob_side_state_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_ob_side_state_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_ob_side_state_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_ob_side_state_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_insufficient_funds_quote_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_insufficient_funds_quote_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_insufficient_funds_quote_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_insufficient_funds_quote_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_deposits_frozen_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_deposits_frozen_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_deposits_frozen_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_deposits_frozen_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_withdrawals_frozen_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_withdrawals_frozen_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_withdrawals_frozen_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_withdrawals_frozen_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_paused_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_paused_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_paused_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_paused_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_postonly_mode_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_postonly_mode_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_postonly_mode_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_postonly_mode_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seat_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seat_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seat_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seat_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seat_arena_data_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seat_arena_data_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seat_arena_data_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seat_arena_data_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seat_arena_full_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seat_arena_full_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seat_arena_full_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seat_arena_full_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_entry_idx_out_of_bounds_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_entry_idx_out_of_bounds_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_entry_idx_out_of_bounds_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_entry_idx_out_of_bounds_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_reserved_seat_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_reserved_seat_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_reserved_seat_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_reserved_seat_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_arena_entry_not_active_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_arena_entry_not_active_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_arena_entry_not_active_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_arena_entry_not_active_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_arena_full_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_arena_full_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_arena_full_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_arena_full_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_account_type_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_account_type_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_account_type_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_account_type_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_account_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_account_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_account_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_account_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_vault_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_vault_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_vault_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_vault_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_meta_invalid_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_meta_invalid_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_meta_invalid_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_meta_invalid_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_meta_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_meta_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_meta_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_meta_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_meta_wrong_owner_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_meta_wrong_owner_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_meta_wrong_owner_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_meta_wrong_owner_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_meta_invalid_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_meta_invalid_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_meta_invalid_size_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_meta_invalid_size_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_meta_invalid_account_type_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_meta_invalid_account_type_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_meta_invalid_account_type_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_meta_invalid_account_type_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_program_meta_invalid_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_program_meta_invalid_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_program_meta_invalid_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_program_meta_invalid_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_program_meta_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_program_meta_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_program_meta_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_program_meta_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_program_meta_wrong_owner_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_program_meta_wrong_owner_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_program_meta_wrong_owner_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_program_meta_wrong_owner_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_program_meta_invalid_size_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_program_meta_invalid_size_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_program_meta_invalid_size_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_program_meta_invalid_size_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_token_program_invalid_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_token_program_invalid_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_token_program_invalid_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_token_program_invalid_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_token_program_not_found_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_token_program_not_found_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_token_program_not_found_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_token_program_not_found_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_token_account_not_program_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_token_account_not_program_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_token_account_not_program_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_token_account_not_program_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_token_program_not_canonical_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_token_program_not_canonical_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_token_program_not_canonical_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_token_program_not_canonical_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_token_program_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_token_program_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_token_program_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_token_program_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_seat_auth_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_seat_auth_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_seat_auth_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_seat_auth_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_quote_vault_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_quote_vault_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_quote_vault_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_quote_vault_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_market_auth_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_market_auth_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_market_auth_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_market_auth_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_order_arena_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_order_arena_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_order_arena_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_order_arena_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_bids_cbook_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_bids_cbook_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_bids_cbook_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_bids_cbook_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_asks_cbook_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_asks_cbook_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_asks_cbook_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_asks_cbook_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_exchange_meta_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_exchange_meta_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_exchange_meta_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_exchange_meta_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mismatch_program_pubkey_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mismatch_program_pubkey_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mismatch_program_pubkey_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mismatch_program_pubkey_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_unauthorized_seat_auth_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_unauthorized_seat_auth_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_unauthorized_seat_auth_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_unauthorized_seat_auth_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_unauthorized_market_auth_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_unauthorized_market_auth_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_unauthorized_market_auth_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_unauthorized_market_auth_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_unauthorized_wallet_owner_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_unauthorized_wallet_owner_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_unauthorized_wallet_owner_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_unauthorized_wallet_owner_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_auth_invalid_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_auth_invalid_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_auth_invalid_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_auth_invalid_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_auth_not_signer_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_auth_not_signer_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_auth_not_signer_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_auth_not_signer_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_auth_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_auth_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_auth_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_auth_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_admin_invalid_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_admin_invalid_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_admin_invalid_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_admin_invalid_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_admin_not_signer_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_admin_not_signer_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_admin_not_signer_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_admin_not_signer_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_exchange_admin_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_exchange_admin_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_exchange_admin_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_exchange_admin_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_new_exchange_admin_invalid_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_new_exchange_admin_invalid_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_new_exchange_admin_invalid_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_new_exchange_admin_invalid_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_market_record_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_market_record_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_market_record_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_market_record_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_record_missing_seat_authority_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_record_missing_seat_authority_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_record_missing_seat_authority_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_record_missing_seat_authority_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_record_missing_seat_arena_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_record_missing_seat_arena_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_record_missing_seat_arena_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_record_missing_seat_arena_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_record_missing_market_auth_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_record_missing_market_auth_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_record_missing_market_auth_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_record_missing_market_auth_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_record_mismatch_seat_idx_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_record_mismatch_seat_idx_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_record_mismatch_seat_idx_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_record_mismatch_seat_idx_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_price_above_cap_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_price_above_cap_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_price_above_cap_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_price_above_cap_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_price_cap_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_price_cap_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_price_cap_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_price_cap_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_position_limit_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_position_limit_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_position_limit_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_position_limit_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_position_limit_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_position_limit_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_position_limit_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_position_limit_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_arith_overflow_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_arith_overflow_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_arith_overflow_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_arith_overflow_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_oracle_missing_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_oracle_missing_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_oracle_missing_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_oracle_missing_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_oracle_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_oracle_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_oracle_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_oracle_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_oracle_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_oracle_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_oracle_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_oracle_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_oracle_stale_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_oracle_stale_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_oracle_stale_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_oracle_stale_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_invalid_margin_params_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_invalid_margin_params_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_invalid_margin_params_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_invalid_margin_params_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_not_liquidatable_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_not_liquidatable_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_not_liquidatable_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_not_liquidatable_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_self_liquidation_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_self_liquidation_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_self_liquidation_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_self_liquidation_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_funding_disabled_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_funding_disabled_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_funding_disabled_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_funding_disabled_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_funding_update_not_alone_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_funding_update_not_alone_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_funding_update_not_alone_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_funding_update_not_alone_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_account_missing_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_account_missing_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_account_missing_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_account_missing_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_link_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_link_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_link_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_link_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_link_limit_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_link_limit_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_link_limit_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_link_limit_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_already_linked_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_already_linked_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_already_linked_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_already_linked_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_vault_mismatch_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_vault_mismatch_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_vault_mismatch_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_vault_mismatch_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_seat_not_flat_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_seat_not_flat_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_seat_not_flat_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_seat_not_flat_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_account_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_account_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_account_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_account_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_margin_unauthorized_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_margin_unauthorized_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_margin_unauthorized_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_margin_unauthorized_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_nothing_resolved_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_nothing_resolved_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_nothing_resolved_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_nothing_resolved_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_risk_param_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_risk_param_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_risk_param_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_risk_param_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_fee_param_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_fee_param_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_fee_param_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_fee_param_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_fee_seat_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_fee_seat_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_fee_seat_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_fee_seat_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_builder_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_builder_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_builder_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_builder_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_fee_claim_blocked_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_fee_claim_blocked_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_fee_claim_blocked_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_fee_claim_blocked_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_platform_config_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_platform_config_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_platform_config_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_platform_config_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_platform_config_missing_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_platform_config_missing_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_platform_config_missing_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_platform_config_missing_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_platform_unauthorized_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_platform_unauthorized_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_platform_unauthorized_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_platform_unauthorized_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_platform_param_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_platform_param_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_platform_param_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_platform_param_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_platform_not_due_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_platform_not_due_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_platform_not_due_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_platform_not_due_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_fee_out_of_bounds_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_fee_out_of_bounds_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_fee_out_of_bounds_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_fee_out_of_bounds_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_platform_claim_blocked_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_platform_claim_blocked_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_platform_claim_blocked_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_platform_claim_blocked_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_source_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_source_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_source_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_source_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_param_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_param_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_param_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_param_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_account_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_account_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_account_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_account_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_market_not_fresh_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_market_not_fresh_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_market_not_fresh_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_market_not_fresh_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_phase_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_phase_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_phase_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_phase_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_notice_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_notice_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_notice_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_notice_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_not_due_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_not_due_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_not_due_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_not_due_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_not_converged_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_not_converged_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_not_converged_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_not_converged_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_market_expired_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_market_expired_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_market_expired_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_market_expired_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_reduce_only_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_reduce_only_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_reduce_only_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_reduce_only_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_isolated_only_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_isolated_only_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_isolated_only_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_isolated_only_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_locked_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_locked_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_locked_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_locked_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_loosen_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_loosen_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_loosen_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_loosen_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seed_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seed_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seed_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seed_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_mark_crank_not_alone_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_mark_crank_not_alone_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_mark_crank_not_alone_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_mark_crank_not_alone_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_timelocked_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_timelocked_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_timelocked_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_timelocked_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_pending_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_pending_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_pending_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_pending_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_not_pending_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_not_pending_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_not_pending_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_not_pending_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_not_due_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_not_due_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_not_due_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_not_due_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_unauthorized_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_unauthorized_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_unauthorized_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_unauthorized_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_account_invalid_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_account_invalid_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_account_invalid_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_account_invalid_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_oracle_discontinuous_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_oracle_discontinuous_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_oracle_discontinuous_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_oracle_discontinuous_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_funding_not_at_round_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_funding_not_at_round_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_funding_not_at_round_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_funding_not_at_round_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_emergency_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_emergency_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_emergency_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_emergency_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_config_bounds_loosen_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_config_bounds_loosen_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_config_bounds_loosen_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_config_bounds_loosen_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seat_order_limit_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seat_order_limit_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seat_order_limit_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seat_order_limit_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seat_not_empty_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seat_not_empty_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seat_not_empty_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seat_not_empty_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_seat_bond_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_seat_bond_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_seat_bond_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_seat_bond_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_insufficient_collateral_Inner {
  private view: DataView;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_insufficient_collateral_Inner {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError_error_insufficient_collateral_Inner.__tnCreateView requires a Uint8Array");
    return new PerpError_error_insufficient_collateral_Inner(new Uint8Array(buffer));
  }

}

export class PerpError_error_Inner {
  private view: DataView;
  private __tnFieldContext: Record<string, number | bigint> | null = null;
  private constructor(private buffer: Uint8Array, private descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    this.__tnFieldContext = fieldContext ?? null;
  }

  static __tnCreate(payload: Uint8Array, descriptor: __TnVariantDescriptor | null, fieldContext?: Record<string, number | bigint>): PerpError_error_Inner {
    return new PerpError_error_Inner(new Uint8Array(payload), descriptor, fieldContext);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError_error_Inner {
    let descriptor: __TnVariantDescriptor | null = null;
    const tag = opts?.fieldContext?.["code"];
    if (tag !== undefined) {
      if (__tnTagEquals(tag, 18446744073709551515n)) descriptor = { name: "invalid_instr_size", tag: 18446744073709551515n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551514n)) descriptor = { name: "invalid_instr_type", tag: 18446744073709551514n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551513n)) descriptor = { name: "invalid_exchange_init_proof_size", tag: 18446744073709551513n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551512n)) descriptor = { name: "invalid_status_flags", tag: 18446744073709551512n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551415n)) descriptor = { name: "indivisible_price_ticks", tag: 18446744073709551415n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551414n)) descriptor = { name: "indivisible_qty_lots", tag: 18446744073709551414n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551413n)) descriptor = { name: "over_max_price", tag: 18446744073709551413n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551412n)) descriptor = { name: "invalid_lot_or_tick_size", tag: 18446744073709551412n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551315n)) descriptor = { name: "gtt_order_expired", tag: 18446744073709551315n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551314n)) descriptor = { name: "order_id_not_found", tag: 18446744073709551314n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551313n)) descriptor = { name: "client_id_not_found", tag: 18446744073709551313n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551312n)) descriptor = { name: "modify_increase_not_allowed", tag: 18446744073709551312n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551311n)) descriptor = { name: "ask_bid_side_undef", tag: 18446744073709551311n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551310n)) descriptor = { name: "cbook_full", tag: 18446744073709551310n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551308n)) descriptor = { name: "ob_side_state_mismatch", tag: 18446744073709551308n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551215n)) descriptor = { name: "insufficient_funds_quote", tag: 18446744073709551215n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551115n)) descriptor = { name: "market_deposits_frozen", tag: 18446744073709551115n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551114n)) descriptor = { name: "market_withdrawals_frozen", tag: 18446744073709551114n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551113n)) descriptor = { name: "market_paused", tag: 18446744073709551113n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551112n)) descriptor = { name: "market_postonly_mode", tag: 18446744073709551112n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551015n)) descriptor = { name: "seat_not_found", tag: 18446744073709551015n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551014n)) descriptor = { name: "seat_arena_data_not_found", tag: 18446744073709551014n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551013n)) descriptor = { name: "seat_arena_full", tag: 18446744073709551013n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551012n)) descriptor = { name: "entry_idx_out_of_bounds", tag: 18446744073709551012n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551011n)) descriptor = { name: "reserved_seat_idx", tag: 18446744073709551011n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551010n)) descriptor = { name: "arena_entry_not_active", tag: 18446744073709551010n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551009n)) descriptor = { name: "arena_full", tag: 18446744073709551009n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550915n)) descriptor = { name: "invalid_account_type", tag: 18446744073709550915n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550914n)) descriptor = { name: "invalid_account_idx", tag: 18446744073709550914n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550913n)) descriptor = { name: "invalid_vault_pubkey", tag: 18446744073709550913n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550912n)) descriptor = { name: "exchange_meta_invalid_idx", tag: 18446744073709550912n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550911n)) descriptor = { name: "exchange_meta_not_found", tag: 18446744073709550911n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550910n)) descriptor = { name: "exchange_meta_wrong_owner", tag: 18446744073709550910n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550909n)) descriptor = { name: "exchange_meta_invalid_size", tag: 18446744073709550909n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550908n)) descriptor = { name: "exchange_meta_invalid_account_type", tag: 18446744073709550908n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550906n)) descriptor = { name: "program_meta_invalid_idx", tag: 18446744073709550906n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550905n)) descriptor = { name: "program_meta_not_found", tag: 18446744073709550905n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550904n)) descriptor = { name: "program_meta_wrong_owner", tag: 18446744073709550904n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550903n)) descriptor = { name: "program_meta_invalid_size", tag: 18446744073709550903n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550902n)) descriptor = { name: "token_program_invalid_idx", tag: 18446744073709550902n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550901n)) descriptor = { name: "token_program_not_found", tag: 18446744073709550901n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550900n)) descriptor = { name: "token_account_not_program", tag: 18446744073709550900n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550899n)) descriptor = { name: "token_program_not_canonical", tag: 18446744073709550899n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550815n)) descriptor = { name: "mismatch_pubkey", tag: 18446744073709550815n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550814n)) descriptor = { name: "mismatch_token_program_pubkey", tag: 18446744073709550814n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550813n)) descriptor = { name: "mismatch_seat_auth_pubkey", tag: 18446744073709550813n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550811n)) descriptor = { name: "mismatch_quote_vault_pubkey", tag: 18446744073709550811n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550810n)) descriptor = { name: "mismatch_market_auth_pubkey", tag: 18446744073709550810n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550809n)) descriptor = { name: "mismatch_order_arena_pubkey", tag: 18446744073709550809n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550808n)) descriptor = { name: "mismatch_bids_cbook_pubkey", tag: 18446744073709550808n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550807n)) descriptor = { name: "mismatch_asks_cbook_pubkey", tag: 18446744073709550807n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550806n)) descriptor = { name: "mismatch_exchange_meta_pubkey", tag: 18446744073709550806n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550805n)) descriptor = { name: "mismatch_program_pubkey", tag: 18446744073709550805n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550715n)) descriptor = { name: "unauthorized_seat_auth", tag: 18446744073709550715n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550714n)) descriptor = { name: "unauthorized_market_auth", tag: 18446744073709550714n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550713n)) descriptor = { name: "unauthorized_wallet_owner", tag: 18446744073709550713n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550712n)) descriptor = { name: "exchange_auth_invalid_idx", tag: 18446744073709550712n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550711n)) descriptor = { name: "exchange_auth_not_signer", tag: 18446744073709550711n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550710n)) descriptor = { name: "exchange_auth_mismatch", tag: 18446744073709550710n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550709n)) descriptor = { name: "exchange_admin_invalid_idx", tag: 18446744073709550709n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550708n)) descriptor = { name: "exchange_admin_not_signer", tag: 18446744073709550708n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550707n)) descriptor = { name: "exchange_admin_mismatch", tag: 18446744073709550707n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550706n)) descriptor = { name: "new_exchange_admin_invalid_idx", tag: 18446744073709550706n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550615n)) descriptor = { name: "invalid_market_record_idx", tag: 18446744073709550615n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550614n)) descriptor = { name: "market_record_missing_seat_authority", tag: 18446744073709550614n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550613n)) descriptor = { name: "market_record_missing_seat_arena", tag: 18446744073709550613n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550612n)) descriptor = { name: "market_record_missing_market_auth", tag: 18446744073709550612n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709550610n)) descriptor = { name: "market_record_mismatch_seat_idx", tag: 18446744073709550610n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551411n)) descriptor = { name: "price_above_cap", tag: 18446744073709551411n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551410n)) descriptor = { name: "invalid_price_cap", tag: 18446744073709551410n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551409n)) descriptor = { name: "invalid_position_limit", tag: 18446744073709551409n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551408n)) descriptor = { name: "position_limit", tag: 18446744073709551408n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551407n)) descriptor = { name: "arith_overflow", tag: 18446744073709551407n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551406n)) descriptor = { name: "oracle_missing", tag: 18446744073709551406n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551405n)) descriptor = { name: "oracle_mismatch", tag: 18446744073709551405n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551404n)) descriptor = { name: "oracle_invalid", tag: 18446744073709551404n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551403n)) descriptor = { name: "oracle_stale", tag: 18446744073709551403n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551402n)) descriptor = { name: "invalid_margin_params", tag: 18446744073709551402n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551401n)) descriptor = { name: "not_liquidatable", tag: 18446744073709551401n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551400n)) descriptor = { name: "self_liquidation", tag: 18446744073709551400n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551399n)) descriptor = { name: "funding_disabled", tag: 18446744073709551399n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551397n)) descriptor = { name: "funding_update_not_alone", tag: 18446744073709551397n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551396n)) descriptor = { name: "margin_account_missing", tag: 18446744073709551396n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551395n)) descriptor = { name: "margin_link_mismatch", tag: 18446744073709551395n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551394n)) descriptor = { name: "margin_link_limit", tag: 18446744073709551394n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551393n)) descriptor = { name: "margin_already_linked", tag: 18446744073709551393n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551392n)) descriptor = { name: "margin_vault_mismatch", tag: 18446744073709551392n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551391n)) descriptor = { name: "margin_seat_not_flat", tag: 18446744073709551391n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551390n)) descriptor = { name: "margin_account_invalid", tag: 18446744073709551390n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551389n)) descriptor = { name: "margin_unauthorized", tag: 18446744073709551389n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551387n)) descriptor = { name: "nothing_resolved", tag: 18446744073709551387n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551386n)) descriptor = { name: "risk_param_invalid", tag: 18446744073709551386n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551385n)) descriptor = { name: "fee_param_invalid", tag: 18446744073709551385n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551384n)) descriptor = { name: "fee_seat", tag: 18446744073709551384n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551383n)) descriptor = { name: "builder_invalid", tag: 18446744073709551383n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551382n)) descriptor = { name: "fee_claim_blocked", tag: 18446744073709551382n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551381n)) descriptor = { name: "platform_config_invalid", tag: 18446744073709551381n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551380n)) descriptor = { name: "platform_config_missing", tag: 18446744073709551380n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551379n)) descriptor = { name: "platform_unauthorized", tag: 18446744073709551379n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551378n)) descriptor = { name: "platform_param_invalid", tag: 18446744073709551378n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551377n)) descriptor = { name: "platform_not_due", tag: 18446744073709551377n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551376n)) descriptor = { name: "fee_out_of_bounds", tag: 18446744073709551376n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551375n)) descriptor = { name: "platform_claim_blocked", tag: 18446744073709551375n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551373n)) descriptor = { name: "mark_source_invalid", tag: 18446744073709551373n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551372n)) descriptor = { name: "mark_param_invalid", tag: 18446744073709551372n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551371n)) descriptor = { name: "mark_account_invalid", tag: 18446744073709551371n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551370n)) descriptor = { name: "mark_market_not_fresh", tag: 18446744073709551370n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551369n)) descriptor = { name: "mark_phase", tag: 18446744073709551369n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551368n)) descriptor = { name: "mark_notice", tag: 18446744073709551368n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551367n)) descriptor = { name: "mark_not_due", tag: 18446744073709551367n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551366n)) descriptor = { name: "mark_not_converged", tag: 18446744073709551366n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551365n)) descriptor = { name: "market_expired", tag: 18446744073709551365n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551364n)) descriptor = { name: "reduce_only", tag: 18446744073709551364n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551363n)) descriptor = { name: "mark_isolated_only", tag: 18446744073709551363n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551362n)) descriptor = { name: "mark_locked", tag: 18446744073709551362n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551361n)) descriptor = { name: "mark_loosen", tag: 18446744073709551361n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551360n)) descriptor = { name: "seed_invalid", tag: 18446744073709551360n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551359n)) descriptor = { name: "mark_crank_not_alone", tag: 18446744073709551359n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551358n)) descriptor = { name: "config_timelocked", tag: 18446744073709551358n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551357n)) descriptor = { name: "config_invalid", tag: 18446744073709551357n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551356n)) descriptor = { name: "config_pending", tag: 18446744073709551356n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551355n)) descriptor = { name: "config_not_pending", tag: 18446744073709551355n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551354n)) descriptor = { name: "config_not_due", tag: 18446744073709551354n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551353n)) descriptor = { name: "config_unauthorized", tag: 18446744073709551353n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551352n)) descriptor = { name: "config_account_invalid", tag: 18446744073709551352n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551351n)) descriptor = { name: "oracle_discontinuous", tag: 18446744073709551351n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551350n)) descriptor = { name: "funding_not_at_round", tag: 18446744073709551350n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551349n)) descriptor = { name: "config_emergency", tag: 18446744073709551349n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551348n)) descriptor = { name: "config_bounds_loosen", tag: 18446744073709551348n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551347n)) descriptor = { name: "seat_order_limit", tag: 18446744073709551347n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551346n)) descriptor = { name: "seat_not_empty", tag: 18446744073709551346n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551345n)) descriptor = { name: "seat_bond", tag: 18446744073709551345n, payloadSize: 0 };
      if (__tnTagEquals(tag, 18446744073709551213n)) descriptor = { name: "insufficient_collateral", tag: 18446744073709551213n, payloadSize: 0 };
    }
    return new PerpError_error_Inner(new Uint8Array(buffer), descriptor, opts?.fieldContext);
  }

  bytes(): Uint8Array {
    return new Uint8Array(this.buffer);
  }

  variant(): __TnVariantDescriptor | null {
    return this.descriptor;
  }

  asInvalidInstrSize(): PerpError_error_invalid_instr_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551515n)) return null;
    return PerpError_error_invalid_instr_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidInstrType(): PerpError_error_invalid_instr_type_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551514n)) return null;
    return PerpError_error_invalid_instr_type_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidExchangeInitProofSize(): PerpError_error_invalid_exchange_init_proof_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551513n)) return null;
    return PerpError_error_invalid_exchange_init_proof_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidStatusFlags(): PerpError_error_invalid_status_flags_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551512n)) return null;
    return PerpError_error_invalid_status_flags_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asIndivisiblePriceTicks(): PerpError_error_indivisible_price_ticks_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551415n)) return null;
    return PerpError_error_indivisible_price_ticks_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asIndivisibleQtyLots(): PerpError_error_indivisible_qty_lots_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551414n)) return null;
    return PerpError_error_indivisible_qty_lots_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOverMaxPrice(): PerpError_error_over_max_price_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551413n)) return null;
    return PerpError_error_over_max_price_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidLotOrTickSize(): PerpError_error_invalid_lot_or_tick_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551412n)) return null;
    return PerpError_error_invalid_lot_or_tick_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asGttOrderExpired(): PerpError_error_gtt_order_expired_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551315n)) return null;
    return PerpError_error_gtt_order_expired_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOrderIdNotFound(): PerpError_error_order_id_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551314n)) return null;
    return PerpError_error_order_id_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asClientIdNotFound(): PerpError_error_client_id_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551313n)) return null;
    return PerpError_error_client_id_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asModifyIncreaseNotAllowed(): PerpError_error_modify_increase_not_allowed_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551312n)) return null;
    return PerpError_error_modify_increase_not_allowed_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asAskBidSideUndef(): PerpError_error_ask_bid_side_undef_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551311n)) return null;
    return PerpError_error_ask_bid_side_undef_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asCbookFull(): PerpError_error_cbook_full_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551310n)) return null;
    return PerpError_error_cbook_full_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asObSideStateMismatch(): PerpError_error_ob_side_state_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551308n)) return null;
    return PerpError_error_ob_side_state_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInsufficientFundsQuote(): PerpError_error_insufficient_funds_quote_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551215n)) return null;
    return PerpError_error_insufficient_funds_quote_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketDepositsFrozen(): PerpError_error_market_deposits_frozen_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551115n)) return null;
    return PerpError_error_market_deposits_frozen_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketWithdrawalsFrozen(): PerpError_error_market_withdrawals_frozen_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551114n)) return null;
    return PerpError_error_market_withdrawals_frozen_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketPaused(): PerpError_error_market_paused_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551113n)) return null;
    return PerpError_error_market_paused_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketPostonlyMode(): PerpError_error_market_postonly_mode_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551112n)) return null;
    return PerpError_error_market_postonly_mode_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatNotFound(): PerpError_error_seat_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551015n)) return null;
    return PerpError_error_seat_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatArenaDataNotFound(): PerpError_error_seat_arena_data_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551014n)) return null;
    return PerpError_error_seat_arena_data_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatArenaFull(): PerpError_error_seat_arena_full_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551013n)) return null;
    return PerpError_error_seat_arena_full_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asEntryIdxOutOfBounds(): PerpError_error_entry_idx_out_of_bounds_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551012n)) return null;
    return PerpError_error_entry_idx_out_of_bounds_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asReservedSeatIdx(): PerpError_error_reserved_seat_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551011n)) return null;
    return PerpError_error_reserved_seat_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asArenaEntryNotActive(): PerpError_error_arena_entry_not_active_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551010n)) return null;
    return PerpError_error_arena_entry_not_active_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asArenaFull(): PerpError_error_arena_full_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551009n)) return null;
    return PerpError_error_arena_full_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidAccountType(): PerpError_error_invalid_account_type_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550915n)) return null;
    return PerpError_error_invalid_account_type_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidAccountIdx(): PerpError_error_invalid_account_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550914n)) return null;
    return PerpError_error_invalid_account_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidVaultPubkey(): PerpError_error_invalid_vault_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550913n)) return null;
    return PerpError_error_invalid_vault_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeMetaInvalidIdx(): PerpError_error_exchange_meta_invalid_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550912n)) return null;
    return PerpError_error_exchange_meta_invalid_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeMetaNotFound(): PerpError_error_exchange_meta_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550911n)) return null;
    return PerpError_error_exchange_meta_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeMetaWrongOwner(): PerpError_error_exchange_meta_wrong_owner_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550910n)) return null;
    return PerpError_error_exchange_meta_wrong_owner_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeMetaInvalidSize(): PerpError_error_exchange_meta_invalid_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550909n)) return null;
    return PerpError_error_exchange_meta_invalid_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeMetaInvalidAccountType(): PerpError_error_exchange_meta_invalid_account_type_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550908n)) return null;
    return PerpError_error_exchange_meta_invalid_account_type_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asProgramMetaInvalidIdx(): PerpError_error_program_meta_invalid_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550906n)) return null;
    return PerpError_error_program_meta_invalid_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asProgramMetaNotFound(): PerpError_error_program_meta_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550905n)) return null;
    return PerpError_error_program_meta_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asProgramMetaWrongOwner(): PerpError_error_program_meta_wrong_owner_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550904n)) return null;
    return PerpError_error_program_meta_wrong_owner_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asProgramMetaInvalidSize(): PerpError_error_program_meta_invalid_size_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550903n)) return null;
    return PerpError_error_program_meta_invalid_size_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenProgramInvalidIdx(): PerpError_error_token_program_invalid_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550902n)) return null;
    return PerpError_error_token_program_invalid_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenProgramNotFound(): PerpError_error_token_program_not_found_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550901n)) return null;
    return PerpError_error_token_program_not_found_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenAccountNotProgram(): PerpError_error_token_account_not_program_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550900n)) return null;
    return PerpError_error_token_account_not_program_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asTokenProgramNotCanonical(): PerpError_error_token_program_not_canonical_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550899n)) return null;
    return PerpError_error_token_program_not_canonical_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchPubkey(): PerpError_error_mismatch_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550815n)) return null;
    return PerpError_error_mismatch_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchTokenProgramPubkey(): PerpError_error_mismatch_token_program_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550814n)) return null;
    return PerpError_error_mismatch_token_program_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchSeatAuthPubkey(): PerpError_error_mismatch_seat_auth_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550813n)) return null;
    return PerpError_error_mismatch_seat_auth_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchQuoteVaultPubkey(): PerpError_error_mismatch_quote_vault_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550811n)) return null;
    return PerpError_error_mismatch_quote_vault_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchMarketAuthPubkey(): PerpError_error_mismatch_market_auth_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550810n)) return null;
    return PerpError_error_mismatch_market_auth_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchOrderArenaPubkey(): PerpError_error_mismatch_order_arena_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550809n)) return null;
    return PerpError_error_mismatch_order_arena_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchBidsCbookPubkey(): PerpError_error_mismatch_bids_cbook_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550808n)) return null;
    return PerpError_error_mismatch_bids_cbook_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchAsksCbookPubkey(): PerpError_error_mismatch_asks_cbook_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550807n)) return null;
    return PerpError_error_mismatch_asks_cbook_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchExchangeMetaPubkey(): PerpError_error_mismatch_exchange_meta_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550806n)) return null;
    return PerpError_error_mismatch_exchange_meta_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMismatchProgramPubkey(): PerpError_error_mismatch_program_pubkey_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550805n)) return null;
    return PerpError_error_mismatch_program_pubkey_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUnauthorizedSeatAuth(): PerpError_error_unauthorized_seat_auth_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550715n)) return null;
    return PerpError_error_unauthorized_seat_auth_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUnauthorizedMarketAuth(): PerpError_error_unauthorized_market_auth_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550714n)) return null;
    return PerpError_error_unauthorized_market_auth_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asUnauthorizedWalletOwner(): PerpError_error_unauthorized_wallet_owner_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550713n)) return null;
    return PerpError_error_unauthorized_wallet_owner_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAuthInvalidIdx(): PerpError_error_exchange_auth_invalid_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550712n)) return null;
    return PerpError_error_exchange_auth_invalid_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAuthNotSigner(): PerpError_error_exchange_auth_not_signer_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550711n)) return null;
    return PerpError_error_exchange_auth_not_signer_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAuthMismatch(): PerpError_error_exchange_auth_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550710n)) return null;
    return PerpError_error_exchange_auth_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAdminInvalidIdx(): PerpError_error_exchange_admin_invalid_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550709n)) return null;
    return PerpError_error_exchange_admin_invalid_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAdminNotSigner(): PerpError_error_exchange_admin_not_signer_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550708n)) return null;
    return PerpError_error_exchange_admin_not_signer_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asExchangeAdminMismatch(): PerpError_error_exchange_admin_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550707n)) return null;
    return PerpError_error_exchange_admin_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asNewExchangeAdminInvalidIdx(): PerpError_error_new_exchange_admin_invalid_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550706n)) return null;
    return PerpError_error_new_exchange_admin_invalid_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidMarketRecordIdx(): PerpError_error_invalid_market_record_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550615n)) return null;
    return PerpError_error_invalid_market_record_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketRecordMissingSeatAuthority(): PerpError_error_market_record_missing_seat_authority_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550614n)) return null;
    return PerpError_error_market_record_missing_seat_authority_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketRecordMissingSeatArena(): PerpError_error_market_record_missing_seat_arena_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550613n)) return null;
    return PerpError_error_market_record_missing_seat_arena_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketRecordMissingMarketAuth(): PerpError_error_market_record_missing_market_auth_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550612n)) return null;
    return PerpError_error_market_record_missing_market_auth_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketRecordMismatchSeatIdx(): PerpError_error_market_record_mismatch_seat_idx_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709550610n)) return null;
    return PerpError_error_market_record_mismatch_seat_idx_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPriceAboveCap(): PerpError_error_price_above_cap_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551411n)) return null;
    return PerpError_error_price_above_cap_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidPriceCap(): PerpError_error_invalid_price_cap_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551410n)) return null;
    return PerpError_error_invalid_price_cap_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidPositionLimit(): PerpError_error_invalid_position_limit_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551409n)) return null;
    return PerpError_error_invalid_position_limit_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPositionLimit(): PerpError_error_position_limit_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551408n)) return null;
    return PerpError_error_position_limit_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asArithOverflow(): PerpError_error_arith_overflow_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551407n)) return null;
    return PerpError_error_arith_overflow_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOracleMissing(): PerpError_error_oracle_missing_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551406n)) return null;
    return PerpError_error_oracle_missing_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOracleMismatch(): PerpError_error_oracle_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551405n)) return null;
    return PerpError_error_oracle_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOracleInvalid(): PerpError_error_oracle_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551404n)) return null;
    return PerpError_error_oracle_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOracleStale(): PerpError_error_oracle_stale_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551403n)) return null;
    return PerpError_error_oracle_stale_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInvalidMarginParams(): PerpError_error_invalid_margin_params_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551402n)) return null;
    return PerpError_error_invalid_margin_params_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asNotLiquidatable(): PerpError_error_not_liquidatable_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551401n)) return null;
    return PerpError_error_not_liquidatable_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSelfLiquidation(): PerpError_error_self_liquidation_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551400n)) return null;
    return PerpError_error_self_liquidation_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFundingDisabled(): PerpError_error_funding_disabled_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551399n)) return null;
    return PerpError_error_funding_disabled_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFundingUpdateNotAlone(): PerpError_error_funding_update_not_alone_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551397n)) return null;
    return PerpError_error_funding_update_not_alone_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginAccountMissing(): PerpError_error_margin_account_missing_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551396n)) return null;
    return PerpError_error_margin_account_missing_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginLinkMismatch(): PerpError_error_margin_link_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551395n)) return null;
    return PerpError_error_margin_link_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginLinkLimit(): PerpError_error_margin_link_limit_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551394n)) return null;
    return PerpError_error_margin_link_limit_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginAlreadyLinked(): PerpError_error_margin_already_linked_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551393n)) return null;
    return PerpError_error_margin_already_linked_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginVaultMismatch(): PerpError_error_margin_vault_mismatch_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551392n)) return null;
    return PerpError_error_margin_vault_mismatch_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginSeatNotFlat(): PerpError_error_margin_seat_not_flat_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551391n)) return null;
    return PerpError_error_margin_seat_not_flat_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginAccountInvalid(): PerpError_error_margin_account_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551390n)) return null;
    return PerpError_error_margin_account_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarginUnauthorized(): PerpError_error_margin_unauthorized_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551389n)) return null;
    return PerpError_error_margin_unauthorized_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asNothingResolved(): PerpError_error_nothing_resolved_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551387n)) return null;
    return PerpError_error_nothing_resolved_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asRiskParamInvalid(): PerpError_error_risk_param_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551386n)) return null;
    return PerpError_error_risk_param_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeeParamInvalid(): PerpError_error_fee_param_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551385n)) return null;
    return PerpError_error_fee_param_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeeSeat(): PerpError_error_fee_seat_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551384n)) return null;
    return PerpError_error_fee_seat_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asBuilderInvalid(): PerpError_error_builder_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551383n)) return null;
    return PerpError_error_builder_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeeClaimBlocked(): PerpError_error_fee_claim_blocked_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551382n)) return null;
    return PerpError_error_fee_claim_blocked_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformConfigInvalid(): PerpError_error_platform_config_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551381n)) return null;
    return PerpError_error_platform_config_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformConfigMissing(): PerpError_error_platform_config_missing_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551380n)) return null;
    return PerpError_error_platform_config_missing_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformUnauthorized(): PerpError_error_platform_unauthorized_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551379n)) return null;
    return PerpError_error_platform_unauthorized_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformParamInvalid(): PerpError_error_platform_param_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551378n)) return null;
    return PerpError_error_platform_param_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformNotDue(): PerpError_error_platform_not_due_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551377n)) return null;
    return PerpError_error_platform_not_due_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFeeOutOfBounds(): PerpError_error_fee_out_of_bounds_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551376n)) return null;
    return PerpError_error_fee_out_of_bounds_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asPlatformClaimBlocked(): PerpError_error_platform_claim_blocked_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551375n)) return null;
    return PerpError_error_platform_claim_blocked_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkSourceInvalid(): PerpError_error_mark_source_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551373n)) return null;
    return PerpError_error_mark_source_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkParamInvalid(): PerpError_error_mark_param_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551372n)) return null;
    return PerpError_error_mark_param_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkAccountInvalid(): PerpError_error_mark_account_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551371n)) return null;
    return PerpError_error_mark_account_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkMarketNotFresh(): PerpError_error_mark_market_not_fresh_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551370n)) return null;
    return PerpError_error_mark_market_not_fresh_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkPhase(): PerpError_error_mark_phase_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551369n)) return null;
    return PerpError_error_mark_phase_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkNotice(): PerpError_error_mark_notice_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551368n)) return null;
    return PerpError_error_mark_notice_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkNotDue(): PerpError_error_mark_not_due_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551367n)) return null;
    return PerpError_error_mark_not_due_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkNotConverged(): PerpError_error_mark_not_converged_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551366n)) return null;
    return PerpError_error_mark_not_converged_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarketExpired(): PerpError_error_market_expired_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551365n)) return null;
    return PerpError_error_market_expired_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asReduceOnly(): PerpError_error_reduce_only_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551364n)) return null;
    return PerpError_error_reduce_only_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkIsolatedOnly(): PerpError_error_mark_isolated_only_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551363n)) return null;
    return PerpError_error_mark_isolated_only_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkLocked(): PerpError_error_mark_locked_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551362n)) return null;
    return PerpError_error_mark_locked_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkLoosen(): PerpError_error_mark_loosen_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551361n)) return null;
    return PerpError_error_mark_loosen_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeedInvalid(): PerpError_error_seed_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551360n)) return null;
    return PerpError_error_seed_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asMarkCrankNotAlone(): PerpError_error_mark_crank_not_alone_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551359n)) return null;
    return PerpError_error_mark_crank_not_alone_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigTimelocked(): PerpError_error_config_timelocked_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551358n)) return null;
    return PerpError_error_config_timelocked_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigInvalid(): PerpError_error_config_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551357n)) return null;
    return PerpError_error_config_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigPending(): PerpError_error_config_pending_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551356n)) return null;
    return PerpError_error_config_pending_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigNotPending(): PerpError_error_config_not_pending_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551355n)) return null;
    return PerpError_error_config_not_pending_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigNotDue(): PerpError_error_config_not_due_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551354n)) return null;
    return PerpError_error_config_not_due_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigUnauthorized(): PerpError_error_config_unauthorized_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551353n)) return null;
    return PerpError_error_config_unauthorized_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigAccountInvalid(): PerpError_error_config_account_invalid_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551352n)) return null;
    return PerpError_error_config_account_invalid_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asOracleDiscontinuous(): PerpError_error_oracle_discontinuous_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551351n)) return null;
    return PerpError_error_oracle_discontinuous_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asFundingNotAtRound(): PerpError_error_funding_not_at_round_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551350n)) return null;
    return PerpError_error_funding_not_at_round_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigEmergency(): PerpError_error_config_emergency_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551349n)) return null;
    return PerpError_error_config_emergency_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asConfigBoundsLoosen(): PerpError_error_config_bounds_loosen_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551348n)) return null;
    return PerpError_error_config_bounds_loosen_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatOrderLimit(): PerpError_error_seat_order_limit_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551347n)) return null;
    return PerpError_error_seat_order_limit_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatNotEmpty(): PerpError_error_seat_not_empty_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551346n)) return null;
    return PerpError_error_seat_not_empty_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asSeatBond(): PerpError_error_seat_bond_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551345n)) return null;
    return PerpError_error_seat_bond_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

  asInsufficientCollateral(): PerpError_error_insufficient_collateral_Inner | null {
    if (!this.descriptor || !__tnTagEquals(this.descriptor.tag, 18446744073709551213n)) return null;
    return PerpError_error_insufficient_collateral_Inner.__tnCreateView(new Uint8Array(this.buffer), { fieldContext: this.__tnFieldContext ?? undefined });
  }

}

export class PerpError {
  private view: DataView;
  private static readonly __tnFieldOffset_error = 8;

  private constructor(private buffer: Uint8Array) {
    this.view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  }

  static __tnCreateView(buffer: Uint8Array, opts?: { fieldContext?: Record<string, number | bigint> }): PerpError {
    if (!buffer || buffer.length === undefined) throw new Error("PerpError.__tnCreateView requires a Uint8Array");
    return new PerpError(new Uint8Array(buffer));
  }

  static builder(): PerpErrorBuilder {
    return new PerpErrorBuilder();
  }

  static fromBuilder(builder: PerpErrorBuilder): PerpError | null {
    const buffer = builder.build();
    return PerpError.from_array(buffer);
  }

  static readonly errorVariantDescriptors = Object.freeze([
    {
      name: "invalid_instr_size",
      tag: 18446744073709551515n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_instr_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_instr_type",
      tag: 18446744073709551514n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_instr_type",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_exchange_init_proof_size",
      tag: 18446744073709551513n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_exchange_init_proof_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_status_flags",
      tag: 18446744073709551512n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_status_flags",
      createPayloadBuilder: () => null,
    },
    {
      name: "indivisible_price_ticks",
      tag: 18446744073709551415n,
      payloadSize: 0,
      payloadType: "PerpError::error::indivisible_price_ticks",
      createPayloadBuilder: () => null,
    },
    {
      name: "indivisible_qty_lots",
      tag: 18446744073709551414n,
      payloadSize: 0,
      payloadType: "PerpError::error::indivisible_qty_lots",
      createPayloadBuilder: () => null,
    },
    {
      name: "over_max_price",
      tag: 18446744073709551413n,
      payloadSize: 0,
      payloadType: "PerpError::error::over_max_price",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_lot_or_tick_size",
      tag: 18446744073709551412n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_lot_or_tick_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "gtt_order_expired",
      tag: 18446744073709551315n,
      payloadSize: 0,
      payloadType: "PerpError::error::gtt_order_expired",
      createPayloadBuilder: () => null,
    },
    {
      name: "order_id_not_found",
      tag: 18446744073709551314n,
      payloadSize: 0,
      payloadType: "PerpError::error::order_id_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "client_id_not_found",
      tag: 18446744073709551313n,
      payloadSize: 0,
      payloadType: "PerpError::error::client_id_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "modify_increase_not_allowed",
      tag: 18446744073709551312n,
      payloadSize: 0,
      payloadType: "PerpError::error::modify_increase_not_allowed",
      createPayloadBuilder: () => null,
    },
    {
      name: "ask_bid_side_undef",
      tag: 18446744073709551311n,
      payloadSize: 0,
      payloadType: "PerpError::error::ask_bid_side_undef",
      createPayloadBuilder: () => null,
    },
    {
      name: "cbook_full",
      tag: 18446744073709551310n,
      payloadSize: 0,
      payloadType: "PerpError::error::cbook_full",
      createPayloadBuilder: () => null,
    },
    {
      name: "ob_side_state_mismatch",
      tag: 18446744073709551308n,
      payloadSize: 0,
      payloadType: "PerpError::error::ob_side_state_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "insufficient_funds_quote",
      tag: 18446744073709551215n,
      payloadSize: 0,
      payloadType: "PerpError::error::insufficient_funds_quote",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_deposits_frozen",
      tag: 18446744073709551115n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_deposits_frozen",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_withdrawals_frozen",
      tag: 18446744073709551114n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_withdrawals_frozen",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_paused",
      tag: 18446744073709551113n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_paused",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_postonly_mode",
      tag: 18446744073709551112n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_postonly_mode",
      createPayloadBuilder: () => null,
    },
    {
      name: "seat_not_found",
      tag: 18446744073709551015n,
      payloadSize: 0,
      payloadType: "PerpError::error::seat_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "seat_arena_data_not_found",
      tag: 18446744073709551014n,
      payloadSize: 0,
      payloadType: "PerpError::error::seat_arena_data_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "seat_arena_full",
      tag: 18446744073709551013n,
      payloadSize: 0,
      payloadType: "PerpError::error::seat_arena_full",
      createPayloadBuilder: () => null,
    },
    {
      name: "entry_idx_out_of_bounds",
      tag: 18446744073709551012n,
      payloadSize: 0,
      payloadType: "PerpError::error::entry_idx_out_of_bounds",
      createPayloadBuilder: () => null,
    },
    {
      name: "reserved_seat_idx",
      tag: 18446744073709551011n,
      payloadSize: 0,
      payloadType: "PerpError::error::reserved_seat_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "arena_entry_not_active",
      tag: 18446744073709551010n,
      payloadSize: 0,
      payloadType: "PerpError::error::arena_entry_not_active",
      createPayloadBuilder: () => null,
    },
    {
      name: "arena_full",
      tag: 18446744073709551009n,
      payloadSize: 0,
      payloadType: "PerpError::error::arena_full",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_account_type",
      tag: 18446744073709550915n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_account_type",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_account_idx",
      tag: 18446744073709550914n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_account_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_vault_pubkey",
      tag: 18446744073709550913n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_vault_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_meta_invalid_idx",
      tag: 18446744073709550912n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_meta_invalid_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_meta_not_found",
      tag: 18446744073709550911n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_meta_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_meta_wrong_owner",
      tag: 18446744073709550910n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_meta_wrong_owner",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_meta_invalid_size",
      tag: 18446744073709550909n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_meta_invalid_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_meta_invalid_account_type",
      tag: 18446744073709550908n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_meta_invalid_account_type",
      createPayloadBuilder: () => null,
    },
    {
      name: "program_meta_invalid_idx",
      tag: 18446744073709550906n,
      payloadSize: 0,
      payloadType: "PerpError::error::program_meta_invalid_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "program_meta_not_found",
      tag: 18446744073709550905n,
      payloadSize: 0,
      payloadType: "PerpError::error::program_meta_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "program_meta_wrong_owner",
      tag: 18446744073709550904n,
      payloadSize: 0,
      payloadType: "PerpError::error::program_meta_wrong_owner",
      createPayloadBuilder: () => null,
    },
    {
      name: "program_meta_invalid_size",
      tag: 18446744073709550903n,
      payloadSize: 0,
      payloadType: "PerpError::error::program_meta_invalid_size",
      createPayloadBuilder: () => null,
    },
    {
      name: "token_program_invalid_idx",
      tag: 18446744073709550902n,
      payloadSize: 0,
      payloadType: "PerpError::error::token_program_invalid_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "token_program_not_found",
      tag: 18446744073709550901n,
      payloadSize: 0,
      payloadType: "PerpError::error::token_program_not_found",
      createPayloadBuilder: () => null,
    },
    {
      name: "token_account_not_program",
      tag: 18446744073709550900n,
      payloadSize: 0,
      payloadType: "PerpError::error::token_account_not_program",
      createPayloadBuilder: () => null,
    },
    {
      name: "token_program_not_canonical",
      tag: 18446744073709550899n,
      payloadSize: 0,
      payloadType: "PerpError::error::token_program_not_canonical",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_pubkey",
      tag: 18446744073709550815n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_token_program_pubkey",
      tag: 18446744073709550814n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_token_program_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_seat_auth_pubkey",
      tag: 18446744073709550813n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_seat_auth_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_quote_vault_pubkey",
      tag: 18446744073709550811n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_quote_vault_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_market_auth_pubkey",
      tag: 18446744073709550810n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_market_auth_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_order_arena_pubkey",
      tag: 18446744073709550809n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_order_arena_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_bids_cbook_pubkey",
      tag: 18446744073709550808n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_bids_cbook_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_asks_cbook_pubkey",
      tag: 18446744073709550807n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_asks_cbook_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_exchange_meta_pubkey",
      tag: 18446744073709550806n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_exchange_meta_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "mismatch_program_pubkey",
      tag: 18446744073709550805n,
      payloadSize: 0,
      payloadType: "PerpError::error::mismatch_program_pubkey",
      createPayloadBuilder: () => null,
    },
    {
      name: "unauthorized_seat_auth",
      tag: 18446744073709550715n,
      payloadSize: 0,
      payloadType: "PerpError::error::unauthorized_seat_auth",
      createPayloadBuilder: () => null,
    },
    {
      name: "unauthorized_market_auth",
      tag: 18446744073709550714n,
      payloadSize: 0,
      payloadType: "PerpError::error::unauthorized_market_auth",
      createPayloadBuilder: () => null,
    },
    {
      name: "unauthorized_wallet_owner",
      tag: 18446744073709550713n,
      payloadSize: 0,
      payloadType: "PerpError::error::unauthorized_wallet_owner",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_auth_invalid_idx",
      tag: 18446744073709550712n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_auth_invalid_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_auth_not_signer",
      tag: 18446744073709550711n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_auth_not_signer",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_auth_mismatch",
      tag: 18446744073709550710n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_auth_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_admin_invalid_idx",
      tag: 18446744073709550709n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_admin_invalid_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_admin_not_signer",
      tag: 18446744073709550708n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_admin_not_signer",
      createPayloadBuilder: () => null,
    },
    {
      name: "exchange_admin_mismatch",
      tag: 18446744073709550707n,
      payloadSize: 0,
      payloadType: "PerpError::error::exchange_admin_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "new_exchange_admin_invalid_idx",
      tag: 18446744073709550706n,
      payloadSize: 0,
      payloadType: "PerpError::error::new_exchange_admin_invalid_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_market_record_idx",
      tag: 18446744073709550615n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_market_record_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_record_missing_seat_authority",
      tag: 18446744073709550614n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_record_missing_seat_authority",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_record_missing_seat_arena",
      tag: 18446744073709550613n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_record_missing_seat_arena",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_record_missing_market_auth",
      tag: 18446744073709550612n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_record_missing_market_auth",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_record_mismatch_seat_idx",
      tag: 18446744073709550610n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_record_mismatch_seat_idx",
      createPayloadBuilder: () => null,
    },
    {
      name: "price_above_cap",
      tag: 18446744073709551411n,
      payloadSize: 0,
      payloadType: "PerpError::error::price_above_cap",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_price_cap",
      tag: 18446744073709551410n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_price_cap",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_position_limit",
      tag: 18446744073709551409n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_position_limit",
      createPayloadBuilder: () => null,
    },
    {
      name: "position_limit",
      tag: 18446744073709551408n,
      payloadSize: 0,
      payloadType: "PerpError::error::position_limit",
      createPayloadBuilder: () => null,
    },
    {
      name: "arith_overflow",
      tag: 18446744073709551407n,
      payloadSize: 0,
      payloadType: "PerpError::error::arith_overflow",
      createPayloadBuilder: () => null,
    },
    {
      name: "oracle_missing",
      tag: 18446744073709551406n,
      payloadSize: 0,
      payloadType: "PerpError::error::oracle_missing",
      createPayloadBuilder: () => null,
    },
    {
      name: "oracle_mismatch",
      tag: 18446744073709551405n,
      payloadSize: 0,
      payloadType: "PerpError::error::oracle_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "oracle_invalid",
      tag: 18446744073709551404n,
      payloadSize: 0,
      payloadType: "PerpError::error::oracle_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "oracle_stale",
      tag: 18446744073709551403n,
      payloadSize: 0,
      payloadType: "PerpError::error::oracle_stale",
      createPayloadBuilder: () => null,
    },
    {
      name: "invalid_margin_params",
      tag: 18446744073709551402n,
      payloadSize: 0,
      payloadType: "PerpError::error::invalid_margin_params",
      createPayloadBuilder: () => null,
    },
    {
      name: "not_liquidatable",
      tag: 18446744073709551401n,
      payloadSize: 0,
      payloadType: "PerpError::error::not_liquidatable",
      createPayloadBuilder: () => null,
    },
    {
      name: "self_liquidation",
      tag: 18446744073709551400n,
      payloadSize: 0,
      payloadType: "PerpError::error::self_liquidation",
      createPayloadBuilder: () => null,
    },
    {
      name: "funding_disabled",
      tag: 18446744073709551399n,
      payloadSize: 0,
      payloadType: "PerpError::error::funding_disabled",
      createPayloadBuilder: () => null,
    },
    {
      name: "funding_update_not_alone",
      tag: 18446744073709551397n,
      payloadSize: 0,
      payloadType: "PerpError::error::funding_update_not_alone",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_account_missing",
      tag: 18446744073709551396n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_account_missing",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_link_mismatch",
      tag: 18446744073709551395n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_link_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_link_limit",
      tag: 18446744073709551394n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_link_limit",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_already_linked",
      tag: 18446744073709551393n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_already_linked",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_vault_mismatch",
      tag: 18446744073709551392n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_vault_mismatch",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_seat_not_flat",
      tag: 18446744073709551391n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_seat_not_flat",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_account_invalid",
      tag: 18446744073709551390n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_account_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "margin_unauthorized",
      tag: 18446744073709551389n,
      payloadSize: 0,
      payloadType: "PerpError::error::margin_unauthorized",
      createPayloadBuilder: () => null,
    },
    {
      name: "nothing_resolved",
      tag: 18446744073709551387n,
      payloadSize: 0,
      payloadType: "PerpError::error::nothing_resolved",
      createPayloadBuilder: () => null,
    },
    {
      name: "risk_param_invalid",
      tag: 18446744073709551386n,
      payloadSize: 0,
      payloadType: "PerpError::error::risk_param_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "fee_param_invalid",
      tag: 18446744073709551385n,
      payloadSize: 0,
      payloadType: "PerpError::error::fee_param_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "fee_seat",
      tag: 18446744073709551384n,
      payloadSize: 0,
      payloadType: "PerpError::error::fee_seat",
      createPayloadBuilder: () => null,
    },
    {
      name: "builder_invalid",
      tag: 18446744073709551383n,
      payloadSize: 0,
      payloadType: "PerpError::error::builder_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "fee_claim_blocked",
      tag: 18446744073709551382n,
      payloadSize: 0,
      payloadType: "PerpError::error::fee_claim_blocked",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_config_invalid",
      tag: 18446744073709551381n,
      payloadSize: 0,
      payloadType: "PerpError::error::platform_config_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_config_missing",
      tag: 18446744073709551380n,
      payloadSize: 0,
      payloadType: "PerpError::error::platform_config_missing",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_unauthorized",
      tag: 18446744073709551379n,
      payloadSize: 0,
      payloadType: "PerpError::error::platform_unauthorized",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_param_invalid",
      tag: 18446744073709551378n,
      payloadSize: 0,
      payloadType: "PerpError::error::platform_param_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_not_due",
      tag: 18446744073709551377n,
      payloadSize: 0,
      payloadType: "PerpError::error::platform_not_due",
      createPayloadBuilder: () => null,
    },
    {
      name: "fee_out_of_bounds",
      tag: 18446744073709551376n,
      payloadSize: 0,
      payloadType: "PerpError::error::fee_out_of_bounds",
      createPayloadBuilder: () => null,
    },
    {
      name: "platform_claim_blocked",
      tag: 18446744073709551375n,
      payloadSize: 0,
      payloadType: "PerpError::error::platform_claim_blocked",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_source_invalid",
      tag: 18446744073709551373n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_source_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_param_invalid",
      tag: 18446744073709551372n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_param_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_account_invalid",
      tag: 18446744073709551371n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_account_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_market_not_fresh",
      tag: 18446744073709551370n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_market_not_fresh",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_phase",
      tag: 18446744073709551369n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_phase",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_notice",
      tag: 18446744073709551368n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_notice",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_not_due",
      tag: 18446744073709551367n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_not_due",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_not_converged",
      tag: 18446744073709551366n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_not_converged",
      createPayloadBuilder: () => null,
    },
    {
      name: "market_expired",
      tag: 18446744073709551365n,
      payloadSize: 0,
      payloadType: "PerpError::error::market_expired",
      createPayloadBuilder: () => null,
    },
    {
      name: "reduce_only",
      tag: 18446744073709551364n,
      payloadSize: 0,
      payloadType: "PerpError::error::reduce_only",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_isolated_only",
      tag: 18446744073709551363n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_isolated_only",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_locked",
      tag: 18446744073709551362n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_locked",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_loosen",
      tag: 18446744073709551361n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_loosen",
      createPayloadBuilder: () => null,
    },
    {
      name: "seed_invalid",
      tag: 18446744073709551360n,
      payloadSize: 0,
      payloadType: "PerpError::error::seed_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "mark_crank_not_alone",
      tag: 18446744073709551359n,
      payloadSize: 0,
      payloadType: "PerpError::error::mark_crank_not_alone",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_timelocked",
      tag: 18446744073709551358n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_timelocked",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_invalid",
      tag: 18446744073709551357n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_pending",
      tag: 18446744073709551356n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_pending",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_not_pending",
      tag: 18446744073709551355n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_not_pending",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_not_due",
      tag: 18446744073709551354n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_not_due",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_unauthorized",
      tag: 18446744073709551353n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_unauthorized",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_account_invalid",
      tag: 18446744073709551352n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_account_invalid",
      createPayloadBuilder: () => null,
    },
    {
      name: "oracle_discontinuous",
      tag: 18446744073709551351n,
      payloadSize: 0,
      payloadType: "PerpError::error::oracle_discontinuous",
      createPayloadBuilder: () => null,
    },
    {
      name: "funding_not_at_round",
      tag: 18446744073709551350n,
      payloadSize: 0,
      payloadType: "PerpError::error::funding_not_at_round",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_emergency",
      tag: 18446744073709551349n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_emergency",
      createPayloadBuilder: () => null,
    },
    {
      name: "config_bounds_loosen",
      tag: 18446744073709551348n,
      payloadSize: 0,
      payloadType: "PerpError::error::config_bounds_loosen",
      createPayloadBuilder: () => null,
    },
    {
      name: "seat_order_limit",
      tag: 18446744073709551347n,
      payloadSize: 0,
      payloadType: "PerpError::error::seat_order_limit",
      createPayloadBuilder: () => null,
    },
    {
      name: "seat_not_empty",
      tag: 18446744073709551346n,
      payloadSize: 0,
      payloadType: "PerpError::error::seat_not_empty",
      createPayloadBuilder: () => null,
    },
    {
      name: "seat_bond",
      tag: 18446744073709551345n,
      payloadSize: 0,
      payloadType: "PerpError::error::seat_bond",
      createPayloadBuilder: () => null,
    },
    {
      name: "insufficient_collateral",
      tag: 18446744073709551213n,
      payloadSize: 0,
      payloadType: "PerpError::error::insufficient_collateral",
      createPayloadBuilder: () => null,
    },
  ] as const);

  get_code(): bigint {
    const offset = 0;
    return this.view.getBigUint64(offset, true); /* little-endian */
  }

  set_code(value: bigint): void {
    const offset = 0;
    this.view.setBigUint64(offset, value, true); /* little-endian */
  }

  get code(): bigint {
    return this.get_code();
  }

  set code(value: bigint) {
    this.set_code(value);
  }

  errorVariant(): typeof PerpError.errorVariantDescriptors[number] | null {
    const tag: number | bigint | null = this.get_code();
    return PerpError.errorVariantDescriptors.find((variant) => __tnTagEquals(tag, variant.tag)) ?? null;
  }

  error(): PerpError_error_Inner {
    const descriptor = this.errorVariant();
    if (!descriptor) throw new Error("PerpError: unknown error variant");
    const offset = PerpError.__tnFieldOffset_error;
    const remaining = this.buffer.length - offset;
    const payloadLength = descriptor.payloadSize ?? remaining;
    if (payloadLength < 0 || offset + payloadLength > this.buffer.length) throw new Error("PerpError: payload exceeds buffer bounds");
    const slice = this.buffer.subarray(offset, offset + payloadLength);
    return PerpError_error_Inner.__tnCreate(slice, descriptor, undefined);
  }

  private static __tnFootprintInternal(__tnParams: Record<string, bigint>): bigint {
    return __tnEvalFootprint(__tn_ir_PerpError.root, { params: __tnParams });
  }

  private static __tnValidateInternal(buffer: Uint8Array, __tnParams: Record<string, bigint>): { ok: boolean; code?: string; consumed?: bigint } {
    return __tnValidateIrTree(__tn_ir_PerpError, buffer, __tnParams);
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
      throw new Error('footprint exceeds Number.MAX_SAFE_INTEGER for PerpError');
    }
    return __tnBigIntToNumber(irResult, 'PerpError::footprint');
  }

  static validate(buffer: Uint8Array, _opts?: { params?: never }): { ok: boolean; code?: string; consumed?: number } {
    if (buffer.length < 8) return { ok: false, code: "tn.buffer_too_small", consumed: 8 };
    if (this.__tnWalkTags(buffer) === null) return { ok: false, code: "tn.invalid_tag" };
    return { ok: true, consumed: 8 };
  }

  /** Walks the value's bytes, checking every enum tag; its size, or null. */
  private static __tnWalkTags(buffer: Uint8Array, ctx: Record<string, number | bigint> = {}): number | null {
    void ctx;
    return ((b: Uint8Array): number | null => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let c = 0; void v; const s1 = c;
if (c + 8 > b.length) return null; const x2 = __tnU64(__tnToBigInt(v.getBigUint64(c, true))); c += 8;
let t3: number | null = null;
switch ((x2) as bigint | null) {
  case 18446744073709551515n: t3 = 0; break;
  case 18446744073709551514n: t3 = 0; break;
  case 18446744073709551513n: t3 = 0; break;
  case 18446744073709551512n: t3 = 0; break;
  case 18446744073709551415n: t3 = 0; break;
  case 18446744073709551414n: t3 = 0; break;
  case 18446744073709551413n: t3 = 0; break;
  case 18446744073709551412n: t3 = 0; break;
  case 18446744073709551315n: t3 = 0; break;
  case 18446744073709551314n: t3 = 0; break;
  case 18446744073709551313n: t3 = 0; break;
  case 18446744073709551312n: t3 = 0; break;
  case 18446744073709551311n: t3 = 0; break;
  case 18446744073709551310n: t3 = 0; break;
  case 18446744073709551308n: t3 = 0; break;
  case 18446744073709551215n: t3 = 0; break;
  case 18446744073709551115n: t3 = 0; break;
  case 18446744073709551114n: t3 = 0; break;
  case 18446744073709551113n: t3 = 0; break;
  case 18446744073709551112n: t3 = 0; break;
  case 18446744073709551015n: t3 = 0; break;
  case 18446744073709551014n: t3 = 0; break;
  case 18446744073709551013n: t3 = 0; break;
  case 18446744073709551012n: t3 = 0; break;
  case 18446744073709551011n: t3 = 0; break;
  case 18446744073709551010n: t3 = 0; break;
  case 18446744073709551009n: t3 = 0; break;
  case 18446744073709550915n: t3 = 0; break;
  case 18446744073709550914n: t3 = 0; break;
  case 18446744073709550913n: t3 = 0; break;
  case 18446744073709550912n: t3 = 0; break;
  case 18446744073709550911n: t3 = 0; break;
  case 18446744073709550910n: t3 = 0; break;
  case 18446744073709550909n: t3 = 0; break;
  case 18446744073709550908n: t3 = 0; break;
  case 18446744073709550906n: t3 = 0; break;
  case 18446744073709550905n: t3 = 0; break;
  case 18446744073709550904n: t3 = 0; break;
  case 18446744073709550903n: t3 = 0; break;
  case 18446744073709550902n: t3 = 0; break;
  case 18446744073709550901n: t3 = 0; break;
  case 18446744073709550900n: t3 = 0; break;
  case 18446744073709550899n: t3 = 0; break;
  case 18446744073709550815n: t3 = 0; break;
  case 18446744073709550814n: t3 = 0; break;
  case 18446744073709550813n: t3 = 0; break;
  case 18446744073709550811n: t3 = 0; break;
  case 18446744073709550810n: t3 = 0; break;
  case 18446744073709550809n: t3 = 0; break;
  case 18446744073709550808n: t3 = 0; break;
  case 18446744073709550807n: t3 = 0; break;
  case 18446744073709550806n: t3 = 0; break;
  case 18446744073709550805n: t3 = 0; break;
  case 18446744073709550715n: t3 = 0; break;
  case 18446744073709550714n: t3 = 0; break;
  case 18446744073709550713n: t3 = 0; break;
  case 18446744073709550712n: t3 = 0; break;
  case 18446744073709550711n: t3 = 0; break;
  case 18446744073709550710n: t3 = 0; break;
  case 18446744073709550709n: t3 = 0; break;
  case 18446744073709550708n: t3 = 0; break;
  case 18446744073709550707n: t3 = 0; break;
  case 18446744073709550706n: t3 = 0; break;
  case 18446744073709550615n: t3 = 0; break;
  case 18446744073709550614n: t3 = 0; break;
  case 18446744073709550613n: t3 = 0; break;
  case 18446744073709550612n: t3 = 0; break;
  case 18446744073709550610n: t3 = 0; break;
  case 18446744073709551411n: t3 = 0; break;
  case 18446744073709551410n: t3 = 0; break;
  case 18446744073709551409n: t3 = 0; break;
  case 18446744073709551408n: t3 = 0; break;
  case 18446744073709551407n: t3 = 0; break;
  case 18446744073709551406n: t3 = 0; break;
  case 18446744073709551405n: t3 = 0; break;
  case 18446744073709551404n: t3 = 0; break;
  case 18446744073709551403n: t3 = 0; break;
  case 18446744073709551402n: t3 = 0; break;
  case 18446744073709551401n: t3 = 0; break;
  case 18446744073709551400n: t3 = 0; break;
  case 18446744073709551399n: t3 = 0; break;
  case 18446744073709551397n: t3 = 0; break;
  case 18446744073709551396n: t3 = 0; break;
  case 18446744073709551395n: t3 = 0; break;
  case 18446744073709551394n: t3 = 0; break;
  case 18446744073709551393n: t3 = 0; break;
  case 18446744073709551392n: t3 = 0; break;
  case 18446744073709551391n: t3 = 0; break;
  case 18446744073709551390n: t3 = 0; break;
  case 18446744073709551389n: t3 = 0; break;
  case 18446744073709551387n: t3 = 0; break;
  case 18446744073709551386n: t3 = 0; break;
  case 18446744073709551385n: t3 = 0; break;
  case 18446744073709551384n: t3 = 0; break;
  case 18446744073709551383n: t3 = 0; break;
  case 18446744073709551382n: t3 = 0; break;
  case 18446744073709551381n: t3 = 0; break;
  case 18446744073709551380n: t3 = 0; break;
  case 18446744073709551379n: t3 = 0; break;
  case 18446744073709551378n: t3 = 0; break;
  case 18446744073709551377n: t3 = 0; break;
  case 18446744073709551376n: t3 = 0; break;
  case 18446744073709551375n: t3 = 0; break;
  case 18446744073709551373n: t3 = 0; break;
  case 18446744073709551372n: t3 = 0; break;
  case 18446744073709551371n: t3 = 0; break;
  case 18446744073709551370n: t3 = 0; break;
  case 18446744073709551369n: t3 = 0; break;
  case 18446744073709551368n: t3 = 0; break;
  case 18446744073709551367n: t3 = 0; break;
  case 18446744073709551366n: t3 = 0; break;
  case 18446744073709551365n: t3 = 0; break;
  case 18446744073709551364n: t3 = 0; break;
  case 18446744073709551363n: t3 = 0; break;
  case 18446744073709551362n: t3 = 0; break;
  case 18446744073709551361n: t3 = 0; break;
  case 18446744073709551360n: t3 = 0; break;
  case 18446744073709551359n: t3 = 0; break;
  case 18446744073709551358n: t3 = 0; break;
  case 18446744073709551357n: t3 = 0; break;
  case 18446744073709551356n: t3 = 0; break;
  case 18446744073709551355n: t3 = 0; break;
  case 18446744073709551354n: t3 = 0; break;
  case 18446744073709551353n: t3 = 0; break;
  case 18446744073709551352n: t3 = 0; break;
  case 18446744073709551351n: t3 = 0; break;
  case 18446744073709551350n: t3 = 0; break;
  case 18446744073709551349n: t3 = 0; break;
  case 18446744073709551348n: t3 = 0; break;
  case 18446744073709551347n: t3 = 0; break;
  case 18446744073709551346n: t3 = 0; break;
  case 18446744073709551345n: t3 = 0; break;
  case 18446744073709551213n: t3 = 0; break;
  default: return null;
}
if (t3 === null || c + t3 > b.length) return null; c += t3;
void s1;
return c; })(buffer);
  }

  static from_array(buffer: Uint8Array): PerpError | null {
    if (!buffer || buffer.length === undefined) {
      return null;
    }
    const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const validation = this.validate(buffer);
    if (!validation.ok) {
      return null;
    }
    return new PerpError(buffer);
  }

}

export class PerpErrorBuilder {
  private tag: bigint | null = null;
  private payload: Uint8Array | null = null;

  constructor() {}

  select_invalid_instr_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_instr_size expects 0 bytes");
    this.tag = 18446744073709551515n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_instr_type(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_instr_type expects 0 bytes");
    this.tag = 18446744073709551514n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_exchange_init_proof_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_exchange_init_proof_size expects 0 bytes");
    this.tag = 18446744073709551513n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_status_flags(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_status_flags expects 0 bytes");
    this.tag = 18446744073709551512n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_indivisible_price_ticks(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_indivisible_price_ticks expects 0 bytes");
    this.tag = 18446744073709551415n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_indivisible_qty_lots(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_indivisible_qty_lots expects 0 bytes");
    this.tag = 18446744073709551414n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_over_max_price(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_over_max_price expects 0 bytes");
    this.tag = 18446744073709551413n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_lot_or_tick_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_lot_or_tick_size expects 0 bytes");
    this.tag = 18446744073709551412n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_gtt_order_expired(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_gtt_order_expired expects 0 bytes");
    this.tag = 18446744073709551315n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_order_id_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_order_id_not_found expects 0 bytes");
    this.tag = 18446744073709551314n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_client_id_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_client_id_not_found expects 0 bytes");
    this.tag = 18446744073709551313n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_modify_increase_not_allowed(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_modify_increase_not_allowed expects 0 bytes");
    this.tag = 18446744073709551312n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_ask_bid_side_undef(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_ask_bid_side_undef expects 0 bytes");
    this.tag = 18446744073709551311n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_cbook_full(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_cbook_full expects 0 bytes");
    this.tag = 18446744073709551310n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_ob_side_state_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_ob_side_state_mismatch expects 0 bytes");
    this.tag = 18446744073709551308n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_insufficient_funds_quote(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_insufficient_funds_quote expects 0 bytes");
    this.tag = 18446744073709551215n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_deposits_frozen(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_deposits_frozen expects 0 bytes");
    this.tag = 18446744073709551115n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_withdrawals_frozen(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_withdrawals_frozen expects 0 bytes");
    this.tag = 18446744073709551114n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_paused(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_paused expects 0 bytes");
    this.tag = 18446744073709551113n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_postonly_mode(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_postonly_mode expects 0 bytes");
    this.tag = 18446744073709551112n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seat_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seat_not_found expects 0 bytes");
    this.tag = 18446744073709551015n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seat_arena_data_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seat_arena_data_not_found expects 0 bytes");
    this.tag = 18446744073709551014n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seat_arena_full(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seat_arena_full expects 0 bytes");
    this.tag = 18446744073709551013n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_entry_idx_out_of_bounds(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_entry_idx_out_of_bounds expects 0 bytes");
    this.tag = 18446744073709551012n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_reserved_seat_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_reserved_seat_idx expects 0 bytes");
    this.tag = 18446744073709551011n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_arena_entry_not_active(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_arena_entry_not_active expects 0 bytes");
    this.tag = 18446744073709551010n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_arena_full(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_arena_full expects 0 bytes");
    this.tag = 18446744073709551009n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_account_type(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_account_type expects 0 bytes");
    this.tag = 18446744073709550915n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_account_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_account_idx expects 0 bytes");
    this.tag = 18446744073709550914n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_vault_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_vault_pubkey expects 0 bytes");
    this.tag = 18446744073709550913n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_meta_invalid_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_meta_invalid_idx expects 0 bytes");
    this.tag = 18446744073709550912n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_meta_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_meta_not_found expects 0 bytes");
    this.tag = 18446744073709550911n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_meta_wrong_owner(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_meta_wrong_owner expects 0 bytes");
    this.tag = 18446744073709550910n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_meta_invalid_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_meta_invalid_size expects 0 bytes");
    this.tag = 18446744073709550909n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_meta_invalid_account_type(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_meta_invalid_account_type expects 0 bytes");
    this.tag = 18446744073709550908n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_program_meta_invalid_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_program_meta_invalid_idx expects 0 bytes");
    this.tag = 18446744073709550906n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_program_meta_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_program_meta_not_found expects 0 bytes");
    this.tag = 18446744073709550905n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_program_meta_wrong_owner(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_program_meta_wrong_owner expects 0 bytes");
    this.tag = 18446744073709550904n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_program_meta_invalid_size(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_program_meta_invalid_size expects 0 bytes");
    this.tag = 18446744073709550903n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_token_program_invalid_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_token_program_invalid_idx expects 0 bytes");
    this.tag = 18446744073709550902n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_token_program_not_found(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_token_program_not_found expects 0 bytes");
    this.tag = 18446744073709550901n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_token_account_not_program(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_token_account_not_program expects 0 bytes");
    this.tag = 18446744073709550900n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_token_program_not_canonical(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_token_program_not_canonical expects 0 bytes");
    this.tag = 18446744073709550899n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_pubkey expects 0 bytes");
    this.tag = 18446744073709550815n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_token_program_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_token_program_pubkey expects 0 bytes");
    this.tag = 18446744073709550814n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_seat_auth_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_seat_auth_pubkey expects 0 bytes");
    this.tag = 18446744073709550813n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_quote_vault_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_quote_vault_pubkey expects 0 bytes");
    this.tag = 18446744073709550811n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_market_auth_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_market_auth_pubkey expects 0 bytes");
    this.tag = 18446744073709550810n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_order_arena_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_order_arena_pubkey expects 0 bytes");
    this.tag = 18446744073709550809n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_bids_cbook_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_bids_cbook_pubkey expects 0 bytes");
    this.tag = 18446744073709550808n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_asks_cbook_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_asks_cbook_pubkey expects 0 bytes");
    this.tag = 18446744073709550807n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_exchange_meta_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_exchange_meta_pubkey expects 0 bytes");
    this.tag = 18446744073709550806n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mismatch_program_pubkey(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mismatch_program_pubkey expects 0 bytes");
    this.tag = 18446744073709550805n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_unauthorized_seat_auth(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_unauthorized_seat_auth expects 0 bytes");
    this.tag = 18446744073709550715n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_unauthorized_market_auth(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_unauthorized_market_auth expects 0 bytes");
    this.tag = 18446744073709550714n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_unauthorized_wallet_owner(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_unauthorized_wallet_owner expects 0 bytes");
    this.tag = 18446744073709550713n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_auth_invalid_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_auth_invalid_idx expects 0 bytes");
    this.tag = 18446744073709550712n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_auth_not_signer(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_auth_not_signer expects 0 bytes");
    this.tag = 18446744073709550711n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_auth_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_auth_mismatch expects 0 bytes");
    this.tag = 18446744073709550710n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_admin_invalid_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_admin_invalid_idx expects 0 bytes");
    this.tag = 18446744073709550709n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_admin_not_signer(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_admin_not_signer expects 0 bytes");
    this.tag = 18446744073709550708n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_exchange_admin_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_exchange_admin_mismatch expects 0 bytes");
    this.tag = 18446744073709550707n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_new_exchange_admin_invalid_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_new_exchange_admin_invalid_idx expects 0 bytes");
    this.tag = 18446744073709550706n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_market_record_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_market_record_idx expects 0 bytes");
    this.tag = 18446744073709550615n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_record_missing_seat_authority(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_record_missing_seat_authority expects 0 bytes");
    this.tag = 18446744073709550614n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_record_missing_seat_arena(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_record_missing_seat_arena expects 0 bytes");
    this.tag = 18446744073709550613n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_record_missing_market_auth(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_record_missing_market_auth expects 0 bytes");
    this.tag = 18446744073709550612n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_record_mismatch_seat_idx(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_record_mismatch_seat_idx expects 0 bytes");
    this.tag = 18446744073709550610n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_price_above_cap(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_price_above_cap expects 0 bytes");
    this.tag = 18446744073709551411n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_price_cap(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_price_cap expects 0 bytes");
    this.tag = 18446744073709551410n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_position_limit(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_position_limit expects 0 bytes");
    this.tag = 18446744073709551409n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_position_limit(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_position_limit expects 0 bytes");
    this.tag = 18446744073709551408n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_arith_overflow(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_arith_overflow expects 0 bytes");
    this.tag = 18446744073709551407n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_oracle_missing(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_oracle_missing expects 0 bytes");
    this.tag = 18446744073709551406n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_oracle_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_oracle_mismatch expects 0 bytes");
    this.tag = 18446744073709551405n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_oracle_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_oracle_invalid expects 0 bytes");
    this.tag = 18446744073709551404n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_oracle_stale(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_oracle_stale expects 0 bytes");
    this.tag = 18446744073709551403n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_invalid_margin_params(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_invalid_margin_params expects 0 bytes");
    this.tag = 18446744073709551402n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_not_liquidatable(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_not_liquidatable expects 0 bytes");
    this.tag = 18446744073709551401n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_self_liquidation(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_self_liquidation expects 0 bytes");
    this.tag = 18446744073709551400n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_funding_disabled(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_funding_disabled expects 0 bytes");
    this.tag = 18446744073709551399n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_funding_update_not_alone(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_funding_update_not_alone expects 0 bytes");
    this.tag = 18446744073709551397n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_account_missing(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_account_missing expects 0 bytes");
    this.tag = 18446744073709551396n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_link_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_link_mismatch expects 0 bytes");
    this.tag = 18446744073709551395n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_link_limit(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_link_limit expects 0 bytes");
    this.tag = 18446744073709551394n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_already_linked(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_already_linked expects 0 bytes");
    this.tag = 18446744073709551393n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_vault_mismatch(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_vault_mismatch expects 0 bytes");
    this.tag = 18446744073709551392n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_seat_not_flat(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_seat_not_flat expects 0 bytes");
    this.tag = 18446744073709551391n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_account_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_account_invalid expects 0 bytes");
    this.tag = 18446744073709551390n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_margin_unauthorized(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_margin_unauthorized expects 0 bytes");
    this.tag = 18446744073709551389n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_nothing_resolved(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_nothing_resolved expects 0 bytes");
    this.tag = 18446744073709551387n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_risk_param_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_risk_param_invalid expects 0 bytes");
    this.tag = 18446744073709551386n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_fee_param_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_fee_param_invalid expects 0 bytes");
    this.tag = 18446744073709551385n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_fee_seat(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_fee_seat expects 0 bytes");
    this.tag = 18446744073709551384n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_builder_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_builder_invalid expects 0 bytes");
    this.tag = 18446744073709551383n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_fee_claim_blocked(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_fee_claim_blocked expects 0 bytes");
    this.tag = 18446744073709551382n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_platform_config_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_platform_config_invalid expects 0 bytes");
    this.tag = 18446744073709551381n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_platform_config_missing(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_platform_config_missing expects 0 bytes");
    this.tag = 18446744073709551380n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_platform_unauthorized(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_platform_unauthorized expects 0 bytes");
    this.tag = 18446744073709551379n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_platform_param_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_platform_param_invalid expects 0 bytes");
    this.tag = 18446744073709551378n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_platform_not_due(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_platform_not_due expects 0 bytes");
    this.tag = 18446744073709551377n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_fee_out_of_bounds(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_fee_out_of_bounds expects 0 bytes");
    this.tag = 18446744073709551376n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_platform_claim_blocked(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_platform_claim_blocked expects 0 bytes");
    this.tag = 18446744073709551375n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_source_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_source_invalid expects 0 bytes");
    this.tag = 18446744073709551373n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_param_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_param_invalid expects 0 bytes");
    this.tag = 18446744073709551372n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_account_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_account_invalid expects 0 bytes");
    this.tag = 18446744073709551371n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_market_not_fresh(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_market_not_fresh expects 0 bytes");
    this.tag = 18446744073709551370n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_phase(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_phase expects 0 bytes");
    this.tag = 18446744073709551369n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_notice(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_notice expects 0 bytes");
    this.tag = 18446744073709551368n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_not_due(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_not_due expects 0 bytes");
    this.tag = 18446744073709551367n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_not_converged(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_not_converged expects 0 bytes");
    this.tag = 18446744073709551366n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_market_expired(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_market_expired expects 0 bytes");
    this.tag = 18446744073709551365n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_reduce_only(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_reduce_only expects 0 bytes");
    this.tag = 18446744073709551364n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_isolated_only(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_isolated_only expects 0 bytes");
    this.tag = 18446744073709551363n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_locked(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_locked expects 0 bytes");
    this.tag = 18446744073709551362n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_loosen(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_loosen expects 0 bytes");
    this.tag = 18446744073709551361n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seed_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seed_invalid expects 0 bytes");
    this.tag = 18446744073709551360n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_mark_crank_not_alone(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_mark_crank_not_alone expects 0 bytes");
    this.tag = 18446744073709551359n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_timelocked(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_timelocked expects 0 bytes");
    this.tag = 18446744073709551358n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_invalid expects 0 bytes");
    this.tag = 18446744073709551357n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_pending(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_pending expects 0 bytes");
    this.tag = 18446744073709551356n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_not_pending(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_not_pending expects 0 bytes");
    this.tag = 18446744073709551355n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_not_due(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_not_due expects 0 bytes");
    this.tag = 18446744073709551354n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_unauthorized(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_unauthorized expects 0 bytes");
    this.tag = 18446744073709551353n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_account_invalid(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_account_invalid expects 0 bytes");
    this.tag = 18446744073709551352n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_oracle_discontinuous(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_oracle_discontinuous expects 0 bytes");
    this.tag = 18446744073709551351n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_funding_not_at_round(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_funding_not_at_round expects 0 bytes");
    this.tag = 18446744073709551350n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_emergency(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_emergency expects 0 bytes");
    this.tag = 18446744073709551349n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_config_bounds_loosen(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_config_bounds_loosen expects 0 bytes");
    this.tag = 18446744073709551348n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seat_order_limit(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seat_order_limit expects 0 bytes");
    this.tag = 18446744073709551347n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seat_not_empty(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seat_not_empty expects 0 bytes");
    this.tag = 18446744073709551346n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_seat_bond(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_seat_bond expects 0 bytes");
    this.tag = 18446744073709551345n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  select_insufficient_collateral(payload: Uint8Array | { build(): Uint8Array }): this {
    const bytes = payload instanceof Uint8Array ? payload : payload.build();
    if (bytes.length !== 0) throw new Error("select_insufficient_collateral expects 0 bytes");
    this.tag = 18446744073709551213n;
    this.payload = new Uint8Array(bytes);
    return this;
  }

  build(): Uint8Array {
    if (this.tag === null || !this.payload) throw new Error("PerpError builder missing variant");
    const buffer = new Uint8Array(8 + this.payload.length);
    new DataView(buffer.buffer).setBigUint64(0, this.tag, true);
    buffer.set(this.payload, 8);
    __tnBuilderValidateOrThrow("PerpError", PerpError.validate(buffer));
    return buffer;
  }

  buildInto(target: Uint8Array, offset = 0): Uint8Array {
    const bytes = this.build();
    if (target.length - offset < bytes.length) throw new Error("target buffer too small");
    target.set(bytes, offset);
    return target;
  }

  finish(): PerpError {
    const view = PerpError.from_array(this.build());
    if (!view) throw new Error("failed to build PerpError");
    return view;
  }
}

__tnRegisterFootprint("PerpError", (params) => PerpError.__tnInvokeFootprint(params));
__tnRegisterValidate("PerpError", (buffer, params) => PerpError.__tnInvokeValidate(buffer, params));
__tnRegisterDynamicValidate("PerpError", (buffer) => { const result = PerpError.validate(buffer); const params = (result as { params?: Record<string, bigint> }).params; return { ok: result.ok, code: result.code, consumed: result.consumed === undefined ? undefined : __tnToBigInt(result.consumed), params }; });
