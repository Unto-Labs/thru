import { Pubkey, deriveProgramAddress } from '@thru/sdk';
import type { Account } from '@thru/sdk';
import type { Thru } from '@thru/sdk/client';
import { deriveManagedProgramAddresses } from '../manager/derivation';
import type { OracleFeed } from '../oracle/types';
import {
  PERP_MARK_ACCOUNT_SIZE,
  PERP_MARK_LIMITS,
  PERP_MARK_PHASE_ANNOUNCED,
  PERP_MARK_SEED_PREFIX,
  PERP_MARK_SOURCE_DATED,
  PERP_MARK_SOURCE_EMA_BOOK,
  PERP_MARK_SOURCE_NAMES,
  PERP_MARK_SOURCE_ORACLE,
  type PerpMarkSourceName,
  type PerpMarkState,
} from './mark';
import { deriveTokenAccountAddress } from '../token/derivation';
import {
  accountData,
  accountIndex,
  assertU16,
  assertU32,
  type AccountLookupContext,
  type InstructionData,
} from '../utils/helpers';
import {
  CLIENT_ID_SIZE,
  EVENT_REMOVE_REASON_EVICTED,
  EVENT_REMOVE_REASON_EXPIRED,
  EVENT_REMOVE_REASON_FILLED,
  EVENT_REMOVE_REASON_USER,
  EVENT_SIDE_BUY,
  EVENT_SIDE_SELL,
  NULL_ACCOUNT_INDEX,
  ORDER_FLAG_BUY,
  ORDER_FLAG_HAS_CLIENT_ID,
  ORDER_TYPE_ALO,
  ORDER_TYPE_FOK,
  ORDER_TYPE_GTC,
  ORDER_TYPE_IOC,
  ORDER_TYPE_MTL,
  STATUS_FLAG_DEPOSITS_FROZEN,
  STATUS_FLAG_MASK,
  STATUS_FLAG_PAUSED,
  STATUS_FLAG_POST_ONLY,
  STATUS_FLAG_WITHDRAWALS_FROZEN,
  assertClientId,
  assertStatusFlags,
  assertU64,
  assertU8,
  buildModifyOrderMetadata,
  bitField,
  bytesFromView,
  cbookLevelFromView,
  eventSideFromValue,
  fixedSeed,
  groupByPrice,
  optionalAccountIndex,
  orderFlags,
  orderTypeFromValue,
  pubkeyViewToAddress,
  removalReasonFromValue,
  type OrderRemovalReason,
  type OrderSide,
  type OrderType,
} from '../utils/orderbook';
import {
  CbookAccount,
  CbookHeader,
  CreateOrderEntryInstructionBuilder,
  ExchangeInitializeInstructionBuilder,
  ExchangeMetaAccountPayload,
  ExchangeSetAdminInstructionBuilder,
  ExchangeSetStatusInstructionBuilder,
  FeeClaimInstructionBuilder,
  FundingUpdateInstructionBuilder,
  InsuranceDepositInstructionBuilder,
  LiquidateInstructionBuilder,
  MarginAccountCreateInstructionBuilder,
  MarginAccountPayload,
  MarginLinkInstructionBuilder,
  MarginRecordEntryBuilder,
  MarginTransferInstructionBuilder,
  MarketAccountPayload,
  MarketSetFeesInstructionBuilder,
  MarketConfigBundle,
  MarketConfigBundleBuilder,
  MarketConfigAccountPayload,
  MarketConfigProposeInstructionBuilder,
  MarketConfigApplyInstructionBuilder,
  MarketConfigCancelInstructionBuilder,
  MarketAuthorityProposeInstructionBuilder,
  MarketAuthorityAcceptInstructionBuilder,
  ConfigBounds,
  ConfigBoundsBuilder,
  ExchangeConfigSetInstructionBuilder,
  PlatformBoundsSetInstructionBuilder,
  MarkAccountPayload,
  MarkInitInstructionBuilder,
  MarkCrankInstructionBuilder,
  GraduationAnnounceInstructionBuilder,
  GraduationCrankInstructionBuilder,
  SettleSeatInstructionBuilder,
  MarkTightenInstructionBuilder,
  MarketSeedInstructionBuilder,
  PlatformAdminAcceptInstructionBuilder,
  PlatformAdminProposeInstructionBuilder,
  PlatformConfigAccountPayload,
  PlatformConfigActivateInstructionBuilder,
  PlatformConfigInitInstructionBuilder,
  PlatformConfigSetInstructionBuilder,
  PlatformFeeClaimInstructionBuilder,
  PlatformMarketBindInstructionBuilder,
  PlatformParams,
  PlatformParamsBuilder,
  MarketSetVaultInstructionBuilder,
  MarketCreateInstructionBuilder,
  MarketRecordInstructionBuilder,
  SettleFundingInstructionBuilder,
  MarketSetStatusInstructionBuilder,
  ModifyOrderEntryInstructionBuilder,
  OrderArenaAccount,
  OrderArenaHeader,
  OrderEntry as OrderEntryView,
  PerpEvent,
  PerpInstructionBuilder,
  ResolveBadDebtInstructionBuilder,
  SeatArenaAccount,
  SeatArenaHeader,
  SeatCreateInstructionBuilder,
  SeatCloseInstructionBuilder,
  SeatEntry as SeatEntryView,
  SeatSetBuilderApprovalInstructionBuilder,
  SeatSetFeeReceiverInstructionBuilder,
  TokenTransferInstructionBuilder,
} from './abi/thru/program/perp/types';

export * from './abi/thru/program/perp/types';
export * from './mark';

/* The perp program is a copy of the spot CLOB with the base asset replaced by
   a synthetic position. Prices
   are quote atoms per base atom; quantities are base atoms; positions and
   resting orders are stored in lots. Nothing is locked: every position and
   resting order needs a fraction of its notional at the oracle mark

     mark            = min(feed.price * mark_num / mark_den, price_cap)
     notional_mark   = lots * lot_size * mark
     upnl            = long: notional_mark - entry_notional, short: the negative
     equity          = quantity_quote + upnl
     im_position     = ceil(notional_mark * initial_margin_bps / 10000)
     mm_position     = ceil(notional_mark * maintenance_margin_bps / 10000)
     im_orders       = ceil((side(bids) + side(asks)) * initial_margin_bps / 10000), where resting
                       orders are netted against the position they would reduce:
                       side(lots, notional, reducible) = ceil(notional * (lots - reducible) / lots),
                       bid_reducible = min(open_bid_lots, short_lots), ask_reducible = min(open_ask_lots, long_lots)
     free            = equity - im_position - im_orders   (withdrawable, must stay >= 0)
     liquidatable    = has a position and equity < mm_position

   Realized PnL settles into quantity_quote on every fill; a seat that loses
   more than its collateral leaves market.bad_debt.

   Funding (Lighter's model) moves quote between longs and shorts every hour
   through a cumulative index per lot; seats settle lazily, and the program
   settles a seat before it reads its equity.  The margin functions below take
   a settled seat: pass a seat through perpSettleFunding first (a no-op on a
   market without funding).

   A seat is margined alone (isolated, the default) or linked into a margin
   account (cross): the account links up
   to eight seats, one per market, in markets sharing one quote vault, a
   linked seat's quantity_quote is a signed balance, and the account is
   margined on the sums over its links (perpCrossTotals).  Positive
   unrealized PnL of a cross seat counts toward initial margin less the
   market's cross_upnl_haircut_bps.  A transaction that needs a cross seat's
   account carries a margin record naming every link
   (createPerpMarginRecordInstruction).  The perps deployment is not a
   bootstrap program: it is managed by the deployer's key under
   PERP_PROGRAM_SEED. */

export const PERP_PROGRAM_SEED = 'perps-demo';
export const PERP_PROGRAM_ADDRESSES = deriveManagedProgramAddresses(PERP_PROGRAM_SEED);
export const PERP_PROGRAM_ADDRESS = PERP_PROGRAM_ADDRESSES.programAccountAddress;
export const PERP_PROGRAM_META_ADDRESS = PERP_PROGRAM_ADDRESSES.programMetaAccountAddress;

export const PERP_INSTRUCTION_MARKET_RECORD = 0;
export const PERP_INSTRUCTION_SEAT_CREATE = 1;
export const PERP_INSTRUCTION_TOKEN_DEPOSIT = 2;
export const PERP_INSTRUCTION_TOKEN_WITHDRAW = 3;
export const PERP_INSTRUCTION_CREATE_ORDER_ENTRY = 4;
export const PERP_INSTRUCTION_MODIFY_ORDER_ENTRY = 5;
export const PERP_INSTRUCTION_MARKET_SET_STATUS = 8;
export const PERP_INSTRUCTION_MARKET_CREATE = 9;
export const PERP_INSTRUCTION_EXCHANGE_INITIALIZE = 11;
export const PERP_INSTRUCTION_EXCHANGE_SET_STATUS = 12;
export const PERP_INSTRUCTION_EXCHANGE_SET_ADMIN = 13;
export const PERP_INSTRUCTION_EXCHANGE_RECOVER_ADMIN = 14;
export const PERP_INSTRUCTION_MARKET_SET_EXCHANGE_STATUS = 15;
export const PERP_INSTRUCTION_LIQUIDATE = 0x10;
export const PERP_INSTRUCTION_FUNDING_UPDATE = 0x12;
export const PERP_INSTRUCTION_SETTLE_FUNDING = 0x14;
export const PERP_INSTRUCTION_MARGIN_ACCOUNT_CREATE = 0x15;
export const PERP_INSTRUCTION_MARGIN_RECORD = 0x16;
export const PERP_INSTRUCTION_MARGIN_LINK = 0x17;
export const PERP_INSTRUCTION_MARGIN_UNLINK = 0x18;
export const PERP_INSTRUCTION_MARGIN_TRANSFER = 0x19;
export const PERP_INSTRUCTION_MARKET_SET_VAULT = 0x1a;
/* The loss waterfall. */
export const PERP_INSTRUCTION_INSURANCE_DEPOSIT = 0x1e;
export const PERP_INSTRUCTION_RESOLVE_BAD_DEBT = 0x21;
/* Trading fees and builder codes. */
export const PERP_INSTRUCTION_FEE_CLAIM = 0x1d;
export const PERP_INSTRUCTION_SEAT_SET_FEE_RECEIVER = 0x1f;
export const PERP_INSTRUCTION_SEAT_SET_BUILDER_APPROVAL = 0x20;
/* Platform fees, signed maker fees and market fee bounds
   (utils/platform.h). */
export const PERP_INSTRUCTION_PLATFORM_CONFIG_INIT = 0x23;
export const PERP_INSTRUCTION_PLATFORM_CONFIG_SET = 0x24;
export const PERP_INSTRUCTION_PLATFORM_CONFIG_ACTIVATE = 0x25;
export const PERP_INSTRUCTION_PLATFORM_ADMIN_PROPOSE = 0x26;
export const PERP_INSTRUCTION_PLATFORM_ADMIN_ACCEPT = 0x27;
export const PERP_INSTRUCTION_PLATFORM_FEE_CLAIM = 0x28;
export const PERP_INSTRUCTION_PLATFORM_MARKET_BIND = 0x29;
/** The market's fee rates (a signed maker fee: < 0 a rebate). */
export const PERP_INSTRUCTION_MARKET_SET_FEES = 0x2a;
/* Mark sources (tickets 33 and 37; ./mark.ts) */
export const PERP_INSTRUCTION_MARK_INIT = 0x2c;
export const PERP_INSTRUCTION_MARK_CRANK = 0x2d;
export const PERP_INSTRUCTION_GRADUATION_ANNOUNCE = 0x2e;
export const PERP_INSTRUCTION_GRADUATION_CRANK = 0x2f;
export const PERP_INSTRUCTION_SETTLE_SEAT = 0x30;
export const PERP_INSTRUCTION_MARK_TIGHTEN = 0x31;
export const PERP_INSTRUCTION_MARKET_SEED = 0x32;
/* Market config (the program's utils/config.h) */
export const PERP_INSTRUCTION_MARKET_CONFIG_PROPOSE = 0x33;
export const PERP_INSTRUCTION_MARKET_CONFIG_APPLY = 0x34;
export const PERP_INSTRUCTION_MARKET_CONFIG_CANCEL = 0x35;
export const PERP_INSTRUCTION_EXCHANGE_CONFIG_SET = 0x36;
export const PERP_INSTRUCTION_PLATFORM_BOUNDS_SET = 0x37;
export const PERP_INSTRUCTION_MARKET_AUTHORITY_PROPOSE = 0x38;
export const PERP_INSTRUCTION_MARKET_AUTHORITY_ACCEPT = 0x39;
/** Market record slot the demo tooling uses for its single market per transaction. */
export const PERP_DEFAULT_MARKET_RECORD_INDEX = 1;

/* Program specific user error codes (signed; the transaction status carries
   them as u64 two's complement). The rest of the table is shared with the
   spot CLOB. */
export const PERP_ERR_PRICE_ABOVE_CAP = -205n;
export const PERP_ERR_INVALID_PRICE_CAP = -206n;
export const PERP_ERR_INVALID_POSITION_LIMIT = -207n;
export const PERP_ERR_POSITION_LIMIT = -208n;
export const PERP_ERR_ARITH_OVERFLOW = -209n;
export const PERP_ERR_ORACLE_MISSING = -210n;
export const PERP_ERR_ORACLE_MISMATCH = -211n;
export const PERP_ERR_ORACLE_INVALID = -212n;
export const PERP_ERR_ORACLE_STALE = -213n;
export const PERP_ERR_INVALID_MARGIN_PARAMS = -214n;
export const PERP_ERR_NOT_LIQUIDATABLE = -215n;
export const PERP_ERR_SELF_LIQUIDATION = -216n;
export const PERP_ERR_FUNDING_DISABLED = -217n;
/** funding_update shared its transaction with an instruction that could move the book. */
export const PERP_ERR_FUNDING_UPDATE_NOT_ALONE = -219n;
/** A cross seat needs its account and no margin record lists it. */
export const PERP_ERR_MARGIN_ACCOUNT_MISSING = -220n;
/** A margin record does not name every link in order, or a link is not the owner's cross seat. */
export const PERP_ERR_MARGIN_LINK_MISMATCH = -221n;
export const PERP_ERR_MARGIN_LINK_LIMIT = -222n;
export const PERP_ERR_MARGIN_ALREADY_LINKED = -223n;
export const PERP_ERR_MARGIN_VAULT_MISMATCH = -224n;
export const PERP_ERR_MARGIN_SEAT_NOT_FLAT = -225n;
export const PERP_ERR_MARGIN_ACCOUNT_INVALID = -226n;
export const PERP_ERR_MARGIN_UNAUTHORIZED = -227n;
/** Fee rates out of range (taker fee or builder cap above PERP_FEE_MAX_PPM,
    a rebate above the taker fee, a share above 100%), or a fee claim of 0. */
export const PERP_ERR_FEE_PARAM_INVALID = -231n;
/** A fee seat cannot trade, rest, link or liquidate; a seat with a
    position, orders or a margin link cannot become one. */
export const PERP_ERR_FEE_SEAT = -232n;
/** A builder is not a fee seat of the market, belongs to the trader's own
    authority, or its rate is above PERP_FEE_MAX_PPM. */
export const PERP_ERR_BUILDER_INVALID = -233n;
/** fee_claim while the market has bad debt, or for more than its fee balance. */
export const PERP_ERR_FEE_CLAIM_BLOCKED = -234n;
/** Not this program's platform config (owner, address, account type or size). */
export const PERP_ERR_PLATFORM_CONFIG_INVALID = -235n;
/** A bound market filled or changed its fees without the platform config
    in its record, or a platform instruction needs it and none was named. */
export const PERP_ERR_PLATFORM_CONFIG_MISSING = -236n;
/** The platform admin, pending admin or upgrade authority did not sign. */
export const PERP_ERR_PLATFORM_UNAUTHORIZED = -237n;
/** Platform fees, bounds or timelock out of range (perpPlatformParamsProblem),
    a zero admin, or a set whose cuts leave an invalid live set (a rebate
    above the taker fee in effect is clamped, not refused). */
export const PERP_ERR_PLATFORM_PARAM_INVALID = -238n;
/** platform_config_activate with nothing pending or before activation. */
export const PERP_ERR_PLATFORM_NOT_DUE = -239n;
/** A bound market's fee change outside the platform's bounds. */
export const PERP_ERR_FEE_OUT_OF_BOUNDS = -240n;
/** platform_fee_claim while the market has bad debt, for 0 or more than its platform fee balance. */
export const PERP_ERR_PLATFORM_CLAIM_BLOCKED = -241n;
/* Mark sources (./mark.ts) */
export const PERP_ERR_MARK_SOURCE_INVALID = -243n;
export const PERP_ERR_MARK_PARAM_INVALID = -244n;
export const PERP_ERR_MARK_ACCOUNT_INVALID = -245n;
export const PERP_ERR_MARK_MARKET_NOT_FRESH = -246n;
export const PERP_ERR_MARK_PHASE = -247n;
export const PERP_ERR_MARK_NOTICE = -248n;
export const PERP_ERR_MARK_NOT_DUE = -249n;
export const PERP_ERR_MARK_NOT_CONVERGED = -250n;
export const PERP_ERR_MARKET_EXPIRED = -251n;
export const PERP_ERR_REDUCE_ONLY = -252n;
export const PERP_ERR_MARK_ISOLATED_ONLY = -253n;
export const PERP_ERR_MARK_LOCKED = -254n;
export const PERP_ERR_MARK_LOOSEN = -255n;
export const PERP_ERR_SEED_INVALID = -256n;
export const PERP_ERR_MARK_CRANK_NOT_ALONE = -257n;
/* Market config (utils/config.h) */
/** A graduation bundle with a risk-increasing change: the graduation comes sooner than the timelock. */
export const PERP_ERR_CONFIG_TIMELOCKED = -258n;
/** A config bundle field, family mask or bound is invalid. */
export const PERP_ERR_CONFIG_INVALID = -259n;
/** The market already has a pending config proposal. */
export const PERP_ERR_CONFIG_PENDING = -260n;
/** The market has no config proposal in the state the instruction needs. */
export const PERP_ERR_CONFIG_NOT_PENDING = -261n;
/** The config proposal's timelock has not passed. */
export const PERP_ERR_CONFIG_NOT_DUE = -262n;
/** Neither the market authority nor the venue admin signed (or not the proposed authority). */
export const PERP_ERR_CONFIG_UNAUTHORIZED = -263n;
/** Not the market's config account (owner, address, account type or size). */
export const PERP_ERR_CONFIG_ACCOUNT_INVALID = -264n;
/** An oracle switch would move the mark more than the continuity band. */
export const PERP_ERR_ORACLE_DISCONTINUOUS = -265n;
/** A funding change needs a round boundary (an interval change one of both intervals). */
export const PERP_ERR_FUNDING_NOT_AT_ROUND = -266n;
/** An emergency oracle switch needs the venue admin, a stale feed and an oracle-only bundle. */
export const PERP_ERR_CONFIG_EMERGENCY = -267n;
/** Venue bounds only tighten. */
export const PERP_ERR_CONFIG_BOUNDS_LOOSEN = -268n;
/* Seat limits (utils/market.h) */
/** The seat already rests the market's maxOrdersPerSeat orders (market create: a cap above PERP_MAX_ORDERS_PER_SEAT). */
export const PERP_ERR_SEAT_ORDER_LIMIT = -269n;
/** seat_close: the seat has a position, resting orders, a margin account link or is a builder fee seat. */
export const PERP_ERR_SEAT_NOT_EMPTY = -270n;
/** seat_create without the market's seat bond (wallet or vault missing or wrong). */
export const PERP_ERR_SEAT_BOND = -271n;
export const PERP_ERR_INSUFFICIENT_COLLATERAL = -403n;
export const PERP_ERR_INSUFFICIENT_FUNDS_QUOTE = -401n;

export const PERP_EVENT_SEAT_ASSIGNED = 1;
export const PERP_EVENT_ORDER_CANCELLED = 2;
export const PERP_EVENT_MARKET_CREATED = 3;
export const PERP_EVENT_ORDER_FILLED = 4;
export const PERP_EVENT_ORDER_POSTED = 5;
export const PERP_EVENT_ORDER_ENTRY_REMOVED = 6;
export const PERP_EVENT_ORDER_MODIFIED = 7;
export const PERP_EVENT_TOKEN_DEPOSIT = 8;
export const PERP_EVENT_TOKEN_WITHDRAW = 9;
export const PERP_EVENT_MARKET_STATUS = 10;
export const PERP_EVENT_EXCHANGE_INITIALIZED = 11;
export const PERP_EVENT_EXCHANGE_STATUS = 12;
export const PERP_EVENT_EXCHANGE_ADMIN = 13;
export const PERP_EVENT_MARKET_EXCHANGE_STATUS = 14;
export const PERP_EVENT_LIQUIDATION = 15;
export const PERP_EVENT_FUNDING_ROUND = 16;
export const PERP_EVENT_MARGIN = 17;
export const PERP_EVENT_FEE = 18;
export const PERP_EVENT_LOSS = 19;
export const PERP_EVENT_INSURANCE = 20;
export const PERP_EVENT_PLATFORM = 21;
export const PERP_EVENT_MARK = 22;
export const PERP_EVENT_MARK_KINDS = [
  'init', 'crank', 'announce', 'blend_start', 'graduated', 'settle_price', 'settle_seat', 'settled', 'tighten', 'seed',
] as const;
export type PerpMarkEventKind = (typeof PERP_EVENT_MARK_KINDS)[number];
/* Kinds of a PLATFORM event (process/event_emission.h). */
export const PERP_EVENT_PLATFORM_KINDS = ['init', 'set', 'activate', 'propose', 'accept', 'claim', 'bind', 'convert', 'bounds'] as const;
export type PerpPlatformEventKind = (typeof PERP_EVENT_PLATFORM_KINDS)[number];
/** A market config bundle stored, applied, cancelled or discarded, or the
    market authority moving (utils/config.h). */
export const PERP_EVENT_MARKET_CONFIG = 23;
/* Kinds of a MARKET_CONFIG event: PERP_EVENT_MARKET_CONFIG_KINDS[kind - 1]. */
export const PERP_EVENT_MARKET_CONFIG_PROPOSED = 1;
export const PERP_EVENT_MARKET_CONFIG_APPLIED = 2;
export const PERP_EVENT_MARKET_CONFIG_CANCELLED = 3;
export const PERP_EVENT_MARKET_CONFIG_DISCARDED = 4;
export const PERP_EVENT_MARKET_CONFIG_EMERGENCY = 5;
export const PERP_EVENT_MARKET_CONFIG_AUTHORITY_PROPOSED = 6;
export const PERP_EVENT_MARKET_CONFIG_AUTHORITY_ACCEPTED = 7;
/** seat_close: a seat left its market (same layout as SEAT_ASSIGNED). */
export const PERP_EVENT_SEAT_CLOSED = 24;
export const PERP_EVENT_MARKET_CONFIG_KINDS = [
  'proposed', 'applied', 'cancelled', 'discarded', 'emergency', 'authority_proposed', 'authority_accepted',
] as const;
export type PerpMarketConfigEventKind = (typeof PERP_EVENT_MARKET_CONFIG_KINDS)[number];
/* Kinds of a FEE event (utils/fees.h). */
export const PERP_EVENT_FEE_TRADE = 0;
export const PERP_EVENT_FEE_CLAIM = 1;
/* Kinds of an INSURANCE event (process/event_emission.h). */
export const PERP_EVENT_INSURANCE_DEPOSIT = 0;
/** The insurance share of a liquidation fee (liqInsuranceSharePpm). */
export const PERP_EVENT_INSURANCE_LIQUIDATION = 1;
export const PERP_EVENT_INSURANCE_REWARD = 2;

export const PERP_BPS_DENOMINATOR = 10_000n;

/* Book, flag and event encodings shared with the spot CLOB (utils/orderbook). */
export const PERP_EVENT_SIDE_BUY = EVENT_SIDE_BUY;
export const PERP_EVENT_SIDE_SELL = EVENT_SIDE_SELL;
export const PERP_EVENT_REMOVE_REASON_FILLED = EVENT_REMOVE_REASON_FILLED;
export const PERP_EVENT_REMOVE_REASON_EXPIRED = EVENT_REMOVE_REASON_EXPIRED;
export const PERP_EVENT_REMOVE_REASON_EVICTED = EVENT_REMOVE_REASON_EVICTED;
export const PERP_EVENT_REMOVE_REASON_USER = EVENT_REMOVE_REASON_USER;

export const PERP_STATUS_FLAG_PAUSED = STATUS_FLAG_PAUSED;
export const PERP_STATUS_FLAG_POST_ONLY = STATUS_FLAG_POST_ONLY;
export const PERP_STATUS_FLAG_WITHDRAWALS_FROZEN = STATUS_FLAG_WITHDRAWALS_FROZEN;
export const PERP_STATUS_FLAG_DEPOSITS_FROZEN = STATUS_FLAG_DEPOSITS_FROZEN;
export const PERP_STATUS_FLAG_MASK = STATUS_FLAG_MASK;

export const PERP_ORDER_TYPE_GTC = ORDER_TYPE_GTC;
export const PERP_ORDER_TYPE_MTL = ORDER_TYPE_MTL;
export const PERP_ORDER_TYPE_ALO = ORDER_TYPE_ALO;
export const PERP_ORDER_TYPE_IOC = ORDER_TYPE_IOC;
export const PERP_ORDER_TYPE_FOK = ORDER_TYPE_FOK;

export const PERP_ORDER_FLAG_BUY = ORDER_FLAG_BUY;
export const PERP_ORDER_FLAG_HAS_CLIENT_ID = ORDER_FLAG_HAS_CLIENT_ID;
export const PERP_MODIFY_FLAG_FAIL_IF_OUT_OF_RANGE = 1 << 0;
export const PERP_MODIFY_FLAG_HAS_CLIENT_ID = 1 << 1;
export const PERP_MODIFY_FLAG_HAS_ORDER_ID = 1 << 2;

/* Account discriminators (PerpProgramAccount.account_type, byte 0 of every
   account the program owns; the program's base.h), one layout
   per kind. */
export const PERP_ACCOUNT_TYPE_EXCHANGE_META = 1;
/** A market's seat arena: the PERP_MARKET_ACCOUNT_SIZE-byte market header, then the seats. */
export const PERP_ACCOUNT_TYPE_MARKET = 2;
export const PERP_ACCOUNT_TYPE_MARGIN = 3;
export const PERP_ACCOUNT_TYPE_ORDER_ARENA = 4;
/** A bids or asks book. */
export const PERP_ACCOUNT_TYPE_CBOOK = 5;
/** The platform config (utils/platform.h), at derivePerpPlatformConfigAddress. */
export const PERP_ACCOUNT_TYPE_PLATFORM_CONFIG = 6;
/** The mark account of an ema_book or dated market (./mark.ts). */
export const PERP_ACCOUNT_TYPE_MARK = 7;
/** A market's config account (its proposal; derivePerpMarketConfigAddress). */
export const PERP_ACCOUNT_TYPE_MARKET_CONFIG = 8;
/** platform_config_t, byte 0 its discriminator. */
export const PERP_PLATFORM_CONFIG_ACCOUNT_SIZE = 200;
export const PERP_PLATFORM_CONFIG_SEED = fixedSeed('platform_config');
/** Platform raises wait the live timelock: at least 1 hour, at most 30 days
    (the tools default to 24 hours). */
export const PERP_PLATFORM_TIMELOCK_MIN_NS = 3_600_000_000_000n;
export const PERP_PLATFORM_TIMELOCK_MAX_NS = 30n * 86_400_000_000_000n;
export const PERP_PLATFORM_TIMELOCK_DEFAULT_NS = 86_400_000_000_000n;
/* market fee_flags */
export const PERP_MARKET_FEE_FLAG_BOUND = 1;
export const PERP_MARKET_FEE_FLAG_PENDING_MAKER = 2;
/** The market header (market_t, byte 0 its discriminator). */
export const PERP_MARKET_ACCOUNT_SIZE = 768;
/* market config_flags */
/** A config bundle waits for the graduation (the final graduation crank applies it). */
export const PERP_MARKET_CONFIG_FLAG_GRAD_BUNDLE = 1;
/** Every notional the program forms (position bound lots * lot size * price
    cap) is at most this. */
export const PERP_MAX_NOTIONAL = 1n << 62n;

/* Funding: mirrors the program's utils/funding.h.  Rates are integer ticks of 1e-6. */
export const PERP_FUNDING_RATE_TICK = 1_000_000n;
export const PERP_FUNDING_SAMPLE_NS = 60_000_000_000n;
export const PERP_FUNDING_ROUND_NS = 3_600_000_000_000n;
export const PERP_FUNDING_PARAM_MAX = 1_000_000;
export const PERP_FUNDING_MULTIPLIER_ONE = 100;
export const PERP_FUNDING_PREMIUM_MAX = 1_000_000n;
/** The shortest premium sample interval a market may set. */
export const PERP_FUNDING_SAMPLE_MIN_NS = 10_000_000_000n;
/** The fewest premium samples a funding round averages (funding_interval_valid). */
export const PERP_FUNDING_SAMPLES_MIN = 8n;
/** Rates are quoted per 8 hours, also the longest funding round. */
export const PERP_FUNDING_RATE_PERIOD_NS = 28_800_000_000_000n;

/* Trading fees: mirrors the program's utils/fees.h.  Rates are
   parts per million of filled notional. */
export const PERP_PPM_DENOMINATOR = 1_000_000n;
/** The highest taker fee and builder fee (cap, record rate, approval): 1%. */
export const PERP_FEE_MAX_PPM = 10_000;
/** How long an increase of the taker fee or of the builder cap waits. */
export const PERP_FEE_INCREASE_DELAY_NS = 3_600_000_000_000n;
/** The seat arena's header entry starts here (after the market header);
    seat index 1 follows it. */
export const PERP_SEAT_MANAGER_RESERVED_SIZE = PERP_MARKET_ACCOUNT_SIZE;
/** Seat flags word: bit 0 always set (an active arena entry), bit 1 cross. */
export const PERP_SEAT_FLAG_ACTIVE = 1n;
export const PERP_SEAT_FLAG_CROSS = 2n;
/** A builder's fee seat: isolated, flat, never trades; irreversible. */
export const PERP_SEAT_FLAG_FEE = 4n;
/** Paid its market's seat bond (refunded with the collateral by seat_close). */
export const PERP_SEAT_FLAG_BONDED = 8n;
/** Bits 48-63 of a seat's flags count its resting orders (perpSeatOpenOrders). */
export const PERP_SEAT_ORDERS_SHIFT = 48n;
/* Seat and order limits (utils/market.h).  The seat and order arenas grow
   (doubling, paid by the transaction that needs the entry: seat_create,
   platform_market_bind's admin seat, an order that rests) up to
   PERP_MAX_ARENA_CAPACITY entries; a seat rests at most the market's
   maxOrdersPerSeat orders; a book spans at most PERP_MAX_BOOK_LEVELS ticks
   (priceCap / tickSize). */
export const PERP_MAX_ARENA_CAPACITY = 65_536;
export const PERP_DEFAULT_ORDERS_PER_SEAT = 256;
export const PERP_MAX_ORDERS_PER_SEAT = 4096;
export const PERP_MAX_BOOK_LEVELS = 1n << 19n;
/* A seat's builder approval lives in its flags (utils/fees.h): bits 8-21
   the highest rate approved (ppm), bits 22-41 the builder's seat index
   (0 = no approval). */
export const PERP_SEAT_APPROVAL_PPM_SHIFT = 8n;
export const PERP_SEAT_APPROVAL_PPM_MASK = (1n << 14n) - 1n;
export const PERP_SEAT_APPROVAL_SEAT_SHIFT = 22n;
export const PERP_SEAT_APPROVAL_SEAT_MASK = (1n << 20n) - 1n;
/** margin_account_t (utils/margin.h); byte 0 is PERP_ACCOUNT_TYPE_MARGIN.
    Other accounts can have this size too (a 52-level cbook): the
    discriminator, not the size, tells a margin account apart. */
export const PERP_MARGIN_ACCOUNT_SIZE = 432;
export const PERP_MARGIN_MAX_LINKS = 8;
export const PERP_MARGIN_MAX_RECORDS = 4;
export const PERP_MARGIN_SEED_PREFIX = 'perp_margin';
/** exchange_meta_t (utils/exchange.h); byte 0 is PERP_ACCOUNT_TYPE_EXCHANGE_META. */
export const PERP_EXCHANGE_META_ACCOUNT_SIZE = 88;
export const PERP_EXCHANGE_META_SEED = fixedSeed('exchange_meta');
export const PERP_SEAT_ARENA_HEADER_SIZE = 128;
export const PERP_SEAT_ENTRY_SIZE = 128;
export const PERP_SEAT_ARENA_ENTRIES_OFFSET =
  PERP_SEAT_MANAGER_RESERVED_SIZE + PERP_SEAT_ARENA_HEADER_SIZE;
export const PERP_ORDER_ARENA_HEADER_SIZE = 64;
/** The discriminator byte padded to 8 (seven zero bytes), the arena header,
    then order entry 1. */
export const PERP_ORDER_ARENA_ENTRIES_OFFSET = 8 + PERP_ORDER_ARENA_HEADER_SIZE;
export const PERP_ORDER_ENTRY_SIZE = 64;
/** cbook_header_t: discriminator, 3 reserved bytes, best level index u32,
    best price in ticks u64. */
export const PERP_CBOOK_HEADER_SIZE = 16;
export const PERP_CBOOK_LEVEL_SIZE = 8;
export const PERP_CBOOK_MAX_SIZE = ((1 << 24) - PERP_CBOOK_HEADER_SIZE) / PERP_CBOOK_LEVEL_SIZE;
export const PERP_CBOOK_EMPTY_PRICE_IN_TICKS = (1n << 64n) - 1n;
export const PERP_CBOOK_MAX_PRICE_IN_TICKS =
  PERP_CBOOK_EMPTY_PRICE_IN_TICKS - 2n - BigInt(PERP_CBOOK_MAX_SIZE);
export const PERP_CLIENT_ID_SIZE = CLIENT_ID_SIZE;
export const PERP_NULL_INDEX = 0xfffff;
export const PERP_NULL_ACCOUNT_INDEX = NULL_ACCOUNT_INDEX;
export const PERP_MAX_ORDER_EXPIRATION_TIME = 9_223_372_036_854_775_807n;

/* Market config (mirrors the program's utils/config.h) ********

   A bundle changes any set of a market's settings at once, all or nothing:
   `present` names its families and only their fields are read.  The market
   authority (its market) and the venue (exchange) admin (every market of
   its venue) propose bundles; a bundle that only reduces risk applies at
   once, one with any risk-increasing change (perpConfigTimelocked) waits
   the market's timelock in its config account and anyone applies it once
   due.  With a zero timelock every bundle applies at once.  The timelock
   and the bounds are the venue's, made stricter by the platform's for a
   market bound to the platform (perpEffectiveConfigBounds). */

/** Bundle families (PerpConfigBundle.present). */
export const PERP_CONFIG_LEVERAGE = 1 << 0;
export const PERP_CONFIG_POSITION_CAP = 1 << 1;
export const PERP_CONFIG_OI_CAP = 1 << 2;
export const PERP_CONFIG_FUNDING = 1 << 3;
export const PERP_CONFIG_FUNDING_INTERVAL = 1 << 4;
export const PERP_CONFIG_ORACLE = 1 << 5;
export const PERP_CONFIG_MAX_MARK_AGE = 1 << 6;
export const PERP_CONFIG_PRICE_CAP = 1 << 7;
export const PERP_CONFIG_INSURANCE = 1 << 8;
/** The cross haircut (crossUpnlHaircutBps). */
export const PERP_CONFIG_CROSS = 1 << 9;
/** The per-seat resting order cap (maxOrdersPerSeat; the seat bond is fixed at market_create). */
export const PERP_CONFIG_SEATS = 1 << 10;
export const PERP_CONFIG_ALL = 0x7ff;
/** Family names by bit index (PERP_CONFIG_FAMILY_NAMES[i] is family 1 << i). */
export const PERP_CONFIG_FAMILY_NAMES = [
  'leverage', 'position_cap', 'oi_cap', 'funding', 'funding_interval', 'oracle', 'max_mark_age', 'price_cap', 'insurance', 'cross', 'seats',
] as const;
export type PerpConfigFamilyName = (typeof PERP_CONFIG_FAMILY_NAMES)[number];
/** An MM increase ramps in over the bundle's mmRampNs: 0 = 24 hours, else 1 hour..30 days. */
export const PERP_CONFIG_MM_RAMP_DEFAULT_NS = 86_400_000_000_000n;
export const PERP_CONFIG_MM_RAMP_MIN_NS = 3_600_000_000_000n;
/** The longest timelock (and the longest MM ramp). */
export const PERP_CONFIG_TIMELOCK_MAX_NS = 30n * 86_400_000_000_000n;
/** The oracle continuity band a zero band field stands for. */
export const PERP_CONFIG_ORACLE_BAND_DEFAULT_BPS = 200;
/** How long a market stays reduce-only after an emergency oracle switch. */
export const PERP_CONFIG_COOLDOWN_NS = 3_600_000_000_000n;
/** The lowest nonzero max mark age a bundle may set. */
export const PERP_CONFIG_MARK_AGE_MIN_NS = 10_000_000_000n;
/** The config account's seed is sha256("perp_config" || market). */
export const PERP_CONFIG_SEED_PREFIX = 'perp_config';
/* A config account's status. */
export const PERP_CONFIG_STATUS_NONE = 0;
/** Applies from effectiveNs (market_config_apply, permissionless). */
export const PERP_CONFIG_STATUS_PENDING = 1;
/** Applies with the market's graduation (graduation_crank). */
export const PERP_CONFIG_STATUS_GRADUATION = 2;
export const PERP_CONFIG_STATUS_NAMES = ['none', 'pending', 'graduation'] as const;
/* market_config_propose flags. */
/** Venue admin only, oracle family only, the current feed stale: switches at
    once without the continuity band; the market is reduce-only for
    PERP_CONFIG_COOLDOWN_NS. */
export const PERP_CONFIG_PROPOSE_FLAG_EMERGENCY = 1;
/** Stores the bundle for the announced graduation of an ema_book market. */
export const PERP_CONFIG_PROPOSE_FLAG_GRADUATION = 2;
/** market_config_bundle_t. */
export const PERP_CONFIG_BUNDLE_SIZE = 168;
/** tn_perp_config_bounds_t. */
export const PERP_CONFIG_BOUNDS_SIZE = 16;
/** market_config_t, byte 0 its discriminator. */
export const PERP_MARKET_CONFIG_ACCOUNT_SIZE = 264;
/** State units of a market_config_propose that creates the config account. */
export const PERP_MARKET_CONFIG_STATE_UNITS = 1;

type PerpInstructionVariant =
  | 'market_record'
  | 'seat_create'
  | 'token_deposit'
  | 'token_withdraw'
  | 'create_order_entry'
  | 'modify_order_entry'
  | 'market_set_status'
  | 'market_create'
  | 'exchange_initialize'
  | 'exchange_set_status'
  | 'exchange_set_admin'
  | 'exchange_recover_admin'
  | 'market_set_exchange_status'
  | 'liquidate'
  | 'funding_update'
  | 'settle_funding'
  | 'margin_account_create'
  | 'margin_record'
  | 'margin_link'
  | 'margin_unlink'
  | 'margin_transfer'
  | 'market_set_vault'
  | 'market_set_fees'
  | 'fee_claim'
  | 'seat_set_fee_receiver'
  | 'seat_set_builder_approval'
  | 'insurance_deposit'
  | 'resolve_bad_debt'
  | 'platform_config_init'
  | 'platform_config_set'
  | 'platform_config_activate'
  | 'platform_admin_propose'
  | 'platform_admin_accept'
  | 'platform_fee_claim'
  | 'platform_market_bind'
  | 'mark_init'
  | 'mark_crank'
  | 'graduation_announce'
  | 'graduation_crank'
  | 'settle_seat'
  | 'mark_tighten'
  | 'market_seed'
  | 'market_config_propose'
  | 'market_config_apply'
  | 'market_config_cancel'
  | 'exchange_config_set'
  | 'platform_bounds_set'
  | 'market_authority_propose'
  | 'market_authority_accept'
  | 'seat_close';

export type PerpOrderSide = OrderSide;
export type PerpOrderType = OrderType;
export type PerpOrderRemovalReason = OrderRemovalReason;

export type { AccountLookupContext, InstructionData };

export interface PerpMarketRecordArgs {
  marketRecordIndex: number;
  seatArenaAccountBytes: Uint8Array;
  orderArenaAccountBytes: Uint8Array;
  bidsCbookAccountBytes: Uint8Array;
  asksCbookAccountBytes: Uint8Array;
  seatAuthorityAccountBytes?: Uint8Array;
  seatIndex?: number;
  exchangeMetaAccountBytes: Uint8Array;
  tokenProgramAccountBytes?: Uint8Array;
  quoteVaultAccountBytes?: Uint8Array;
  marketAuthorityAccountBytes?: Uint8Array;
  /** Oracle feed account (read-only). Required by every instruction that
      needs the mark: post/match, withdraw and liquidate. Absent = 0xffff. */
  oracleFeedAccountBytes?: Uint8Array;
  /** Builder code: every order the record's seat sends pays the fee
      seat builderSeatIndex builderFeePpm of its filled notional as taker
      (capped by the market's builder cap), and its resting orders carry
      the terms.  Needs a seat in the record; absent (0) = no builder. */
  builderSeatIndex?: number;
  /** At most PERP_FEE_MAX_PPM; 0 without a builder. */
  builderFeePpm?: number;
  /** The platform config account (read-only; derivePerpPlatformConfigAddress).
      Needed by orders that fill in a bound market, by a bound market's fee
      changes and by the platform instructions that take a market record.
      Absent = 0 (none; unlike the other optional indexes, not 0xffff). */
  platformConfigAccountBytes?: Uint8Array;
}

export interface PerpMarginParams {
  /** Initial margin as a fraction of notional at the mark, 1..10000. */
  initialMarginBps: number;
  /** Maintenance margin, 1 <= maintenance < initial. */
  maintenanceMarginBps: number;
  /** Fee the liquidated seat pays its liquidator, <= 10000. */
  liquidationFeeBps: number;
}

export interface PerpOracleParams {
  /** mark = min(feed.price * markNum / markDen, priceCap) */
  markNum: bigint;
  markDen: bigint;
  /** The feed's exponent the market requires (feeds with another exponent are rejected). */
  oracleExponent: number;
  /** 0 = use the feed's own max_staleness_ns. */
  maxMarkAgeNs: bigint;
}

export interface PerpMarketCreateArgs extends PerpMarginParams, PerpOracleParams {
  marketRecordIndex: number;
  tokenProgramAccountBytes: Uint8Array;
  exchangeMetaAccountBytes: Uint8Array;
  quoteMintAccountBytes: Uint8Array;
  lotSize: bigint;
  tickSize: bigint;
  priceCap: bigint;
  maxPositionLots: bigint;
  oracleFeedAccountBytes: Uint8Array;
  seatArenaAccountBytes: Uint8Array;
  orderArenaAccountBytes: Uint8Array;
  bidsCbookAccountBytes: Uint8Array;
  asksCbookAccountBytes: Uint8Array;
  quoteVaultAccountBytes: Uint8Array;
  marketAuthorityAccountBytes: Uint8Array;
  seatArenaStateProof: Uint8Array;
  orderArenaStateProof: Uint8Array;
  bidsCbookStateProof: Uint8Array;
  asksCbookStateProof: Uint8Array;
  quoteVaultStateProof: Uint8Array;
  /** Resting orders one seat may hold: 1..PERP_MAX_ORDERS_PER_SEAT, or 0 /
      absent for PERP_DEFAULT_ORDERS_PER_SEAT. */
  maxOrdersPerSeat?: number;
  /** Quote atoms every seat_create pays as its bond: held outside the
      seat's collateral until seat_close refunds it.  Fixed for the market's
      life.  Required: pass 0n explicitly for a market without a bond (a
      forgotten field must not create one silently). */
  seatBond: bigint;
}

export interface PerpExchangeInitializeArgs {
  exchangeMetaAccountBytes: Uint8Array;
  programMetaAccountBytes: Uint8Array;
  authorityAccountBytes: Uint8Array;
  tokenProgramAccountBytes: Uint8Array;
  exchangeAdminAccountBytes: Uint8Array;
  stateProof: Uint8Array;
}

export interface PerpExchangeSetStatusArgs {
  exchangeMetaAccountBytes: Uint8Array;
  exchangeAdminAccountBytes: Uint8Array;
  statusFlags: number;
}

export interface PerpExchangeSetAdminArgs {
  exchangeMetaAccountBytes: Uint8Array;
  authorityAccountBytes: Uint8Array;
  newAdminAccountBytes: Uint8Array;
}

export interface PerpSeatCreateArgs {
  marketRecordIndex: number;
  seatAuthorityAccountBytes: Uint8Array;
  /** A market with a seat bond takes it from this wallet (the seat
      authority's quote token account) into its vault, with the record's
      token program; both are ignored (and may be left out) otherwise. */
  fromAccountBytes?: Uint8Array;
  toAccountBytes?: Uint8Array;
}

export interface PerpSeatCloseArgs {
  marketRecordIndex: number;
  /** The market's vault. */
  fromAccountBytes: Uint8Array;
  /** The wallet that receives the seat's whole collateral and its bond. */
  toAccountBytes: Uint8Array;
}

export interface PerpTokenTransferArgs {
  marketRecordIndex: number;
  tokenProgramAccountBytes: Uint8Array;
  fromAccountBytes: Uint8Array;
  toAccountBytes: Uint8Array;
  amount: bigint;
}

export interface PerpCreateOrderArgs {
  marketRecordIndex: number;
  side: PerpOrderSide;
  orderType?: PerpOrderType;
  price: bigint;
  quantity: bigint;
  expirationTime?: bigint;
  clientId?: Uint8Array;
  discardAfterMatch?: boolean;
  failIfOutsideBook?: boolean;
}

export interface PerpModifyOrderArgs {
  marketRecordIndex: number;
  orderEntryIndex: number;
  quantity: bigint;
  expirationTime: bigint;
  failIfOutOfRange?: boolean;
  clientId?: Uint8Array;
  orderId?: bigint;
}

export interface PerpMarketSetStatusArgs {
  marketRecordIndex: number;
  statusFlags: number;
}

export interface PerpLiquidateArgs {
  marketRecordIndex: number;
  /** Seat to liquidate; the signer's seat (in the market record) is the liquidator. */
  targetSeatIndex: number;
}

export interface PerpFundingUpdateArgs {
  marketRecordIndex: number;
}

export interface PerpSettleFundingArgs {
  marketRecordIndex: number;
  /** The seat to settle (any seat: settle_funding is permissionless). */
  targetSeatIndex: number;
}

/** Rates in ticks of 1e-6 per 8 hours (Lighter's units: 100 = 0.01%). */
export interface PerpFundingParams {
  interestRate: number;
  clampSmall: number;
  clampBig: number;
  /** 0 disables funding; 1..100 scales the premium (100 = 1x). */
  premiumMultiplier: number;
  /** Quote atoms walked into each side of the book for the impact prices. */
  impactNotional: bigint;
}

/** A market's funding state. */
export interface PerpFunding extends PerpFundingParams {
  /** Cumulative funding per lot, quote atoms * PERP_FUNDING_RATE_TICK (signed). */
  index: bigint;
  /** Net quote atoms the market collected from settlements. */
  balance: bigint;
  lastRoundNs: bigint;
  lastSampleNs: bigint;
  /** Premium samples of the current hour, ticks. */
  premiumSum: bigint;
  sampleCount: number;
  /** Hourly rate of the last round, ticks; positive: longs pay. */
  rate: bigint;
}

export interface PerpMarket {
  statusFlags: number;
  exchangeStatusFlags: number;
  lotSize: bigint;
  tickSize: bigint;
  nextOrderId: bigint;
  priceCap: bigint;
  maxPositionLots: bigint;
  openInterestLots: bigint;
  /** Quote the vault is short of what the seats are owed, not yet resolved
      by the loss waterfall: while nonzero the market's withdrawals are
      frozen. */
  badDebt: bigint;
  orderArena: string;
  bidsCbook: string;
  asksCbook: string;
  quoteVault: string;
  marketAuthority: string;
  oracleFeed: string;
  markNum: bigint;
  markDen: bigint;
  initialMarginBps: number;
  maintenanceMarginBps: number;
  liquidationFeeBps: number;
  oracleExponent: number;
  maxMarkAgeNs: bigint;
  /** Funding state (premiumMultiplier 0: funding off). */
  funding: PerpFunding;
  /** Share of a cross seat's positive unrealized PnL left out of initial
      margin, bps (0 = counted in full). */
  crossUpnlHaircutBps: number;
  /** The loss waterfall's state. */
  risk: PerpMarketRisk;
  /** Trading fee rates.  Every rate 0 charges nothing. */
  fees: PerpMarketFees;
  /** The mark source (PERP_MARK_SOURCE_*).  ema_book and dated markets
      read their mark from the mark account, whose address oracleFeed then
      holds (./mark.ts). */
  markSource: number;
  /* Market config (utils/config.h): set by config bundles and the authority
     transfer; zero is the default of each. */
  /** The maintenance margin an MM increase ramps in from (perpMarketMmBps). */
  mmRampFromBps: number;
  mmRampStartNs: bigint;
  /** 0 = no ramp: maintenanceMarginBps applies. */
  mmRampEndNs: bigint;
  /** PERP_MARKET_CONFIG_FLAG_*. */
  configFlags: number;
  /** Market-wide cap on the (long) open interest, lots (0 = none). */
  maxOpenInterestLots: bigint;
  /** The largest maxPositionLots ever set, when above it (0 =
      maxPositionLots): notional bounds use it (perpMarketPositionBoundLots). */
  positionBoundLots: bigint;
  /** The funding round and premium sample intervals (0 = an hour / a
      minute; perpFundingIntervals). */
  fundingRoundNs: bigint;
  fundingSampleNs: bigint;
  /** Reduce-only until then after an emergency oracle switch. */
  oracleCooldownUntilNs: bigint;
  /** The proposed market authority (market_authority_propose), or null. */
  pendingAuthority: string | null;
  /** Who proposed pendingAuthority (the market authority or the venue
      admin): market_authority_accept needs it still to hold that role.
      null when nothing is pending. */
  pendingAuthorityProposer: string | null;
  /** Quote atoms seat_create pays as a bond (0 = none; fixed at
      market_create).  Not collateral: held in seatBondBalance until
      seat_close refunds it. */
  seatBond: bigint;
  /** Resting orders one seat may hold (market_create, SEATS family). */
  maxOrdersPerSeat: number;
  /** Sub-atom funding credit (rate ticks) of seats that closed: the funding
      balance keeps it, so fundingBalance * tick equals the seats' pending
      credit and carry plus this (plus any loss charge dust). */
  fundingForfeit: bigint;
  /** The bonds of the market's bonded seats, held in its vault (part of its
      ledger share: vault + badDebt == collateral + funding + fees +
      insurance + platform fees + seatBondBalance + short entry - long entry). */
  seatBondBalance: bigint;
}

/** A market's trading fee rates, parts per million of filled notional
    (utils/fees.h).  The rates in effect at a time
    are perpEffectiveFeeRates: a pending increase applies once the block
    time reaches pendingActivationNs. */
export interface PerpMarketFees extends PerpFeeParams {
  /** A pending increase of the taker fee (0: none). */
  pendingTakerFeePpm: number;
  /** A pending increase of the builder cap (0: none). */
  pendingBuilderFeeCapPpm: number;
  /** Block time (ns) the pending increases take effect (0: nothing pending). */
  pendingActivationNs: bigint;
  /** A pending maker fee raise (a rebate cut counts), valid while pendingMaker (0 otherwise). */
  pendingMakerFeePpm: number;
  pendingMaker: boolean;
  /** The market pays platform fees (platform_market_bind): its fills need the platform config. */
  platformBound: boolean;
  /** Platform fees held in the market's vault for the platform admin (platform_fee_claim). */
  platformFeeBalance: bigint;
}

/** A level's taker fee and signed maker fee, ppm (the platform's or a market's). */
export interface PerpFeePair {
  takerFeePpm: number;
  /** < 0 a rebate paid out of the same fill's taker fee at this level, > 0 the maker pays. */
  makerFeePpm: number;
}

/** The platform's fee and bound parameters (tn_perp_platform_params_t). */
export interface PerpPlatformParams extends PerpFeePair {
  /** The highest taker fee a bound market may set. */
  maxMarketTakerPpm: number;
  /** The highest (signed) maker fee a bound market may set. */
  maxMarketMakerPpm: number;
  /** The lowest (signed) maker fee: the largest market rebate is -minMarketMakerPpm. */
  minMarketMakerPpm: number;
  /** How long a raise waits, ns (PERP_PLATFORM_TIMELOCK_MIN_NS..MAX_NS). */
  timelockNs: bigint;
}

/** The platform config (platform_config_t). */
export interface PerpPlatformConfig {
  admin: string;
  /** The proposed admin (platform_admin_propose), or null. */
  pendingAdmin: string | null;
  live: PerpPlatformParams;
  /** The requested set waiting for activationNs, or null. */
  pending: PerpPlatformParams | null;
  /** 0 when nothing is pending. */
  activationNs: bigint;
  /** Platform fees claimed so far, every market. */
  claimedTotal: bigint;
  createdNs: bigint;
  /** The market config bounds of bound markets (platform_bounds_set;
      perpPlatformConfigBounds: the set in effect at a time). */
  bounds: PerpConfigBounds;
  /** A loosening waiting for boundsActivationNs, or null. */
  pendingBounds: PerpConfigBounds | null;
  /** 0 when nothing is pending. */
  boundsActivationNs: bigint;
}

/** The loss waterfall's market state. */
export interface PerpMarketRisk {
  /** Per-lot loss charge cap per 8 hour epoch, bps of a lot's notional at
      the mark (0: nothing is socialized). */
  socializeCapBps: number;
  /** Insurance draws per epoch, bps of the epoch's opening balance (0: no cap). */
  ifEpochBudgetBps: number;
  /** Paid from insurance to the liquidator of an isolated seat beyond its
      bankruptcy price, bps of the notional at the mark. */
  bankruptLiqRewardBps: number;
  feeBalance: bigint;
  insuranceBalance: bigint;
  epochId: number;
  epochIfDrawn: bigint;
  epochSocTicks: bigint;
  /** Part of badDebt charged to both sides (the rest is charged to longs). */
  badDebtBoth: bigint;
  /** Cumulative per-lot loss charges (quote atoms * 1e6) added to the
      funding index for longs (>= 0) and shorts (<= 0). */
  lossOffsetLong: bigint;
  lossOffsetShort: bigint;
  /** Insurance one waterfall run (a liquidation) may draw, bps of the balance (0 = no cap). */
  ifLiqCapBps: number;
}

export interface PerpExchangeMeta {
  statusFlags: number;
  tokenProgram: string;
  exchangeAdmin: string;
  /** The venue's market config bounds (exchange_config_set; zero: the loosest). */
  configBounds: PerpConfigBounds;
}

/** Market config bounds (tn_perp_config_bounds_t): the venue's in its
    exchange meta, the platform's in the platform config.  Zero is the
    loosest value of each field. */
export interface PerpConfigBounds {
  /** Risk-increasing config changes wait this long (ns; at most PERP_CONFIG_TIMELOCK_MAX_NS). */
  timelockNs: bigint;
  /** The largest mark move an oracle switch may make, bps (0 = PERP_CONFIG_ORACLE_BAND_DEFAULT_BPS). */
  oracleBandBps: number;
  /** The lowest initial margin a config change may set, bps. */
  minImBps: number;
}

/** A market config bundle (market_config_bundle_t).  Only the fields of the
    families in `present` are read (perpConfigBundle builds one from
    families). */
export interface PerpConfigBundle {
  /** PERP_CONFIG_* families. */
  present: number;
  /* LEVERAGE */
  initialMarginBps: number;
  maintenanceMarginBps: number;
  liquidationFeeBps: number;
  /** An MM increase ramps in over this (0 = PERP_CONFIG_MM_RAMP_DEFAULT_NS). */
  mmRampNs: bigint;
  /* POSITION_CAP */
  maxPositionLots: bigint;
  /* OI_CAP (0 = none) */
  maxOpenInterestLots: bigint;
  /* FUNDING (perpFundingParamsProblem) */
  funding: PerpFundingParams;
  /* FUNDING_INTERVAL (0 = an hour / a minute) */
  fundingRoundNs: bigint;
  fundingSampleNs: bigint;
  /* ORACLE */
  oracleFeed: string;
  markNum: bigint;
  markDen: bigint;
  oracleExponent: number;
  /* MAX_MARK_AGE (0 = the feed's own staleness) */
  maxMarkAgeNs: bigint;
  /* PRICE_CAP (raise only) */
  priceCap: bigint;
  /* INSURANCE (perpRiskParamsProblem, plus the per-liquidation cap) */
  socializeCapBps: number;
  ifEpochBudgetBps: number;
  bankruptLiqRewardBps: number;
  ifLiqCapBps: number;
  /* CROSS: the share of a cross seat's positive unrealized PnL initial margin leaves out, bps */
  crossUpnlHaircutBps: number;
  /* SEATS: resting orders per seat (1..PERP_MAX_ORDERS_PER_SEAT) */
  maxOrdersPerSeat: number;
}

/** The families of a bundle, each optional (perpConfigBundle). */
export interface PerpConfigFamilies {
  leverage?: Pick<PerpMarginParams, 'initialMarginBps' | 'maintenanceMarginBps' | 'liquidationFeeBps'> & { mmRampNs?: bigint };
  maxPositionLots?: bigint;
  /** 0 removes the cap. */
  maxOpenInterestLots?: bigint;
  funding?: PerpFundingParams;
  fundingInterval?: { roundNs: bigint; sampleNs: bigint };
  oracle?: { feed: string; markNum: bigint; markDen: bigint; oracleExponent: number };
  maxMarkAgeNs?: bigint;
  priceCap?: bigint;
  insurance?: { socializeCapBps: number; ifEpochBudgetBps: number; bankruptLiqRewardBps: number; ifLiqCapBps: number };
  /** The cross haircut, bps (0..10000). */
  crossUpnlHaircutBps?: number;
  /** Seat limits: resting orders per seat (1..4096). */
  seats?: { maxOrdersPerSeat: number };
}

/** A market's config account (market_config_t). */
export interface PerpMarketConfigAccount {
  /** PERP_CONFIG_STATUS_*. */
  status: number;
  statusName: (typeof PERP_CONFIG_STATUS_NAMES)[number] | 'unknown';
  market: string;
  /** The signer of the stored bundle. */
  proposer: string;
  proposedNs: bigint;
  /** When a pending bundle may apply. */
  effectiveNs: bigint;
  /** Bundles stored for the market so far. */
  seq: bigint;
  /** The stored bundle (meaningful while status is not none). */
  bundle: PerpConfigBundle;
}

export interface PerpArenaHeader {
  nextEntryIndex: number;
  freeMagic: bigint;
}

export interface PerpArenaSlot<T> {
  index: number;
  active: boolean;
  entry: T;
}

/** Arena slots by arena index - 1. Inactive slots are holes (`slots[i]` is
    undefined), so `length` is the arena capacity while `map`/`filter`/
    `forEach` visit the active entries only. */
export type PerpArenaSlots<T> = Array<PerpArenaSlot<T> | undefined>;

export interface PerpSeatEntry {
  seatIndex: number;
  seatAuthority: string;
  /** Collateral: deposits - withdrawals + realized pnl - fees. Not the
      withdrawable amount; see perpFreeCollateral. Signed (may be negative)
      on a cross seat. */
  quantityQuote: bigint;
  /** Linked into a margin account (seat flags bit 1, PERP_SEAT_FLAG_CROSS). */
  cross?: boolean;
  longLots: bigint;
  shortLots: bigint;
  openBidLots: bigint;
  openAskLots: bigint;
  headOrderEntryIndex: number;
  /** Quote paid (long) or received (short) for the open lots; average
      entry = entryNotional / (lots * lotSize). */
  entryNotional: bigint;
  /** Sum of lots * lotSize * price over resting bids / asks. */
  openBidNotional: bigint;
  openAskNotional: bigint;
  /** The market's funding index at the seat's last settlement. */
  fundingSnapshot?: bigint;
  /** Sub-atom funding credit carried to the next settlement, [0, 1e6). */
  fundingCarry?: number;
  /** A builder's fee seat (seat flags bit 2, PERP_SEAT_FLAG_FEE):
      builders are paid into it; it never trades, rests orders or links.
      Absent on any other seat. */
  feeReceiver?: boolean;
  /** The one builder the seat lets charge its resting orders as maker, up
      to maxFeePpm (seat flags bits 8-41).  Absent when the seat approves
      none. */
  builderApproval?: PerpBuilderApproval;
  /** Resting orders the seat holds (seat flags bits 48-63), at most the
      market's maxOrdersPerSeat. */
  openOrders?: number;
  /** The seat paid its market's seat bond (seat flags bit 3,
      PERP_SEAT_FLAG_BONDED): seat_close refunds it with the collateral.
      Absent on a seat that paid none. */
  bonded?: boolean;
}

export interface PerpBuilderApproval {
  builderSeatIndex: number;
  maxFeePpm: number;
}

export interface PerpMarginLink {
  /** The market's seat arena address. */
  market: string;
  seatIndex: number;
}

export interface PerpMarginAccount {
  accountId: number;
  owner: string;
  /** The quote vault every linked market uses. */
  vault: string;
  links: PerpMarginLink[];
}

/** Account totals over linked seats (see perpCrossTotals). */
export interface PerpCrossTotals {
  /** collateral + unrealized pnl */
  equity: bigint;
  /** margin equity - initial margin of positions and resting orders */
  free: bigint;
  maintenance: bigint;
  /** signed balances */
  collateral: bigint;
  hasPosition: boolean;
}

export interface PerpMarginAccountCreateArgs {
  ownerAccountBytes: Uint8Array;
  marginAccountBytes: Uint8Array;
  /** The quote vault the account's markets share. */
  vaultAccountBytes: Uint8Array;
  accountId: number;
  proof: Uint8Array;
}

export interface PerpMarginRecordEntry {
  seatArenaAccountBytes: Uint8Array;
  /** Needed only for a market where the seat has a position or resting orders. */
  oracleFeedAccountBytes?: Uint8Array;
}

export interface PerpMarginRecordArgs {
  marginRecordIndex: number;
  marginAccountBytes: Uint8Array;
  /** The exchange meta (its status flags, with each market's, gate
      withdrawals, links and transfers). */
  exchangeMetaAccountBytes: Uint8Array;
  /** Every link of the account, in the account's link order. */
  entries: PerpMarginRecordEntry[];
}

export interface PerpMarginLinkArgs {
  marginRecordIndex: number;
  marketRecordIndex: number;
}

export interface PerpMarginTransferArgs {
  marginRecordIndex: number;
  fromLink: number;
  toLink: number;
  ownerAccountBytes: Uint8Array;
  amount: bigint;
}

export interface PerpMarketSetVaultArgs {
  marketRecordIndex: number;
  exchangeAdminAccountBytes: Uint8Array;
  newVaultAccountBytes: Uint8Array;
  /** The seat arena of a live market whose current quote vault is the new
      vault (the donor): a market only moves into a vault a market uses. */
  donorArenaAccountBytes: Uint8Array;
}

/** A market's fee rates, ppm of filled notional (market_set_fees; see
    PerpMarketFees for what each one charges). */
export interface PerpFeeParams {
  /** Charged to the taker: ceil(N * rate / 1e6) per create_order, N its
      cumulative filled notional.  At most PERP_FEE_MAX_PPM. */
  takerFeePpm: number;
  /** The signed maker fee of each fill: < 0 a rebate of floor(n * -rate /
      1e6) paid out of the same fill's taker fee (-takerFeePpm <= rate),
      > 0 the maker pays ceil(n * rate / 1e6) (at most PERP_FEE_MAX_PPM). */
  makerFeePpm: number;
  /** The highest builder rate the market lets a record or an order charge
      (at most PERP_FEE_MAX_PPM). */
  builderFeeCapPpm: number;
  /** Share of the protocol's fees (taker fees - rebates) that goes to the
      insurance balance; the rest goes to the fee balance.  At most 1e6. */
  feeInsuranceSharePpm: number;
  /** Share of each liquidation fee that goes to the insurance balance (the
      rest to the liquidator).  At most 1e6. */
  liqInsuranceSharePpm: number;
}

export interface PerpMarketSetFeesArgs extends PerpFeeParams {
  marketRecordIndex: number;
}

export interface PerpPlatformConfigInitArgs {
  platformConfigAccountBytes: Uint8Array;
  /** The perp program's Manager meta account; its authority (the upgrade authority) signs. */
  programMetaAccountBytes: Uint8Array;
  authorityAccountBytes: Uint8Array;
  /** The first platform admin (need not sign). */
  adminAccountBytes: Uint8Array;
  params: PerpPlatformParams;
  /** State proof creating the config account. */
  stateProof: Uint8Array;
}

export interface PerpPlatformConfigSetArgs {
  platformConfigAccountBytes: Uint8Array;
  adminAccountBytes: Uint8Array;
  /** The whole requested set: cuts apply at once, raises wait the timelock. */
  params: PerpPlatformParams;
}

export interface PerpPlatformConfigActivateArgs {
  platformConfigAccountBytes: Uint8Array;
}

export interface PerpPlatformAdminProposeArgs {
  platformConfigAccountBytes: Uint8Array;
  adminAccountBytes: Uint8Array;
  /** Proposing the admin itself cancels a proposal. */
  newAdminAccountBytes: Uint8Array;
}

export interface PerpPlatformAdminAcceptArgs {
  platformConfigAccountBytes: Uint8Array;
  newAdminAccountBytes: Uint8Array;
}

export interface PerpPlatformFeeClaimArgs {
  /** A record with the seat credited and the platform config. */
  marketRecordIndex: number;
  adminAccountBytes: Uint8Array;
  /** Quote atoms moved from the market's platform fee balance into the record's seat (> 0). */
  amount: bigint;
}

export interface PerpPlatformMarketBindArgs {
  /** A record naming the platform config (no seat needed). */
  marketRecordIndex: number;
  adminAccountBytes: Uint8Array;
  /** The admin's seat in the market: 0 (the default) creates a new one
      (SEAT_ASSIGNED; the seat arena must be writable), otherwise an existing
      seat of the admin (else MISMATCH_SEAT_AUTH_PUBKEY). */
  adminSeatIndex?: number;
}

export interface PerpFeeClaimArgs {
  marketRecordIndex: number;
  /** Quote atoms moved from the market's fee balance into the record's seat (> 0). */
  amount: bigint;
}

export interface PerpSeatSetFeeReceiverArgs {
  marketRecordIndex: number;
}

export interface PerpSeatSetBuilderApprovalArgs {
  marketRecordIndex: number;
  /** The builder's fee seat; 0 (with maxFeePpm 0) revokes the approval. */
  builderSeatIndex: number;
  /** 1..PERP_FEE_MAX_PPM, or 0 to revoke. */
  maxFeePpm: number;
}

/** The loss waterfall's parameters (a config bundle's INSURANCE family
    with ifLiqCapBps), bps; see PerpMarketRisk for what each one does and
    perpRiskParamsProblem for the limits. */
export type PerpRiskParams = Pick<PerpMarketRisk, 'socializeCapBps' | 'ifEpochBudgetBps' | 'bankruptLiqRewardBps'>;

export interface PerpInsuranceDepositArgs {
  marketRecordIndex: number;
  /** Quote atoms moved from the record's seat into the insurance balance (> 0). */
  amount: bigint;
}

export interface PerpResolveBadDebtArgs {
  /** A record without a seat; its oracle feed prices the per-lot charge cap. */
  marketRecordIndex: number;
}

export interface PerpOrderEntry {
  orderEntryIndex: number;
  seatNextOrderEntryIndex: number;
  seatPreviousOrderEntryIndex: number;
  seatIndex: number;
  levelNextOrderEntryIndex: number;
  levelPreviousOrderEntryIndex: number;
  levelIndex: number;
  levelAccountIndex: number;
  quantityInLots: bigint;
  orderId: bigint;
  clientId: Uint8Array;
  expirationTime: bigint;
  /** The builder code the order was posted with: a maker fill pays
      the builder min(feePpm, the seat's approval for it, the market's cap).
      Absent when the order has none. */
  builder?: PerpOrderBuilder;
}

/** An order's builder code, snapshotted from its market record at post. */
export interface PerpOrderBuilder {
  builderSeatIndex: number;
  feePpm: number;
}

export interface PerpCbookLevel {
  levelIndex: number;
  headOrderEntryIndex: number;
  tailOrderEntryIndex: number;
}

export interface PerpCbook {
  bestLevelIndex: number;
  bestPriceInTicks: bigint;
  levels: PerpCbookLevel[];
}

/** A cbook's header and level count, without decoding its levels. */
export interface PerpCbookHeader {
  bestLevelIndex: number;
  bestPriceInTicks: bigint;
  levelCount: number;
}

export interface PerpOrderBookOrder {
  side: PerpOrderSide;
  priceInTicks: bigint;
  quantityInLots: bigint;
  orderId: bigint;
  orderEntryIndex: number;
  seatIndex: number;
  clientId: Uint8Array;
  expirationTime: bigint;
}

export interface PerpOrderBookLevel {
  side: PerpOrderSide;
  priceInTicks: bigint;
  quantityInLots: bigint;
  orders: PerpOrderBookOrder[];
}

export interface PerpOrderBookSnapshot {
  bids: PerpOrderBookLevel[];
  asks: PerpOrderBookLevel[];
  bestBid: PerpOrderBookLevel | null;
  bestAsk: PerpOrderBookLevel | null;
}

export interface PerpMarketAccounts {
  seatArena: { address: string; bytes: Uint8Array };
  orderArena: { address: string; bytes: Uint8Array };
  bidsCbook: { address: string; bytes: Uint8Array };
  asksCbook: { address: string; bytes: Uint8Array };
  quoteVault: { address: string; bytes: Uint8Array };
}

export interface ParsedPerpEventBase {
  eventType: bigint;
  variant: string;
  payload: Uint8Array;
}

export type ParsedPerpEvent =
  | (ParsedPerpEventBase & {
      variant: 'seat_assigned';
      seatIndex: number;
      seatAuthority: string;
      market: string;
    })
  | (ParsedPerpEventBase & {
      /** seat_close: the seat left the market (its collateral paid out in a
          token_withdraw before this); a later seat_create may reuse the index
          for another authority. */
      variant: 'seat_closed';
      seatIndex: number;
      seatAuthority: string;
      market: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'order_cancelled';
      seatIndex: number;
      side: PerpOrderSide;
      orderType: PerpOrderType;
      price: bigint;
      quantity: bigint;
      clientId: Uint8Array;
      market: string;
      seatAuthority: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'market_created';
      lotSize: bigint;
      tickSize: bigint;
      priceCap: bigint;
      maxPositionLots: bigint;
      quoteMint: string;
      marketAuthority: string;
      market: string;
      orderArena: string;
      bidsCbook: string;
      asksCbook: string;
      quoteVault: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'order_filled';
      takerSeatIndex: number;
      makerSeatIndex: number;
      takerSide: PerpOrderSide;
      price: bigint;
      quantity: bigint;
      makerOrderId: bigint;
      makerClientId: Uint8Array;
      takerLongLots: bigint;
      takerShortLots: bigint;
      makerLongLots: bigint;
      makerShortLots: bigint;
      market: string;
      takerSeatAuthority: string;
      makerSeatAuthority: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'order_posted';
      seatIndex: number;
      side: PerpOrderSide;
      orderType: PerpOrderType;
      price: bigint;
      quantity: bigint;
      orderId: bigint;
      clientId: Uint8Array;
      market: string;
      seatAuthority: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'order_entry_removed';
      seatIndex: number;
      side: PerpOrderSide;
      reason: PerpOrderRemovalReason;
      price: bigint;
      quantity: bigint;
      orderId: bigint;
      clientId: Uint8Array;
      market: string;
      seatAuthority: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'order_modified';
      seatIndex: number;
      side: PerpOrderSide;
      price: bigint;
      quantity: bigint;
      orderId: bigint;
      clientId: Uint8Array;
      expirationTime: bigint;
      market: string;
      seatAuthority: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'token_deposit' | 'token_withdraw';
      seatIndex: number;
      amount: bigint;
      quantityQuote: bigint;
      longLots: bigint;
      shortLots: bigint;
      market: string;
      seatAuthority: string;
      wallet: string;
      vault: string;
    })
  | (ParsedPerpEventBase & {
      variant: 'liquidation';
      market: string;
      liquidator: string;
      target: string;
      liquidatorSeatIndex: number;
      targetSeatIndex: number;
      lots: bigint;
      /** Transfer price: the mark clamped to the target's bankruptcy price. */
      markPrice: bigint;
      fee: bigint;
      badDebt: bigint;
      targetQuoteAfter: bigint;
      liquidatorQuoteAfter: bigint;
      /** Side of the target's position before the transfer. */
      targetSide: 'long' | 'short';
    })
  | (ParsedPerpEventBase & {
      variant: 'funding_round';
      market: string;
      /** Hourly rate, ticks of 1e-6; positive: longs pay. */
      rate: bigint;
      premiumSum: bigint;
      sampleCount: number;
      /** Oracle index the round priced at, quote atoms per base atom. */
      indexPrice: bigint;
      fundingIndex: bigint;
      roundNs: bigint;
    })
  | (ParsedPerpEventBase & {
      /** The loss waterfall took a deficit. */
      variant: 'loss';
      market: string;
      deficit: bigint;
      feeCover: bigint;
      insuranceCover: bigint;
      socializedCover: bigint;
      /** Left outstanding in badDebt (the market stays frozen). */
      residual: bigint;
      /** Per-lot charge on the charged side, quote atoms * 1e6. */
      delta: bigint;
      oiLots: bigint;
      mark: bigint;
      badDebtAfter: bigint;
      insuranceAfter: bigint;
      epochId: number;
      chargedSide: 'long' | 'short' | 'both';
      cause: 'isolated' | 'write_off' | 'resolve';
    })
  | (ParsedPerpEventBase & {
      /** The insurance balance changed outside a loss. */
      variant: 'insurance';
      market: string;
      amount: bigint;
      balanceAfter: bigint;
      /** The depositor (deposit) or the liquidator (liquidation: the
          liquidator's seat in the record; reward: the liquidator paid). */
      seatIndex: number;
      /** liquidation: the insurance share of a liquidation fee. */
      kind: 'deposit' | 'liquidation' | 'reward';
    })
  | (ParsedPerpEventBase & {
      /** The fees of one create_order instruction (kind trade) or a
          protocol fee claim (kind claim: the amount in protocolFee, the
          claiming seat in seatIndex, every other amount 0). */
      variant: 'fee';
      market: string;
      kind: 'trade' | 'claim';
      /** trade: how many ORDER_FILLED events of the instruction precede
          this one (the fills the maps below index); 0 for a claim. */
      fillCount: number;
      /** The taker's seat (trade) or the seat credited (claim). */
      seatIndex: number;
      /** The taker's builder (0: none). */
      builderSeatIndex: number;
      /** The rates applied (builderFeePpm already capped by the market). */
      takerFeePpm: number;
      makerRebatePpm: number;
      builderFeePpm: number;
      /** The instruction's cumulative filled notional. */
      notional: bigint;
      takerFee: bigint;
      /** Due and not paid: a strictly reducing fill the fee would have
          put below margin. */
      takerFeeWaived: bigint;
      makerRebates: bigint;
      builderFee: bigint;
      builderFeeWaived: bigint;
      /** Paid by the makers to their orders' builders. */
      makerBuilderFees: bigint;
      /** Credited to the fee balance (claim: taken from it). */
      protocolFee: bigint;
      /** Credited to the insurance balance. */
      insurance: bigint;
      /** The market's balances after the event. */
      feeBalance: bigint;
      insuranceBalance: bigint;
      /** The instruction's fills (0-based, in ORDER_FILLED order) whose
          taker fees were waived (the event's waived_map bits), ascending. */
      waivedFills: number[];
      /** The fills whose maker paid its order's builder (maker_fee_map). */
      makerBuilderFeeFills: number[];
      /* Platform fees and signed maker fees (the fields above are the
         market level's). */
      /** The market's signed maker fee applied. */
      makerFeePpm: number;
      platformTakerFeePpm: number;
      /** The platform's signed maker fee applied. */
      platformMakerFeePpm: number;
      /** Market level fees paid by makers (makerFeePpm > 0), and waived. */
      makerFees: bigint;
      makerFeesWaived: bigint;
      platformTakerFee: bigint;
      platformTakerFeeWaived: bigint;
      platformMakerRebates: bigint;
      platformMakerFees: bigint;
      platformMakerFeesWaived: bigint;
      /** The platform's net (taker + maker fees - rebates), credited to platformFeeBalance. */
      platformFee: bigint;
      /** The market's platform fee balance after the event. */
      platformFeeBalance: bigint;
      /** The fills whose maker's level fees (both levels) were waived (maker_waived_map). */
      makerWaivedFills: number[];
    })
  | (ParsedPerpEventBase & {
      /** A mark source change (./mark.ts); fields a kind does not use are 0. */
      variant: 'mark';
      kind: PerpMarkEventKind;
      markSource: number;
      /** The mark account's phase after the change. */
      phase: number;
      side: number;
      seatIndex: number;
      market: string;
      /** init / announce / tighten: the market authority; settle_seat: the
          seat's authority; seed: the source token account. */
      actor: string;
      feed: string;
      /** The caller's origin tag (Launchpad), 32 bytes (all zero: none). */
      origin: Uint8Array;
      mark: bigint;
      ema: bigint;
      index: bigint;
      timeNs: bigint;
      amount: bigint;
      amount2: bigint;
      pnl: bigint;
      badDebt: bigint;
    })
  | (ParsedPerpEventBase & {
      /** A change of the platform config or of a market's platform state. */
      variant: 'platform';
      kind: PerpPlatformEventKind;
      /** The platform config account. */
      config: string;
      /** The signing admin (init: the upgrade authority; accept: the new
          admin); zero (the system address) for the permissionless activate. */
      signer: string;
      /** init / accept: the new admin (accept: the old one); propose: the
          proposed admin; claim / bind / convert: the market. */
      subject: string;
      /** The config's sets after the change. */
      live: PerpPlatformParams;
      pending: PerpPlatformParams;
      activationNs: bigint;
      /** claim: the amount claimed. */
      amount: bigint;
      /** claim / bind / convert: the market's platform fee balance after it. */
      balance: bigint;
    })
  | (ParsedPerpEventBase & {
      /** A market config change (utils/config.h): a bundle stored, applied,
          cancelled, discarded or switched in an emergency, or the market
          authority proposed or accepted. */
      variant: 'market_config';
      kind: PerpMarketConfigEventKind;
      /** The config account's status after the change (PERP_CONFIG_STATUS_*;
          0 for the kinds that do not touch it). */
      status: number;
      market: string;
      /** The signer; zero (the system address) for a permissionless apply. */
      actor: string;
      /** authority_proposed / authority_accepted: the proposed or new authority. */
      subject: string;
      /** When a stored bundle may apply. */
      effectiveNs: bigint;
      seq: bigint;
      /** The bundle concerned (zero for the authority kinds). */
      bundle: PerpConfigBundle;
    })
  | (ParsedPerpEventBase & {
      variant: 'margin';
      action: 'create' | 'link' | 'unlink' | 'transfer';
      linkCount: number;
      accountId: number;
      seatIndex: number;
      toSeatIndex: number;
      amount: bigint;
      marginAccount: string;
      owner: string;
      market: string;
      toMarket: string;
    })
  | (ParsedPerpEventBase & {
      variant:
        | 'market_status'
        | 'exchange_initialized'
        | 'exchange_status'
        | 'exchange_admin'
        | 'market_exchange_status';
    });

/* Derivation ***************************************************************/

export function derivePerpExchangeMetaAddress(
  perpProgramAddress: string | Uint8Array | Pubkey = PERP_PROGRAM_ADDRESS,
) {
  return deriveProgramAddress({
    programAddress: perpProgramAddress,
    seed: PERP_EXCHANGE_META_SEED,
    ephemeral: false,
  });
}

/** The platform config's address: the program-defined address of seed
    "platform_config" under the perp program (as the exchange meta's). */
export function derivePerpPlatformConfigAddress(
  perpProgramAddress: string | Uint8Array | Pubkey = PERP_PROGRAM_ADDRESS,
) {
  return deriveProgramAddress({
    programAddress: perpProgramAddress,
    seed: PERP_PLATFORM_CONFIG_SEED,
    ephemeral: false,
  });
}

/** Mirrors derive_seed / derive_seed_unique in tn_perp_program/process/market_manager.c:

      base = sha256(authority[32] || lot_size u64le || tick_size u64le ||
                    price_cap u64le || quote_mint[32] || initial_margin_bps u16le)

    then one byte id per account ('s', 'o', 'b', 'a'). The quote vault is a
    token account owned by the perp program with
    new_account_seed = sha256(base || 'Q'). The u16 initial_margin_bps
    (milestone 2, appended last, little-endian, 2 bytes) keeps margined
    markets from colliding with milestone 1 markets. */
export async function derivePerpMarketAccounts(args: {
  thru: Thru;
  perpProgramAddress?: string;
  tokenProgramAddress: string;
  marketAuthorityAddress: string;
  quoteMintAddress: string;
  lotSize: bigint;
  tickSize: bigint;
  priceCap: bigint;
  initialMarginBps: number;
}): Promise<PerpMarketAccounts> {
  const perpProgram = args.perpProgramAddress ?? PERP_PROGRAM_ADDRESS;
  const baseSeed = await sha256(
    Pubkey.from(args.marketAuthorityAddress).toBytes(),
    u64le(args.lotSize),
    u64le(args.tickSize),
    u64le(args.priceCap),
    Pubkey.from(args.quoteMintAddress).toBytes(),
    u16le(assertBps(args.initialMarginBps, 'initialMarginBps')),
  );
  const unique = async (id: string) => sha256(baseSeed, new TextEncoder().encode(id));
  const pda = (seed: Uint8Array) => {
    const derived = deriveProgramAddress({ programAddress: perpProgram, seed, ephemeral: false });
    return { address: derived.address, bytes: derived.bytes };
  };
  const vault = deriveTokenAccountAddress(
    args.thru,
    perpProgram,
    args.quoteMintAddress,
    args.tokenProgramAddress,
    await unique('Q'),
  );
  return {
    seatArena: pda(await unique('s')),
    orderArena: pda(await unique('o')),
    bidsCbook: pda(await unique('b')),
    asksCbook: pda(await unique('a')),
    quoteVault: { address: vault.address, bytes: vault.bytes },
  };
}

/** Mirrors margin_account_create: seed = sha256("perp_margin" || owner[32] ||
    vault[32] || account_id u32le), address = the program-defined address of
    that seed. */
export async function derivePerpMarginAccountAddress(args: {
  ownerAddress: string;
  vaultAddress: string;
  accountId: number;
  perpProgramAddress?: string;
}): Promise<{ address: string; bytes: Uint8Array; seed: Uint8Array }> {
  assertU32(args.accountId, 'accountId');
  const id = new Uint8Array(4);
  new DataView(id.buffer).setUint32(0, args.accountId, true);
  return derivePerpSeededAddress(PERP_MARGIN_SEED_PREFIX, [Pubkey.from(args.ownerAddress).toBytes(), Pubkey.from(args.vaultAddress).toBytes(), id], args.perpProgramAddress);
}

/** The program-defined address of seed sha256( prefix || parts... ) under
    the perp program. */
async function derivePerpSeededAddress(
  prefix: string,
  parts: Uint8Array[],
  perpProgramAddress: string = PERP_PROGRAM_ADDRESS,
): Promise<{ address: string; bytes: Uint8Array; seed: Uint8Array }> {
  const seed = await sha256(new TextEncoder().encode(prefix), ...parts);
  const derived = deriveProgramAddress({ programAddress: perpProgramAddress, seed, ephemeral: false });
  return { address: derived.address, bytes: derived.bytes, seed };
}

/* Market accounts ***********************************************************/

/** Read-write accounts of a market in market record order: seat arena,
    order arena, bids and asks cbooks. */
export function perpMarketAccountAddresses<T>(market: {
  seatArena: T;
  orderArena: T;
  bidsCbook: T;
  asksCbook: T;
}): T[] {
  return [market.seatArena, market.orderArena, market.bidsCbook, market.asksCbook];
}

/** Read-only accounts every trading transaction carries: the exchange meta
    and the oracle feed the program reads the mark from. */
export function perpMarketReadOnlyAddresses<T>(market: { exchangeMeta: T; oracleFeed: T }): T[] {
  return [market.exchangeMeta, market.oracleFeed];
}

/* Margin math (bigint exact, mirrors utils/perp_math.h, utils/market.h and
   utils/seat_entry.h). Every function takes the mark in quote atoms per base
   atom as produced by perpMarkPrice. */

export type PerpMarginMarket = Pick<
  PerpMarket,
  'lotSize' | 'priceCap' | 'maxPositionLots' | 'initialMarginBps' | 'maintenanceMarginBps' | 'liquidationFeeBps'
>;
export type PerpMarkMarket = Pick<PerpMarket, 'priceCap' | 'markNum' | 'markDen'>;
export type PerpMarginSeat = Pick<
  PerpSeatEntry,
  'quantityQuote' | 'longLots' | 'shortLots' | 'openBidLots' | 'openAskLots' | 'entryNotional' | 'openBidNotional' | 'openAskNotional'
> &
  Partial<Pick<PerpSeatEntry, 'cross'>>;

/** mark = min(feed.price * markNum / markDen, priceCap); the program rejects
    a zero mark (ORACLE_INVALID) and so does this. `feedPrice` is the raw
    feed value (price_usd = feedPrice * 10^exponent). */
export function perpMarkPrice(feedPrice: bigint, market: PerpMarkMarket): bigint {
  if (market.markNum <= 0n) throw new Error('markNum must be positive');
  if (market.markDen <= 0n) throw new Error('markDen must be positive');
  const mark = minBig((feedPrice * market.markNum) / market.markDen, market.priceCap);
  if (mark <= 0n) throw new Error('mark price is zero');
  return mark;
}

/** The mark from a parsed oracle feed (parseOracleFeedAccount): the feed has
    to be a price feed with the exponent the market pins, as the program
    checks (ORACLE_INVALID / ORACLE_MISMATCH), then perpMarkPrice. */
export function perpMarkFromFeed(feed: OracleFeed, market: PerpMarkMarket & Pick<PerpMarket, 'oracleExponent'>): bigint {
  if (feed.kind !== 'price') {
    throw new Error(`oracle feed "${feed.common.feedName}" is a ${feed.kind} feed, not a price feed`);
  }
  if (feed.exponent !== market.oracleExponent) {
    throw new Error(`oracle feed "${feed.common.feedName}" exponent ${feed.exponent} differs from the market's ${market.oracleExponent}`);
  }
  return perpMarkPrice(feed.price, market);
}

/** The oracle age the program accepts for a market's feed
    (oracle_feed_is_fresh): the market's maxMarkAgeNs, or the feed's
    maxStalenessNs when that is 0. */
export function perpOracleMaxAgeNs(market: Pick<PerpMarket, 'maxMarkAgeNs'>, feed: Pick<OracleFeed, 'common'>): bigint {
  return market.maxMarkAgeNs !== 0n ? market.maxMarkAgeNs : feed.common.maxStalenessNs;
}

/** The program's freshness rule (oracle_feed_is_fresh): a feed is fresh at
    nowNs when its last update is not after nowNs and at most
    perpOracleMaxAgeNs old (the boundary is fresh). A stale feed fails the
    program's mark reads with ORACLE_STALE. */
export function perpOracleFeedIsFresh(feed: Pick<OracleFeed, 'common'>, market: Pick<PerpMarket, 'maxMarkAgeNs'>, nowNs: bigint): boolean {
  const { lastUpdateNs } = feed.common;
  return lastUpdateNs <= nowNs && nowNs - lastUpdateNs <= perpOracleMaxAgeNs(market, feed);
}

/** markNum / markDen such that mark = feed.price * markNum / markDen is the
    oracle price in quote atoms per base atom: price_usd = raw * 10^exponent
    and atoms = price_usd * 10^(quoteDecimals - baseDecimals), so the fraction
    is 10^(quoteDecimals - baseDecimals + exponent); a negative power goes in
    the denominator. */
export function perpMarkFraction(quoteDecimals: number, baseDecimals: number, exponent: number): { markNum: bigint; markDen: bigint } {
  for (const [label, value] of [['quoteDecimals', quoteDecimals], ['baseDecimals', baseDecimals], ['exponent', exponent]] as const) {
    if (!Number.isInteger(value)) throw new Error(`${label} must be an integer`);
  }
  const power = quoteDecimals - baseDecimals + exponent;
  return power >= 0 ? { markNum: 10n ** BigInt(power), markDen: 1n } : { markNum: 1n, markDen: 10n ** BigInt(-power) };
}

/** Display leverage of a market: floor(10000 / initialMarginBps). */
export function perpMaxLeverage(initialMarginBps: number): number {
  if (!Number.isInteger(initialMarginBps) || initialMarginBps < 1 || initialMarginBps > Number(PERP_BPS_DENOMINATOR)) {
    throw new Error(`initialMarginBps must be an integer between 1 and ${PERP_BPS_DENOMINATOR}`);
  }
  return Math.floor(Number(PERP_BPS_DENOMINATOR) / initialMarginBps);
}

/** lots * lotSize * price */
export function perpNotional(market: Pick<PerpMarket, 'lotSize'>, lots: bigint, price: bigint): bigint {
  return lots * market.lotSize * price;
}

/** ceil(amount * bps / 10000) */
export function perpCeilBps(amount: bigint, bps: number | bigint): bigint {
  return ceilDiv(amount * BigInt(bps), PERP_BPS_DENOMINATOR);
}

/** Signed: long notional_mark - entryNotional, short entryNotional - notional_mark, flat 0. */
export function perpUnrealizedPnl(market: Pick<PerpMarket, 'lotSize'>, seat: PerpMarginSeat, mark: bigint): bigint {
  if (seat.longLots > 0n) return perpNotional(market, seat.longLots, mark) - seat.entryNotional;
  if (seat.shortLots > 0n) return seat.entryNotional - perpNotional(market, seat.shortLots, mark);
  return 0n;
}

/** Signed: quantityQuote + unrealized pnl. */
export function perpEquity(market: Pick<PerpMarket, 'lotSize'>, seat: PerpMarginSeat, mark: bigint): bigint {
  return seat.quantityQuote + perpUnrealizedPnl(market, seat, mark);
}

/** im_position = ceil(notional_mark * initialMarginBps / 10000) */
export function perpPositionInitialMargin(
  market: Pick<PerpMarket, 'lotSize' | 'initialMarginBps'>,
  seat: PerpMarginSeat,
  mark: bigint,
): bigint {
  return perpCeilBps(perpNotional(market, seat.longLots + seat.shortLots, mark), market.initialMarginBps);
}

/** The part of one side's open notional that needs margin: resting orders
    are netted against the position they would reduce, so of `lots` at
    `notional` only `lots - reducible` count, pro rata and rounded up:
    ceil(notional * (lots - reducible) / lots); 0 when the side is empty or
    fully reducing. Mirrors seat_side_margin_notional. */
export function perpSideMarginNotional(lots: bigint, notional: bigint, reducible: bigint): bigint {
  if (lots <= 0n) return 0n;
  const margined = lots > reducible ? lots - reducible : 0n;
  if (margined === 0n) return 0n;
  if (margined === lots) return notional;
  return ceilDiv(notional * margined, lots);
}

/** im_orders = ceil((side(bids) + side(asks)) * initialMarginBps / 10000) with
    bid_reducible = min(openBidLots, shortLots) and ask_reducible =
    min(openAskLots, longLots). Mirrors seat_im_orders. */
export function perpOrderInitialMargin(market: Pick<PerpMarket, 'initialMarginBps'>, seat: PerpMarginSeat): bigint {
  const bids = perpSideMarginNotional(seat.openBidLots, seat.openBidNotional, minBig(seat.openBidLots, seat.shortLots));
  const asks = perpSideMarginNotional(seat.openAskLots, seat.openAskNotional, minBig(seat.openAskLots, seat.longLots));
  return perpCeilBps(bids + asks, market.initialMarginBps);
}

/** Initial margin of the position and every resting order. */
export function perpInitialMargin(
  market: Pick<PerpMarket, 'lotSize' | 'initialMarginBps'>,
  seat: PerpMarginSeat,
  mark: bigint,
): bigint {
  return perpPositionInitialMargin(market, seat, mark) + perpOrderInitialMargin(market, seat);
}

/** mm_position = ceil(notional_mark * maintenanceMarginBps / 10000) */
export function perpMaintenanceMargin(
  market: Pick<PerpMarket, 'lotSize' | 'maintenanceMarginBps'>,
  seat: PerpMarginSeat,
  mark: bigint,
): bigint {
  return perpCeilBps(perpNotional(market, seat.longLots + seat.shortLots, mark), market.maintenanceMarginBps);
}

/** What free margin reads of a market: lot size, initial margin and the
    cross haircut (absent: no haircut). */
export type PerpFreeMarket = Pick<PerpMarket, 'lotSize' | 'initialMarginBps'> & Partial<Pick<PerpMarket, 'crossUpnlHaircutBps'>>;

/** Equity initial margin decisions use: on a cross seat, positive
    unrealized pnl less ceil(upnl * crossUpnlHaircutBps / 10000); otherwise
    perpEquity. Mirrors seat_margin_equity. */
export function perpMarginEquity(
  market: Pick<PerpMarket, 'lotSize'> & Partial<Pick<PerpMarket, 'crossUpnlHaircutBps'>>,
  seat: PerpMarginSeat,
  mark: bigint,
): bigint {
  let upnl = perpUnrealizedPnl(market, seat, mark);
  const haircut = market.crossUpnlHaircutBps ?? 0;
  if (upnl > 0n && seat.cross && haircut > 0) upnl -= perpCeilBps(upnl, haircut);
  return seat.quantityQuote + upnl;
}

/** Signed: margin equity - im_position - im_orders (a cross seat's
    contribution to its account's free margin). Withdrawable when >= 0; a
    post that would make it negative fails with INSUFFICIENT_COLLATERAL. */
export function perpFreeCollateral(
  market: PerpFreeMarket,
  seat: PerpMarginSeat,
  mark: bigint,
): bigint {
  return perpMarginEquity(market, seat, mark) - perpInitialMargin(market, seat, mark);
}

/* Cross margin (mirrors the program's utils/margin.h) ***********/

/** Whether a seat's flags word marks it cross (linked into a margin account). */
export function perpSeatIsCross(flags: bigint): boolean {
  return (flags & PERP_SEAT_FLAG_CROSS) !== 0n;
}

/** Whether a seat's margin depends on the mark (a position or resting orders). */
export function perpSeatHasExposure(seat: PerpMarginSeat): boolean {
  return seat.longLots + seat.shortLots + seat.openBidLots + seat.openAskLots > 0n;
}

export type PerpCrossMarket = PerpFreeMarket & Pick<PerpMarket, 'maintenanceMarginBps'>;

/** Account totals over linked seats, each already settled
    (perpSettleFunding) and valued at its market's mark.  A seat with neither
    a position nor resting orders needs no mark (the program reads none);
    any other seat without one throws. Mirrors margin_totals_add. */
export function perpCrossTotals(links: Array<{ market: PerpCrossMarket; seat: PerpMarginSeat; mark?: bigint }>): PerpCrossTotals {
  const totals: PerpCrossTotals = { equity: 0n, free: 0n, maintenance: 0n, collateral: 0n, hasPosition: false };
  for (const { market, seat, mark } of links) {
    if (mark === undefined && perpSeatHasExposure(seat)) {
      throw new Error("a linked seat with a position or resting orders needs its market's mark");
    }
    /* A flat seat's terms do not depend on the mark: any value will do. */
    const at = mark ?? 0n;
    totals.collateral += seat.quantityQuote;
    totals.equity += perpEquity(market, seat, at);
    totals.free += perpFreeCollateral(market, seat, at);
    totals.maintenance += perpMaintenanceMargin(market, seat, at);
    if (seat.longLots + seat.shortLots > 0n) totals.hasPosition = true;
  }
  return totals;
}

/** The account is liquidatable (in a market where it holds a position): it
    has a position and its equity is below its maintenance margin. */
export function perpCrossIsLiquidatable(totals: PerpCrossTotals): boolean {
  return totals.hasPosition && totals.equity < totals.maintenance;
}

/** Flat everywhere with a negative collateral sum: a liquidation writes the
    deficit off as bad debt. */
export function perpCrossIsBankruptFlat(totals: PerpCrossTotals): boolean {
  return !totals.hasPosition && totals.collateral < 0n;
}

/** A liquidation's view of an account (mirrors margin_liq_t): equity and
    maintenance margin only.  A seat without a position needs no mark; a
    seat with a position and no readable mark (stale or missing feed) is
    bounded over every mark its market can have, 0 to priceCap.  Exact when
    nothing is bounded. */
export interface PerpCrossLiquidationTotals {
  equityLow: bigint;
  equityHigh: bigint;
  /** Lower bound of the maintenance margin (an unread market adds 0). */
  maintenanceLow: bigint;
  collateral: bigint;
  hasPosition: boolean;
  /** Some market with a position had no mark. */
  bounded: boolean;
}

export type PerpCrossLiquidationMarket = Pick<PerpMarket, 'lotSize' | 'maintenanceMarginBps' | 'priceCap'>;

/** Liquidation totals over an account's seats, each settled
    (perpSettleFunding); `mark` undefined means its market's feed gives no
    mark.  Mirrors margin_liq_rest / margin_liq_add_bounded. */
export function perpCrossLiquidationTotals(
  links: Array<{ market: PerpCrossLiquidationMarket; seat: PerpMarginSeat; mark?: bigint }>,
): PerpCrossLiquidationTotals {
  const totals: PerpCrossLiquidationTotals = {
    equityLow: 0n,
    equityHigh: 0n,
    maintenanceLow: 0n,
    collateral: 0n,
    hasPosition: false,
    bounded: false,
  };
  for (const { market, seat, mark } of links) {
    const collateral = seat.quantityQuote;
    const lots = seat.longLots + seat.shortLots;
    totals.collateral += collateral;
    if (lots === 0n) {
      totals.equityLow += collateral;
      totals.equityHigh += collateral;
      continue;
    }
    totals.hasPosition = true;
    if (mark !== undefined) {
      const equity = perpEquity(market, seat, mark);
      totals.equityLow += equity;
      totals.equityHigh += equity;
      totals.maintenanceLow += perpMaintenanceMargin(market, seat, mark);
      continue;
    }
    const top = perpNotional(market, lots, market.priceCap);
    if (seat.longLots > 0n) {
      totals.equityLow += collateral - seat.entryNotional;
      totals.equityHigh += collateral + top - seat.entryNotional;
    } else {
      totals.equityLow += collateral + seat.entryNotional - top;
      totals.equityHigh += collateral + seat.entryNotional;
    }
    totals.bounded = true;
  }
  return totals;
}

/** What a liquidation of a cross seat does, given its (settled) seat in the
    liquidation's market, that market's mark (undefined: no fresh mark) and
    its account's liquidation totals (which include the seat): move the
    position at the mark ('liquidate'), cancel its resting orders there
    ('cancel'), write a flat account's deficit off ('write-off'), or nothing
    (the program refuses with NOT_LIQUIDATABLE).  Mirrors
    process_program_liquidate_instr. */
export function perpCrossLiquidationAction(
  seat: PerpMarginSeat,
  mark: bigint | undefined,
  totals: PerpCrossLiquidationTotals,
): 'liquidate' | 'cancel' | 'write-off' | null {
  const liquidatable = totals.hasPosition && totals.equityHigh < totals.maintenanceLow;
  if (seat.longLots + seat.shortLots > 0n) return mark !== undefined && liquidatable ? 'liquidate' : null;
  if (!totals.hasPosition) return totals.collateral < 0n ? 'write-off' : null;
  return seat.openBidLots + seat.openAskLots > 0n && liquidatable ? 'cancel' : null;
}

/** The most a cross liquidation pays the liquidator: the fee on the moved
    notional capped at the account's equity (its lower bound when a market
    is bounded); 0 for a bankrupt account. */
export function perpCrossLiquidationFee(market: Pick<PerpMarket, 'lotSize' | 'liquidationFeeBps'>, lots: bigint, mark: bigint, totals: PerpCrossLiquidationTotals): bigint {
  const fee = (perpNotional(market, lots, mark) * BigInt(market.liquidationFeeBps)) / PERP_BPS_DENOMINATOR;
  return minBig(fee, maxBig(totals.equityLow, 0n));
}

/** What the account can withdraw (from any linked seat): its free margin,
    bounded by its realized collateral; 0 when either is negative. */
export function perpCrossWithdrawable(totals: PerpCrossTotals): bigint {
  return maxBig(minBig(totals.free, totals.collateral), 0n);
}

/** A cross maker's fill is accepted only at or better than the mark: a
    resting bid filled at a price at or below the mark, a resting ask at or
    above it (then the seat's equity at the mark does not drop).  Mirrors
    tn_perp_maker_fill_ok; an isolated maker uses the free-margin rule. */
export function perpCrossMakerFillAllowed(makerSide: PerpOrderSide, price: bigint, mark: bigint): boolean {
  return makerSide === 'buy' ? price <= mark : price >= mark;
}

/** Collateral that can leave an isolated seat at `mark`: free collateral
    floored at zero and capped at the seat's quote balance (a cross seat:
    perpCrossWithdrawable over its account).  A seat bond is not part of
    the balance (it sits in the market's seatBondBalance until seat_close)
    and no floor holds collateral back: all of this may be withdrawn. */
export function perpWithdrawable(
  market: PerpFreeMarket,
  seat: PerpMarginSeat,
  mark: bigint,
): bigint {
  const free = perpFreeCollateral(market, seat, mark);
  return free < 0n ? 0n : free > seat.quantityQuote ? seat.quantityQuote : free;
}

/** Initial margin one lot needs at price p: ceil(lotSize * p * initialMarginBps / 10000). */
export function perpLotInitialMargin(market: Pick<PerpMarket, 'lotSize' | 'initialMarginBps'>, price: bigint): bigint {
  return perpCeilBps(market.lotSize * price, market.initialMarginBps);
}

/** Taker capacity (seat_max_buy_lots_given): closing short lots are
    always allowed; opening lots are limited by the position limit and by
    max(free, 0) / ceil(lotSize * price * initialMarginBps / 10000).  With
    trading fees pass `feePerLot` (perpFeePerLot at the price): every
    lot of the fill, the closing ones included, may be charged up to it, so
    the closing lots' fees come out of free first and each opened lot needs
    its margin plus its fee.  0 (the default, and any market without fees)
    is the bound without fees. */
export function perpMaxBuyLots(market: PerpMarginMarket, seat: PerpMarginSeat, price: bigint, mark: bigint, feePerLot = 0n): bigint {
  const capacity = maxBig(market.maxPositionLots - seat.longLots - seat.openBidLots, 0n);
  return seat.shortLots + minBig(capacity, affordableLots(market, seat, price, mark, seat.shortLots, feePerLot));
}

export function perpMaxSellLots(market: PerpMarginMarket, seat: PerpMarginSeat, price: bigint, mark: bigint, feePerLot = 0n): bigint {
  const capacity = maxBig(market.maxPositionLots - seat.shortLots - seat.openAskLots, 0n);
  return seat.longLots + minBig(capacity, affordableLots(market, seat, price, mark, seat.longLots, feePerLot));
}

/** A duration in ns, short: 0s, 30s, 15m, 8h, 7d (the largest whole unit);
    a fraction of a second as ns. */
export function perpDurationText(ns: bigint): string {
  if (ns % 1_000_000_000n !== 0n) return `${ns}ns`;
  const s = ns / 1_000_000_000n;
  if (s === 0n) return '0s';
  if (s % 86_400n === 0n) return `${s / 86_400n}d`;
  if (s % 3_600n === 0n) return `${s / 3_600n}h`;
  if (s % 60n === 0n) return `${s / 60n}m`;
  return `${s}s`;
}

/* Funding (bigint exact): mirrors the program's utils/funding.h */

export type PerpFundingSeat = PerpMarginSeat & Pick<PerpSeatEntry, 'fundingSnapshot' | 'fundingCarry'>;

export function perpFundingEnabled(market: Pick<PerpMarket, 'funding'>): boolean {
  return market.funding.premiumMultiplier !== 0;
}

/** One premium sample (ticks); a zero impact price counts as the index.
    Mirrors the program's utils/funding.h. */
export function perpFundingPremiumSample(index: bigint, impactBid: bigint, impactAsk: bigint): bigint {
  if (index <= 0n) return 0n;
  const bid = impactBid > 0n ? impactBid : index;
  const ask = impactAsk > 0n ? impactAsk : index;
  const above = bid > index ? bid - index : 0n;
  const below = ask < index ? index - ask : 0n;
  return clampBig(((above - below) * PERP_FUNDING_RATE_TICK) / index, -PERP_FUNDING_PREMIUM_MAX, PERP_FUNDING_PREMIUM_MAX);
}

/** The market's funding round and sample intervals (perpFundingIntervals). */
export type PerpFundingIntervalMarket = Pick<PerpMarket, 'fundingRoundNs' | 'fundingSampleNs'>;

/** Why the program would refuse funding params on the market (the funding
    family of a config bundle), or null: one round of the market's funding
    round (perpFundingIntervals) at the clamp may move a seat at most the
    initial - maintenance margin gap. */
export function perpFundingParamsProblem(
  market: Pick<PerpMarket, 'initialMarginBps' | 'maintenanceMarginBps'> & PerpFundingIntervalMarket,
  params: PerpFundingParams,
): string | null {
  const { interestRate, clampSmall, clampBig: big, premiumMultiplier, impactNotional } = params;
  if (!Number.isInteger(premiumMultiplier) || premiumMultiplier < 0 || premiumMultiplier > PERP_FUNDING_MULTIPLIER_ONE) {
    return `premiumMultiplier must be 0 (off) or 1..${PERP_FUNDING_MULTIPLIER_ONE}`;
  }
  if (premiumMultiplier === 0) return null;
  if (impactNotional <= 0n) return 'impactNotional must be positive';
  for (const [label, value] of [['interestRate', interestRate], ['clampSmall', clampSmall], ['clampBig', big]] as const) {
    if (!Number.isInteger(value) || value < 0 || value > PERP_FUNDING_PARAM_MAX) return `${label} must be 0..${PERP_FUNDING_PARAM_MAX}`;
  }
  if (market.initialMarginBps <= market.maintenanceMarginBps) return 'funding needs an initial margin above the maintenance margin';
  const gapTicks = BigInt(market.initialMarginBps - market.maintenanceMarginBps) * 100n;
  const roundNs = perpFundingIntervals(market).roundNs;
  const roundCap = perpFundingRoundCap(big, roundNs);
  if (roundCap > gapTicks) {
    return `clampBig scaled to the ${perpDurationText(roundNs)} funding round (${roundCap} ticks per round) exceeds the initial - maintenance margin gap (${gapTicks} ticks)`;
  }
  return null;
}

/** The largest clampBig the market's margins allow: one round of the
    market's funding round at the cap moves a seat by at most the initial -
    maintenance margin gap. */
export function perpFundingMaxClampBig(market: Pick<PerpMarket, 'initialMarginBps' | 'maintenanceMarginBps'> & PerpFundingIntervalMarket): number {
  const gapTicks = BigInt(Math.max(market.initialMarginBps - market.maintenanceMarginBps, 0)) * 100n;
  const max = (gapTicks * PERP_FUNDING_RATE_PERIOD_NS) / perpFundingIntervals(market).roundNs;
  return Number(max < BigInt(PERP_FUNDING_PARAM_MAX) ? max : BigInt(PERP_FUNDING_PARAM_MAX));
}

/** Block time (ns) of the next boundary of the market's funding round: the
    earliest the next round runs. */
export function perpNextFundingRoundNs(market: { funding: Pick<PerpFunding, 'lastRoundNs'> } & PerpFundingIntervalMarket): bigint {
  const { roundNs } = perpFundingIntervals(market);
  return (market.funding.lastRoundNs / roundNs + 1n) * roundNs;
}

/** Whether a funding round of the market is due at nowNs. */
export function perpFundingRoundDue(market: { funding: Pick<PerpFunding, 'lastRoundNs'> } & PerpFundingIntervalMarket, nowNs: bigint): boolean {
  const { roundNs } = perpFundingIntervals(market);
  return nowNs / roundNs > market.funding.lastRoundNs / roundNs;
}

/** Whether a premium sample of the market is due at nowNs. */
export function perpFundingSampleDue(market: { funding: Pick<PerpFunding, 'lastSampleNs'> } & PerpFundingIntervalMarket, nowNs: bigint): boolean {
  const { sampleNs } = perpFundingIntervals(market);
  return nowNs / sampleNs > market.funding.lastSampleNs / sampleNs;
}

const PERP_NS_PER_YEAR = 365n * 86_400_000_000_000n;

/** Whole funding rounds of the market in a 365-day year: a round's rate
    times this is its annual rate. */
export function perpFundingRoundsPerYear(market: PerpFundingIntervalMarket): bigint {
  return PERP_NS_PER_YEAR / perpFundingIntervals(market).roundNs;
}

/** The index a seat settles against: the funding index plus the loss
    offset of its side (a flat seat's is the funding index). */
export function perpSeatSideIndex(market: Pick<PerpMarket, 'funding' | 'risk'>, seat: Pick<PerpSeatEntry, 'longLots' | 'shortLots'>): bigint {
  const index = market.funding.index;
  if (seat.longLots > 0n) return index + market.risk.lossOffsetLong;
  if (seat.shortLots > 0n) return index + market.risk.lossOffsetShort;
  return index;
}

/** Unsettled funding credit (loss charges included) plus carry, quote
    atoms * 1e6 (positive: receives). */
export function perpSeatFundingCredit(market: Pick<PerpMarket, 'funding' | 'risk'>, seat: PerpFundingSeat): bigint {
  const index = perpSeatSideIndex(market, seat);
  const net = seat.longLots - seat.shortLots;
  return BigInt(seat.fundingCarry ?? 0) - net * (index - (seat.fundingSnapshot ?? 0n));
}

export interface PerpFundingSettlement<T> {
  /** The seat as the program sees it after settling. */
  seat: T;
  /** Atoms paid to the seat (negative: charged). */
  paid: bigint;
  /** Part of a charge that neither the collateral nor the position (a
      short's entry proceeds) could cover, written off as bad debt. */
  badDebt: bigint;
}

/** Settles the seat's funding and loss charges exactly as the program does
    before it reads a seat's equity.  Pure: returns a settled copy.  A cross seat's signed
    balance takes the whole charge (its account nets it). */
export function perpSettleFunding<T extends PerpFundingSeat>(
  market: Pick<PerpMarket, 'funding' | 'risk'>,
  seat: T,
): PerpFundingSettlement<T & Required<Pick<PerpSeatEntry, 'fundingSnapshot' | 'fundingCarry'>>> {
  const index = perpSeatSideIndex(market, seat);
  const credit = perpSeatFundingCredit(market, seat);
  const paid = floorDiv(credit, PERP_FUNDING_RATE_TICK);
  const carry = credit - paid * PERP_FUNDING_RATE_TICK;
  let quantityQuote = seat.quantityQuote + paid;
  let entryNotional = seat.entryNotional;
  let badDebt = 0n;
  if (quantityQuote < 0n && !seat.cross) {
    /* The shortfall comes out of the open position: a long's cost basis
       rises, a short's entry proceeds fall; only what a short's entry
       cannot absorb is written off. */
    const shortfall = -quantityQuote;
    quantityQuote = 0n;
    if (seat.longLots > 0n) {
      entryNotional += shortfall;
    } else {
      const absorbed = seat.shortLots > 0n ? minBig(shortfall, entryNotional) : 0n;
      entryNotional -= absorbed;
      badDebt = shortfall - absorbed;
    }
  }
  return { seat: { ...seat, quantityQuote, entryNotional, fundingSnapshot: index, fundingCarry: Number(carry) }, paid, badDebt };
}

/* Trading fees (bigint exact): mirrors the program's utils/fees.h */

/** floor(x * ppm / 1e6) for x >= 0 (perp_floor_ppm). */
export function perpFloorPpm(x: bigint, ppm: number | bigint): bigint {
  return (x * BigInt(ppm)) / PERP_PPM_DENOMINATOR;
}

/** ceil(x * ppm / 1e6) for x >= 0 (perp_ceil_ppm). */
export function perpCeilPpm(x: bigint, ppm: number | bigint): bigint {
  return (x * BigInt(ppm) + PERP_PPM_DENOMINATOR - 1n) / PERP_PPM_DENOMINATOR;
}

/** Whether a seat's flags word marks it a builder's fee seat. */
/** The resting orders a seat's flags word counts (bits 48-63). */
export function perpSeatOpenOrders(flags: bigint): number {
  return Number((flags >> PERP_SEAT_ORDERS_SHIFT) & 0xffffn);
}

/** Whether a seat's flags word marks it bonded (it paid the market's seat bond). */
export function perpSeatIsBonded(flags: bigint): boolean {
  return (flags & PERP_SEAT_FLAG_BONDED) !== 0n;
}

export function perpSeatIsFeeReceiver(flags: bigint): boolean {
  return (flags & PERP_SEAT_FLAG_FEE) !== 0n;
}

/** The builder approval in a seat's flags word, or undefined for none. */
export function perpSeatBuilderApproval(flags: bigint): PerpBuilderApproval | undefined {
  const builderSeatIndex = Number((flags >> PERP_SEAT_APPROVAL_SEAT_SHIFT) & PERP_SEAT_APPROVAL_SEAT_MASK);
  if (builderSeatIndex === 0) return undefined;
  return { builderSeatIndex, maxFeePpm: Number((flags >> PERP_SEAT_APPROVAL_PPM_SHIFT) & PERP_SEAT_APPROVAL_PPM_MASK) };
}

/** Whether the market's pending increases have taken effect at nowNs (fee_pending_due). */
export function perpFeesPendingDue(fees: Pick<PerpMarketFees, 'pendingActivationNs'>, nowNs: bigint): boolean {
  return fees.pendingActivationNs !== 0n && nowNs >= fees.pendingActivationNs;
}

/** The rates in effect at block time nowNs (fee_taker_ppm,
    fee_builder_cap_ppm, fee_maker_ppm): a pending increase replaces its
    rate once due.  makerFeePpm is signed (< 0 a rebate). */
export function perpEffectiveFeeRates(market: Pick<PerpMarket, 'fees'>, nowNs: bigint): PerpFeeParams {
  const fees = market.fees;
  const due = perpFeesPendingDue(fees, nowNs);
  return {
    takerFeePpm: due && fees.pendingTakerFeePpm ? fees.pendingTakerFeePpm : fees.takerFeePpm,
    makerFeePpm: due && fees.pendingMaker ? fees.pendingMakerFeePpm : fees.makerFeePpm,
    builderFeeCapPpm: due && fees.pendingBuilderFeeCapPpm ? fees.pendingBuilderFeeCapPpm : fees.builderFeeCapPpm,
    feeInsuranceSharePpm: fees.feeInsuranceSharePpm,
    liqInsuranceSharePpm: fees.liqInsuranceSharePpm,
  };
}

/** Why market_set_fees would reject params (fee_params_valid), or null:
    the taker fee and builder cap at most PERP_FEE_MAX_PPM, the shares at
    most 100%, -takerFeePpm <= makerFeePpm <= PERP_FEE_MAX_PPM. */
export function perpFeeParamsProblem(params: PerpFeeParams): string | null {
  const ppm = Number(PERP_PPM_DENOMINATOR);
  for (const [label, value, max] of [
    ['takerFeePpm', params.takerFeePpm, PERP_FEE_MAX_PPM],
    ['builderFeeCapPpm', params.builderFeeCapPpm, PERP_FEE_MAX_PPM],
    ['feeInsuranceSharePpm', params.feeInsuranceSharePpm, ppm],
    ['liqInsuranceSharePpm', params.liqInsuranceSharePpm, ppm],
  ] as const) {
    if (!Number.isInteger(value) || value < 0 || value > max) return `${label} must be 0..${max}`;
  }
  const maker = params.makerFeePpm;
  if (!Number.isInteger(maker) || maker > PERP_FEE_MAX_PPM) return `makerFeePpm must be an integer at most ${PERP_FEE_MAX_PPM}`;
  if (maker < -params.takerFeePpm) return 'makerFeePpm must be at least -takerFeePpm (a rebate at most the taker fee)';
  return null;
}

/** The market's fee state after market_set_fees at nowNs (fee_set), or
    null when the program refuses it (invalid params only).  A raise of the
    taker fee, of the builder cap or of the signed maker fee (a rebate cut
    is a raise) over the rate in effect becomes pending for
    PERP_FEE_INCREASE_DELAY_NS (restarting the delay); a rate at or below it
    applies at once and drops its pending raise.  The rebate never exceeds
    the taker fee in effect: where the request would leave it above (a
    taker cut while the rebate cut waits, or a bigger rebate above a taker
    raise that waits), the live rebate drops to the taker fee at once and
    the rest of the request waits as the pending maker fee
    (perpFeesRebateClamped tells).  Bounds of a bound market are not
    checked here (perpPlatformMarketFeesProblem). */
export function perpFeesAfterSet(current: PerpMarketFees, nowNs: bigint, params: PerpFeeParams): PerpMarketFees | null {
  return feesAfterSet(current, nowNs, params)?.fees ?? null;
}

function feesAfterSet(current: PerpMarketFees, nowNs: bigint, params: PerpFeeParams): { fees: PerpMarketFees; clamped: boolean } | null {
  if (perpFeeParamsProblem(params)) return null;
  const requestedMaker = params.makerFeePpm;
  const effective = perpEffectiveFeeRates({ fees: current }, nowNs);
  const due = perpFeesPendingDue(current, nowNs);
  let taker = effective.takerFeePpm;
  let cap = effective.builderFeeCapPpm;
  let maker = effective.makerFeePpm;
  let pendingTaker = due ? 0 : current.pendingTakerFeePpm;
  let pendingCap = due ? 0 : current.pendingBuilderFeeCapPpm;
  let pendingMaker = due ? false : current.pendingMaker;
  let pendingMakerFee = pendingMaker ? current.pendingMakerFeePpm : 0;
  let at = pendingTaker || pendingCap || pendingMaker ? current.pendingActivationNs : 0n;
  let restart = false;
  if (params.takerFeePpm <= taker) {
    taker = params.takerFeePpm;
    pendingTaker = 0;
  } else {
    pendingTaker = params.takerFeePpm;
    restart = true;
  }
  if (params.builderFeeCapPpm <= cap) {
    cap = params.builderFeeCapPpm;
    pendingCap = 0;
  } else {
    pendingCap = params.builderFeeCapPpm;
    restart = true;
  }
  if (requestedMaker <= maker) {
    maker = requestedMaker;
    pendingMaker = false;
    pendingMakerFee = 0;
  } else {
    pendingMakerFee = requestedMaker;
    pendingMaker = true;
    restart = true;
  }
  const clamped = maker < -taker;
  if (clamped) {
    const target = pendingMaker ? pendingMakerFee : maker;
    maker = 0 - taker;
    pendingMaker = target !== maker;
    pendingMakerFee = pendingMaker ? target : 0;
  }
  if (restart) at = nowNs + PERP_FEE_INCREASE_DELAY_NS;
  if (!pendingTaker && !pendingCap && !pendingMaker) at = 0n;
  const fees: PerpMarketFees = {
    takerFeePpm: taker,
    makerFeePpm: maker,
    builderFeeCapPpm: cap,
    feeInsuranceSharePpm: params.feeInsuranceSharePpm,
    liqInsuranceSharePpm: params.liqInsuranceSharePpm,
    pendingTakerFeePpm: pendingTaker,
    pendingBuilderFeeCapPpm: pendingCap,
    pendingActivationNs: at,
    pendingMakerFeePpm: pendingMakerFee,
    pendingMaker,
    platformBound: current.platformBound,
    platformFeeBalance: current.platformFeeBalance,
  };
  return { fees, clamped };
}

/** Whether market_set_fees with params at nowNs hits the rebate clamp: the
    request's rebate is above the taker fee that would be in effect, so the
    live rebate drops to that taker fee at once and the rest of the maker
    fee waits as pending (perpFeesAfterSet).  False when refused. */
export function perpFeesRebateClamped(current: PerpMarketFees, nowNs: bigint, params: PerpFeeParams): boolean {
  return feesAfterSet(current, nowNs, params)?.clamped ?? false;
}

/* Platform fees (mirrors the program's utils/platform.h) *********/

const PERP_PLATFORM_PARAM_FIELDS = [
  'takerFeePpm',
  'makerFeePpm',
  'maxMarketTakerPpm',
  'maxMarketMakerPpm',
  'minMarketMakerPpm',
  'timelockNs',
] as const;
export type PerpPlatformParamField = (typeof PERP_PLATFORM_PARAM_FIELDS)[number];

/** Why the program would refuse a platform parameter set
    (platform_params_valid), or null: every rate within 1%, the platform's
    rebate at most its taker fee, min <= max for the market maker bound, a
    market at the bounds pays at most 1% in total on either side, and the
    timelock within [PERP_PLATFORM_TIMELOCK_MIN_NS, PERP_PLATFORM_TIMELOCK_MAX_NS]. */
export function perpPlatformParamsProblem(p: PerpPlatformParams): string | null {
  const max = PERP_FEE_MAX_PPM;
  for (const [label, value] of [
    ['takerFeePpm', p.takerFeePpm],
    ['makerFeePpm', p.makerFeePpm],
    ['maxMarketTakerPpm', p.maxMarketTakerPpm],
    ['maxMarketMakerPpm', p.maxMarketMakerPpm],
    ['minMarketMakerPpm', p.minMarketMakerPpm],
  ] as const) {
    if (!Number.isInteger(value)) return `${label} must be an integer`;
  }
  if (p.takerFeePpm < 0 || p.takerFeePpm > max) return `takerFeePpm must be 0..${max}`;
  if (p.maxMarketTakerPpm < 0 || p.maxMarketTakerPpm > max) return `maxMarketTakerPpm must be 0..${max}`;
  if (p.makerFeePpm > max) return `makerFeePpm must be at most ${max}`;
  if (p.makerFeePpm < -p.takerFeePpm) return 'makerFeePpm must be at least -takerFeePpm (the platform rebate at most its taker fee)';
  if (p.maxMarketMakerPpm > max) return `maxMarketMakerPpm must be at most ${max}`;
  if (p.minMarketMakerPpm < -max) return `minMarketMakerPpm must be at least -${max}`;
  if (p.minMarketMakerPpm > p.maxMarketMakerPpm) return 'minMarketMakerPpm must not exceed maxMarketMakerPpm';
  if (p.takerFeePpm + p.maxMarketTakerPpm > max) return `takerFeePpm + maxMarketTakerPpm must be at most ${max}`;
  if (p.makerFeePpm + p.maxMarketMakerPpm > max) return `makerFeePpm + maxMarketMakerPpm must be at most ${max}`;
  if (p.timelockNs < PERP_PLATFORM_TIMELOCK_MIN_NS || p.timelockNs > PERP_PLATFORM_TIMELOCK_MAX_NS) {
    return `timelockNs must be ${PERP_PLATFORM_TIMELOCK_MIN_NS}..${PERP_PLATFORM_TIMELOCK_MAX_NS} (1 hour to 30 days)`;
  }
  return null;
}

/** The fields of next that are raises over cur (platform_params_raises): a
    higher taker or maker fee, a higher max bound (maxMarketTakerPpm,
    maxMarketMakerPpm) or a shorter timelock.  Everything else applies at
    once: lower fees, lower max bounds and any minMarketMakerPpm change (a
    lower min only lets markets pay makers more out of their own taker fee). */
export function perpPlatformParamsRaises(cur: PerpPlatformParams, next: PerpPlatformParams): PerpPlatformParamField[] {
  const raises: PerpPlatformParamField[] = [];
  if (next.takerFeePpm > cur.takerFeePpm) raises.push('takerFeePpm');
  if (next.makerFeePpm > cur.makerFeePpm) raises.push('makerFeePpm');
  if (next.maxMarketTakerPpm > cur.maxMarketTakerPpm) raises.push('maxMarketTakerPpm');
  if (next.maxMarketMakerPpm > cur.maxMarketMakerPpm) raises.push('maxMarketMakerPpm');
  if (next.timelockNs < cur.timelockNs) raises.push('timelockNs');
  return raises;
}

/** The config after platform_config_set(next) at nowNs (platform_config_apply),
    or null when the program refuses it (next invalid, or the live set the
    cuts leave invalid, e.g. a min bound raised above a max bound whose raise
    waits).  Cuts apply at once; the platform rebate never exceeds its taker
    fee in effect: where the cuts would leave it above, the live rebate drops
    to the taker fee at once (`makerClamped`) and the rest of the maker
    change waits in the pending set (makerFeePpm is then in `raises`).  With
    any raise, next becomes the pending set due nowNs + the timelock in
    effect after the cuts; without one nothing stays pending. */
export function perpPlatformConfigAfterSet(
  config: PerpPlatformConfig,
  next: PerpPlatformParams,
  nowNs: bigint,
): { config: PerpPlatformConfig; raises: PerpPlatformParamField[]; cuts: PerpPlatformParamField[]; makerClamped: boolean } | null {
  if (perpPlatformParamsProblem(next)) return null;
  let raises = perpPlatformParamsRaises(config.live, next);
  const live: PerpPlatformParams = { ...config.live };
  let cuts: PerpPlatformParamField[] = [];
  for (const field of PERP_PLATFORM_PARAM_FIELDS) {
    if (raises.includes(field)) continue;
    if (live[field] !== next[field]) cuts.push(field);
    (live as unknown as Record<string, number | bigint>)[field] = next[field];
  }
  let makerClamped = false;
  if (live.makerFeePpm < -live.takerFeePpm) {
    makerClamped = true;
    live.makerFeePpm = 0 - live.takerFeePpm;
    cuts = cuts.filter((field) => field !== 'makerFeePpm');
    raises = raises.filter((field) => field !== 'makerFeePpm');
    if (next.makerFeePpm !== live.makerFeePpm) {
      raises.push('makerFeePpm');
      raises = PERP_PLATFORM_PARAM_FIELDS.filter((field) => raises.includes(field));
    }
  }
  if (perpPlatformParamsProblem(live)) return null;
  return {
    config: {
      ...config,
      live,
      pending: raises.length ? { ...next } : null,
      activationNs: raises.length ? nowNs + live.timelockNs : 0n,
    },
    raises,
    cuts,
    makerClamped,
  };
}

/** Whether platform_config_activate would succeed at nowNs. */
export function perpPlatformActivationDue(config: Pick<PerpPlatformConfig, 'activationNs'>, nowNs: bigint): boolean {
  return config.activationNs !== 0n && nowNs >= config.activationNs;
}

/** Why a bound market's fee change would be refused for the platform's
    live bounds (platform_market_fees_in_bounds, FEE_OUT_OF_BOUNDS), or
    null (always null for an unbound market). */
export function perpPlatformMarketFeesProblem(
  market: { fees: Pick<PerpMarketFees, 'platformBound'> },
  config: Pick<PerpPlatformConfig, 'live'> | null,
  takerFeePpm: number,
  makerFeePpm: number,
): string | null {
  if (!market.fees.platformBound) return null;
  if (!config) return 'the market is bound to the platform and the platform config is missing';
  const { maxMarketTakerPpm, maxMarketMakerPpm, minMarketMakerPpm } = config.live;
  if (takerFeePpm > maxMarketTakerPpm) return `takerFeePpm ${takerFeePpm} is above the platform's bound ${maxMarketTakerPpm}`;
  if (makerFeePpm > maxMarketMakerPpm) return `makerFeePpm ${makerFeePpm} is above the platform's bound ${maxMarketMakerPpm}`;
  if (makerFeePpm < minMarketMakerPpm) return `makerFeePpm ${makerFeePpm} is below the platform's bound ${minMarketMakerPpm}`;
  return null;
}

/** The platform's fee pair a market's fills pay: the config's live fees for
    a bound market, zero for an unbound market or without a config. */
export function perpPlatformFeesFor(market: { fees: Pick<PerpMarketFees, 'platformBound'> }, config: Pick<PerpPlatformConfig, 'live'> | null): PerpFeePair {
  if (!market.fees.platformBound || !config) return { takerFeePpm: 0, makerFeePpm: 0 };
  return { takerFeePpm: config.live.takerFeePpm, makerFeePpm: config.live.makerFeePpm };
}

/* Loss waterfall (mirrors the program's utils/risk.h) ************/

/** Why the program would refuse loss parameters on this market (the
    insurance family of a config bundle)
    (risk_params_valid), or null.  Each value is a u16; the per-epoch
    charge cap may be at most the gap between initial and maintenance
    margin (one epoch's charge cannot take a seat from initial to below
    maintenance), the insurance epoch budget at most 100%, the bankrupt
    liquidation reward at most the liquidation fee.  A market whose initial
    margin does not exceed its maintenance margin takes no parameters. */
export function perpRiskParamsProblem(
  market: Pick<PerpMarket, 'initialMarginBps' | 'maintenanceMarginBps' | 'liquidationFeeBps'>,
  params: PerpRiskParams,
): string | null {
  for (const [label, value] of [
    ['socializeCapBps', params.socializeCapBps],
    ['ifEpochBudgetBps', params.ifEpochBudgetBps],
    ['bankruptLiqRewardBps', params.bankruptLiqRewardBps],
  ] as const) {
    if (!Number.isInteger(value) || value < 0 || value > 0xffff) return `${label} must be an integer in 0..65535`;
  }
  if (market.initialMarginBps <= market.maintenanceMarginBps) return 'the market takes no risk parameters: its initial margin does not exceed its maintenance margin';
  const gap = market.initialMarginBps - market.maintenanceMarginBps;
  if (params.socializeCapBps > gap) return `socializeCapBps must be at most the initial minus maintenance margin, ${gap} bps`;
  if (params.ifEpochBudgetBps > Number(PERP_BPS_DENOMINATOR)) return `ifEpochBudgetBps must be at most ${PERP_BPS_DENOMINATOR} (100%)`;
  if (params.bankruptLiqRewardBps > market.liquidationFeeBps) return `bankruptLiqRewardBps must be at most the liquidation fee, ${market.liquidationFeeBps} bps`;
  return null;
}

/** What insurance may pay in one waterfall run in risk epoch `epochId`
    (risk_insurance_avail).  The reserve held before the run pays under the
    caps (risk_insurance_capped): the per-run cap (ifLiqCapBps) and what is
    left of the epoch budget (ifEpochBudgetBps of the epoch's opening
    balance).  Every liquidation and every resolve_bad_debt keeps them, open
    interest or not.  `fresh` is insurance just deposited (insurance_deposit
    into a market with bad debt repays it at once with the fresh amount,
    except on a market with a mark account: perpInsuranceDepositRepays):
    no cap holds it back, and it never raises what the reserve pays.
    `market` is as the run sees it (its insuranceBalance includes `fresh`);
    fresh >= the balance means all of it.  What the fresh atoms pay stays
    outside the epoch budget (perpInsuranceCover). */
export function perpInsuranceAvailable(market: Pick<PerpMarket, 'risk'>, epochId: number, fresh = 0n): bigint {
  const balance = market.risk.insuranceBalance;
  if (fresh >= balance) return balance;
  return fresh + perpInsuranceCapped(market, epochId, balance - fresh);
}

/** Whether insurance_deposit into this market repays its bad debt at once
    with the amount it moves (process/risk.c): only on a market without a
    mark account (oracle mark source).  A market with one (ema_book, dated)
    may be settling at expiry, where the winners' haircut already covers the
    shortfall, and the deposit does not read the phase: there it only adds
    to insurance, and resolve_bad_debt (which refuses with MARK_PHASE until
    the market is SETTLED) pays the debt from it, under the insurance caps. */
export function perpInsuranceDepositRepays(market: Pick<PerpMarket, 'markSource'>): boolean {
  return market.markSource === PERP_MARK_SOURCE_ORACLE;
}

/** What insurance pays toward `need` quote atoms in one waterfall run
    (risk_plan's insurance stage and risk_apply's epoch counter): `cover`
    (at most perpInsuranceAvailable), its fresh part `freshCover` (paid by
    the fresh atoms first) and the market's epoch counter after the run.
    Only the reserve's draw (cover - freshCover) counts against the epoch
    budget: a deposit's repayment never uses up what later losses may draw. */
export function perpInsuranceCover(
  market: Pick<PerpMarket, 'risk'>,
  epochId: number,
  need: bigint,
  fresh = 0n,
): { cover: bigint; freshCover: bigint; epochIfDrawnAfter: bigint } {
  const cover = minBig(need, perpInsuranceAvailable(market, epochId, fresh));
  const freshCover = minBig(cover, fresh);
  const drawn = market.risk.epochId === epochId ? market.risk.epochIfDrawn : 0n;
  return { cover, freshCover, epochIfDrawnAfter: cover ? drawn + cover - freshCover : drawn };
}

/** What a reserve of `balance` (insurance held before the run) may pay in
    one waterfall run in epoch `epochId` under the caps
    (risk_insurance_capped). */
export function perpInsuranceCapped(market: Pick<PerpMarket, 'risk'>, epochId: number, balance: bigint): bigint {
  const { ifLiqCapBps, ifEpochBudgetBps } = market.risk;
  const bps = (value: bigint, rate: number) => (value * BigInt(rate)) / PERP_BPS_DENOMINATOR;
  const avail = ifLiqCapBps ? bps(balance, ifLiqCapBps) : balance;
  if (!ifEpochBudgetBps) return avail;
  const drawn = market.risk.epochId === epochId ? market.risk.epochIfDrawn : 0n;
  const opening = minBig(balance + drawn, (1n << 64n) - 1n);
  const limit = bps(opening, ifEpochBudgetBps);
  return minBig(avail, limit > drawn ? limit - drawn : 0n);
}

/** Why resolve_bad_debt would resolve nothing now (the program then fails
    with NOTHING_RESOLVED), or null when some stage may cover part of the
    market's bad debt.  It resolves nothing without bad debt, or with no
    fee balance, no insurance balance and no socialization (a charge cap of
    0 or no open interest).  Null is not a promise: insurance is limited by
    its per-run cap and epoch budget on every resolve (perpInsuranceAvailable;
    depositInsurance repays bad debt at once with the amount it moves where
    perpInsuranceDepositRepays), and
    socialization needs a fresh mark and charge cap left in the epoch. */
export function perpResolveBadDebtProblem(market: Pick<PerpMarket, 'badDebt' | 'openInterestLots' | 'risk'>): string | null {
  if (market.badDebt === 0n) return 'the market has no bad debt';
  const { feeBalance, insuranceBalance, socializeCapBps } = market.risk;
  if (feeBalance === 0n && insuranceBalance === 0n && (socializeCapBps === 0 || market.openInterestLots === 0n)) {
    return `nothing can cover its bad debt of ${market.badDebt}: no fee balance, no insurance balance and no loss socialization (${socializeCapBps === 0 ? 'socializeCapBps is 0' : 'no open interest'})`;
  }
  return null;
}

/** The most one lot at price can be charged as taker (fee_per_lot):
    ceil(lot * price * taker) + ceil(lot * price * platformTaker) +
    ceil(lot * price * builder), an upper bound of any fill's telescoped
    charge per lot.  Pass it to perpMaxBuyLots / perpMaxSellLots;
    builderFeePpm is the record's rate capped by the market (0 without a
    builder), platformTakerFeePpm the platform's taker fee of a bound
    market (perpPlatformFeesFor; 0 otherwise). */
export function perpFeePerLot(market: Pick<PerpMarket, 'lotSize'>, price: bigint, takerFeePpm: number, builderFeePpm = 0, platformTakerFeePpm = 0): bigint {
  const lot = market.lotSize * price;
  return perpCeilPpm(lot, takerFeePpm) + perpCeilPpm(lot, platformTakerFeePpm) + perpCeilPpm(lot, builderFeePpm);
}

/** One fill of a taker fee quote. */
export interface PerpFeeQuoteFill {
  /** The fill's notional (lots * lotSize * price). */
  notional: bigint;
  /** Market level, telescoped: ceil(N_i * taker) - ceil(N_{i-1} * taker). */
  takerFee: bigint;
  /** Telescoped: floor(N_i * builder) - floor(N_{i-1} * builder). */
  builderFee: bigint;
  /** Market level rebate credited to the fill's maker (makerFeePpm < 0):
      min(floor(notional * -makerFeePpm), takerFee), 0 when takerFee is 0. */
  makerRebate: bigint;
  /** Market level fee the maker pays (makerFeePpm > 0): floor(notional * makerFeePpm). */
  makerFee: bigint;
  /** Platform level, the same rules at the platform's rates. */
  platformTakerFee: bigint;
  platformMakerRebate: bigint;
  platformMakerFee: bigint;
}

/** What one create_order instruction's fills pay (taker) and earn or pay (makers). */
export interface PerpTakerFeeQuote {
  /** N, the cumulative filled notional. */
  notional: bigint;
  /** The rates applied (builderFeePpm capped by the market's cap). */
  takerFeePpm: number;
  /** The market's signed maker fee. */
  makerFeePpm: number;
  builderFeePpm: number;
  platformTakerFeePpm: number;
  platformMakerFeePpm: number;
  fills: PerpFeeQuoteFill[];
  /** ceil(N * taker): the sum of the fills' market taker fees. */
  takerFee: bigint;
  /** floor(N * builder), paid to the record's builder. */
  builderFee: bigint;
  makerRebates: bigint;
  /** Market level fees paid by makers. */
  makerFees: bigint;
  /** floor((takerFee + makerFees - makerRebates) * feeInsuranceShare), to insurance. */
  insurance: bigint;
  /** takerFee + makerFees - makerRebates - insurance, to the fee balance. */
  protocolFee: bigint;
  /** ceil(N * platformTaker). */
  platformTakerFee: bigint;
  platformMakerRebates: bigint;
  platformMakerFees: bigint;
  /** platformTakerFee + platformMakerFees - platformMakerRebates, to the market's platform fee balance. */
  platformFee: bigint;
  /** What the taker pays: takerFee + platformTakerFee + builderFee. */
  total: bigint;
}

/** A level's maker charge on a fill of notional n whose level taker fee
    was takerCharge: [rebate, fee]. */
function levelMakerCharge(n: bigint, makerFeePpm: number, takerCharge: bigint): [bigint, bigint] {
  if (makerFeePpm > 0) return [0n, perpFloorPpm(n, makerFeePpm)];
  if (makerFeePpm < 0 && takerCharge > 0n) return [minBig(perpFloorPpm(n, -makerFeePpm), takerCharge), 0n];
  return [0n, 0n];
}

/** Quotes the fees of one create_order instruction's fills (notionals, in
    match order) at `rates` (perpEffectiveFeeRates at the block time),
    with the record's builder rate (0 without a builder; capped by the
    market's builder cap) and the platform's fee pair of a bound market
    (perpPlatformFeesFor; none: zero), as the program charges them when
    every charge is paid.  Per level: the taker pays ceil(N * t)
    telescoped over the cumulative notional; a maker with m > 0 pays
    floor(n * m), with m < 0 gets min(floor(n * -m), that fill's level
    taker fee) when that fee is positive.  The market's net goes to
    insurance (floor(net * share)) and the fee balance, the platform's to
    the platform fee balance.  On chain a strictly reducing fill the fee
    would put below margin waives the taker's fees (and the rebates), a
    maker that cannot pay its level fees has them waived, and a
    self-match pays nothing. */
export function perpQuoteTakerFees(
  rates: PerpFeeParams,
  fillNotionals: readonly bigint[],
  builderFeePpm = 0,
  platform: PerpFeePair = { takerFeePpm: 0, makerFeePpm: 0 },
): PerpTakerFeeQuote {
  const builder = Math.min(builderFeePpm, rates.builderFeeCapPpm);
  const maker = rates.makerFeePpm;
  const fills: PerpFeeQuoteFill[] = [];
  let notional = 0n;
  let makerRebates = 0n;
  let makerFees = 0n;
  let platformMakerRebates = 0n;
  let platformMakerFees = 0n;
  for (const n of fillNotionals) {
    if (n < 0n) throw new Error('a fill notional must be nonnegative');
    const next = notional + n;
    const takerFee = perpCeilPpm(next, rates.takerFeePpm) - perpCeilPpm(notional, rates.takerFeePpm);
    const platformTakerFee = perpCeilPpm(next, platform.takerFeePpm) - perpCeilPpm(notional, platform.takerFeePpm);
    const [makerRebate, makerFee] = levelMakerCharge(n, maker, takerFee);
    const [platformMakerRebate, platformMakerFee] = levelMakerCharge(n, platform.makerFeePpm, platformTakerFee);
    fills.push({
      notional: n,
      takerFee,
      builderFee: perpFloorPpm(next, builder) - perpFloorPpm(notional, builder),
      makerRebate,
      makerFee,
      platformTakerFee,
      platformMakerRebate,
      platformMakerFee,
    });
    makerRebates += makerRebate;
    makerFees += makerFee;
    platformMakerRebates += platformMakerRebate;
    platformMakerFees += platformMakerFee;
    notional = next;
  }
  const takerFee = perpCeilPpm(notional, rates.takerFeePpm);
  const platformTakerFee = perpCeilPpm(notional, platform.takerFeePpm);
  const builderFee = perpFloorPpm(notional, builder);
  const residual = takerFee + makerFees - makerRebates;
  const insurance = perpFloorPpm(residual, rates.feeInsuranceSharePpm);
  return {
    notional,
    takerFeePpm: rates.takerFeePpm,
    makerFeePpm: maker,
    builderFeePpm: builder,
    platformTakerFeePpm: platform.takerFeePpm,
    platformMakerFeePpm: platform.makerFeePpm,
    fills,
    takerFee,
    builderFee,
    makerRebates,
    makerFees,
    insurance,
    protocolFee: residual - insurance,
    platformTakerFee,
    platformMakerRebates,
    platformMakerFees,
    platformFee: platformTakerFee + platformMakerFees - platformMakerRebates,
    total: takerFee + platformTakerFee + builderFee,
  };
}

/** A maker fill's builder fee (tn_perp_maker_builder_fee, before its
    waivers): floor(notional * min(order rate, the seat's approval for that
    builder, the market's cap)); 0 when the order has no builder or the seat
    approves another one (or none). */
export function perpMakerBuilderFee(
  order: Pick<PerpOrderEntry, 'builder'>,
  seat: Pick<PerpSeatEntry, 'builderApproval'>,
  rates: Pick<PerpFeeParams, 'builderFeeCapPpm'>,
  notional: bigint,
): bigint {
  const builder = order.builder;
  const approval = seat.builderApproval;
  if (!builder || !approval || approval.builderSeatIndex !== builder.builderSeatIndex) return 0n;
  return perpFloorPpm(notional, Math.min(builder.feePpm, approval.maxFeePpm, rates.builderFeeCapPpm));
}

/** seat_open_capacity_lots: the lots free margin opens when each needs its
    initial margin plus feePerLot and the closeLots closed first may be
    charged feePerLot each. */
function affordableLots(market: PerpMarginMarket, seat: PerpMarginSeat, price: bigint, mark: bigint, closeLots = 0n, feePerLot = 0n): bigint {
  const perLot = perpLotInitialMargin(market, price) + feePerLot;
  let free = maxBig(perpFreeCollateral(market, seat, mark), 0n);
  if (feePerLot > 0n) free = maxBig(free - closeLots * feePerLot, 0n);
  return perLot === 0n ? market.maxPositionLots : free / perLot;
}

/** Whether a post of `lots` at `price` on `side` passes the margin check:
    free recomputed with the order's lots and notional added to the side's
    open lots and notional (so the netting against the position applies to
    the new order too), plus extFree, must stay >= 0.  For a cross seat
    extFree is perpCrossTotals(...).free over the account's other links (and
    market carries crossUpnlHaircutBps); an isolated seat leaves it out.
    Position limits are not checked here. */
export function perpCanPostOrder(
  market: PerpFreeMarket,
  seat: PerpMarginSeat,
  side: PerpOrderSide,
  lots: bigint,
  price: bigint,
  mark: bigint,
  extFree = 0n,
): boolean {
  const notional = perpNotional(market, lots, price);
  const buy = side === 'buy';
  const after: PerpMarginSeat = {
    ...seat,
    openBidLots: seat.openBidLots + (buy ? lots : 0n),
    openAskLots: seat.openAskLots + (buy ? 0n : lots),
    openBidNotional: seat.openBidNotional + (buy ? notional : 0n),
    openAskNotional: seat.openAskNotional + (buy ? 0n : notional),
  };
  return perpFreeCollateral(market, after, mark) + extFree >= 0n;
}

/** Price at which the seat's equity is exactly zero: long
    ceil((entryNotional - quantityQuote) / (lots * lotSize)) (0 when the
    collateral covers the whole entry), short
    floor((entryNotional + quantityQuote) / (lots * lotSize)) capped at
    priceCap. null for a flat seat. */
export function perpBankruptcyPrice(market: Pick<PerpMarket, 'lotSize' | 'priceCap'>, seat: PerpMarginSeat): bigint | null {
  if (seat.longLots > 0n) {
    if (seat.quantityQuote >= seat.entryNotional) return 0n;
    return ceilDiv(seat.entryNotional - seat.quantityQuote, seat.longLots * market.lotSize);
  }
  if (seat.shortLots > 0n) {
    return minBig((seat.entryNotional + seat.quantityQuote) / (seat.shortLots * market.lotSize), market.priceCap);
  }
  return null;
}

/** Liquidatable iff the seat has a position and equity < mm_position. */
export function perpIsLiquidatable(
  market: Pick<PerpMarket, 'lotSize' | 'maintenanceMarginBps'>,
  seat: PerpMarginSeat,
  mark: bigint,
): boolean {
  if (seat.longLots === 0n && seat.shortLots === 0n) return false;
  return perpEquity(market, seat, mark) < perpMaintenanceMargin(market, seat, mark);
}

/** Display helper: the mark at which equity crosses the maintenance margin,
    i.e. the highest mark (long) or lowest mark (short) at which the seat is
    liquidatable. Solving equity = notional_mark * mm / 10000:

      long   m* = 10000 * (entryNotional - quantityQuote) / (L * (10000 - mm))
      short  m* = 10000 * (entryNotional + quantityQuote) / (L * (10000 + mm))

    with L = lots * lotSize; a long is liquidatable below m*, a short above
    it. null when the seat is flat or no mark in [1, priceCap] liquidates it
    (a long whose collateral exceeds the maintenance requirement at any
    price, or a short whose threshold is at or above the cap, where the mark
    is clamped). */
export function perpLiquidationPrice(
  market: Pick<PerpMarket, 'lotSize' | 'priceCap' | 'maintenanceMarginBps'>,
  seat: PerpMarginSeat,
): bigint | null {
  const mm = BigInt(market.maintenanceMarginBps);
  if (seat.longLots > 0n) {
    const numerator = PERP_BPS_DENOMINATOR * (seat.entryNotional - seat.quantityQuote);
    if (numerator <= 0n) return null;
    const denominator = seat.longLots * market.lotSize * (PERP_BPS_DENOMINATOR - mm);
    /* highest integer m with m < numerator / denominator */
    const price = ceilDiv(numerator, denominator) - 1n;
    return price >= 1n ? minBig(price, market.priceCap) : null;
  }
  if (seat.shortLots > 0n) {
    const numerator = PERP_BPS_DENOMINATOR * (seat.entryNotional + seat.quantityQuote);
    const denominator = seat.shortLots * market.lotSize * (PERP_BPS_DENOMINATOR + mm);
    /* lowest integer m with m > numerator / denominator */
    const price = numerator / denominator + 1n;
    return price <= market.priceCap ? price : null;
  }
  return null;
}

/** Leverage = notional at the mark / equity, in basis points (10000 = 1x).
    null when the seat has no position or its equity is not positive. */
export function perpLeverageBps(market: Pick<PerpMarket, 'lotSize'>, seat: PerpMarginSeat, mark: bigint): bigint | null {
  const lots = seat.longLots + seat.shortLots;
  if (lots === 0n) return null;
  const equity = perpEquity(market, seat, mark);
  if (equity <= 0n) return null;
  return (perpNotional(market, lots, mark) * PERP_BPS_DENOMINATOR) / equity;
}

/** Average entry price of the open position (entryNotional / (lots * lotSize)), null when flat. */
export function perpAverageEntryPrice(market: Pick<PerpMarket, 'lotSize'>, seat: PerpMarginSeat): bigint | null {
  const lots = seat.longLots + seat.shortLots;
  if (lots === 0n) return null;
  return seat.entryNotional / (lots * market.lotSize);
}

/** Liquidation transfer price: the mark clamped to the target's bankruptcy
    price (max for a long target, min for a short one), and the fee the
    target pays, min(notional_at_p_liq * liquidationFeeBps / 10000,
    target.quantityQuote after the transfer).  Of that fee, floor(fee *
    liqInsuranceSharePpm / 1e6) goes to insurance and the liquidator
    receives the rest (liquidatorFee).  Preview only; the program is
    authoritative. */
export function perpLiquidationPreview(
  market: PerpMarginMarket & { fees?: Pick<PerpMarketFees, 'liqInsuranceSharePpm'> },
  target: PerpMarginSeat,
  mark: bigint,
): { side: 'long' | 'short'; lots: bigint; price: bigint; fee: bigint; insurance: bigint; liquidatorFee: bigint; targetQuoteAfter: bigint } | null {
  const bankruptcy = perpBankruptcyPrice(market, target);
  if (bankruptcy === null) return null;
  const long = target.longLots > 0n;
  const lots = long ? target.longLots : target.shortLots;
  const price = long ? maxBig(mark, bankruptcy) : minBig(mark, bankruptcy);
  const notional = perpNotional(market, lots, price);
  /* Closing at price realizes the whole position. */
  const realized = long ? notional - target.entryNotional : target.entryNotional - notional;
  const quoteAfterClose = maxBig(target.quantityQuote + realized, 0n);
  const fee = minBig((notional * BigInt(market.liquidationFeeBps)) / PERP_BPS_DENOMINATOR, quoteAfterClose);
  const insurance = perpFloorPpm(fee, market.fees?.liqInsuranceSharePpm ?? 0);
  return { side: long ? 'long' : 'short', lots, price, fee, insurance, liquidatorFee: fee - insurance, targetQuoteAfter: quoteAfterClose - fee };
}

/* Instruction builders *****************************************************/

export function createPerpExchangeInitializeInstruction(args: PerpExchangeInitializeArgs): InstructionData {
  return async (context) => {
    const builder = new ExchangeInitializeInstructionBuilder()
      .set_reserved0(0)
      .set_exchange_meta_account_idx(accountIndex(context, args.exchangeMetaAccountBytes))
      .set_program_meta_account_idx(accountIndex(context, args.programMetaAccountBytes))
      .set_authority_account_idx(accountIndex(context, args.authorityAccountBytes))
      .set_token_program_idx(accountIndex(context, args.tokenProgramAccountBytes))
      .set_exchange_admin_account_idx(accountIndex(context, args.exchangeAdminAccountBytes));
    builder.proof().write(args.stateProof).finish();
    return buildPerpInstruction('exchange_initialize', builder.build());
  };
}

export function createPerpExchangeSetStatusInstruction(args: PerpExchangeSetStatusArgs): InstructionData {
  return async (context) => {
    const payload = new ExchangeSetStatusInstructionBuilder()
      .set_status_flags(assertStatusFlags(args.statusFlags))
      .set_exchange_meta_account_idx(accountIndex(context, args.exchangeMetaAccountBytes))
      .set_exchange_admin_account_idx(accountIndex(context, args.exchangeAdminAccountBytes))
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('exchange_set_status', payload);
  };
}

export function createPerpExchangeSetAdminInstruction(args: PerpExchangeSetAdminArgs): InstructionData {
  return async (context) => {
    const payload = new ExchangeSetAdminInstructionBuilder()
      .set_reserved0(0)
      .set_exchange_meta_account_idx(accountIndex(context, args.exchangeMetaAccountBytes))
      .set_authority_account_idx(accountIndex(context, args.authorityAccountBytes))
      .set_new_admin_account_idx(accountIndex(context, args.newAdminAccountBytes))
      .build();
    return buildPerpInstruction('exchange_set_admin', payload);
  };
}

export function createPerpMarketRecordInstruction(args: PerpMarketRecordArgs): InstructionData {
  const seatIndex = args.seatIndex === undefined ? PERP_NULL_INDEX : assertPerpSeatIndex(args.seatIndex);
  const builder = recordBuilderTerms(args);
  return async (context) => {
    const payload = new MarketRecordInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_seat_arena_account_idx(accountIndex(context, args.seatArenaAccountBytes))
      .set_order_arena_account_idx(accountIndex(context, args.orderArenaAccountBytes))
      .set_bids_cbook_account_idx(accountIndex(context, args.bidsCbookAccountBytes))
      .set_asks_cbook_account_idx(accountIndex(context, args.asksCbookAccountBytes))
      .set_seat_authority_account_idx(optionalAccountIndex(context, args.seatAuthorityAccountBytes))
      .set_seat_idx(seatIndex)
      .set_exchange_meta_account_idx(accountIndex(context, args.exchangeMetaAccountBytes))
      .set_token_program_idx(optionalAccountIndex(context, args.tokenProgramAccountBytes))
      .set_quote_vault_account_idx(args.quoteVaultAccountBytes ? accountIndex(context, args.quoteVaultAccountBytes) : 0)
      .set_market_authority_account_idx(optionalAccountIndex(context, args.marketAuthorityAccountBytes))
      .set_oracle_feed_account_idx(optionalAccountIndex(context, args.oracleFeedAccountBytes))
      .set_builder_seat_idx(builder.builderSeatIndex)
      .set_builder_fee_ppm(builder.builderFeePpm)
      .set_platform_config_account_idx(args.platformConfigAccountBytes ? accountIndex(context, args.platformConfigAccountBytes) : 0)
      .build();
    return buildPerpInstruction('market_record', payload);
  };
}

/** State units a market_create transaction must request. The runtime charges
    ceil((64 + data_sz) / 4096) per new account, and market_create creates five:
    the seat arena (128896 bytes: 32), the order arena (64072 bytes: 16), the
    bids and asks cbooks (96 bytes: 1 each) and the quote vault token account
    (74 bytes: 1). Requesting fewer fails with SU_EXHAUSTED. */
export const PERP_MARKET_CREATE_STATE_UNITS = 51;

/** The named market authority must authorize the transaction. */
export function createPerpMarketCreateInstruction(args: PerpMarketCreateArgs): InstructionData {
  return async (context) => {
    assertU64(args.lotSize, 'lotSize');
    assertU64(args.tickSize, 'tickSize');
    assertU64(args.priceCap, 'priceCap');
    assertU64(args.maxPositionLots, 'maxPositionLots');
    if (typeof args.seatBond !== 'bigint') throw new Error('seatBond is required (0n for a market without a seat bond)');
    assertU64(args.seatBond, 'seatBond');
    assertMarginParams(args);
    assertBookSpan(args.priceCap, args.tickSize);
    assertOracleParams(args);
    const builder = new MarketCreateInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_token_program_idx(accountIndex(context, args.tokenProgramAccountBytes))
      .set_exchange_meta_account_idx(accountIndex(context, args.exchangeMetaAccountBytes))
      .set_quote_mint_idx(accountIndex(context, args.quoteMintAccountBytes))
      .set_lot_size(args.lotSize)
      .set_tick_size(args.tickSize)
      .set_price_cap(args.priceCap)
      .set_max_position_lots(args.maxPositionLots)
      .set_seat_arena_account_idx(accountIndex(context, args.seatArenaAccountBytes))
      .set_order_arena_account_idx(accountIndex(context, args.orderArenaAccountBytes))
      .set_bids_cbook_account_idx(accountIndex(context, args.bidsCbookAccountBytes))
      .set_asks_cbook_account_idx(accountIndex(context, args.asksCbookAccountBytes))
      .set_quote_vault_account_idx(accountIndex(context, args.quoteVaultAccountBytes))
      .set_market_authority_account_idx(accountIndex(context, args.marketAuthorityAccountBytes))
      .set_oracle_feed_account_idx(accountIndex(context, args.oracleFeedAccountBytes))
      .set_initial_margin_bps(args.initialMarginBps)
      .set_maintenance_margin_bps(args.maintenanceMarginBps)
      .set_liquidation_fee_bps(args.liquidationFeeBps)
      .set_mark_num(args.markNum)
      .set_mark_den(args.markDen)
      .set_oracle_exponent(args.oracleExponent)
      .set_max_orders_per_seat(assertOrdersPerSeat(args.maxOrdersPerSeat ?? 0, true))
      .set_max_mark_age_ns(args.maxMarkAgeNs)
      .set_seat_bond(args.seatBond);
    builder.proof_seat_arena().write(args.seatArenaStateProof).finish();
    builder.proof_order_arena().write(args.orderArenaStateProof).finish();
    builder.proof_bids_cbook().write(args.bidsCbookStateProof).finish();
    builder.proof_asks_cbook().write(args.asksCbookStateProof).finish();
    builder.proof_quote_vault().write(args.quoteVaultStateProof).finish();
    return buildPerpInstruction('market_create', builder.build());
  };
}

export function createPerpSeatCreateInstruction(args: PerpSeatCreateArgs): InstructionData {
  return async (context) => {
    const payload = new SeatCreateInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_seat_authority_account_idx(accountIndex(context, args.seatAuthorityAccountBytes))
      .set_from_account_idx(optionalAccountIndex(context, args.fromAccountBytes))
      .set_to_account_idx(optionalAccountIndex(context, args.toAccountBytes))
      .build();
    return buildPerpInstruction('seat_create', payload);
  };
}

/** seat_close: the record's seat (flat, no resting orders, not linked into a
    margin account, not a builder fee seat; withdrawals open) leaves the
    market.  Its whole collateral goes from the vault to the wallet with the
    record's token program and its index is freed for a later seat_create.
    The record needs the seat authority (signer), token program and vault. */
export function createPerpSeatCloseInstruction(args: PerpSeatCloseArgs): InstructionData {
  return async (context) => {
    const payload = new SeatCloseInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_from_account_idx(accountIndex(context, args.fromAccountBytes))
      .set_to_account_idx(accountIndex(context, args.toAccountBytes))
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('seat_close', payload);
  };
}

export function createPerpTokenDepositInstruction(args: PerpTokenTransferArgs): InstructionData {
  return createTokenTransferInstruction('token_deposit', args);
}

export function createPerpTokenWithdrawInstruction(args: PerpTokenTransferArgs): InstructionData {
  return createTokenTransferInstruction('token_withdraw', args);
}

export function createPerpOrderEntryInstruction(args: PerpCreateOrderArgs): InstructionData {
  return async () => {
    const flags = orderFlags(args);
    assertU64(args.price, 'price');
    assertU64(args.quantity, 'quantity');
    const builder = new CreateOrderEntryInstructionBuilder()
      .set_instruction_flags(flags)
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0([0, 0, 0, 0, 0])
      .set_price(args.price)
      .set_quantity(args.quantity)
      .set_exp_time(args.expirationTime ?? PERP_MAX_ORDER_EXPIRATION_TIME);
    if (args.clientId) builder.client_id().write(assertClientId(args.clientId)).finish();
    return buildPerpInstruction('create_order_entry', builder.build());
  };
}

export function createPerpModifyOrderEntryInstruction(args: PerpModifyOrderArgs): InstructionData {
  return async () => {
    let flags = args.failIfOutOfRange ? PERP_MODIFY_FLAG_FAIL_IF_OUT_OF_RANGE : 0;
    if (args.clientId) flags |= PERP_MODIFY_FLAG_HAS_CLIENT_ID;
    if (args.orderId !== undefined) flags |= PERP_MODIFY_FLAG_HAS_ORDER_ID;
    const metadata = buildModifyOrderMetadata(args);
    assertU64(args.quantity, 'quantity');
    const builder = new ModifyOrderEntryInstructionBuilder()
      .set_instruction_flags(flags)
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_order_entry_idx(args.orderEntryIndex)
      .set_quantity(args.quantity)
      .set_exp_time(args.expirationTime);
    if (metadata.length) builder.metadata().write(metadata).finish();
    return buildPerpInstruction('modify_order_entry', builder.build());
  };
}

/** Cancel is modify with quantity 0. */
export function createPerpCancelOrderInstruction(args: {
  marketRecordIndex: number;
  orderEntryIndex: number;
  orderId?: bigint;
}): InstructionData {
  return createPerpModifyOrderEntryInstruction({
    marketRecordIndex: args.marketRecordIndex,
    orderEntryIndex: args.orderEntryIndex,
    quantity: 0n,
    expirationTime: 0n,
    orderId: args.orderId,
  });
}

export function createPerpMarketSetStatusInstruction(args: PerpMarketSetStatusArgs): InstructionData {
  return async () => {
    const payload = new MarketSetStatusInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_status_flags(assertStatusFlags(args.statusFlags))
      .set_reserved0([0, 0, 0, 0, 0])
      .build();
    return buildPerpInstruction('market_set_status', payload);
  };
}

/** Liquidate `targetSeatIndex`; the signer's seat from the market record is
    the liquidator and takes over the position at the mark clamped to the
    target's bankruptcy price. The record needs the oracle feed account. */
export function createPerpLiquidateInstruction(args: PerpLiquidateArgs): InstructionData {
  return async () => {
    const payload = new LiquidateInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_target_seat_idx(assertPerpSeatIndex(args.targetSeatIndex, 'targetSeatIndex'))
      .build();
    return buildPerpInstruction('liquidate', payload);
  };
}

/** Permissionless funding crank: runs a due hourly round and a due premium
    sample of the record's market (the record needs the oracle feed, not a
    seat).  A call with nothing due changes nothing. */
export function createPerpFundingUpdateInstruction(args: PerpFundingUpdateArgs): InstructionData {
  return async () => {
    const payload = new FundingUpdateInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_reserved1(0)
      .build();
    return buildPerpInstruction('funding_update', payload);
  };
}

/** Permissionless: settles one seat's funding, so a seat that never trades
    still pays what it owes.  Several may follow one market record, and they
    may share a transaction with funding_update (no book instruction may). */
export function createPerpSettleFundingInstruction(args: PerpSettleFundingArgs): InstructionData {
  const targetSeatIndex = assertPerpSeatIndex(args.targetSeatIndex, 'targetSeatIndex');
  return async () => {
    const payload = new SettleFundingInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_target_seat_idx(targetSeatIndex)
      .build();
    return buildPerpInstruction('settle_funding', payload);
  };
}

/** The owner signs; creates the margin account at
    derivePerpMarginAccountAddress(owner, vault, accountId) with a state proof. */
export function createPerpMarginAccountCreateInstruction(args: PerpMarginAccountCreateArgs): InstructionData {
  assertU32(args.accountId, 'accountId');
  return async (context) => {
    const builder = new MarginAccountCreateInstructionBuilder()
      .set_reserved0(0)
      .set_owner_account_idx(accountIndex(context, args.ownerAccountBytes))
      .set_margin_account_idx(accountIndex(context, args.marginAccountBytes))
      .set_vault_account_idx(accountIndex(context, args.vaultAccountBytes))
      .set_account_id(args.accountId);
    builder.proof().write(args.proof).finish();
    return buildPerpInstruction('margin_account_create', builder.build());
  };
}

/** Binds a margin account for the rest of the transaction to every one of
    its linked seat arenas and their oracle feeds, in the account's link
    order (a record with a link missing, extra, reordered or substituted is
    rejected), and to the exchange meta.  One record per account per
    transaction.  Entries are zero padded to 8 bytes. */
export function createPerpMarginRecordInstruction(args: PerpMarginRecordArgs): InstructionData {
  if (!Number.isInteger(args.marginRecordIndex) || args.marginRecordIndex < 0 || args.marginRecordIndex >= PERP_MARGIN_MAX_RECORDS) {
    throw new Error(`marginRecordIndex must be 0..${PERP_MARGIN_MAX_RECORDS - 1}`);
  }
  if (args.entries.length > PERP_MARGIN_MAX_LINKS) throw new Error(`a margin account has at most ${PERP_MARGIN_MAX_LINKS} links`);
  return async (context) => {
    /* The payload after the tag: the 7 byte header, the entries, and 4
       bytes of padding when the count is odd (the instruction is a whole
       number of 8 byte words). */
    const entries = args.entries.map((entry) =>
      new MarginRecordEntryBuilder()
        .set_seat_arena_account_idx(accountIndex(context, entry.seatArenaAccountBytes))
        .set_oracle_feed_account_idx(optionalAccountIndex(context, entry.oracleFeedAccountBytes))
        .build(),
    );
    const payload = new Uint8Array(7 + entries.length * 4 + (entries.length & 1) * 4);
    const view = new DataView(payload.buffer);
    view.setUint8(0, args.marginRecordIndex);
    view.setUint16(1, accountIndex(context, args.marginAccountBytes), true);
    view.setUint8(3, entries.length);
    view.setUint16(5, accountIndex(context, args.exchangeMetaAccountBytes), true);
    entries.forEach((entry, i) => payload.set(entry, 7 + i * 4));
    return buildPerpInstruction('margin_record', payload);
  };
}

/** The seat of the market record (signed for by its authority, the margin
    account's owner) joins the account of the margin record.  The account
    with the new seat must meet initial margin. */
export function createPerpMarginLinkInstruction(args: PerpMarginLinkArgs): InstructionData {
  return createMarginLinkInstruction('margin_link', args);
}

/** The flat seat (no position, no resting orders, nonnegative balance) of
    the market record leaves the account; the rest must keep initial margin
    and a nonnegative collateral sum. */
export function createPerpMarginUnlinkInstruction(args: PerpMarginLinkArgs): InstructionData {
  return createMarginLinkInstruction('margin_unlink', args);
}

/** The owner moves collateral between two linked seats (a ledger move in
    the shared vault; the account's totals do not change). */
export function createPerpMarginTransferInstruction(args: PerpMarginTransferArgs): InstructionData {
  assertU64(args.amount, 'amount');
  return async (context) => {
    const payload = new MarginTransferInstructionBuilder()
      .set_margin_record_idx(assertU8(args.marginRecordIndex, 'marginRecordIndex'))
      .set_from_link(assertU8(args.fromLink, 'fromLink'))
      .set_to_link(assertU8(args.toLink, 'toLink'))
      .set_owner_account_idx(accountIndex(context, args.ownerAccountBytes))
      .set_reserved0(0)
      .set_amount(args.amount)
      .build();
    return buildPerpInstruction('margin_transfer', payload);
  };
}

/** Exchange admin only: moves the market's share of its quote vault (the
    tokens its ledger accounts for; other markets sharing the vault keep
    theirs) into a vault of the same mint owned by the program and points
    the market at it, so markets can share one vault.  The new vault must be
    another live market's current vault, named by its seat arena (the
    donor).  The record carries the token program and the current vault.
    Refused while a seat of the market is cross. */
export function createPerpMarketSetVaultInstruction(args: PerpMarketSetVaultArgs): InstructionData {
  return async (context) => {
    const payload = new MarketSetVaultInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_exchange_admin_account_idx(accountIndex(context, args.exchangeAdminAccountBytes))
      .set_new_vault_account_idx(accountIndex(context, args.newVaultAccountBytes))
      .set_donor_arena_account_idx(accountIndex(context, args.donorArenaAccountBytes))
      .build();
    return buildPerpInstruction('market_set_vault', payload);
  };
}

/** Market authority only: moves `amount` of the market's protocol fees (its
    fee balance) into the record's seat, whose authority also signs; the
    seat then withdraws it normally.  The record carries both the market
    authority and the seat.  Refused (FEE_CLAIM_BLOCKED) while the market
    has bad debt or for more than the fee balance. */
export function createPerpFeeClaimInstruction(args: PerpFeeClaimArgs): InstructionData {
  assertU64(args.amount, 'amount');
  if (args.amount === 0n) throw new Error('amount must be positive');
  return async () => {
    const payload = new FeeClaimInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_reserved1(0)
      .set_amount(args.amount)
      .build();
    return buildPerpInstruction('fee_claim', payload);
  };
}

/** The record's seat (isolated, flat, without resting orders) becomes a fee
    seat builders are paid into.  Irreversible; a fee seat never trades. */
export function createPerpSeatSetFeeReceiverInstruction(args: PerpSeatSetFeeReceiverArgs): InstructionData {
  return async () => {
    const payload = new SeatSetFeeReceiverInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_reserved1(0)
      .build();
    return buildPerpInstruction('seat_set_fee_receiver', payload);
  };
}

/** The record's seat approves the fee seat builderSeatIndex to charge its
    resting orders up to maxFeePpm as maker, replacing any earlier
    approval; 0 / 0 revokes.  The next fill reads it (no cancels needed). */
export function createPerpSeatSetBuilderApprovalInstruction(args: PerpSeatSetBuilderApprovalArgs): InstructionData {
  const revoke = args.builderSeatIndex === 0;
  if (revoke) {
    if (args.maxFeePpm !== 0) throw new Error('maxFeePpm must be 0 when builderSeatIndex is 0 (a revocation)');
  } else {
    assertPerpSeatIndex(args.builderSeatIndex, 'builderSeatIndex');
    assertFeePpm(args.maxFeePpm, 'maxFeePpm');
    if (args.maxFeePpm === 0) throw new Error('maxFeePpm must be positive for an approval (0 / 0 revokes)');
  }
  return async () => {
    const payload = new SeatSetBuilderApprovalInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_max_fee_ppm(args.maxFeePpm)
      .set_builder_seat_idx(args.builderSeatIndex)
      .build();
    return buildPerpInstruction('seat_set_builder_approval', payload);
  };
}

/** The record's seat (its authority signs through the record) moves
    `amount` of its free collateral into the market's insurance balance, a
    ledger move inside the vault (INSURANCE event).  The program settles the
    seat's funding first and moves only what a withdrawal could take
    (INSUFFICIENT_FUNDS_QUOTE otherwise); a cross seat needs its margin
    record.  Allowed while the market is frozen for bad debt: it is how a
    frozen market recovers. */
export function createPerpInsuranceDepositInstruction(args: PerpInsuranceDepositArgs): InstructionData {
  assertU64(args.amount, 'amount');
  if (args.amount === 0n) throw new Error('amount must be positive');
  return async () => {
    const payload = new InsuranceDepositInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_reserved1(0)
      .set_amount(args.amount)
      .build();
    return buildPerpInstruction('insurance_deposit', payload);
  };
}

/** Permissionless: runs the market's outstanding bad debt through the loss
    waterfall (the part charged to longs, then the part charged to both
    sides): the fee balance, then insurance within its epoch budget, then a
    per-lot charge on the open positions, capped per epoch and priced at the
    mark of the record's oracle feed (without a fresh mark nothing is
    socialized).  Fails with NOTHING_RESOLVED unless the bad debt falls
    (perpResolveBadDebtProblem). */
export function createPerpResolveBadDebtInstruction(args: PerpResolveBadDebtArgs): InstructionData {
  return async () => {
    const payload = new ResolveBadDebtInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_reserved1(0)
      .build();
    return buildPerpInstruction('resolve_bad_debt', payload);
  };
}

/* Platform fees, signed maker fees and market fee bounds ********************/

/** The 32-byte tn_perp_platform_params_t of a parameter set. */
export function encodePerpPlatformParams(params: PerpPlatformParams): Uint8Array {
  const problem = perpPlatformParamsProblem(params);
  if (problem) throw new Error(problem);
  return new PlatformParamsBuilder()
    .set_taker_fee_ppm(params.takerFeePpm)
    .set_maker_fee_ppm(params.makerFeePpm)
    .set_max_market_taker_ppm(params.maxMarketTakerPpm)
    .set_max_market_maker_ppm(params.maxMarketMakerPpm)
    .set_min_market_maker_ppm(params.minMarketMakerPpm)
    .set_reserved0(0)
    .set_timelock_ns(params.timelockNs)
    .build();
}

/** The program's upgrade authority (the authority of its Manager meta
    account) creates the platform config at derivePerpPlatformConfigAddress
    with `admin` as its admin (it need not sign) and `params` live at once. */
export function createPerpPlatformConfigInitInstruction(args: PerpPlatformConfigInitArgs): InstructionData {
  const params = encodePerpPlatformParams(args.params);
  return async (context) => {
    const builder = new PlatformConfigInitInstructionBuilder()
      .set_reserved0(0)
      .set_platform_config_account_idx(accountIndex(context, args.platformConfigAccountBytes))
      .set_program_meta_account_idx(accountIndex(context, args.programMetaAccountBytes))
      .set_authority_account_idx(accountIndex(context, args.authorityAccountBytes))
      .set_admin_account_idx(accountIndex(context, args.adminAccountBytes))
      .set_reserved1(0)
      .set_params(params);
    builder.proof().write(args.stateProof).finish();
    return buildPerpInstruction('platform_config_init', builder.build());
  };
}

/** The platform admin requests a whole parameter set: cuts apply at once,
    raises wait the live timelock (perpPlatformConfigAfterSet previews it). */
export function createPerpPlatformConfigSetInstruction(args: PerpPlatformConfigSetArgs): InstructionData {
  const params = encodePerpPlatformParams(args.params);
  return async (context) => {
    const payload = new PlatformConfigSetInstructionBuilder()
      .set_reserved0(0)
      .set_platform_config_account_idx(accountIndex(context, args.platformConfigAccountBytes))
      .set_admin_account_idx(accountIndex(context, args.adminAccountBytes))
      .set_reserved1(0)
      .set_params(params)
      .build();
    return buildPerpInstruction('platform_config_set', payload);
  };
}

/** Permissionless: makes the pending set live once activationNs is reached
    (PLATFORM_NOT_DUE before, or with nothing pending). */
export function createPerpPlatformConfigActivateInstruction(args: PerpPlatformConfigActivateArgs): InstructionData {
  return async (context) => {
    const payload = new PlatformConfigActivateInstructionBuilder()
      .set_reserved0(0)
      .set_platform_config_account_idx(accountIndex(context, args.platformConfigAccountBytes))
      .set_reserved1(0)
      .build();
    return buildPerpInstruction('platform_config_activate', payload);
  };
}

/** The admin proposes a new admin (proposing itself cancels). */
export function createPerpPlatformAdminProposeInstruction(args: PerpPlatformAdminProposeArgs): InstructionData {
  return async (context) => {
    const payload = new PlatformAdminProposeInstructionBuilder()
      .set_reserved0(0)
      .set_platform_config_account_idx(accountIndex(context, args.platformConfigAccountBytes))
      .set_admin_account_idx(accountIndex(context, args.adminAccountBytes))
      .set_new_admin_account_idx(accountIndex(context, args.newAdminAccountBytes))
      .build();
    return buildPerpInstruction('platform_admin_propose', payload);
  };
}

/** The pending admin signs and becomes the admin. */
export function createPerpPlatformAdminAcceptInstruction(args: PerpPlatformAdminAcceptArgs): InstructionData {
  return async (context) => {
    const payload = new PlatformAdminAcceptInstructionBuilder()
      .set_reserved0(0)
      .set_platform_config_account_idx(accountIndex(context, args.platformConfigAccountBytes))
      .set_new_admin_account_idx(accountIndex(context, args.newAdminAccountBytes))
      .set_reserved1(0)
      .build();
    return buildPerpInstruction('platform_admin_accept', payload);
  };
}

/** The admin moves `amount` of the record market's platform fee balance
    into the record's seat (its authority signs through the record), which
    withdraws it normally.  The record names the platform config.  Refused
    (PLATFORM_CLAIM_BLOCKED) while the market has bad debt, for 0 or above
    the balance. */
export function createPerpPlatformFeeClaimInstruction(args: PerpPlatformFeeClaimArgs): InstructionData {
  assertU64(args.amount, 'amount');
  if (args.amount === 0n) throw new Error('amount must be positive');
  return async (context) => {
    const payload = new PlatformFeeClaimInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_admin_account_idx(accountIndex(context, args.adminAccountBytes))
      .set_reserved0(0)
      .set_amount(args.amount)
      .build();
    return buildPerpInstruction('platform_fee_claim', payload);
  };
}

/** The admin binds the record's market: it pays platform fees from now on
    and the admin holds a seat in it to claim
    them into: adminSeatIndex 0 creates one, otherwise it must be a seat of
    the admin.  On a bound market only the seat step runs (a new admin
    reserves its seats by binding again).  The record names the platform
    config and needs no seat. */
export function createPerpPlatformMarketBindInstruction(args: PerpPlatformMarketBindArgs): InstructionData {
  return async (context) => {
    const payload = new PlatformMarketBindInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_admin_account_idx(accountIndex(context, args.adminAccountBytes))
      .set_admin_seat_idx(args.adminSeatIndex ? assertPerpSeatIndex(args.adminSeatIndex, 'adminSeatIndex') : 0)
      .build();
    return buildPerpInstruction('platform_market_bind', payload);
  };
}

/** Market authority only: market_set_fees with a signed maker fee (< 0 a
    rebate, > 0 the maker pays).  Raises of the taker fee, the builder cap
    and the maker fee (a rebate cut) wait PERP_FEE_INCREASE_DELAY_NS; cuts
    apply at once (perpFeesAfterSet).  A bound market's taker and maker fees
    must sit in the platform's bounds (perpPlatformMarketFeesProblem) and
    its record must name the platform config. */
export function createPerpMarketSetFeesInstruction(args: PerpMarketSetFeesArgs): InstructionData {
  const problem = perpFeeParamsProblem(args);
  if (problem) throw new Error(problem);
  return async () => {
    const payload = new MarketSetFeesInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_taker_fee_ppm(args.takerFeePpm)
      .set_maker_fee_ppm(args.makerFeePpm)
      .set_builder_fee_cap_ppm(args.builderFeeCapPpm)
      .set_fee_insurance_share_ppm(args.feeInsuranceSharePpm)
      .set_liq_insurance_share_ppm(args.liqInsuranceSharePpm)
      .build();
    return buildPerpInstruction('market_set_fees', payload);
  };
}

/** The perp entrypoint accepts several instructions concatenated in one
    payload; every trading instruction is preceded by a market_record. */
export function concatPerpInstructions(...instructions: InstructionData[]): InstructionData {
  return async (context) => {
    const chunks: Uint8Array[] = [];
    for (const instruction of instructions) chunks.push(await instruction(context));
    const size = chunks.reduce((total, chunk) => total + chunk.length, 0);
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    return bytes;
  };
}

/* Account parsers **********************************************************/

/* Every account the program owns starts with its discriminator
   (PerpProgramAccount.account_type); a parser refuses any other.  The
   generated payload views lay out the bytes after it, so each parser reads
   data.subarray(1) and its offsets stay those of the C structs. */
const PERP_ACCOUNT_KIND: Record<number, string> = {
  [PERP_ACCOUNT_TYPE_EXCHANGE_META]: 'exchange metadata',
  [PERP_ACCOUNT_TYPE_MARKET]: 'market',
  [PERP_ACCOUNT_TYPE_MARGIN]: 'margin',
  [PERP_ACCOUNT_TYPE_ORDER_ARENA]: 'order arena',
  [PERP_ACCOUNT_TYPE_CBOOK]: 'cbook',
  [PERP_ACCOUNT_TYPE_PLATFORM_CONFIG]: 'platform config',
  [PERP_ACCOUNT_TYPE_MARK]: 'mark',
  [PERP_ACCOUNT_TYPE_MARKET_CONFIG]: 'market config',
};

/** The discriminator of a perp program account (its first byte); null for
    empty data. */
export function perpAccountType(accountOrData: Account | Uint8Array): number | null {
  const data = accountData(accountOrData, 'perp account');
  return data.length ? data[0] : null;
}

function perpPayload(data: Uint8Array, accountType: number, what: string): Uint8Array {
  if (data[0] !== accountType) {
    const found = data.length ? PERP_ACCOUNT_KIND[data[0]] ?? `account type ${data[0]}` : 'empty data';
    throw new Error(`account is not a perp ${what} account (${found})`);
  }
  return data.subarray(1);
}

export function parsePerpExchangeMetaAccount(accountOrData: Account | Uint8Array): PerpExchangeMeta {
  const data = accountData(accountOrData, 'perp exchange metadata account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_EXCHANGE_META, 'exchange metadata');
  if (data.length !== PERP_EXCHANGE_META_ACCOUNT_SIZE) {
    throw new Error(`perp exchange metadata account must be ${PERP_EXCHANGE_META_ACCOUNT_SIZE} bytes`);
  }
  const parsed = ExchangeMetaAccountPayload.from_array(payload);
  if (!parsed) throw new Error('perp exchange metadata account data is malformed');
  return {
    statusFlags: parsed.get_status_flags(),
    tokenProgram: pubkeyViewToAddress(parsed.get_token_program_pubkey()),
    exchangeAdmin: pubkeyViewToAddress(parsed.get_exchange_admin_pubkey()),
    configBounds: configBoundsFromView(parsed.get_config_bounds()),
  };
}

/** The market header of a seat arena (the whole arena, or its first
    PERP_MARKET_ACCOUNT_SIZE bytes read on their own). */
export function parsePerpMarketAccount(accountOrData: Account | Uint8Array): PerpMarket {
  const data = accountData(accountOrData, 'perp market account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_MARKET, 'market');
  if (data.length < PERP_MARKET_ACCOUNT_SIZE) {
    throw new Error(`perp market account must be at least ${PERP_MARKET_ACCOUNT_SIZE} bytes`);
  }
  const parsed = MarketAccountPayload.from_array(payload.subarray(0, PERP_MARKET_ACCOUNT_SIZE - 1));
  if (!parsed) throw new Error('perp market account data is malformed');
  return marketFromView(parsed);
}

/** Whether an account type is a market (seat arena). */
export function perpIsMarketAccountType(accountType: number | null | undefined): boolean {
  return accountType === PERP_ACCOUNT_TYPE_MARKET;
}

function platformParamsFromView(view: PlatformParams): PerpPlatformParams {
  return {
    takerFeePpm: view.get_taker_fee_ppm(),
    makerFeePpm: view.get_maker_fee_ppm(),
    maxMarketTakerPpm: view.get_max_market_taker_ppm(),
    maxMarketMakerPpm: view.get_max_market_maker_ppm(),
    minMarketMakerPpm: view.get_min_market_maker_ppm(),
    timelockNs: view.get_timelock_ns(),
  };
}

const PERP_ZERO_ADDRESS = Pubkey.from(new Uint8Array(32)).toThruFmt();

/** The platform config (PERP_PLATFORM_CONFIG_ACCOUNT_SIZE bytes). */
export function parsePerpPlatformConfigAccount(accountOrData: Account | Uint8Array): PerpPlatformConfig {
  const data = accountData(accountOrData, 'perp platform config account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_PLATFORM_CONFIG, 'platform config');
  if (data.length !== PERP_PLATFORM_CONFIG_ACCOUNT_SIZE) {
    throw new Error(`perp platform config account must be ${PERP_PLATFORM_CONFIG_ACCOUNT_SIZE} bytes`);
  }
  const view = PlatformConfigAccountPayload.from_array(payload);
  if (!view) throw new Error('perp platform config account data is malformed');
  const pendingAdmin = pubkeyViewToAddress(view.get_pending_admin());
  const activationNs = view.get_activation_ns();
  const boundsActivationNs = view.get_bounds_activation_ns();
  return {
    admin: pubkeyViewToAddress(view.get_admin()),
    pendingAdmin: pendingAdmin === PERP_ZERO_ADDRESS ? null : pendingAdmin,
    live: platformParamsFromView(view.get_live()),
    pending: activationNs === 0n ? null : platformParamsFromView(view.get_pending()),
    activationNs,
    claimedTotal: view.get_claimed_total(),
    createdNs: view.get_created_ns(),
    bounds: configBoundsFromView(view.get_bounds()),
    pendingBounds: boundsActivationNs === 0n ? null : configBoundsFromView(view.get_pending_bounds()),
    boundsActivationNs,
  };
}

export function parsePerpMarginAccount(accountOrData: Account | Uint8Array): PerpMarginAccount {
  const data = accountData(accountOrData, 'perp margin account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_MARGIN, 'margin');
  if (data.length !== PERP_MARGIN_ACCOUNT_SIZE) throw new Error(`perp margin account must be ${PERP_MARGIN_ACCOUNT_SIZE} bytes`);
  const view = MarginAccountPayload.from_array(payload);
  if (!view) throw new Error('perp margin account data is malformed');
  const linkCount = view.get_link_cnt();
  if (linkCount > PERP_MARGIN_MAX_LINKS) throw new Error(`perp margin account has ${linkCount} links`);
  return {
    accountId: view.get_account_id(),
    owner: pubkeyViewToAddress(view.get_owner()),
    vault: pubkeyViewToAddress(view.get_vault()),
    links: view
      .get_links()
      .slice(0, linkCount)
      .map((link) => ({ market: pubkeyViewToAddress(link.get_market()), seatIndex: link.get_seat_idx() })),
  };
}

export function parsePerpSeatArenaAccount(accountOrData: Account | Uint8Array): {
  market: PerpMarket;
  header: PerpArenaHeader;
  slots: PerpArenaSlots<PerpSeatEntry>;
  seats: PerpSeatEntry[];
} {
  const data = accountData(accountOrData, 'perp seat arena account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_MARKET, 'market');
  if (data.length < PERP_SEAT_ARENA_ENTRIES_OFFSET) {
    throw new Error(`perp seat arena must be at least ${PERP_SEAT_ARENA_ENTRIES_OFFSET} bytes`);
  }
  const parsed = SeatArenaAccount.from_array(payload);
  if (!parsed) throw new Error('perp seat arena account data is malformed');
  const { slots, entries: seats } = activeArenaSlots(parsed.get_entries_length(), (idx) => {
    const entry = parsed.get_entries_at(idx);
    return entry.get_flags() === 0n ? null : seatEntryFromView(entry, idx + 1);
  });
  return {
    market: marketFromView(parsed.get_market()),
    header: arenaHeaderFromView(parsed.get_header()),
    slots,
    seats,
  };
}

/** Byte offset of seat `seatIndex` (1-based, as in PerpSeatEntry) in a
    seat arena account; the entry is PERP_SEAT_ENTRY_SIZE bytes long. */
export function perpSeatEntryOffset(seatIndex: number): number {
  return PERP_SEAT_ARENA_ENTRIES_OFFSET + (seatIndex - 1) * PERP_SEAT_ENTRY_SIZE;
}

/** Decodes one seat entry read on its own (a PERP_SEAT_ENTRY_SIZE slice at
    perpSeatEntryOffset), as parsePerpSeatArenaAccount would; null for a
    free slot. */
export function parsePerpSeatEntry(accountOrData: Account | Uint8Array, seatIndex: number): PerpSeatEntry | null {
  const data = accountData(accountOrData, 'perp seat entry');
  if (data.length !== PERP_SEAT_ENTRY_SIZE) {
    throw new Error(`perp seat entry must be ${PERP_SEAT_ENTRY_SIZE} bytes`);
  }
  const entry = SeatEntryView.from_array(data);
  if (!entry) throw new Error('perp seat entry data is malformed');
  return entry.get_flags() === 0n ? null : seatEntryFromView(entry, seatIndex);
}

export function parsePerpOrderArenaAccount(accountOrData: Account | Uint8Array): {
  header: PerpArenaHeader;
  slots: PerpArenaSlots<PerpOrderEntry>;
  orders: PerpOrderEntry[];
} {
  const data = accountData(accountOrData, 'perp order arena account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_ORDER_ARENA, 'order arena');
  const parsed = OrderArenaAccount.from_array(payload);
  if (!parsed) throw new Error('perp order arena account data is malformed');
  const { slots, entries: orders } = activeArenaSlots(parsed.get_entries_length(), (idx) => {
    const entry = parsed.get_entries_at(idx);
    return entry.get_expiry() === 0n ? null : orderEntryFromView(entry, idx + 1);
  });
  return {
    header: arenaHeaderFromView(parsed.get_header()),
    slots,
    orders,
  };
}

/** Preserve arena indexes while only decoding active entries. The generated
    ABI accessors own entry sizes, offsets, and activity marker reads. */
function activeArenaSlots<T>(
  count: number,
  decode: (idx: number) => T | null,
): { slots: PerpArenaSlots<T>; entries: T[] } {
  const slots: PerpArenaSlots<T> = new Array(count);
  const entries: T[] = [];
  for (let idx = 0; idx < count; idx++) {
    const entry = decode(idx);
    if (entry === null) continue;
    slots[idx] = { index: idx + 1, active: true, entry };
    entries.push(entry);
  }
  return { slots, entries };
}

export function parsePerpCbookAccount(accountOrData: Account | Uint8Array): PerpCbook {
  const data = accountData(accountOrData, 'perp cbook account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_CBOOK, 'cbook');
  const parsed = CbookAccount.from_array(payload);
  if (!parsed) throw new Error('perp cbook account data is malformed');
  const header = parsed.get_header();
  return {
    bestLevelIndex: header.get_best_level_idx(),
    bestPriceInTicks: header.get_best_price_in_ticks(),
    levels: parsed.get_levels().map((level, idx) => cbookLevelFromView(level, idx)),
  };
}

/** Reads only the header; the level count follows from the account size,
    so a book of millions of levels costs no per-level allocation. */
export function parsePerpCbookHeader(accountOrData: Account | Uint8Array): PerpCbookHeader {
  const data = accountData(accountOrData, 'perp cbook account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_CBOOK, 'cbook');
  if (data.length < PERP_CBOOK_HEADER_SIZE || (data.length - PERP_CBOOK_HEADER_SIZE) % PERP_CBOOK_LEVEL_SIZE) {
    throw new Error('perp cbook account data is malformed');
  }
  const header = CbookHeader.from_array(payload.subarray(0, PERP_CBOOK_HEADER_SIZE - 1));
  if (!header) throw new Error('perp cbook account data is malformed');
  return {
    bestLevelIndex: header.get_best_level_idx(),
    bestPriceInTicks: header.get_best_price_in_ticks(),
    levelCount: (data.length - PERP_CBOOK_HEADER_SIZE) / PERP_CBOOK_LEVEL_SIZE,
  };
}

/** Rebuild the visible book from the order arena plus both cbooks. Orders
    on level account 0 are bids, on 1 asks. Prices are in ticks. */
export function buildPerpOrderBookSnapshot(args: {
  orders: PerpOrderEntry[];
  bidsCbook: PerpCbook;
  asksCbook: PerpCbook;
}): PerpOrderBookSnapshot {
  const bids: PerpOrderBookOrder[] = [];
  const asks: PerpOrderBookOrder[] = [];
  for (const order of args.orders) {
    if (order.levelAccountIndex === 0) bids.push(bookOrder(order, 'buy', args.bidsCbook));
    else if (order.levelAccountIndex === 1) asks.push(bookOrder(order, 'sell', args.asksCbook));
  }
  const bidLevels = groupByPrice(bids, 'buy');
  const askLevels = groupByPrice(asks, 'sell');
  return {
    bids: bidLevels,
    asks: askLevels,
    bestBid: bidLevels[0] ?? null,
    bestAsk: askLevels[0] ?? null,
  };
}

/** Orders that belong to one seat, walking its linked list. */
export function perpSeatOrders(seat: PerpSeatEntry, arena: { slots: PerpArenaSlots<PerpOrderEntry> }): PerpOrderEntry[] {

  const orders: PerpOrderEntry[] = [];
  let index = seat.headOrderEntryIndex;
  let guard = 0;
  while (index !== 0 && guard++ < arena.slots.length) {
    const slot = arena.slots[index - 1];
    if (!slot || !slot.active) break;
    orders.push(slot.entry);
    index = slot.entry.seatNextOrderEntryIndex;
  }
  return orders;
}

/** The FEE event's size (the u64 type, then the payload). */
export const PERP_FEE_EVENT_SIZE = 8 + 280;
/** The PLATFORM event's size (tn_perp_event_platform_t). */
export const PERP_PLATFORM_EVENT_SIZE = 200;

export function parsePerpEvent(data: Uint8Array): ParsedPerpEvent {
  const parsed = PerpEvent.from_array(data);
  if (!parsed) throw new Error('perp event data is malformed');
  const eventType = parsed.get_event_type();
  /* payload() finds the variant itself; looking it up first would search
     the descriptors twice per event. */
  const payload = parsed.payload();
  const variant = payload.variant() as NonNullable<ReturnType<typeof parsed.payloadVariant>>;
  const base = { eventType, variant: variant.name, payload: payload.bytes() };

  switch (variant.name) {
    case 'seat_assigned': {
      const event = payload.asSeatAssigned();
      if (!event) throw new Error('perp seat_assigned event payload is malformed');
      return {
        ...base,
        variant: 'seat_assigned',
        seatIndex: event.get_seat_idx(),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
        market: pubkeyViewToAddress(event.get_market()),
      };
    }
    case 'seat_closed': {
      const event = payload.asSeatClosed();
      if (!event) throw new Error('perp seat_closed event payload is malformed');
      return {
        ...base,
        variant: 'seat_closed',
        seatIndex: event.get_seat_idx(),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
        market: pubkeyViewToAddress(event.get_market()),
      };
    }
    case 'order_cancelled': {
      const event = payload.asOrderCancelled();
      if (!event) throw new Error('perp order_cancelled event payload is malformed');
      return {
        ...base,
        variant: 'order_cancelled',
        seatIndex: event.get_seat_idx(),
        side: eventSideFromValue(event.get_side()),
        orderType: orderTypeFromValue(event.get_order_type()),
        price: event.get_price(),
        quantity: event.get_qty(),
        clientId: bytesFromView(event.get_client_id()),
        market: pubkeyViewToAddress(event.get_market()),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
      };
    }
    case 'market_created': {
      const event = payload.asMarketCreated();
      if (!event) throw new Error('perp market_created event payload is malformed');
      return {
        ...base,
        variant: 'market_created',
        lotSize: event.get_lot_size(),
        tickSize: event.get_tick_size(),
        priceCap: event.get_price_cap(),
        maxPositionLots: event.get_max_position_lots(),
        quoteMint: pubkeyViewToAddress(event.get_quote_mint()),
        marketAuthority: pubkeyViewToAddress(event.get_market_authority()),
        market: pubkeyViewToAddress(event.get_market()),
        orderArena: pubkeyViewToAddress(event.get_order_arena()),
        bidsCbook: pubkeyViewToAddress(event.get_bids_cbook()),
        asksCbook: pubkeyViewToAddress(event.get_asks_cbook()),
        quoteVault: pubkeyViewToAddress(event.get_quote_vault()),
      };
    }
    case 'order_filled': {
      const event = payload.asOrderFilled();
      if (!event) throw new Error('perp order_filled event payload is malformed');
      return {
        ...base,
        variant: 'order_filled',
        takerSeatIndex: event.get_taker_seat_idx(),
        makerSeatIndex: event.get_maker_seat_idx(),
        takerSide: eventSideFromValue(event.get_taker_side()),
        price: event.get_price(),
        quantity: event.get_qty(),
        makerOrderId: event.get_maker_order_id(),
        makerClientId: bytesFromView(event.get_maker_client_id()),
        takerLongLots: event.get_taker_long_lots(),
        takerShortLots: event.get_taker_short_lots(),
        makerLongLots: event.get_maker_long_lots(),
        makerShortLots: event.get_maker_short_lots(),
        market: pubkeyViewToAddress(event.get_market()),
        takerSeatAuthority: pubkeyViewToAddress(event.get_taker_seat_authority()),
        makerSeatAuthority: pubkeyViewToAddress(event.get_maker_seat_authority()),
      };
    }
    case 'order_posted': {
      const event = payload.asOrderPosted();
      if (!event) throw new Error('perp order_posted event payload is malformed');
      return {
        ...base,
        variant: 'order_posted',
        seatIndex: event.get_seat_idx(),
        side: eventSideFromValue(event.get_side()),
        orderType: orderTypeFromValue(event.get_order_type()),
        price: event.get_price(),
        quantity: event.get_qty(),
        orderId: event.get_order_id(),
        clientId: bytesFromView(event.get_client_id()),
        market: pubkeyViewToAddress(event.get_market()),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
      };
    }
    case 'order_entry_removed': {
      const event = payload.asOrderEntryRemoved();
      if (!event) throw new Error('perp order_entry_removed event payload is malformed');
      return {
        ...base,
        variant: 'order_entry_removed',
        seatIndex: event.get_seat_idx(),
        side: eventSideFromValue(event.get_side()),
        reason: removalReasonFromValue(event.get_reason()),
        price: event.get_price(),
        quantity: event.get_qty(),
        orderId: event.get_order_id(),
        clientId: bytesFromView(event.get_client_id()),
        market: pubkeyViewToAddress(event.get_market()),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
      };
    }
    case 'order_modified': {
      const event = payload.asOrderModified();
      if (!event) throw new Error('perp order_modified event payload is malformed');
      return {
        ...base,
        variant: 'order_modified',
        seatIndex: event.get_seat_idx(),
        side: eventSideFromValue(event.get_side()),
        price: event.get_price(),
        quantity: event.get_qty(),
        orderId: event.get_order_id(),
        clientId: bytesFromView(event.get_client_id()),
        expirationTime: event.get_exp_time(),
        market: pubkeyViewToAddress(event.get_market()),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
      };
    }
    case 'token_deposit':
    case 'token_withdraw': {
      const event = variant.name === 'token_deposit' ? payload.asTokenDeposit() : payload.asTokenWithdraw();
      if (!event) throw new Error(`perp ${variant.name} event payload is malformed`);
      return {
        ...base,
        variant: variant.name,
        seatIndex: event.get_seat_idx(),
        amount: event.get_amount(),
        quantityQuote: event.get_quantity_quote(),
        longLots: event.get_long_lots(),
        shortLots: event.get_short_lots(),
        market: pubkeyViewToAddress(event.get_market()),
        seatAuthority: pubkeyViewToAddress(event.get_seat_authority()),
        wallet: pubkeyViewToAddress(event.get_wallet()),
        vault: pubkeyViewToAddress(event.get_vault()),
      };
    }
    case 'liquidation': {
      const event = payload.asLiquidation();
      if (!event) throw new Error('perp liquidation event payload is malformed');
      return {
        ...base,
        variant: 'liquidation',
        market: pubkeyViewToAddress(event.get_market()),
        liquidator: pubkeyViewToAddress(event.get_liquidator()),
        target: pubkeyViewToAddress(event.get_target()),
        liquidatorSeatIndex: event.get_liquidator_seat_idx(),
        targetSeatIndex: event.get_target_seat_idx(),
        lots: event.get_lots(),
        markPrice: event.get_mark_price(),
        fee: event.get_fee(),
        badDebt: event.get_bad_debt(),
        targetQuoteAfter: event.get_target_quote_after(),
        liquidatorQuoteAfter: event.get_liquidator_quote_after(),
        targetSide: liquidationSideFromValue(event.get_side()),
      };
    }
    case 'funding_round': {
      const event = payload.asFundingRound();
      if (!event) throw new Error('perp funding_round event payload is malformed');
      return {
        ...base,
        variant: 'funding_round',
        market: pubkeyViewToAddress(event.get_market()),
        rate: event.get_rate(),
        premiumSum: event.get_premium_sum(),
        sampleCount: event.get_sample_cnt(),
        indexPrice: event.get_index_price(),
        fundingIndex: joinI128(event.get_funding_index_lo(), event.get_funding_index_hi()),
        roundNs: event.get_round_ns(),
      };
    }
    case 'loss': {
      const event = payload.asLoss();
      if (!event) throw new Error('perp loss event payload is malformed');
      const sides = { 1: 'long', 2: 'short', 3: 'both' } as const;
      const causes = ['isolated', 'write_off', 'resolve'] as const;
      const chargedSide = sides[event.get_side() as 1 | 2 | 3];
      const cause = causes[event.get_cause()];
      if (!chargedSide) throw new Error(`unknown perp loss side ${event.get_side()}`);
      if (!cause) throw new Error(`unknown perp loss cause ${event.get_cause()}`);
      return {
        ...base,
        variant: 'loss',
        market: pubkeyViewToAddress(event.get_market()),
        deficit: event.get_deficit(),
        feeCover: event.get_fee_cover(),
        insuranceCover: event.get_ins_cover(),
        socializedCover: event.get_soc_cover(),
        residual: event.get_residual(),
        delta: event.get_delta(),
        oiLots: event.get_oi_lots(),
        mark: event.get_mark(),
        badDebtAfter: event.get_bad_debt_after(),
        insuranceAfter: event.get_insurance_after(),
        epochId: event.get_epoch_id(),
        chargedSide,
        cause,
      };
    }
    case 'insurance': {
      const event = payload.asInsurance();
      if (!event) throw new Error('perp insurance event payload is malformed');
      const kinds = { 0: 'deposit', 1: 'liquidation', 2: 'reward' } as const;
      const kind = kinds[event.get_kind() as 0 | 1 | 2];
      if (!kind) throw new Error(`unknown perp insurance kind ${event.get_kind()}`);
      return {
        ...base,
        variant: 'insurance',
        market: pubkeyViewToAddress(event.get_market()),
        amount: event.get_amount(),
        balanceAfter: event.get_balance_after(),
        seatIndex: event.get_seat_idx(),
        kind,
      };
    }
    case 'fee': {
      const event = payload.asFee();
      if (!event) throw new Error('perp fee event payload is malformed');
      const kinds = ['trade', 'claim'] as const;
      const kind = kinds[event.get_kind()];
      if (!kind) throw new Error(`unknown perp fee kind ${event.get_kind()}`);
      return {
        ...base,
        variant: 'fee',
        market: pubkeyViewToAddress(event.get_market()),
        kind,
        fillCount: event.get_fill_cnt(),
        seatIndex: event.get_seat_idx(),
        builderSeatIndex: event.get_builder_seat_idx(),
        takerFeePpm: event.get_taker_fee_ppm(),
        makerRebatePpm: event.get_maker_rebate_ppm(),
        builderFeePpm: event.get_builder_fee_ppm(),
        notional: event.get_notional(),
        takerFee: event.get_taker_fee(),
        takerFeeWaived: event.get_taker_fee_waived(),
        makerRebates: event.get_maker_rebates(),
        builderFee: event.get_builder_fee(),
        builderFeeWaived: event.get_builder_fee_waived(),
        makerBuilderFees: event.get_maker_builder_fees(),
        protocolFee: event.get_protocol_fee(),
        insurance: event.get_insurance(),
        feeBalance: event.get_fee_balance(),
        insuranceBalance: event.get_insurance_balance(),
        waivedFills: fillIndexes(event.get_waived_map()),
        makerBuilderFeeFills: fillIndexes(event.get_maker_fee_map()),
        makerFeePpm: event.get_maker_fee_ppm(),
        platformTakerFeePpm: event.get_platform_taker_fee_ppm(),
        platformMakerFeePpm: event.get_platform_maker_fee_ppm(),
        makerFees: event.get_maker_fees(),
        makerFeesWaived: event.get_maker_fees_waived(),
        platformTakerFee: event.get_platform_taker_fee(),
        platformTakerFeeWaived: event.get_platform_taker_fee_waived(),
        platformMakerRebates: event.get_platform_maker_rebates(),
        platformMakerFees: event.get_platform_maker_fees(),
        platformMakerFeesWaived: event.get_platform_maker_fees_waived(),
        platformFee: event.get_platform_fee(),
        platformFeeBalance: event.get_platform_fee_balance(),
        makerWaivedFills: fillIndexes(event.get_maker_waived_map()),
      };
    }
    case 'mark': {
      const event = payload.asMark();
      if (!event) throw new Error('perp mark event payload is malformed');
      const kind = PERP_EVENT_MARK_KINDS[event.get_kind()];
      if (!kind) throw new Error(`unknown perp mark event kind ${event.get_kind()}`);
      return {
        ...base,
        variant: 'mark',
        kind,
        markSource: event.get_mark_source(),
        phase: event.get_phase(),
        side: event.get_side(),
        seatIndex: event.get_seat_idx(),
        market: pubkeyViewToAddress(event.get_market()),
        actor: pubkeyViewToAddress(event.get_actor()),
        feed: pubkeyViewToAddress(event.get_feed()),
        origin: new Uint8Array(payload.bytes().subarray(4 + 4 + 64 + 32, 4 + 4 + 64 + 64)),
        mark: event.get_mark(),
        ema: event.get_ema(),
        index: event.get_index(),
        timeNs: event.get_time_ns(),
        amount: event.get_amount(),
        amount2: event.get_amount2(),
        pnl: event.get_pnl(),
        badDebt: event.get_bad_debt(),
      };
    }
    case 'platform': {
      const event = payload.asPlatform();
      if (!event) throw new Error('perp platform event payload is malformed');
      const kind = PERP_EVENT_PLATFORM_KINDS[event.get_kind()];
      if (!kind) throw new Error(`unknown perp platform event kind ${event.get_kind()}`);
      return {
        ...base,
        variant: 'platform',
        kind,
        config: pubkeyViewToAddress(event.get_config()),
        signer: pubkeyViewToAddress(event.get_signer()),
        subject: pubkeyViewToAddress(event.get_subject()),
        live: platformParamsFromView(event.get_live()),
        pending: platformParamsFromView(event.get_pending()),
        activationNs: event.get_activation_ns(),
        amount: event.get_amount(),
        balance: event.get_balance(),
      };
    }
    case 'market_config': {
      const event = payload.asMarketConfig();
      if (!event) throw new Error('perp market_config event payload is malformed');
      const kind = PERP_EVENT_MARKET_CONFIG_KINDS[event.get_kind() - 1];
      if (!kind) throw new Error(`unknown perp market config event kind ${event.get_kind()}`);
      return {
        ...base,
        variant: 'market_config',
        kind,
        status: event.get_status(),
        market: pubkeyViewToAddress(event.get_market()),
        actor: pubkeyViewToAddress(event.get_actor()),
        subject: pubkeyViewToAddress(event.get_subject()),
        effectiveNs: event.get_effective_ns(),
        seq: event.get_seq(),
        bundle: configBundleFromView(event.get_bundle()),
      };
    }
    case 'margin': {
      const event = payload.asMargin();
      if (!event) throw new Error('perp margin event payload is malformed');
      const actions = ['create', 'link', 'unlink', 'transfer'] as const;
      const action = actions[event.get_action()];
      if (!action) throw new Error(`unknown perp margin action ${event.get_action()}`);
      return {
        ...base,
        variant: 'margin',
        action,
        linkCount: event.get_link_cnt(),
        accountId: event.get_account_id(),
        seatIndex: event.get_seat_idx(),
        toSeatIndex: event.get_to_seat_idx(),
        amount: event.get_amount(),
        marginAccount: pubkeyViewToAddress(event.get_margin_account()),
        owner: pubkeyViewToAddress(event.get_owner()),
        market: pubkeyViewToAddress(event.get_market()),
        toMarket: pubkeyViewToAddress(event.get_to_market()),
      };
    }
    case 'market_status':
    case 'exchange_initialized':
    case 'exchange_status':
    case 'exchange_admin':
    case 'market_exchange_status':
      return { ...base, variant: variant.name };
    default:
      throw new Error('perp event type is unsupported');
  }
}

export function assertPerpSeatIndex(value: number, label = 'seatIndex'): number {
  if (!Number.isSafeInteger(value) || value < 1 || value >= PERP_NULL_INDEX) {
    throw new Error(`${label} must be an integer between 1 and ${PERP_NULL_INDEX - 1}`);
  }
  return value;
}

/* State units ****************************************************************

   A transaction pays state units (SU) for the account footprint it adds:
   the runtime charges every writable account
   ceil((PERP_ACCOUNT_META_SIZE + data_sz) / PERP_STATE_UNIT_SIZE) after
   minus before (tn_account_state_units, tn_compute_state_unit_consumption)
   and fails the transaction with SU_EXHAUSTED when the sum exceeds the
   requested units.  An order transaction creates no account, but resting
   an order outside a side's circular book grows that cbook account
   (obook_post_tmpl.h), and resting one in a full order arena grows the
   arena (perpArenaGrowth):

     - an empty side (best price unset) takes the price as its best, no growth;
     - a price p ticks behind the best grows when p >= level count, to p + 1 levels;
     - a price p ticks ahead of the best grows when p >= level count, to
       level count + p levels (the resting orders keep their prices);
     - growth is to max(required, 2 * level count), the doubling capped at
       the market's span (priceCap / tickSize + 1 levels) and the result at
       PERP_CBOOK_MAX_SIZE; a price that needs more fails with
       OVER_MAX_PRICE.

   Prices are in cbook ticks: price / tick size for asks and
   PERP_CBOOK_MAX_PRICE_IN_TICKS - price / tick size for bids, so "behind
   the best" is a lower bid or a higher ask.  The cbook never shrinks. */

/** Bytes of account metadata every account footprint includes. */
export const PERP_ACCOUNT_META_SIZE = 64;
/** Bytes of account footprint one state unit pays for. */
export const PERP_STATE_UNIT_SIZE = 4096;

/** State units an account of `dataSize` bytes occupies. */
export function perpAccountStateUnits(dataSize: number): number {
  return Math.ceil((PERP_ACCOUNT_META_SIZE + dataSize) / PERP_STATE_UNIT_SIZE);
}

export function perpCbookAccountSize(levelCount: number): number {
  return PERP_CBOOK_HEADER_SIZE + levelCount * PERP_CBOOK_LEVEL_SIZE;
}

/** One side of the book as the post path sees it: its level count and best
    price in cbook ticks (PERP_CBOOK_EMPTY_PRICE_IN_TICKS when empty). */
export interface PerpCbookSideState {
  levelCount: number;
  bestPriceInTicks: bigint;
}

/** The side after resting one order at `priceInTicks` (cbook ticks), as
    bids_post_order_entry / asks_post_order_entry leave it. Matching is not
    modelled: the order rests in full, which never needs fewer levels. */
export function perpCbookAfterPost(side: PerpCbookSideState, priceInTicks: bigint, spanLevels?: bigint): PerpCbookSideState {
  const { levelCount, bestPriceInTicks: best } = side;
  if (best === PERP_CBOOK_EMPTY_PRICE_IN_TICKS) return { levelCount, bestPriceInTicks: priceInTicks };
  const count = BigInt(levelCount);
  let required = 0n;
  if (priceInTicks >= best) {
    const offset = priceInTicks - best;
    if (offset >= count) required = offset + 1n;
  } else {
    const offset = best - priceInTicks;
    if (offset >= count) required = count + offset;
  }
  let next = levelCount;
  if (required > 0n) {
    const max = BigInt(PERP_CBOOK_MAX_SIZE);
    if (required > max) {
      throw new Error(`order price is ${required} levels from the book, more than a cbook can hold (${PERP_CBOOK_MAX_SIZE})`);
    }
    let doubled = levelCount ? minBig(count * 2n, max) : 1n;
    if (spanLevels !== undefined && doubled > spanLevels) doubled = spanLevels;
    next = Number(minBig(required > doubled ? required : doubled, max));
  }
  return { levelCount: next, bestPriceInTicks: minBig(best, priceInTicks) };
}

/** A cbook price in ticks for an order price in quote atoms. */
export function perpCbookPriceInTicks(side: PerpOrderSide, price: bigint, tickSize: bigint): bigint {
  if (tickSize <= 0n) throw new Error('tickSize must be positive');
  const ticks = price / tickSize;
  return side === 'buy' ? PERP_CBOOK_MAX_PRICE_IN_TICKS - ticks : ticks;
}

/** Order types that can leave a resting order (IOC and FOK never rest). */
export function perpOrderTypeCanRest(orderType: PerpOrderType): boolean {
  return orderType === 'gtc' || orderType === 'alo' || orderType === 'mtl';
}

export interface PerpOrderStateUnitsArgs {
  /** The market's tick size in quote atoms. */
  tickSize: bigint;
  /** The market's price cap: a cbook doubles at most to its span (priceCap
      / tickSize + 1 levels).  Without it the doubling is not capped, which
      never requests fewer units. */
  priceCap?: bigint;
  /** Current cbooks; null when a side could not be read, which then adds
      no units and marks the estimate incomplete. */
  bidsCbook: PerpCbookHeader | null;
  asksCbook: PerpCbookHeader | null;
  /** The order arena's active entries. Needed to model `cancels`: a cancel
      that empties the best level moves the best price, which changes how
      far a later order is from it. Without them cancels are ignored. */
  restingOrders?: readonly PerpOrderEntry[];
  /** Cancels that run before the orders, as in one order transaction. */
  cancels?: readonly { orderEntryIndex: number }[];
  /** Orders in transaction order: side, type (default gtc) and price in quote atoms. */
  orders: readonly { side: PerpOrderSide; orderType?: PerpOrderType; price: bigint }[];
  /** The order arena's fill (perpArenaFill): every order that can rest
      takes an entry, a cancel gives one back, and a full arena grows.
      Without it arena growth is not counted. */
  orderArena?: PerpArenaFill;
}

export interface PerpOrderStateUnitsEstimate {
  /** State units to request. */
  stateUnits: number;
  /** The order arena's capacity before and after (absent without orderArena). */
  orderArena?: { capacityBefore: number; capacityAfter: number };
  /** Level counts before and after, per side (null when unread). */
  bids: { levelsBefore: number; levelsAfter: number } | null;
  asks: { levelsBefore: number; levelsAfter: number } | null;
  /** False when a side the orders rest on could not be read. */
  complete: boolean;
}

/** State units an order transaction needs to grow the cbooks: the
    footprint growth of each side after the cancels and then every order
    rest in transaction order. Throws when an order is further from the
    book than a cbook can hold (the program fails it with OVER_MAX_PRICE). */
export function estimatePerpOrderStateUnits(args: PerpOrderStateUnitsArgs): PerpOrderStateUnitsEstimate {
  const cancelled = new Set((args.cancels ?? []).map((cancel) => cancel.orderEntryIndex));
  const restingOrders = args.restingOrders;
  let complete = true;
  const side = (orderSide: PerpOrderSide, cbook: PerpCbookHeader | null) => {
    const orders = args.orders.filter((order) => order.side === orderSide && perpOrderTypeCanRest(order.orderType ?? 'gtc'));
    if (!cbook) {
      if (orders.length) complete = false;
      return null;
    }
    const levelAccountIndex = orderSide === 'buy' ? 0 : 1;
    const start: PerpCbookSideState = restingOrders && cancelled.size
      ? perpCbookAfterCancels(cbook, restingOrders.filter((order) => order.levelAccountIndex === levelAccountIndex), cancelled)
      : { levelCount: cbook.levelCount, bestPriceInTicks: cbook.bestPriceInTicks };
    let state = start;
    const span = args.priceCap === undefined ? undefined : args.priceCap / args.tickSize + 1n;
    for (const order of orders) state = perpCbookAfterPost(state, perpCbookPriceInTicks(orderSide, order.price, args.tickSize), span);
    return { levelsBefore: start.levelCount, levelsAfter: state.levelCount };
  };
  const bids = side('buy', args.bidsCbook);
  const asks = side('sell', args.asksCbook);
  const growth = (levels: { levelsBefore: number; levelsAfter: number } | null) =>
    levels
      ? perpAccountStateUnits(perpCbookAccountSize(levels.levelsAfter)) - perpAccountStateUnits(perpCbookAccountSize(levels.levelsBefore))
      : 0;
  let arenaUnits = 0;
  let orderArena: PerpOrderStateUnitsEstimate['orderArena'];
  if (args.orderArena) {
    /* Matching is not modelled: every order that can rest takes an entry
       (fills only free entries, never take more). */
    const resting = args.orders.filter((order) => perpOrderTypeCanRest(order.orderType ?? 'gtc')).length;
    const fill = { ...args.orderArena, freeEntries: args.orderArena.freeEntries + cancelled.size };
    const grown = perpArenaGrowth('order', fill, resting);
    arenaUnits = grown.stateUnits;
    orderArena = { capacityBefore: fill.capacity, capacityAfter: grown.capacityAfter };
  }
  return { stateUnits: growth(bids) + growth(asks) + arenaUnits, bids, asks, complete, ...(orderArena ? { orderArena } : {}) };
}

/* Arenas (arena_tmpl.h, utils/seat_entry.h, utils/order_entry.h).  An arena
   account holds a prefix (the market header for seats, the discriminator
   padded to 8 for orders), the arena header (one entry long) and its
   entries.  Its capacity is what the program interprets from the account
   size, floor((size - prefix - entry) / entry); entries 1..capacity - 1 are
   usable.  A full arena (empty free list: header nextEntryIndex 0) grows
   when an entry is needed, to min(2 * capacity, PERP_MAX_ARENA_CAPACITY),
   paid by that transaction (perp_arena_grow); at the maximum it fails with
   ARENA_FULL. */

export type PerpArenaKind = 'seat' | 'order';

const PERP_ARENA_LAYOUT: Readonly<Record<PerpArenaKind, { meta: number; entry: number }>> = {
  seat: { meta: PERP_SEAT_ARENA_ENTRIES_OFFSET, entry: PERP_SEAT_ENTRY_SIZE },
  order: { meta: PERP_ORDER_ARENA_ENTRIES_OFFSET, entry: PERP_ORDER_ENTRY_SIZE },
};

/** An arena's capacity and how many entries it can hand out before it grows. */
export interface PerpArenaFill {
  capacity: number;
  /** Free entries: exact from a whole arena (perpArenaFillFromArena), a
      lower bound from the header alone (0 when full, else 1). */
  freeEntries: number;
}

/** The account size of an arena of `capacity` entries (*_interpret_arena_account_size_unchecked). */
export function perpArenaAccountSize(kind: PerpArenaKind, capacity: number): number {
  const { meta, entry } = PERP_ARENA_LAYOUT[kind];
  return meta + capacity * entry;
}

/** The capacity the program interprets from an arena account's size. */
export function perpArenaCapacity(kind: PerpArenaKind, dataSize: number): number {
  const { meta, entry } = PERP_ARENA_LAYOUT[kind];
  return dataSize <= meta ? 0 : Math.floor((dataSize - meta) / entry);
}

/** The capacity a full arena grows to (perp_arena_grow), or null at the maximum. */
export function perpArenaNextCapacity(capacity: number): number | null {
  if (capacity >= PERP_MAX_ARENA_CAPACITY) return null;
  return capacity > PERP_MAX_ARENA_CAPACITY / 2 ? PERP_MAX_ARENA_CAPACITY : capacity * 2;
}

/** The fill from the arena's size and header alone (a short read): full
    when the free list is empty, else at least one free entry. */
export function perpArenaFillFromHeader(kind: PerpArenaKind, dataSize: number, header: Pick<PerpArenaHeader, 'nextEntryIndex'>): PerpArenaFill {
  return { capacity: perpArenaCapacity(kind, dataSize), freeEntries: header.nextEntryIndex === 0 ? 0 : 1 };
}

/** Bytes from the start of an arena account through its arena header: a
    read of this many bytes (dataSlice offset 0) is what parsePerpArenaFill
    needs (for a seat arena, the market header too). */
export function perpArenaHeadSize(kind: PerpArenaKind): number {
  return PERP_ARENA_LAYOUT[kind].meta;
}

/** The fill of an arena from its first perpArenaHeadSize(kind) bytes (or
    the whole account) and the account's data size (an Account carries it;
    give dataSize for raw bytes of the whole account). */
export function parsePerpArenaFill(kind: PerpArenaKind, accountOrData: Account | Uint8Array, dataSize?: number): PerpArenaFill {
  const data = accountData(accountOrData, `perp ${kind} arena`);
  const meta = PERP_ARENA_LAYOUT[kind].meta;
  if (data.length < meta) throw new Error(`perp ${kind} arena head must be at least ${meta} bytes`);
  const expected = kind === 'seat' ? PERP_ACCOUNT_TYPE_MARKET : PERP_ACCOUNT_TYPE_ORDER_ARENA;
  if (data[0] !== expected) throw new Error(`not a perp ${kind} arena (account type ${data[0]})`);
  const size = dataSize ?? (accountOrData instanceof Uint8Array ? data.length : accountOrData.meta?.dataSize ?? data.length);
  /* The header ends the head: next_entry_idx u32, then free_magic u64. */
  const nextEntryIndex = new DataView(data.buffer, data.byteOffset, data.byteLength).getUint32(meta - 12, true);
  return perpArenaFillFromHeader(kind, size, { nextEntryIndex });
}

/** The exact fill of a whole arena: its usable entries less the active ones. */
export function perpArenaFillFromArena(arena: { slots: PerpArenaSlots<unknown>; header: Pick<PerpArenaHeader, 'nextEntryIndex'> }): PerpArenaFill {
  const capacity = arena.slots.length;
  if (arena.header.nextEntryIndex === 0) return { capacity, freeEntries: 0 };
  let active = 0;
  arena.slots.forEach(() => active++);
  return { capacity, freeEntries: Math.max(capacity - 1 - active, 1) };
}

/** The state units to request for `entries` new entries in an arena of
    this fill: each one taken from an empty free list grows it first, up to
    PERP_MAX_ARENA_CAPACITY.  A worst-case estimate, never a verdict: a
    header-only fill undercounts the free entries and an order that fills
    in full takes none, so at the maximum it requests nothing more and
    leaves the decision (ARENA_FULL or not) to the program. */
export function perpArenaGrowth(kind: PerpArenaKind, fill: PerpArenaFill, entries: number): { stateUnits: number; capacityAfter: number } {
  let capacity = fill.capacity;
  let free = fill.freeEntries;
  for (let i = 0; i < entries; i++) {
    if (free <= 0) {
      const next = perpArenaNextCapacity(capacity);
      if (next === null) break;
      free += next - capacity;
      capacity = next;
    }
    free--;
  }
  return {
    stateUnits: perpAccountStateUnits(perpArenaAccountSize(kind, capacity)) - perpAccountStateUnits(perpArenaAccountSize(kind, fill.capacity)),
    capacityAfter: capacity,
  };
}

/** The side's best after `cancelled` entries leave it: when the best level
    empties, the best moves to the next populated level behind it, or the
    side becomes empty (cbook_remove). Levels are populated by the active
    entries of that side. */
function perpCbookAfterCancels(cbook: PerpCbookHeader, sideOrders: readonly PerpOrderEntry[], cancelled: ReadonlySet<number>): PerpCbookSideState {
  const levelCount = cbook.levelCount;
  const empty = { levelCount, bestPriceInTicks: PERP_CBOOK_EMPTY_PRICE_IN_TICKS };
  if (cbook.bestPriceInTicks === PERP_CBOOK_EMPTY_PRICE_IN_TICKS || levelCount === 0) return { ...empty };
  const populatedBefore = new Set<number>();
  const populated = new Set<number>();
  for (const order of sideOrders) {
    populatedBefore.add(order.levelIndex);
    if (!cancelled.has(order.orderEntryIndex)) populated.add(order.levelIndex);
  }
  const best = cbook.bestLevelIndex;
  if (!populatedBefore.has(best) || populated.has(best)) {
    return { levelCount, bestPriceInTicks: cbook.bestPriceInTicks };
  }
  for (let step = 1; step < levelCount; step++) {
    if (populated.has((best + step) % levelCount)) {
      return { levelCount, bestPriceInTicks: cbook.bestPriceInTicks + BigInt(step) };
    }
  }
  return empty;
}

/* Internals *****************************************************************/

function createTokenTransferInstruction(
  variant: 'token_deposit' | 'token_withdraw',
  args: PerpTokenTransferArgs,
): InstructionData {
  return async (context) => {
    assertU64(args.amount, 'amount');
    const payload = new TokenTransferInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_token_program_idx(accountIndex(context, args.tokenProgramAccountBytes))
      .set_reserved0([0, 0, 0, 0])
      .set_amount(args.amount)
      .set_from_account_idx(accountIndex(context, args.fromAccountBytes))
      .set_to_account_idx(accountIndex(context, args.toAccountBytes))
      .set_reserved1([0, 0, 0, 0])
      .build();
    return buildPerpInstruction(variant, payload);
  };
}

function createMarginLinkInstruction(variant: 'margin_link' | 'margin_unlink', args: PerpMarginLinkArgs): InstructionData {
  return async () => {
    const payload = new MarginLinkInstructionBuilder()
      .set_margin_record_idx(assertU8(args.marginRecordIndex, 'marginRecordIndex'))
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0([0, 0, 0, 0, 0])
      .build();
    return buildPerpInstruction(variant, payload);
  };
}

function buildPerpInstruction(variant: PerpInstructionVariant, payload: Uint8Array): Uint8Array {
  const builder = new PerpInstructionBuilder();
  builder.payload().select(variant).writePayload(payload).finish();
  return builder.build();
}

function liquidationSideFromValue(value: number): 'long' | 'short' {
  if (value === 0) return 'long';
  if (value === 1) return 'short';
  throw new Error(`unknown perp liquidation side ${value}`);
}

/** Every parser goes through here, so a header whose margin fields decode
    as nonsense fails to parse instead of yielding a market nothing can
    margin against. */
function marketFromView(view: MarketAccountPayload): PerpMarket {
  const feeFlags = view.get_fee_flags();
  const pendingAuthority = pubkeyViewToAddress(view.get_pending_authority());
  const pendingAuthorityProposer = pubkeyViewToAddress(view.get_pending_authority_proposer());
  const pendingMaker = (feeFlags & PERP_MARKET_FEE_FLAG_PENDING_MAKER) !== 0;
  return assertPerpMarketHeader({
    statusFlags: view.get_status_flags(),
    exchangeStatusFlags: view.get_exchange_status_flags(),
    lotSize: view.get_lot_size(),
    tickSize: view.get_tick_size(),
    nextOrderId: view.get_next_order_id(),
    priceCap: view.get_price_cap(),
    maxPositionLots: view.get_max_position_lots(),
    openInterestLots: view.get_open_interest_lots(),
    badDebt: view.get_bad_debt(),
    orderArena: pubkeyViewToAddress(view.get_order_entry_pubkey()),
    bidsCbook: pubkeyViewToAddress(view.get_bids_cbook_pubkey()),
    asksCbook: pubkeyViewToAddress(view.get_asks_cbook_pubkey()),
    quoteVault: pubkeyViewToAddress(view.get_quote_vault_pubkey()),
    marketAuthority: pubkeyViewToAddress(view.get_market_authority_pubkey()),
    oracleFeed: pubkeyViewToAddress(view.get_oracle_feed_pubkey()),
    markNum: view.get_mark_num(),
    markDen: view.get_mark_den(),
    initialMarginBps: view.get_initial_margin_bps(),
    maintenanceMarginBps: view.get_maintenance_margin_bps(),
    liquidationFeeBps: view.get_liquidation_fee_bps(),
    oracleExponent: view.get_oracle_exponent(),
    maxMarkAgeNs: view.get_max_mark_age_ns(),
    funding: {
      index: joinI128(view.get_funding_index_lo(), view.get_funding_index_hi()),
      balance: view.get_funding_balance(),
      lastRoundNs: view.get_funding_last_round_ns(),
      lastSampleNs: view.get_funding_last_sample_ns(),
      premiumSum: view.get_funding_premium_sum(),
      sampleCount: view.get_funding_sample_cnt(),
      rate: view.get_funding_rate(),
      interestRate: view.get_funding_interest_rate(),
      clampSmall: view.get_funding_clamp_small(),
      clampBig: view.get_funding_clamp_big(),
      premiumMultiplier: view.get_funding_premium_multiplier(),
      impactNotional: view.get_funding_impact_notional(),
    },
    crossUpnlHaircutBps: view.get_cross_upnl_haircut_bps(),
    risk: {
      socializeCapBps: view.get_socialize_cap_bps(),
      ifEpochBudgetBps: view.get_if_epoch_budget_bps(),
      bankruptLiqRewardBps: view.get_bankrupt_liq_reward_bps(),
      feeBalance: view.get_fee_balance(),
      insuranceBalance: view.get_insurance_balance(),
      epochId: view.get_epoch_id(),
      epochIfDrawn: view.get_epoch_if_drawn(),
      epochSocTicks: view.get_epoch_soc_ticks(),
      badDebtBoth: view.get_bad_debt_both(),
      lossOffsetLong: joinI128(view.get_loss_offset_long_lo(), view.get_loss_offset_long_hi()),
      lossOffsetShort: joinI128(view.get_loss_offset_short_lo(), view.get_loss_offset_short_hi()),
      ifLiqCapBps: view.get_if_liq_cap_bps(),
    },
    fees: {
      takerFeePpm: view.get_taker_fee_ppm(),
      builderFeeCapPpm: view.get_builder_fee_cap_ppm(),
      feeInsuranceSharePpm: view.get_fee_insurance_share_ppm(),
      liqInsuranceSharePpm: view.get_liq_insurance_share_ppm(),
      pendingTakerFeePpm: view.get_pending_taker_fee_ppm(),
      pendingBuilderFeeCapPpm: view.get_pending_builder_fee_cap_ppm(),
      pendingActivationNs: view.get_pending_activation_ns(),
      makerFeePpm: view.get_maker_fee_ppm(),
      pendingMaker,
      pendingMakerFeePpm: pendingMaker ? view.get_pending_maker_fee_ppm() : 0,
      platformBound: (feeFlags & PERP_MARKET_FEE_FLAG_BOUND) !== 0,
      platformFeeBalance: view.get_platform_fee_balance(),
    },
    markSource: view.get_mark_source(),
    mmRampFromBps: view.get_mm_ramp_from_bps(),
    mmRampStartNs: view.get_mm_ramp_start_ns(),
    mmRampEndNs: view.get_mm_ramp_end_ns(),
    configFlags: view.get_config_flags(),
    maxOpenInterestLots: view.get_max_open_interest_lots(),
    positionBoundLots: view.get_position_bound_lots(),
    fundingRoundNs: view.get_funding_round_ns(),
    fundingSampleNs: view.get_funding_sample_ns(),
    oracleCooldownUntilNs: view.get_oracle_cooldown_until_ns(),
    pendingAuthority: pendingAuthority === PERP_ZERO_ADDRESS ? null : pendingAuthority,
    pendingAuthorityProposer: pendingAuthority === PERP_ZERO_ADDRESS || pendingAuthorityProposer === PERP_ZERO_ADDRESS ? null : pendingAuthorityProposer,
    seatBond: view.get_seat_bond(),
    maxOrdersPerSeat: view.get_max_orders_per_seat(),
    fundingForfeit: view.get_funding_forfeit(),
    seatBondBalance: view.get_seat_bond_balance(),
  });
}

/** Why market_authority_propose by this signer would be refused
    (CONFIG_UNAUTHORIZED), or null: a recovery nomination pending from the
    current venue admin is replaced or cleared only by that admin. */
export function perpAuthorityProposeProblem(
  market: Pick<PerpMarket, 'pendingAuthority' | 'pendingAuthorityProposer'>,
  venueAdmin: string,
  signer: { marketAuthority: boolean; venueAdmin: boolean },
): string | null {
  if (!signer.marketAuthority && !signer.venueAdmin) return 'the signer is neither the market authority nor the venue admin (CONFIG_UNAUTHORIZED)';
  if (!signer.venueAdmin && market.pendingAuthority && market.pendingAuthorityProposer === venueAdmin) {
    return `the venue admin's nomination of ${market.pendingAuthority} is pending: only the venue admin replaces or cancels it (CONFIG_UNAUTHORIZED)`;
  }
  return null;
}

/** The set bits of a fill bitmap (bit i of word i / 64 = fill i), ascending. */
function fillIndexes(words: readonly bigint[]): number[] {
  const out: number[] = [];
  words.forEach((word, w) => {
    if (word === 0n) return;
    for (let bit = 0; bit < 64; bit++) if ((word >> BigInt(bit)) & 1n) out.push(w * 64 + bit);
  });
  return out;
}

/** A signed 128-bit value stored as two little-endian u64 words. */
function joinI128(lo: bigint, hi: bigint): bigint {
  return BigInt.asIntN(128, (hi << 64n) | lo);
}

/** 1 <= maintenance < initial <= 10000, liquidationFeeBps <= 10000, markNum
    and markDen > 0: a decoded header is a margined market (every parser
    checks this). */
export function assertPerpMarketHeader(market: PerpMarket): PerpMarket {
  const { initialMarginBps: initial, maintenanceMarginBps: maintenance, liquidationFeeBps: fee, markNum, markDen } = market;
  const problem = !(initial >= 1 && initial <= PERP_BPS_DENOMINATOR)
    ? `initialMarginBps ${initial} is not in 1..${PERP_BPS_DENOMINATOR}`
    : !(maintenance >= 1 && maintenance < initial)
      ? `maintenanceMarginBps ${maintenance} is not in 1..${initial - 1}`
      : fee > PERP_BPS_DENOMINATOR
        ? `liquidationFeeBps ${fee} is above ${PERP_BPS_DENOMINATOR}`
        : markDen <= 0n
          ? `markDen ${markDen} is not positive`
          : markNum <= 0n
            ? `markNum ${markNum} is not positive`
            : null;
  if (problem) throw new Error(`perp market header is not a margined market: ${problem}`);
  return market;
}

function arenaHeaderFromView(view: SeatArenaHeader | OrderArenaHeader): PerpArenaHeader {
  return { nextEntryIndex: view.get_next_entry_idx(), freeMagic: view.get_free_magic() };
}

function seatEntryFromView(view: SeatEntryView, seatIndex: number): PerpSeatEntry {
  const cross = perpSeatIsCross(view.get_flags());
  return {
    seatIndex,
    seatAuthority: pubkeyViewToAddress(view.get_seat_authority_pubkey()),
    quantityQuote: cross ? BigInt.asIntN(64, view.get_quantity_quote()) : view.get_quantity_quote(),
    cross,
    longLots: view.get_long_lots(),
    shortLots: view.get_short_lots(),
    openBidLots: view.get_open_bid_lots(),
    openAskLots: view.get_open_ask_lots(),
    headOrderEntryIndex: view.get_head_order_entry_idx(),
    entryNotional: view.get_entry_notional(),
    openBidNotional: view.get_open_bid_notional(),
    openAskNotional: view.get_open_ask_notional(),
    fundingSnapshot: joinI128(view.get_funding_snapshot_lo(), view.get_funding_snapshot_hi()),
    fundingCarry: view.get_funding_carry(),
    ...perpSeatFeeFields(view.get_flags()),
    openOrders: perpSeatOpenOrders(view.get_flags()),
    ...(perpSeatIsBonded(view.get_flags()) ? { bonded: true } : {}),
  };
}

/** A seat's fee seat mark and builder approval, set only when
    present, from its flags word. */
export function perpSeatFeeFields(flags: bigint): Pick<PerpSeatEntry, 'feeReceiver' | 'builderApproval'> {
  const builderApproval = perpSeatBuilderApproval(flags);
  return {
    ...(perpSeatIsFeeReceiver(flags) ? { feeReceiver: true } : {}),
    ...(builderApproval ? { builderApproval } : {}),
  };
}

function orderEntryFromView(view: OrderEntryView, orderEntryIndex: number): PerpOrderEntry {
  const seatPtrs = view.get_seat_ptrs();
  const levelPtrs = view.get_level_ptrs();
  return {
    orderEntryIndex,
    seatNextOrderEntryIndex: bitField(seatPtrs, 0n, 20n),
    seatPreviousOrderEntryIndex: bitField(seatPtrs, 20n, 40n),
    seatIndex: bitField(seatPtrs, 40n, 60n),
    levelNextOrderEntryIndex: bitField(levelPtrs, 0n, 20n),
    levelPreviousOrderEntryIndex: bitField(levelPtrs, 20n, 40n),
    levelIndex: bitField(levelPtrs, 40n, 60n),
    levelAccountIndex: bitField(levelPtrs, 60n, 64n),
    quantityInLots: view.get_qty_in_lots(),
    orderId: view.get_order_id(),
    clientId: bytesFromView(view.get_client_id()),
    expirationTime: view.get_expiry(),
    ...(view.get_builder_seat_idx() ? { builder: { builderSeatIndex: view.get_builder_seat_idx(), feePpm: view.get_builder_fee_ppm() } } : {}),
  };
}

function bookOrder(order: PerpOrderEntry, side: PerpOrderSide, cbook: PerpCbook): PerpOrderBookOrder {
  return {
    side,
    priceInTicks: priceForCbookLevel(order.levelIndex, side, cbook),
    quantityInLots: order.quantityInLots,
    orderId: order.orderId,
    orderEntryIndex: order.orderEntryIndex,
    seatIndex: order.seatIndex,
    clientId: order.clientId,
    expirationTime: order.expirationTime,
  };
}

function priceForCbookLevel(levelIndex: number, side: PerpOrderSide, cbook: PerpCbook): bigint {
  const levelCount = cbook.levels.length;
  if (levelCount === 0 || cbook.bestPriceInTicks === PERP_CBOOK_EMPTY_PRICE_IN_TICKS) {
    throw new Error(`cannot derive perp ${side} price from an empty cbook`);
  }
  if (!Number.isInteger(levelIndex) || levelIndex < 0 || levelIndex >= levelCount) {
    throw new Error(`perp ${side} level index ${levelIndex} is outside cbook level count ${levelCount}`);
  }
  const distance = levelIndex >= cbook.bestLevelIndex
    ? levelIndex - cbook.bestLevelIndex
    : levelCount - cbook.bestLevelIndex + levelIndex;
  const cbookPriceInTicks = cbook.bestPriceInTicks + BigInt(distance);
  return side === 'buy' ? PERP_CBOOK_MAX_PRICE_IN_TICKS - cbookPriceInTicks : cbookPriceInTicks;
}

function u64le(value: bigint): Uint8Array {
  assertU64(value, 'value');
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setBigUint64(0, value, true);
  return bytes;
}

function u16le(value: number): Uint8Array {
  assertU16(value, 'value');
  const bytes = new Uint8Array(2);
  new DataView(bytes.buffer).setUint16(0, value, true);
  return bytes;
}

function ceilDiv(numerator: bigint, denominator: bigint): bigint {
  if (denominator <= 0n) throw new Error('division by a non-positive denominator');
  if (numerator <= 0n) return -((-numerator) / denominator);
  return (numerator + denominator - 1n) / denominator;
}

function maxBig(a: bigint, b: bigint): bigint {
  return a > b ? a : b;
}

function assertBps(value: number, label: string): number {
  if (!Number.isInteger(value) || value < 0 || value > Number(PERP_BPS_DENOMINATOR)) {
    throw new Error(`${label} must be an integer between 0 and ${PERP_BPS_DENOMINATOR}`);
  }
  return value;
}

function assertFeePpm(value: number, label: string): number {
  if (!Number.isInteger(value) || value < 0 || value > PERP_FEE_MAX_PPM) {
    throw new Error(`${label} must be an integer between 0 and ${PERP_FEE_MAX_PPM}`);
  }
  return value;
}

/** A record's builder terms, refused as market_record refuses them: a
    builder needs a seat in the record (its authority signs the terms), a
    rate needs a builder, and the rate is at most PERP_FEE_MAX_PPM.  The
    builder's seat index is a u16 in the record. */
function recordBuilderTerms(args: Pick<PerpMarketRecordArgs, 'seatIndex' | 'seatAuthorityAccountBytes' | 'builderSeatIndex' | 'builderFeePpm'>): { builderSeatIndex: number; builderFeePpm: number } {
  const builderSeatIndex = args.builderSeatIndex ?? 0;
  const builderFeePpm = assertFeePpm(args.builderFeePpm ?? 0, 'builderFeePpm');
  if (builderSeatIndex === 0) {
    if (builderFeePpm !== 0) throw new Error('builderFeePpm needs a builderSeatIndex');
    return { builderSeatIndex, builderFeePpm };
  }
  assertPerpSeatIndex(builderSeatIndex, 'builderSeatIndex');
  if (builderSeatIndex > 0xffff) throw new Error('builderSeatIndex must fit the record (at most 65535)');
  if (args.seatIndex === undefined || !args.seatAuthorityAccountBytes) {
    throw new Error('a builder code needs the seat it charges (seatIndex and seatAuthorityAccountBytes)');
  }
  return { builderSeatIndex, builderFeePpm };
}

/** Why a price cap / tick pair is refused (market_book_span_valid), or undefined. */
export function perpBookSpanProblem(priceCap: bigint, tickSize: bigint): string | undefined {
  if (tickSize <= 0n || priceCap <= 0n) return 'priceCap and tickSize must be nonzero';
  if (priceCap % tickSize !== 0n) return 'priceCap must be a multiple of tickSize';
  if (priceCap / tickSize > PERP_MAX_BOOK_LEVELS) {
    return `priceCap / tickSize must be at most ${PERP_MAX_BOOK_LEVELS} levels (got ${priceCap / tickSize}): coarsen the tick or lower the cap`;
  }
  return undefined;
}

function assertBookSpan(priceCap: bigint, tickSize: bigint): void {
  const problem = perpBookSpanProblem(priceCap, tickSize);
  if (problem) throw new Error(problem);
}

/** A per-seat resting order cap: 1..PERP_MAX_ORDERS_PER_SEAT (0 too when zeroDefault: market_create's default). */
function assertOrdersPerSeat(value: number, zeroDefault: boolean): number {
  if (!Number.isInteger(value) || value < (zeroDefault ? 0 : 1) || value > PERP_MAX_ORDERS_PER_SEAT) {
    throw new Error(`maxOrdersPerSeat must be ${zeroDefault ? 0 : 1}..${PERP_MAX_ORDERS_PER_SEAT}`);
  }
  return value;
}

/** 1 <= maintenance < initial <= 10000, liquidation fee < maintenance (market create validation). */
function assertMarginParams(params: PerpMarginParams): void {
  assertBps(params.initialMarginBps, 'initialMarginBps');
  assertBps(params.maintenanceMarginBps, 'maintenanceMarginBps');
  assertBps(params.liquidationFeeBps, 'liquidationFeeBps');
  if (params.maintenanceMarginBps < 1 || params.maintenanceMarginBps >= params.initialMarginBps) {
    throw new Error('maintenanceMarginBps must satisfy 1 <= maintenance < initialMarginBps');
  }
  if (params.liquidationFeeBps >= params.maintenanceMarginBps) throw new Error('liquidationFeeBps must be below maintenanceMarginBps');
}

function assertOracleParams(params: PerpOracleParams): void {
  assertU64(params.markNum, 'markNum');
  assertU64(params.markDen, 'markDen');
  if (params.markNum === 0n) throw new Error('markNum must be positive');
  if (params.markDen === 0n) throw new Error('markDen must be positive');
  assertU64(params.maxMarkAgeNs, 'maxMarkAgeNs');
  if (!Number.isInteger(params.oracleExponent) || params.oracleExponent < -0x80000000 || params.oracleExponent > 0x7fffffff) {
    throw new Error('oracleExponent must be a 32-bit integer');
  }
}

async function sha256(...parts: Uint8Array[]): Promise<Uint8Array> {
  const size = parts.reduce((total, part) => total + part.length, 0);
  const joined = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    joined.set(part, offset);
    offset += part.length;
  }
  const digest = await globalThis.crypto.subtle.digest('SHA-256', joined);
  return new Uint8Array(digest);
}

function floorDiv(numerator: bigint, denominator: bigint): bigint {
  const quotient = numerator / denominator;
  return numerator % denominator !== 0n && numerator < 0n !== denominator < 0n ? quotient - 1n : quotient;
}

function clampBig(value: bigint, low: bigint, high: bigint): bigint {
  return value < low ? low : value > high ? high : value;
}

function minBig(a: bigint, b: bigint): bigint {
  return a < b ? a : b;
}

/* Mark sources (tickets 33 and 37; math in ./mark.ts) ************************/

/** The mark account's address: the program-defined address of seed
    sha256( "perp_mark" || market ) under the perp program. */
export function derivePerpMarkAccountAddress(args: {
  marketAddress: string;
  perpProgramAddress?: string;
}): Promise<{ address: string; bytes: Uint8Array; seed: Uint8Array }> {
  return derivePerpSeededAddress(PERP_MARK_SEED_PREFIX, [Pubkey.from(args.marketAddress).toBytes()], args.perpProgramAddress);
}

/** The mark source of a market header. */
export function getMarkSource(market: Pick<PerpMarket, 'markSource'>): PerpMarkSourceName {
  return PERP_MARK_SOURCE_NAMES[market.markSource] ?? 'oracle';
}

/** Whether the market reads its mark from its mark account: its records
    then name the mark account (market.oracleFeed) where they name a feed. */
export function perpMarketUsesMarkAccount(market: Pick<PerpMarket, 'markSource'>): boolean {
  return market.markSource === PERP_MARK_SOURCE_EMA_BOOK || market.markSource === PERP_MARK_SOURCE_DATED;
}

/** Whether an account type is a mark account. */
export function perpIsMarkAccountType(accountType: number | null | undefined): boolean {
  return accountType === PERP_ACCOUNT_TYPE_MARK;
}

export function parsePerpMarkAccount(accountOrData: Account | Uint8Array): PerpMarkState {
  const data = accountData(accountOrData, 'perp mark account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_MARK, 'mark');
  if (data.length !== PERP_MARK_ACCOUNT_SIZE) throw new Error(`perp mark account must be ${PERP_MARK_ACCOUNT_SIZE} bytes`);
  const v = MarkAccountPayload.from_array(payload);
  if (!v) throw new Error('perp mark account data is malformed');
  return {
    markSource: v.get_mark_source(),
    phase: v.get_phase(),
    flags: v.get_flags(),
    moveCapBps: v.get_move_cap_bps(),
    basisCapBps: v.get_basis_cap_bps(),
    basisRateBps: v.get_basis_rate_bps(),
    market: pubkeyViewToAddress(v.get_market()),
    creator: pubkeyViewToAddress(v.get_creator()),
    origin: new Uint8Array(data.subarray(72, 104)),
    feed: pubkeyViewToAddress(v.get_feed()),
    emaWindowNs: v.get_ema_window_ns(),
    impactNotional: v.get_impact_notional(),
    bandMin: v.get_band_min(),
    bandMax: v.get_band_max(),
    mark: v.get_mark(),
    ema: v.get_ema(),
    emaFrac: BigInt(v.get_ema_frac()),
    stableRangeBps: v.get_stable_range_bps(),
    basis: v.get_basis(),
    basisFrac: BigInt(v.get_basis_frac()),
    lastUpdateNs: v.get_last_update_ns(),
    lastSampleNs: v.get_last_sample_ns(),
    index: v.get_index(),
    minNoticeNs: v.get_min_notice_ns(),
    blendWindowNs: v.get_blend_window_ns(),
    stableNs: v.get_stable_ns(),
    guardNs: v.get_guard_ns(),
    conversionAtNs: v.get_conversion_at_ns(),
    feedLiveSinceNs: v.get_feed_live_since_ns(),
    feedSeenNs: v.get_feed_seen_ns(),
    feedLo: v.get_feed_lo(),
    feedHi: v.get_feed_hi(),
    blendStartNs: v.get_blend_start_ns(),
    targetMarkNum: v.get_target_mark_num(),
    targetMarkDen: v.get_target_mark_den(),
    targetExponent: v.get_target_exponent(),
    settleAtNs: v.get_settle_at_ns(),
    settleWindowNs: v.get_settle_window_ns(),
    reduceOnlyNs: v.get_reduce_only_ns(),
    twapSum: (v.get_twap_sum_hi() << 64n) | v.get_twap_sum_lo(),
    twapDtNs: v.get_twap_dt_ns(),
    twapLastNs: v.get_twap_last_ns(),
    twapLastPx: v.get_twap_last_px(),
    settlePrice: v.get_settle_price(),
    settledSeats: v.get_settled_seats(),
    settleShortLots: v.get_settle_short_lots(),
    settleCursor: v.get_settle_cursor(),
    settleProfit: v.get_settle_profit(),
    settleHaircut: v.get_settle_haircut(),
  };
}

/** State units of mark_init (it creates the 448 byte mark account; the
    LiteVM test test_mark.c requests exactly this). */
export const PERP_MARK_INIT_STATE_UNITS = 1;

/** Terms of mark_init (./mark.ts perpMarkTermsProblem checks them). */
export interface PerpMarkTerms {
  markSource: number;
  flags?: number;
  moveCapBps: number;
  basisCapBps?: number;
  /** dated: the largest basis change per minute in bps of the index,
      1..PERP_MARK_LIMITS.basisRateMaxBps; 0 or absent takes the default. */
  basisRateBps?: number;
  maxMarkAgeNs: bigint;
  emaWindowNs?: bigint;
  impactNotional?: bigint;
  bandMin?: bigint;
  bandMax?: bigint;
  /** ema_book: the starting EMA (and mark). */
  initialMark?: bigint;
  minNoticeNs?: bigint;
  blendWindowNs?: bigint;
  stableNs?: bigint;
  guardNs?: bigint;
  stableRangeBps?: number;
  /** dated: expiry; ema_book: the no-IPO date (0: none). */
  settleAtNs?: bigint;
  settleWindowNs?: bigint;
  reduceOnlyNs?: bigint;
  /** 32-byte origin tag carried by every MARK event (Launchpad). */
  origin?: Uint8Array;
}

export interface PerpMarkInitArgs extends PerpMarkTerms {
  marketRecordIndex: number;
  markAccountBytes: Uint8Array;
  /** State proof creating the mark account. */
  stateProof: Uint8Array;
}

/** Market authority (managed record): gives a fresh market (no order ever,
    no open interest) its mark source and terms and creates its mark
    account.  Send it in the market_create transaction.  A dated market's
    record names its index feed (fresh). */
export function createPerpMarkInitInstruction(args: PerpMarkInitArgs): InstructionData {
  const origin = args.origin ?? new Uint8Array(32);
  if (origin.length !== 32) throw new Error('origin must be 32 bytes');
  return async (context) => {
    const builder = new MarkInitInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_mark_source(assertU8(args.markSource, 'markSource'))
      .set_flags(assertU8(args.flags ?? 0, 'flags'))
      .set_mark_account_idx(accountIndex(context, args.markAccountBytes))
      .set_move_cap_bps(args.moveCapBps)
      .set_basis_cap_bps(args.basisCapBps ?? 0)
      .set_basis_rate_bps(args.basisRateBps ?? 0)
      .set_max_mark_age_ns(args.maxMarkAgeNs)
      .set_ema_window_ns(args.emaWindowNs ?? 0n)
      .set_impact_notional(args.impactNotional ?? 0n)
      .set_band_min(args.bandMin ?? 0n)
      .set_band_max(args.bandMax ?? 0n)
      .set_initial_mark(args.initialMark ?? 0n)
      .set_min_notice_ns(args.minNoticeNs ?? 0n)
      .set_blend_window_ns(args.blendWindowNs ?? 0n)
      .set_stable_ns(args.stableNs ?? 0n)
      .set_guard_ns(args.guardNs ?? 0n)
      .set_settle_at_ns(args.settleAtNs ?? 0n)
      .set_settle_window_ns(args.settleWindowNs ?? 0n)
      .set_reduce_only_ns(args.reduceOnlyNs ?? 0n)
      .set_stable_range_bps(args.stableRangeBps ?? 0)
      .set_reserved1(0)
      .set_origin(origin);
    builder.proof().write(args.stateProof).finish();
    return buildPerpInstruction('mark_init', builder.build());
  };
}

/** Permissionless, alone in its transaction (records aside) and at the top
    level.  The record names the books and the mark account as its oracle
    feed; feedAccountBytes is the dated index feed, or the target feed while
    an ema_book market blends. */
export function createPerpMarkCrankInstruction(args: { marketRecordIndex: number; feedAccountBytes?: Uint8Array }): InstructionData {
  return async (context) => {
    const payload = new MarkCrankInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_feed_account_idx(optionalAccountIndex(context, args.feedAccountBytes))
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('mark_crank', payload);
  };
}

/** Market authority: announce (or push later) the graduation of an
    ema_book market to the target feed at conversionAtNs. */
export function createPerpGraduationAnnounceInstruction(args: {
  marketRecordIndex: number;
  targetFeedAccountBytes: Uint8Array;
  targetExponent: number;
  conversionAtNs: bigint;
  targetMarkNum: bigint;
  targetMarkDen: bigint;
}): InstructionData {
  assertU64(args.conversionAtNs, 'conversionAtNs');
  if (args.targetMarkNum <= 0n || args.targetMarkDen <= 0n) throw new Error('target mark scale must be positive');
  return async (context) => {
    const payload = new GraduationAnnounceInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_target_feed_account_idx(accountIndex(context, args.targetFeedAccountBytes))
      .set_target_exponent(args.targetExponent)
      .set_conversion_at_ns(args.conversionAtNs)
      .set_target_mark_num(args.targetMarkNum)
      .set_target_mark_den(args.targetMarkDen)
      .build();
    return buildPerpInstruction('graduation_announce', payload);
  };
}

/** Permissionless: observe the target feed, start the blend when due, and
    finalize the switch to oracle once the blend ran and converged. */
export function createPerpGraduationCrankInstruction(args: {
  marketRecordIndex: number;
  targetFeedAccountBytes: Uint8Array;
  /** The market's config account, when its graduation carries a bundle
      (market.configFlags & PERP_MARKET_CONFIG_FLAG_GRAD_BUNDLE): the final crank
      applies it.  Absent = 0 (none). */
  configAccountBytes?: Uint8Array;
}): InstructionData {
  return async (context) => {
    const payload = new GraduationCrankInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_target_feed_account_idx(accountIndex(context, args.targetFeedAccountBytes))
      .set_config_account_idx(args.configAccountBytes ? accountIndex(context, args.configAccountBytes) : 0)
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('graduation_crank', payload);
  };
}

/** Permissionless, idempotent: after expiry close targetSeatIndex at the
    settlement price (fee free) and cancel its orders.  The first calls
    after the price is fixed scan the arena (PERP_MARK_SETTLE_SCAN_SEATS
    seats each) before any seat closes, so a keeper repeats it until the
    seat is flat.  A winner pays its share of the shortfall insurance
    cannot cover (perpMarkSettleHaircut).  Refused while paused. */
export function createPerpSettleSeatInstruction(args: { marketRecordIndex: number; targetSeatIndex: number }): InstructionData {
  assertU32(args.targetSeatIndex, 'targetSeatIndex');
  return async () => {
    const payload = new SettleSeatInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_reserved0(0)
      .set_target_seat_idx(args.targetSeatIndex)
      .build();
    return buildPerpInstruction('settle_seat', payload);
  };
}

/** Market authority: tighten the terms (every field at least as strict). */
export function createPerpMarkTightenInstruction(args: {
  marketRecordIndex: number;
  moveCapBps: number;
  basisCapBps: number;
  /** dated: a lower basis rate (bps a minute); 0 or absent keeps it. */
  basisRateBps?: number;
  stableRangeBps: number;
  blendWindowNs: bigint;
  minNoticeNs: bigint;
  stableNs: bigint;
  reduceOnlyNs: bigint;
}): InstructionData {
  return async () => {
    const payload = new MarkTightenInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_move_cap_bps(args.moveCapBps)
      .set_basis_cap_bps(args.basisCapBps)
      .set_basis_rate_bps(args.basisRateBps ?? 0)
      .set_stable_range_bps(args.stableRangeBps)
      .set_reserved1(0)
      .set_blend_window_ns(args.blendWindowNs)
      .set_min_notice_ns(args.minNoticeNs)
      .set_stable_ns(args.stableNs)
      .set_reduce_only_ns(args.reduceOnlyNs)
      .build();
    return buildPerpInstruction('mark_tighten', payload);
  };
}

/** Seeds a market from a token account its owner authorizes (directly or
    through an invoking program): insuranceAmount to insurance, budgetAmount
    to the record's seat (needs a tradable record).  The record names the
    token program and the vault. */
export function createPerpMarketSeedInstruction(args: {
  marketRecordIndex: number;
  fromAccountBytes: Uint8Array;
  insuranceAmount: bigint;
  budgetAmount?: bigint;
  origin?: Uint8Array;
}): InstructionData {
  assertU64(args.insuranceAmount, 'insuranceAmount');
  const budget = args.budgetAmount ?? 0n;
  assertU64(budget, 'budgetAmount');
  if (args.insuranceAmount + budget === 0n) throw new Error('nothing to seed');
  const origin = args.origin ?? new Uint8Array(32);
  if (origin.length !== 32) throw new Error('origin must be 32 bytes');
  return async (context) => {
    const payload = new MarketSeedInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_from_account_idx(accountIndex(context, args.fromAccountBytes))
      .set_reserved0(0)
      .set_insurance_amount(args.insuranceAmount)
      .set_budget_amount(budget)
      .set_origin(origin)
      .build();
    return buildPerpInstruction('market_seed', payload);
  };
}

/* Market config (utils/config.h, process/config.c) ****************************

   Parsers, the bounds and timelock rules, a client-side preview of what the
   program checks (perpConfigStage, perpConfigProposePreview), a per-field
   diff with each field's class (perpConfigBundleDiff), and the builders. */

/** The loosest config bounds: zero in every field. */
export const PERP_CONFIG_BOUNDS_ZERO: Readonly<PerpConfigBounds> = Object.freeze({ timelockNs: 0n, oracleBandBps: 0, minImBps: 0 });

function configBoundsFromView(view: ConfigBounds): PerpConfigBounds {
  return { timelockNs: view.get_timelock_ns(), oracleBandBps: view.get_oracle_band_bps(), minImBps: view.get_min_im_bps() };
}

/** Why the program refuses bounds (config_bounds_valid), or null: a
    timelock of at most PERP_CONFIG_TIMELOCK_MAX_NS, a band and a minimum
    initial margin of at most 100%. */
export function perpConfigBoundsProblem(bounds: PerpConfigBounds): string | null {
  if (bounds.timelockNs < 0n || bounds.timelockNs > PERP_CONFIG_TIMELOCK_MAX_NS) return `timelockNs must be 0..${PERP_CONFIG_TIMELOCK_MAX_NS} (30 days)`;
  if (!Number.isInteger(bounds.oracleBandBps) || bounds.oracleBandBps < 0 || bounds.oracleBandBps > Number(PERP_BPS_DENOMINATOR)) return `oracleBandBps must be 0..${PERP_BPS_DENOMINATOR}`;
  if (!Number.isInteger(bounds.minImBps) || bounds.minImBps < 0 || bounds.minImBps > Number(PERP_BPS_DENOMINATOR)) return `minImBps must be 0..${PERP_BPS_DENOMINATOR}`;
  return null;
}

/** The 16-byte tn_perp_config_bounds_t. */
export function encodePerpConfigBounds(bounds: PerpConfigBounds): Uint8Array {
  const problem = perpConfigBoundsProblem(bounds);
  if (problem) throw new Error(problem);
  return new ConfigBoundsBuilder()
    .set_timelock_ns(bounds.timelockNs)
    .set_oracle_band_bps(bounds.oracleBandBps)
    .set_min_im_bps(bounds.minImBps)
    .set_reserved0(0)
    .build();
}

/** The oracle band as it applies (config_band_bps): 0 is the default. */
export function perpConfigBandBps(bandBps: number): number {
  return bandBps || PERP_CONFIG_ORACLE_BAND_DEFAULT_BPS;
}

/** Field by field the stricter of a and b (config_bounds_stricter): the
    longer timelock, the narrower band, the higher minimum margin. */
export function perpConfigBoundsStricter(a: PerpConfigBounds, b: PerpConfigBounds): PerpConfigBounds {
  return {
    timelockNs: b.timelockNs > a.timelockNs ? b.timelockNs : a.timelockNs,
    oracleBandBps: perpConfigBandBps(b.oracleBandBps) < perpConfigBandBps(a.oracleBandBps) ? b.oracleBandBps : a.oracleBandBps,
    minImBps: b.minImBps > a.minImBps ? b.minImBps : a.minImBps,
  };
}

/** Whether some field of next is looser than in cur (config_bounds_loosens). */
export function perpConfigBoundsLoosens(cur: PerpConfigBounds, next: PerpConfigBounds): boolean {
  return next.timelockNs < cur.timelockNs || perpConfigBandBps(next.oracleBandBps) > perpConfigBandBps(cur.oracleBandBps) || next.minImBps < cur.minImBps;
}

/** Why exchange_config_set would refuse `next` over the venue's current
    bounds, or null: the bounds must be valid and only tighten. */
export function perpExchangeConfigSetProblem(cur: PerpConfigBounds, next: PerpConfigBounds): string | null {
  const invalid = perpConfigBoundsProblem(next);
  if (invalid) return invalid;
  if (perpConfigBoundsLoosens(cur, next)) return 'venue bounds only tighten: a longer timelock, a narrower band, a higher minimum initial margin (CONFIG_BOUNDS_LOOSEN)';
  return null;
}

/** The platform's bounds in effect at nowNs (platform_bounds): the pending
    set once its activation time came. */
export function perpPlatformConfigBounds(
  config: Pick<PerpPlatformConfig, 'bounds' | 'pendingBounds' | 'boundsActivationNs'>,
  nowNs: bigint,
): PerpConfigBounds {
  const activation = config.boundsActivationNs ?? 0n;
  if (activation !== 0n && nowNs >= activation && config.pendingBounds) return config.pendingBounds;
  return config.bounds ?? PERP_CONFIG_BOUNDS_ZERO;
}

/** The platform config's bounds after platform_bounds_set(request) at
    nowNs: fields that tighten apply at once; when any field loosens, the
    request waits the platform's (fee params) live timelock as the pending
    set.  Null when the request is invalid. */
export function perpPlatformBoundsAfterSet(
  config: Pick<PerpPlatformConfig, 'bounds' | 'pendingBounds' | 'boundsActivationNs' | 'live'>,
  request: PerpConfigBounds,
  nowNs: bigint,
): { bounds: PerpConfigBounds; pendingBounds: PerpConfigBounds | null; boundsActivationNs: bigint } | null {
  if (perpConfigBoundsProblem(request)) return null;
  const live = perpPlatformConfigBounds(config, nowNs);
  const bounds = perpConfigBoundsStricter(live, request);
  if (perpConfigBoundsLoosens(live, request)) return { bounds, pendingBounds: { ...request }, boundsActivationNs: nowNs + config.live.timelockNs };
  return { bounds, pendingBounds: null, boundsActivationNs: 0n };
}

/** The bounds a config change of a market must meet (config_bounds_of): the
    venue's, made stricter by the platform's (as in effect at nowNs) for a
    market bound to the platform, whose transactions then name the platform
    config. */
export function perpEffectiveConfigBounds(
  venueBounds: PerpConfigBounds,
  platform: Pick<PerpPlatformConfig, 'bounds' | 'pendingBounds' | 'boundsActivationNs'> | null,
  bound: boolean,
  nowNs: bigint,
): PerpConfigBounds {
  if (!bound) return { ...venueBounds };
  if (!platform) throw new Error('the market is bound to the platform: its config bounds need the platform config (PLATFORM_CONFIG_MISSING)');
  return perpConfigBoundsStricter(venueBounds, perpPlatformConfigBounds(platform, nowNs));
}

/** The maintenance margin in effect at nowNs (market_mm_bps): during a ramp
    (an MM increase) it moves linearly from mmRampFromBps to the market's
    maintenanceMarginBps; outside one it is maintenanceMarginBps.  Every
    margin and liquidation check of the program reads this value: pass
    perpMarketAt(market, now) to the margin helpers. */
export function perpMarketMmBps(market: Pick<PerpMarket, 'maintenanceMarginBps' | 'mmRampFromBps' | 'mmRampStartNs' | 'mmRampEndNs'>, nowNs: bigint): number {
  if (nowNs >= market.mmRampEndNs) return market.maintenanceMarginBps;
  if (nowNs <= market.mmRampStartNs) return market.mmRampFromBps;
  const from = BigInt(market.mmRampFromBps);
  const to = BigInt(market.maintenanceMarginBps);
  /* The program's u64 arithmetic: from < to during a ramp. */
  return Number(from + ((to - from) * (nowNs - market.mmRampStartNs)) / (market.mmRampEndNs - market.mmRampStartNs));
}

/** The market as the program's margin and liquidation checks read it at
    nowNs: maintenanceMarginBps is the MM in effect (perpMarketMmBps).  The
    same object when no ramp is in progress. */
export function perpMarketAt<T extends Pick<PerpMarket, 'maintenanceMarginBps' | 'mmRampFromBps' | 'mmRampStartNs' | 'mmRampEndNs'>>(market: T, nowNs: bigint): T {
  const mm = perpMarketMmBps(market, nowNs);
  return mm === market.maintenanceMarginBps ? market : { ...market, maintenanceMarginBps: mm };
}

/** The most lots a seat may hold or rest on one side for the notional
    bounds (market_position_bound_lots): maxPositionLots, or more after it
    was lowered over positions it no longer admits. */
export function perpMarketPositionBoundLots(market: Pick<PerpMarket, 'maxPositionLots' | 'positionBoundLots'>): bigint {
  return market.positionBoundLots > market.maxPositionLots ? market.positionBoundLots : market.maxPositionLots;
}

/** The market's funding round and premium sample intervals
    (funding_round_ns / funding_sample_ns: 0 = an hour / a minute). */
export function perpFundingIntervals(market: PerpFundingIntervalMarket): { roundNs: bigint; sampleNs: bigint } {
  return { roundNs: market.fundingRoundNs || PERP_FUNDING_ROUND_NS, sampleNs: market.fundingSampleNs || PERP_FUNDING_SAMPLE_NS };
}

/** Why a funding interval is invalid (funding_interval_valid), or null: a
    sample of at least PERP_FUNDING_SAMPLE_MIN_NS, a round of at most 8
    hours that is a whole number of samples (both as they apply: 0 is the
    default). */
export function perpFundingIntervalProblem(roundNs: bigint, sampleNs: bigint): string | null {
  const { roundNs: round, sampleNs: sample } = perpFundingIntervals({ fundingRoundNs: roundNs, fundingSampleNs: sampleNs });
  if (sample < PERP_FUNDING_SAMPLE_MIN_NS) return `the funding sample interval must be at least ${PERP_FUNDING_SAMPLE_MIN_NS / 1_000_000_000n}s`;
  if (round > PERP_FUNDING_RATE_PERIOD_NS) return 'the funding round must be at most 8 hours';
  if (round < sample || round % sample !== 0n) return 'the funding round must be a whole number of sample intervals';
  if (round / sample < PERP_FUNDING_SAMPLES_MIN) return `the funding round must hold at least ${PERP_FUNDING_SAMPLES_MIN} samples (one snapshot cannot set its premium)`;
  return null;
}

/** The most rate ticks one round of roundNs can move (funding_round_cap):
    clampBig scaled from 8 hours. */
export function perpFundingRoundCap(clampBig: number, roundNs: bigint): bigint {
  return (BigInt(clampBig) * roundNs) / PERP_FUNDING_RATE_PERIOD_NS;
}

/** The rate (ticks) a round of roundNs sampled every sampleNs (the
    market's, perpFundingIntervals) turns premiumSum into
    (funding_round_rate). */
export function perpFundingRoundRate(
  premiumSum: bigint,
  params: Pick<PerpFundingParams, 'interestRate' | 'clampSmall' | 'clampBig' | 'premiumMultiplier'>,
  roundNs: bigint,
  sampleNs: bigint,
): bigint {
  const one = BigInt(PERP_FUNDING_MULTIPLIER_ONE);
  const multiplier = BigInt(params.premiumMultiplier);
  const avg = ((premiumSum / (roundNs / sampleNs)) * multiplier) / one;
  const small = (BigInt(params.clampSmall) * multiplier) / one;
  const big = BigInt(params.clampBig);
  const r8 = clampBig(avg + clampBig(BigInt(params.interestRate) - avg, -small, small), -big, big);
  return (r8 * roundNs) / PERP_FUNDING_RATE_PERIOD_NS;
}

/** Whether the market is reduce-only after an emergency oracle switch. */
export function perpMarketOracleCooldown(market: Pick<PerpMarket, 'oracleCooldownUntilNs'>, nowNs: bigint): boolean {
  return nowNs < market.oracleCooldownUntilNs;
}

/** Whether a liquidation takeover only reduces the liquidator, as a
    reduce-only period (an emergency switch's cooldown, a mark account
    market's reduce-only window) requires (REDUCE_ONLY otherwise): the
    liquidator's opposite position, net of its resting orders on the side
    it would trade (it buys a long target's lots, sells a short one's),
    covers all of the target's lots. */
export function perpLiquidationReducesLiquidator(
  liquidator: Pick<PerpSeatEntry, 'longLots' | 'shortLots' | 'openBidLots' | 'openAskLots'>,
  target: Pick<PerpSeatEntry, 'longLots' | 'shortLots'>,
): boolean {
  const long = target.longLots > 0n;
  const lots = long ? target.longLots : target.shortLots;
  const have = long ? liquidator.shortLots : liquidator.longLots;
  const resting = long ? liquidator.openBidLots : liquidator.openAskLots;
  return lots === 0n || (resting < have && lots <= have - resting);
}

/** A cap where 0 means none allows more at next than at cur. */
function capLooser(cur: bigint | number, next: bigint | number): boolean {
  const c = BigInt(cur);
  const n = BigInt(next);
  return c !== 0n && (n === 0n || n > c);
}

/** A mark age where 0 is the feed's own limit (unknown to the market): leaving it or returning to it is looser. */
function ageLooser(cur: bigint, next: bigint): boolean {
  return capLooser(cur, next) || (cur === 0n && next !== 0n);
}

/** The families of a mask, by name. */
export function perpConfigFamilyNames(present: number): PerpConfigFamilyName[] {
  return PERP_CONFIG_FAMILY_NAMES.filter((_, i) => (present & (1 << i)) !== 0);
}

/** A zero bundle (no family). */
export function perpConfigBundleZero(): PerpConfigBundle {
  return {
    present: 0,
    initialMarginBps: 0,
    maintenanceMarginBps: 0,
    liquidationFeeBps: 0,
    mmRampNs: 0n,
    maxPositionLots: 0n,
    maxOpenInterestLots: 0n,
    funding: { interestRate: 0, clampSmall: 0, clampBig: 0, premiumMultiplier: 0, impactNotional: 0n },
    fundingRoundNs: 0n,
    fundingSampleNs: 0n,
    oracleFeed: PERP_ZERO_ADDRESS,
    markNum: 0n,
    markDen: 0n,
    oracleExponent: 0,
    maxMarkAgeNs: 0n,
    priceCap: 0n,
    socializeCapBps: 0,
    ifEpochBudgetBps: 0,
    bankruptLiqRewardBps: 0,
    ifLiqCapBps: 0,
    crossUpnlHaircutBps: 0,
    maxOrdersPerSeat: 0,
  };
}

/** A bundle of the families given (present names exactly them; the other
    fields are zero). */
export function perpConfigBundle(families: PerpConfigFamilies): PerpConfigBundle {
  const b = perpConfigBundleZero();
  if (families.leverage) {
    b.present |= PERP_CONFIG_LEVERAGE;
    b.initialMarginBps = families.leverage.initialMarginBps;
    b.maintenanceMarginBps = families.leverage.maintenanceMarginBps;
    b.liquidationFeeBps = families.leverage.liquidationFeeBps;
    b.mmRampNs = families.leverage.mmRampNs ?? 0n;
  }
  if (families.maxPositionLots !== undefined) {
    b.present |= PERP_CONFIG_POSITION_CAP;
    b.maxPositionLots = families.maxPositionLots;
  }
  if (families.maxOpenInterestLots !== undefined) {
    b.present |= PERP_CONFIG_OI_CAP;
    b.maxOpenInterestLots = families.maxOpenInterestLots;
  }
  if (families.funding) {
    b.present |= PERP_CONFIG_FUNDING;
    b.funding = { ...families.funding };
  }
  if (families.fundingInterval) {
    b.present |= PERP_CONFIG_FUNDING_INTERVAL;
    b.fundingRoundNs = families.fundingInterval.roundNs;
    b.fundingSampleNs = families.fundingInterval.sampleNs;
  }
  if (families.oracle) {
    b.present |= PERP_CONFIG_ORACLE;
    b.oracleFeed = families.oracle.feed;
    b.markNum = families.oracle.markNum;
    b.markDen = families.oracle.markDen;
    b.oracleExponent = families.oracle.oracleExponent;
  }
  if (families.maxMarkAgeNs !== undefined) {
    b.present |= PERP_CONFIG_MAX_MARK_AGE;
    b.maxMarkAgeNs = families.maxMarkAgeNs;
  }
  if (families.priceCap !== undefined) {
    b.present |= PERP_CONFIG_PRICE_CAP;
    b.priceCap = families.priceCap;
  }
  if (families.insurance) {
    b.present |= PERP_CONFIG_INSURANCE;
    b.socializeCapBps = families.insurance.socializeCapBps;
    b.ifEpochBudgetBps = families.insurance.ifEpochBudgetBps;
    b.bankruptLiqRewardBps = families.insurance.bankruptLiqRewardBps;
    b.ifLiqCapBps = families.insurance.ifLiqCapBps;
  }
  if (families.crossUpnlHaircutBps !== undefined) {
    b.present |= PERP_CONFIG_CROSS;
    b.crossUpnlHaircutBps = families.crossUpnlHaircutBps;
  }
  if (families.seats) {
    b.present |= PERP_CONFIG_SEATS;
    b.maxOrdersPerSeat = families.seats.maxOrdersPerSeat;
  }
  return b;
}

function configBundleFromView(view: MarketConfigBundle): PerpConfigBundle {
  return {
    present: view.get_present(),
    initialMarginBps: view.get_initial_margin_bps(),
    maintenanceMarginBps: view.get_maintenance_margin_bps(),
    liquidationFeeBps: view.get_liquidation_fee_bps(),
    mmRampNs: view.get_mm_ramp_ns(),
    maxPositionLots: view.get_max_position_lots(),
    maxOpenInterestLots: view.get_max_open_interest_lots(),
    funding: {
      interestRate: view.get_funding_interest_rate(),
      clampSmall: view.get_funding_clamp_small(),
      clampBig: view.get_funding_clamp_big(),
      premiumMultiplier: view.get_funding_premium_multiplier(),
      impactNotional: view.get_funding_impact_notional(),
    },
    fundingRoundNs: view.get_funding_round_ns(),
    fundingSampleNs: view.get_funding_sample_ns(),
    oracleFeed: pubkeyViewToAddress(view.get_oracle_feed()),
    markNum: view.get_mark_num(),
    markDen: view.get_mark_den(),
    oracleExponent: view.get_oracle_exponent(),
    maxMarkAgeNs: view.get_max_mark_age_ns(),
    priceCap: view.get_price_cap(),
    socializeCapBps: view.get_socialize_cap_bps(),
    ifEpochBudgetBps: view.get_if_epoch_budget_bps(),
    bankruptLiqRewardBps: view.get_bankrupt_liq_reward_bps(),
    ifLiqCapBps: view.get_if_liq_cap_bps(),
    crossUpnlHaircutBps: view.get_cross_upnl_haircut_bps(),
    maxOrdersPerSeat: view.get_max_orders_per_seat(),
  };
}

/** Decodes a PERP_CONFIG_BUNDLE_SIZE-byte market_config_bundle_t. */
export function parsePerpConfigBundle(bytes: Uint8Array): PerpConfigBundle {
  if (bytes.length !== PERP_CONFIG_BUNDLE_SIZE) throw new Error(`a perp config bundle is ${PERP_CONFIG_BUNDLE_SIZE} bytes`);
  const view = MarketConfigBundle.from_array(bytes);
  if (!view) throw new Error('perp config bundle data is malformed');
  return configBundleFromView(view);
}

/** The PERP_CONFIG_BUNDLE_SIZE-byte market_config_bundle_t (every field encoded, as the
    program stores it; reserved fields zero).  Field ranges are checked;
    the rules are perpConfigStage's. */
export function encodePerpConfigBundle(bundle: PerpConfigBundle): Uint8Array {
  if (!Number.isInteger(bundle.present) || bundle.present < 0 || (bundle.present & ~PERP_CONFIG_ALL) !== 0) {
    throw new Error(`bundle present must be a mask of PERP_CONFIG_* families (0..${PERP_CONFIG_ALL})`);
  }
  for (const [label, value] of [
    ['initialMarginBps', bundle.initialMarginBps],
    ['maintenanceMarginBps', bundle.maintenanceMarginBps],
    ['liquidationFeeBps', bundle.liquidationFeeBps],
    ['funding.interestRate', bundle.funding.interestRate],
    ['funding.clampSmall', bundle.funding.clampSmall],
    ['funding.clampBig', bundle.funding.clampBig],
    ['funding.premiumMultiplier', bundle.funding.premiumMultiplier],
    ['crossUpnlHaircutBps', bundle.crossUpnlHaircutBps],
    ['maxOrdersPerSeat', bundle.maxOrdersPerSeat],
  ] as const) {
    assertU32(value, label);
  }
  for (const [label, value] of [
    ['mmRampNs', bundle.mmRampNs],
    ['maxPositionLots', bundle.maxPositionLots],
    ['maxOpenInterestLots', bundle.maxOpenInterestLots],
    ['funding.impactNotional', bundle.funding.impactNotional],
    ['fundingRoundNs', bundle.fundingRoundNs],
    ['fundingSampleNs', bundle.fundingSampleNs],
    ['markNum', bundle.markNum],
    ['markDen', bundle.markDen],
    ['maxMarkAgeNs', bundle.maxMarkAgeNs],
    ['priceCap', bundle.priceCap],
  ] as const) {
    assertU64(value, label);
  }
  if (!Number.isInteger(bundle.oracleExponent) || bundle.oracleExponent < -0x8000_0000 || bundle.oracleExponent > 0x7fff_ffff) {
    throw new Error('oracleExponent must be an i32');
  }
  for (const [label, value] of [
    ['socializeCapBps', bundle.socializeCapBps],
    ['ifEpochBudgetBps', bundle.ifEpochBudgetBps],
    ['bankruptLiqRewardBps', bundle.bankruptLiqRewardBps],
    ['ifLiqCapBps', bundle.ifLiqCapBps],
  ] as const) {
    assertU16(value, label);
  }
  return new MarketConfigBundleBuilder()
    .set_present(bundle.present)
    .set_initial_margin_bps(bundle.initialMarginBps)
    .set_maintenance_margin_bps(bundle.maintenanceMarginBps)
    .set_liquidation_fee_bps(bundle.liquidationFeeBps)
    .set_mm_ramp_ns(bundle.mmRampNs)
    .set_max_position_lots(bundle.maxPositionLots)
    .set_max_open_interest_lots(bundle.maxOpenInterestLots)
    .set_funding_interest_rate(bundle.funding.interestRate)
    .set_funding_clamp_small(bundle.funding.clampSmall)
    .set_funding_clamp_big(bundle.funding.clampBig)
    .set_funding_premium_multiplier(bundle.funding.premiumMultiplier)
    .set_funding_impact_notional(bundle.funding.impactNotional)
    .set_funding_round_ns(bundle.fundingRoundNs)
    .set_funding_sample_ns(bundle.fundingSampleNs)
    .set_oracle_feed(Pubkey.from(bundle.oracleFeed).toBytes())
    .set_mark_num(bundle.markNum)
    .set_mark_den(bundle.markDen)
    .set_oracle_exponent(bundle.oracleExponent)
    .set_reserved0(0)
    .set_max_mark_age_ns(bundle.maxMarkAgeNs)
    .set_price_cap(bundle.priceCap)
    .set_socialize_cap_bps(bundle.socializeCapBps)
    .set_if_epoch_budget_bps(bundle.ifEpochBudgetBps)
    .set_bankrupt_liq_reward_bps(bundle.bankruptLiqRewardBps)
    .set_if_liq_cap_bps(bundle.ifLiqCapBps)
    .set_cross_upnl_haircut_bps(bundle.crossUpnlHaircutBps)
    .set_max_orders_per_seat(bundle.maxOrdersPerSeat)
    .build();
}

/** The market's config account address: the program-defined address of
    seed sha256( "perp_config" || market ) under the perp program. */
export function derivePerpMarketConfigAddress(args: {
  marketAddress: string;
  perpProgramAddress?: string;
}): Promise<{ address: string; bytes: Uint8Array; seed: Uint8Array }> {
  return derivePerpSeededAddress(PERP_CONFIG_SEED_PREFIX, [Pubkey.from(args.marketAddress).toBytes()], args.perpProgramAddress);
}

/** A market's config account (PERP_MARKET_CONFIG_ACCOUNT_SIZE bytes). */
export function parsePerpMarketConfigAccount(accountOrData: Account | Uint8Array): PerpMarketConfigAccount {
  const data = accountData(accountOrData, 'perp market config account');
  const payload = perpPayload(data, PERP_ACCOUNT_TYPE_MARKET_CONFIG, 'market config');
  if (data.length !== PERP_MARKET_CONFIG_ACCOUNT_SIZE) throw new Error(`perp market config account must be ${PERP_MARKET_CONFIG_ACCOUNT_SIZE} bytes`);
  const view = MarketConfigAccountPayload.from_array(payload);
  if (!view) throw new Error('perp market config account data is malformed');
  const status = view.get_status();
  return {
    status,
    statusName: PERP_CONFIG_STATUS_NAMES[status] ?? 'unknown',
    market: pubkeyViewToAddress(view.get_market()),
    proposer: pubkeyViewToAddress(view.get_proposer()),
    proposedNs: view.get_proposed_ns(),
    effectiveNs: view.get_effective_ns(),
    seq: view.get_seq(),
    bundle: configBundleFromView(view.get_bundle()),
  };
}

/** One field of a bundle against the market: its class is `timelocked`
    when that field alone makes the bundle wait (perpConfigTimelocked is
    true exactly when some row is). */
export interface PerpConfigDiffRow {
  family: PerpConfigFamilyName;
  /** The PerpConfigBundle field (funding fields as funding.<name>). */
  field: string;
  /** null: the market has no such stored value (mmRampNs). */
  current: bigint | number | string | null;
  proposed: bigint | number | string;
  changed: boolean;
  class: 'immediate' | 'timelocked';
  /** What else happens (an MM increase ramps in, 0 means none, ...). */
  note?: string;
}

/** A bundle field: where it lives in the market and the bundle, whether a
    value makes the bundle wait (config_timelocked, per field), and a note. */
interface PerpConfigFieldRule {
  field: string;
  current: (market: PerpMarket) => PerpConfigDiffRow['current'];
  proposed: (bundle: PerpConfigBundle) => PerpConfigDiffRow['proposed'];
  timelocked: (market: PerpMarket, bundle: PerpConfigBundle, nowNs: bigint | undefined) => boolean;
  note?: (bundle: PerpConfigBundle, market: PerpMarket, nowNs: bigint | undefined) => string | undefined;
}

const always = () => true;
const zeroNote = (zero: boolean, text: string) => (zero ? text : undefined);
const fundingRule = (key: keyof PerpFundingParams, note?: PerpConfigFieldRule['note']): PerpConfigFieldRule => ({
  field: `funding.${key}`,
  current: (m) => m.funding[key],
  proposed: (b) => b.funding[key],
  timelocked: always,
  ...(note ? { note } : {}),
});

/** Whether the bundle's maintenance margin would be below the market's at
    some time from nowNs on (config_mm_slower): a lower target, or a higher
    one whose ramp from the MM in effect falls behind a ramp in progress
    (below its target at its end).  The same target keeps the ramp.
    Without nowNs a higher target during any recorded ramp counts. */
export function perpConfigMmSlower(
  market: Pick<PerpMarket, 'maintenanceMarginBps' | 'mmRampFromBps' | 'mmRampStartNs' | 'mmRampEndNs'>,
  bundle: Pick<PerpConfigBundle, 'maintenanceMarginBps' | 'mmRampNs'>,
  nowNs?: bigint,
): boolean {
  const to = market.maintenanceMarginBps;
  const next = bundle.maintenanceMarginBps;
  if (next < to) return true;
  if (next === to) return false;
  const end = market.mmRampEndNs;
  if (nowNs === undefined) return end !== 0n;
  if (nowNs >= end) return false;
  const from = BigInt(perpMarketMmBps(market, nowNs));
  const len = bundle.mmRampNs || PERP_CONFIG_MM_RAMP_DEFAULT_NS;
  if (nowNs + len <= end) return false;
  return (BigInt(next) - from) * (end - nowNs) < (BigInt(to) - from) * len;
}

/* Every family's fields, in bundle order.  Funding, funding interval and
   oracle always wait; leverage waits for a lower IM, an MM schedule lower
   at some time (perpConfigMmSlower) or a liquidation fee change (an MM
   increase ramps in); caps wait when they loosen; the cross haircut waits
   when lowered; seats wait for a higher per-seat order cap. */
const PERP_CONFIG_FIELDS: Readonly<Record<PerpConfigFamilyName, readonly PerpConfigFieldRule[]>> = {
  leverage: [
    { field: 'initialMarginBps', current: (m) => m.initialMarginBps, proposed: (b) => b.initialMarginBps, timelocked: (m, b) => b.initialMarginBps < m.initialMarginBps },
    {
      field: 'maintenanceMarginBps',
      current: (m) => m.maintenanceMarginBps,
      proposed: (b) => b.maintenanceMarginBps,
      timelocked: perpConfigMmSlower,
      note: (b, m, nowNs) => {
        if (nowNs === undefined) return undefined;
        const from = perpMarketMmBps(m, nowNs);
        if (b.maintenanceMarginBps === m.maintenanceMarginBps) return from !== m.maintenanceMarginBps ? `keeps the ramp in progress (${from} bps in effect now)` : undefined;
        if (b.maintenanceMarginBps > from) return `ramps in from ${from} bps over ${perpDurationText(b.mmRampNs || PERP_CONFIG_MM_RAMP_DEFAULT_NS)}`;
        return from !== m.maintenanceMarginBps ? `ends the ramp in progress (${from} bps in effect now)` : undefined;
      },
    },
    { field: 'liquidationFeeBps', current: (m) => m.liquidationFeeBps, proposed: (b) => b.liquidationFeeBps, timelocked: (m, b) => b.liquidationFeeBps !== m.liquidationFeeBps },
    { field: 'mmRampNs', current: () => null, proposed: (b) => b.mmRampNs, timelocked: () => false, note: (b) => zeroNote(b.mmRampNs === 0n, '0 = 24h') },
  ],
  position_cap: [{ field: 'maxPositionLots', current: (m) => m.maxPositionLots, proposed: (b) => b.maxPositionLots, timelocked: (m, b) => b.maxPositionLots > m.maxPositionLots }],
  oi_cap: [
    {
      field: 'maxOpenInterestLots',
      current: (m) => m.maxOpenInterestLots,
      proposed: (b) => b.maxOpenInterestLots,
      timelocked: (m, b) => capLooser(m.maxOpenInterestLots, b.maxOpenInterestLots),
      note: (b) => zeroNote(b.maxOpenInterestLots === 0n, '0 = no cap'),
    },
  ],
  funding: [
    fundingRule('interestRate'),
    fundingRule('clampSmall'),
    fundingRule('clampBig'),
    fundingRule('premiumMultiplier', (b) => zeroNote(b.funding.premiumMultiplier === 0, '0 = funding off')),
    fundingRule('impactNotional'),
  ],
  funding_interval: [
    { field: 'fundingRoundNs', current: (m) => m.fundingRoundNs, proposed: (b) => b.fundingRoundNs, timelocked: always, note: (b) => zeroNote(b.fundingRoundNs === 0n, '0 = 1h') },
    { field: 'fundingSampleNs', current: (m) => m.fundingSampleNs, proposed: (b) => b.fundingSampleNs, timelocked: always, note: (b) => zeroNote(b.fundingSampleNs === 0n, '0 = 1m') },
  ],
  oracle: [
    { field: 'oracleFeed', current: (m) => m.oracleFeed, proposed: (b) => b.oracleFeed, timelocked: always },
    { field: 'markNum', current: (m) => m.markNum, proposed: (b) => b.markNum, timelocked: always },
    { field: 'markDen', current: (m) => m.markDen, proposed: (b) => b.markDen, timelocked: always },
    { field: 'oracleExponent', current: (m) => m.oracleExponent, proposed: (b) => b.oracleExponent, timelocked: always },
  ],
  max_mark_age: [
    {
      field: 'maxMarkAgeNs',
      current: (m) => m.maxMarkAgeNs,
      proposed: (b) => b.maxMarkAgeNs,
      timelocked: (m, b) => ageLooser(m.maxMarkAgeNs, b.maxMarkAgeNs),
      note: (b) => zeroNote(b.maxMarkAgeNs === 0n, "0 = the feed's own staleness"),
    },
  ],
  price_cap: [{ field: 'priceCap', current: (m) => m.priceCap, proposed: (b) => b.priceCap, timelocked: (m, b) => b.priceCap > m.priceCap }],
  insurance: [
    { field: 'socializeCapBps', current: (m) => m.risk.socializeCapBps, proposed: (b) => b.socializeCapBps, timelocked: (m, b) => b.socializeCapBps > m.risk.socializeCapBps },
    {
      field: 'ifEpochBudgetBps',
      current: (m) => m.risk.ifEpochBudgetBps,
      proposed: (b) => b.ifEpochBudgetBps,
      timelocked: (m, b) => capLooser(m.risk.ifEpochBudgetBps, b.ifEpochBudgetBps),
      note: (b) => zeroNote(b.ifEpochBudgetBps === 0, '0 = no cap'),
    },
    { field: 'bankruptLiqRewardBps', current: (m) => m.risk.bankruptLiqRewardBps, proposed: (b) => b.bankruptLiqRewardBps, timelocked: (m, b) => b.bankruptLiqRewardBps > m.risk.bankruptLiqRewardBps },
    {
      field: 'ifLiqCapBps',
      current: (m) => m.risk.ifLiqCapBps,
      proposed: (b) => b.ifLiqCapBps,
      timelocked: (m, b) => capLooser(m.risk.ifLiqCapBps, b.ifLiqCapBps),
      note: (b) => zeroNote(b.ifLiqCapBps === 0, '0 = no cap'),
    },
  ],
  cross: [{ field: 'crossUpnlHaircutBps', current: (m) => m.crossUpnlHaircutBps, proposed: (b) => b.crossUpnlHaircutBps, timelocked: (m, b) => b.crossUpnlHaircutBps < m.crossUpnlHaircutBps }],
  seats: [
    {
      field: 'maxOrdersPerSeat',
      current: (m) => m.maxOrdersPerSeat,
      proposed: (b) => b.maxOrdersPerSeat,
      timelocked: (m, b) => b.maxOrdersPerSeat > m.maxOrdersPerSeat,
      note: () => 'seats keep the orders they rest',
    },
  ],
};

/** Field by field what the bundle changes, each with its class
    (config_timelocked split per field).  nowNs gives the MM ramp's
    starting point (the MM in effect); omit it to leave the note out (an
    MM raise during a recorded ramp then counts as timelocked). */
export function perpConfigBundleDiff(market: PerpMarket, bundle: PerpConfigBundle, nowNs?: bigint): PerpConfigDiffRow[] {
  return PERP_CONFIG_FAMILY_NAMES.flatMap((family, bit) =>
    bundle.present & (1 << bit)
      ? PERP_CONFIG_FIELDS[family].map((rule): PerpConfigDiffRow => {
          const current = rule.current(market);
          const proposed = rule.proposed(bundle);
          const note = rule.note?.(bundle, market, nowNs);
          return {
            family,
            field: rule.field,
            current,
            proposed,
            changed: current === null || current !== proposed,
            class: rule.timelocked(market, bundle, nowNs) ? 'timelocked' : 'immediate',
            ...(note ? { note } : {}),
          };
        })
      : [],
  );
}

/** Whether the bundle makes a change that increases risk at nowNs, so it
    waits the market's timelock (config_timelocked): some field of it is
    timelocked (perpConfigBundleDiff).  nowNs matters only for an MM raise
    during a ramp (perpConfigMmSlower). */
export function perpConfigTimelocked(market: PerpMarket, bundle: PerpConfigBundle, nowNs?: bigint): boolean {
  return perpConfigBundleDiff(market, bundle, nowNs).some((row) => row.class === 'timelocked');
}

/** The market with the bundle staged and every problem config_stage would
    refuse it for (CONFIG_INVALID), empty when it passes: the fields
    against the bounds, then the result as a whole (notional at the cap
    within PERP_MAX_NOTIONAL, funding and loss parameters within the
    margin gap).  Nothing that depends on the time or other accounts. */
export function perpConfigStage(
  market: PerpMarket,
  bundle: PerpConfigBundle,
  bounds: PerpConfigBounds,
): { market: PerpMarket; problems: string[] } {
  const m: PerpMarket = { ...market, funding: { ...market.funding }, risk: { ...market.risk } };
  const x = m;
  const b = bundle;
  const p = b.present;
  const problems: string[] = [];
  if (!p || (p & ~PERP_CONFIG_ALL) !== 0) {
    problems.push(p ? `present ${p} names unknown families` : 'the bundle names no family');
    return { market: m, problems };
  }
  if (p & PERP_CONFIG_LEVERAGE) {
    const { initialMarginBps: im, maintenanceMarginBps: mm, liquidationFeeBps: liq } = b;
    if (!(mm >= 1 && mm < im && im <= Number(PERP_BPS_DENOMINATOR) && liq < mm)) {
      problems.push(`leverage: needs 1 <= MM < IM <= 10000 bps and a liquidation fee below the MM (IM ${im}, MM ${mm}, fee ${liq})`);
    }
    if (im < bounds.minImBps) problems.push(`leverage: IM ${im} bps is below the minimum initial margin bound ${bounds.minImBps} bps`);
    if (b.mmRampNs !== 0n && (b.mmRampNs < PERP_CONFIG_MM_RAMP_MIN_NS || b.mmRampNs > PERP_CONFIG_TIMELOCK_MAX_NS)) {
      problems.push('leverage: the MM ramp must be 0 (24h) or 1h..30d');
    }
    m.initialMarginBps = im;
    m.maintenanceMarginBps = mm;
    m.liquidationFeeBps = liq;
  }
  if (p & PERP_CONFIG_POSITION_CAP) {
    if (b.maxPositionLots === 0n) problems.push('position cap: maxPositionLots must be positive');
    /* Positions and orders admitted under a higher cap stay bounded by it. */
    x.positionBoundLots = perpMarketPositionBoundLots(m);
    m.maxPositionLots = b.maxPositionLots;
  }
  if (p & PERP_CONFIG_OI_CAP) x.maxOpenInterestLots = b.maxOpenInterestLots;
  if (p & PERP_CONFIG_FUNDING) m.funding = { ...m.funding, ...b.funding };
  if (p & PERP_CONFIG_FUNDING_INTERVAL) {
    x.fundingRoundNs = b.fundingRoundNs;
    x.fundingSampleNs = b.fundingSampleNs;
    const problem = perpFundingIntervalProblem(b.fundingRoundNs, b.fundingSampleNs);
    if (problem) problems.push(`funding interval: ${problem}`);
  }
  if (p & PERP_CONFIG_ORACLE) {
    if (b.markNum === 0n || b.markDen === 0n) problems.push('oracle: markNum and markDen must be positive');
    m.oracleFeed = b.oracleFeed;
    m.markNum = b.markNum;
    m.markDen = b.markDen;
    m.oracleExponent = b.oracleExponent;
  }
  if (p & PERP_CONFIG_MAX_MARK_AGE) {
    if (b.maxMarkAgeNs !== 0n && b.maxMarkAgeNs < PERP_CONFIG_MARK_AGE_MIN_NS) problems.push('max mark age: must be 0 (the feed\'s own) or at least 10s');
    /* A mark account market keeps mark_init's bounds (a graduation bundle too). */
    else if (perpMarketUsesMarkAccount(m) && (b.maxMarkAgeNs === 0n || b.maxMarkAgeNs > PERP_MARK_LIMITS.maxAgeMaxNs)) {
      problems.push(`max mark age: a ${getMarkSource(m)} market's mark must go stale within 1h: 0 < age <= 1h`);
    }
    m.maxMarkAgeNs = b.maxMarkAgeNs;
  }
  if (p & PERP_CONFIG_PRICE_CAP) {
    if (b.priceCap < m.priceCap) problems.push(`price cap: can only be raised (now ${m.priceCap})`);
    else if (m.tickSize === 0n || b.priceCap % m.tickSize !== 0n) problems.push(`price cap: must be a multiple of the tick size ${m.tickSize}`);
    else if (b.priceCap / m.tickSize > PERP_MAX_BOOK_LEVELS) problems.push(`price cap: at most ${PERP_MAX_BOOK_LEVELS} ticks (${m.tickSize * PERP_MAX_BOOK_LEVELS} at tick ${m.tickSize})`);
    m.priceCap = b.priceCap;
  }
  if (p & PERP_CONFIG_INSURANCE) {
    if (b.ifLiqCapBps > Number(PERP_BPS_DENOMINATOR)) problems.push('insurance: the per-liquidation insurance cap must be at most 10000 bps');
    m.risk.socializeCapBps = b.socializeCapBps;
    m.risk.ifEpochBudgetBps = b.ifEpochBudgetBps;
    m.risk.bankruptLiqRewardBps = b.bankruptLiqRewardBps;
    m.risk.ifLiqCapBps = b.ifLiqCapBps;
  }
  if (p & PERP_CONFIG_CROSS) {
    if (b.crossUpnlHaircutBps > Number(PERP_BPS_DENOMINATOR)) problems.push('cross: the haircut must be at most 10000 bps');
    m.crossUpnlHaircutBps = b.crossUpnlHaircutBps;
  }
  if (p & PERP_CONFIG_SEATS) {
    if (!Number.isInteger(b.maxOrdersPerSeat) || b.maxOrdersPerSeat < 1 || b.maxOrdersPerSeat > PERP_MAX_ORDERS_PER_SEAT) {
      problems.push(`seats: maxOrdersPerSeat must be 1..${PERP_MAX_ORDERS_PER_SEAT}`);
    }
    m.maxOrdersPerSeat = b.maxOrdersPerSeat;
  }
  /* The result as a whole, as market creation and the setters require it. */
  const notional = perpMarketPositionBoundLots(m) * m.lotSize * m.priceCap;
  if (notional > PERP_MAX_NOTIONAL) {
    problems.push(`position bound ${perpMarketPositionBoundLots(m)} lots x lot size ${m.lotSize} x price cap ${m.priceCap} exceeds 2^62`);
  }
  const funding = perpFundingParamsProblem(m, m.funding);
  if (funding) problems.push(`funding (as staged): ${funding}`);
  const risk = perpRiskParamsProblem(m, m.risk);
  if (risk) problems.push(`insurance (as staged): ${risk}`);
  return { market: m, problems };
}

/** What a client read of an oracle switch: the current mark and the new
    feed's mark under the bundle's scale (null: unreadable), whether each
    feed is fresh (omitted: fresh), and why the new feed cannot be used
    (wrong exponent, not a price feed, ...). */
export interface PerpOracleSwitchMarks {
  current: bigint | null;
  next: bigint | null;
  currentFresh?: boolean;
  nextFresh?: boolean;
  nextProblem?: string;
}

/** The oracle switch's mark move against the continuity band
    (config_apply): the move in bps (two decimals; null for a zero current
    mark) and whether it is within the band (0 = the default band). */
export function perpOracleBandMove(current: bigint, next: bigint, bandBps: number): { moveBps: number | null; within: boolean } {
  const gap = next > current ? next - current : current - next;
  return {
    moveBps: current > 0n ? Number((gap * 1_000_000n) / current) / 100 : null,
    within: gap * PERP_BPS_DENOMINATOR <= current * BigInt(perpConfigBandBps(bandBps)),
  };
}

/** Why an oracle switch would be refused when it applies, one problem per
    refusal: the new feed must be usable and fresh; a normal switch needs
    the current feed fresh and the move within the band, an emergency
    switch needs it stale (and has no band). */
export function perpOracleSwitchProblems(marks: PerpOracleSwitchMarks, bandBps: number, emergency: boolean): string[] {
  const { current, next, currentFresh = true, nextFresh = true, nextProblem } = marks;
  const problems: string[] = [];
  const nextUsable = !nextProblem && nextFresh && next !== null;
  if (nextProblem) problems.push(`oracle: the new feed ${nextProblem} (ORACLE_INVALID)`);
  else if (!nextUsable) problems.push("oracle: the new feed is stale or unreadable (ORACLE_STALE): it must be fresh under the bundle's max mark age");
  if (emergency) {
    if (currentFresh) problems.push('oracle: an emergency switch needs the current feed stale (CONFIG_EMERGENCY); it is fresh: propose a normal switch');
  } else if (!currentFresh) {
    problems.push("oracle: the current feed is stale (ORACLE_STALE); only the venue admin's emergency switch changes a stale market");
  } else if (nextUsable && current !== null && !perpOracleBandMove(current, next!, bandBps).within) {
    problems.push(`oracle: the new feed's mark ${next} is more than ${perpConfigBandBps(bandBps)} bps from the current mark ${current} (ORACLE_DISCONTINUOUS)`);
  }
  return problems;
}

/** Why applying the bundle at nowNs would fail on time-dependent rules
    (config_apply), or an empty list:
    - a funding or interval change on a market with funding needs a round
      boundary (FUNDING_NOT_AT_ROUND): a round due (it closes under the old
      parameters first), or the round closed in this interval with at most
      its first sample; an interval change also needs the current interval
      to start on a multiple of the new round;
    - an oracle switch, when `marks` gives what the client read of both
      feeds: perpOracleSwitchProblems;
    - a price cap raise on an oracle market, when `marks` gives the mark
      now (current) and under the new cap (next): within the band;
    - a liquidation fee at or above the MM in effect now. */
export function perpConfigApplyProblems(args: {
  market: PerpMarket;
  bundle: PerpConfigBundle;
  bounds: PerpConfigBounds;
  nowNs: bigint;
  emergency?: boolean;
  marks?: PerpOracleSwitchMarks;
}): string[] {
  const { market, bundle: b, nowNs: now } = args;
  const p = b.present;
  const problems: string[] = [];
  if (p & (PERP_CONFIG_FUNDING | PERP_CONFIG_FUNDING_INTERVAL) && perpFundingEnabled(market)) {
    const round = perpFundingIntervals(market).roundNs;
    const firstSample = market.funding.sampleCount <= 1 && market.funding.lastRoundNs / round === now / round;
    if (!perpFundingRoundDue(market, now) && !firstSample) {
      problems.push(`funding: a change applies only at a round boundary (next ${new Date(Number(perpNextFundingRoundNs(market) / 1_000_000n)).toISOString()}) (FUNDING_NOT_AT_ROUND)`);
    }
    if (p & PERP_CONFIG_FUNDING_INTERVAL) {
      const next = perpFundingIntervals(b).roundNs;
      if (((now / round) * round) % next !== 0n) problems.push('funding interval: the current round does not start on a multiple of the new round (FUNDING_NOT_AT_ROUND)');
    }
  }
  if (p & PERP_CONFIG_ORACLE && args.marks) problems.push(...perpOracleSwitchProblems(args.marks, args.bounds.oracleBandBps, !!args.emergency));
  /* A price cap raise on an oracle market: the mark under the new cap (marks.next) within the band of the current one. */
  if (p & PERP_CONFIG_PRICE_CAP && !(p & PERP_CONFIG_ORACLE) && b.priceCap > market.priceCap && !perpMarketUsesMarkAccount(market) && args.marks) {
    const { current, next, currentFresh = true } = args.marks;
    if (!currentFresh || current === null || next === null) problems.push('price cap: a raise needs the market\'s feed fresh (ORACLE_STALE)');
    else if (!perpOracleBandMove(current, next, args.bounds.oracleBandBps).within) {
      problems.push(`price cap: the raise moves the mark from ${current} to ${next}, more than ${perpConfigBandBps(args.bounds.oracleBandBps)} bps (ORACLE_DISCONTINUOUS)`);
    }
  }
  /* The liquidation fee stays below the MM in effect now as well as the target (an MM raise ramps in). */
  if (p & PERP_CONFIG_LEVERAGE && b.liquidationFeeBps >= Math.min(b.maintenanceMarginBps, perpMarketMmBps(market, now))) {
    problems.push(`leverage: the liquidation fee ${b.liquidationFeeBps} bps must be below the MM in effect (${perpMarketMmBps(market, now)} bps) and the target (CONFIG_INVALID)`);
  }
  return problems;
}

/** What market_config_propose would do. */
export interface PerpConfigProposePreview {
  /** now: applies in the transaction; stored: waits in the config account
      until effectiveNs; graduation: applies with the graduation; emergency:
      the venue admin's oracle switch, applied now. */
  outcome: 'now' | 'stored' | 'graduation' | 'emergency';
  timelocked: boolean;
  /** When a stored bundle may apply (null: applies now). */
  effectiveNs: bigint | null;
  /** Everything the program would refuse, empty when the preview passes. */
  problems: string[];
  /** Conditions checked only when it applies (funding round, oracle band). */
  notes: string[];
  diff: PerpConfigDiffRow[];
  /** The market as the bundle leaves it (MM ramp aside). */
  staged: PerpMarket;
}

/** A client-side preview of market_config_propose: the bundle's class and
    when it applies, and every check the program makes that can be made
    without the chain (flags, the signer's role, mark-source locks,
    emergency and graduation rules, config_stage, a stored bundle needing
    an empty config account, and for a bundle that applies now the funding
    round and, with `marks`, the oracle band). */
export function perpConfigProposePreview(args: {
  market: PerpMarket;
  bundle: PerpConfigBundle;
  /** The effective bounds (perpEffectiveConfigBounds). */
  bounds: PerpConfigBounds;
  nowNs: bigint;
  flags?: number;
  /** The signer's roles; omitted: not checked. */
  signer?: { marketAuthority: boolean; venueAdmin: boolean };
  /** The config account's status (null or omitted: no account yet). */
  configStatus?: number | null;
  /** GRADUATION: the market's mark account. */
  markState?: Pick<PerpMarkState, 'phase' | 'conversionAtNs'>;
  /** ORACLE applied now: what the client read of both feeds. */
  marks?: PerpOracleSwitchMarks;
}): PerpConfigProposePreview {
  const { market, bundle: b, bounds, nowNs } = args;
  const flags = args.flags ?? 0;
  const problems: string[] = [];
  const notes: string[] = [];
  const emergency = (flags & PERP_CONFIG_PROPOSE_FLAG_EMERGENCY) !== 0;
  const graduation = (flags & PERP_CONFIG_PROPOSE_FLAG_GRADUATION) !== 0;
  if (flags & ~(PERP_CONFIG_PROPOSE_FLAG_EMERGENCY | PERP_CONFIG_PROPOSE_FLAG_GRADUATION)) problems.push(`unknown propose flags ${flags} (CONFIG_INVALID)`);
  if (args.signer && !args.signer.marketAuthority && !args.signer.venueAdmin) problems.push('the signer is neither the market authority nor the venue admin (CONFIG_UNAUTHORIZED)');
  /* An ema_book or dated market changes its oracle only by graduating and
     runs without funding until then. */
  const locked = PERP_CONFIG_ORACLE | (graduation ? 0 : PERP_CONFIG_FUNDING | PERP_CONFIG_FUNDING_INTERVAL);
  if (perpMarketUsesMarkAccount(market) && b.present & locked) {
    problems.push(`a ${getMarkSource(market)} market cannot change ${perpConfigFamilyNames(b.present & locked).join(', ')}${graduation ? '' : ' before it graduates'} (MARK_LOCKED)`);
  }
  const diff = perpConfigBundleDiff(market, b, nowNs);
  const timelocked = diff.some((row) => row.class === 'timelocked');
  const stage = perpConfigStage(market, b, bounds);
  problems.push(...stage.problems);
  let outcome: PerpConfigProposePreview['outcome'];
  let effectiveNs: bigint | null = null;
  if (emergency) {
    outcome = 'emergency';
    if (args.signer && !args.signer.venueAdmin) problems.push('an emergency switch needs the venue admin (CONFIG_EMERGENCY)');
    if (b.present !== PERP_CONFIG_ORACLE) problems.push('an emergency bundle carries the oracle family only (CONFIG_EMERGENCY)');
    if (graduation) problems.push('an emergency bundle cannot be a graduation bundle (CONFIG_EMERGENCY)');
    notes.push("the current feed must be stale when it lands (CONFIG_EMERGENCY otherwise); no continuity band; the market is reduce-only for 1h");
  } else if (graduation) {
    outcome = 'graduation';
    if (market.markSource !== PERP_MARK_SOURCE_EMA_BOOK) problems.push('a graduation bundle needs an ema_book market (MARK_SOURCE_INVALID)');
    if (args.markState) {
      if (args.markState.phase !== PERP_MARK_PHASE_ANNOUNCED) problems.push('a graduation bundle needs an announced graduation (MARK_PHASE)');
      effectiveNs = args.markState.conversionAtNs;
      if (timelocked && args.markState.conversionAtNs < nowNs + bounds.timelockNs) {
        problems.push(`the graduation is less than the timelock (${perpDurationText(bounds.timelockNs)}) away (CONFIG_TIMELOCKED)`);
      }
    }
    if (args.configStatus != null && args.configStatus !== PERP_CONFIG_STATUS_NONE) problems.push('the market already has a stored bundle: cancel it first (CONFIG_PENDING)');
  } else if (!bounds.timelockNs || !timelocked) {
    outcome = 'now';
  } else {
    outcome = 'stored';
    effectiveNs = nowNs + bounds.timelockNs;
    if (args.configStatus != null && args.configStatus !== PERP_CONFIG_STATUS_NONE) problems.push('the market already has a stored bundle: cancel it first (CONFIG_PENDING)');
  }
  if (outcome === 'now' || outcome === 'emergency') {
    problems.push(...perpConfigApplyProblems({ market, bundle: b, bounds, nowNs, emergency, marks: args.marks }));
    if (b.present & (PERP_CONFIG_FUNDING | PERP_CONFIG_FUNDING_INTERVAL) && perpFundingEnabled(market) && perpFundingRoundDue(market, nowNs)) {
      notes.push('it closes the due funding round: send it alone in its transaction (records aside), like funding_update (FUNDING_UPDATE_NOT_ALONE)');
    }
    if (b.present & PERP_CONFIG_ORACLE && !emergency && !args.marks) notes.push(`the new feed must be fresh and its mark within ${perpConfigBandBps(bounds.oracleBandBps)} bps of the current mark`);
  } else if (outcome === 'stored') {
    if (b.present & (PERP_CONFIG_FUNDING | PERP_CONFIG_FUNDING_INTERVAL) && perpFundingEnabled(market)) {
      notes.push('funding changes apply at a round boundary: apply when a round is due, alone in the transaction (FUNDING_UPDATE_NOT_ALONE)');
    }
    if (b.present & PERP_CONFIG_ORACLE) notes.push(`at apply the new feed must be fresh and its mark within ${perpConfigBandBps(bounds.oracleBandBps)} bps of the current mark`);
    notes.push('applied by anyone (market_config_apply) once due, checked again against the market as it is then');
  }
  return { outcome, timelocked, effectiveNs, problems, notes, diff, staged: stage.market };
}

/* Market config instructions ***************************************************/

export interface PerpMarketConfigProposeArgs {
  /** The record names the market (anonymous: no market authority), the
      exchange meta, the market's current oracle feed (or mark account) and,
      for a bound market, the platform config. */
  marketRecordIndex: number;
  /** The market authority or the venue admin. */
  signerAccountBytes: Uint8Array;
  /** The market's config account: needed when the bundle is stored (and
      created with stateProof when it does not exist).  Absent = 0xffff. */
  configAccountBytes?: Uint8Array;
  /** ORACLE: the bundle's feed.  Absent = 0xffff. */
  oracleFeedAccountBytes?: Uint8Array;
  /** PERP_CONFIG_PROPOSE_FLAG_*. */
  flags?: number;
  bundle: PerpConfigBundle;
  /** Creation proof of the config account (only when it does not exist). */
  stateProof?: Uint8Array;
}

/** market_config_propose (0x33): applies a bundle that only reduces risk
    (or any under a zero timelock) at once, otherwise stores it in the
    config account until the timelock passes (perpConfigProposePreview). */
export function createPerpMarketConfigProposeInstruction(args: PerpMarketConfigProposeArgs): InstructionData {
  const flags = assertU8(args.flags ?? 0, 'flags');
  if (flags & ~(PERP_CONFIG_PROPOSE_FLAG_EMERGENCY | PERP_CONFIG_PROPOSE_FLAG_GRADUATION)) throw new Error(`unknown market config propose flags ${flags}`);
  const bundle = encodePerpConfigBundle(args.bundle);
  return async (context) => {
    const builder = new MarketConfigProposeInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_flags(flags)
      .set_reserved0(0)
      .set_signer_account_idx(accountIndex(context, args.signerAccountBytes))
      .set_config_account_idx(optionalAccountIndex(context, args.configAccountBytes))
      .set_oracle_feed_account_idx(optionalAccountIndex(context, args.oracleFeedAccountBytes))
      .set_reserved1(0)
      .set_bundle(bundle);
    builder.proof().write(args.stateProof ?? new Uint8Array(0)).finish();
    return buildPerpInstruction('market_config_propose', builder.build());
  };
}

/** market_config_apply (0x34), permissionless: applies the stored bundle
    once due (CONFIG_NOT_DUE before), or discards a graduation bundle of a
    market that can no longer graduate.  The record names the market's
    current feed; oracleFeedAccountBytes the bundle's new one.  An apply
    (or propose) that closes a due funding round must be alone in its
    transaction, records aside, as funding_update (FUNDING_UPDATE_NOT_ALONE). */
export function createPerpMarketConfigApplyInstruction(args: {
  marketRecordIndex: number;
  configAccountBytes: Uint8Array;
  oracleFeedAccountBytes?: Uint8Array;
}): InstructionData {
  return async (context) => {
    const payload = new MarketConfigApplyInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_config_account_idx(accountIndex(context, args.configAccountBytes))
      .set_oracle_feed_account_idx(optionalAccountIndex(context, args.oracleFeedAccountBytes))
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('market_config_apply', payload);
  };
}

/** market_config_cancel (0x35): the market authority or the venue admin
    drops the stored bundle. */
export function createPerpMarketConfigCancelInstruction(args: {
  marketRecordIndex: number;
  signerAccountBytes: Uint8Array;
  configAccountBytes: Uint8Array;
}): InstructionData {
  return async (context) => {
    const payload = new MarketConfigCancelInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_signer_account_idx(accountIndex(context, args.signerAccountBytes))
      .set_config_account_idx(accountIndex(context, args.configAccountBytes))
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('market_config_cancel', payload);
  };
}

/** exchange_config_set (0x36): the venue (exchange) admin sets the venue's
    market config bounds, which only tighten (perpExchangeConfigSetProblem). */
export function createPerpExchangeConfigSetInstruction(args: {
  exchangeMetaAccountBytes: Uint8Array;
  exchangeAdminAccountBytes: Uint8Array;
  bounds: PerpConfigBounds;
}): InstructionData {
  const bounds = encodePerpConfigBounds(args.bounds);
  return async (context) => {
    const payload = new ExchangeConfigSetInstructionBuilder()
      .set_reserved0(0)
      .set_exchange_meta_account_idx(accountIndex(context, args.exchangeMetaAccountBytes))
      .set_exchange_admin_account_idx(accountIndex(context, args.exchangeAdminAccountBytes))
      .set_reserved1(0)
      .set_bounds(bounds)
      .build();
    return buildPerpInstruction('exchange_config_set', payload);
  };
}

/** platform_bounds_set (0x37): the platform admin sets the market config
    bounds of bound markets: tightened fields apply at once, a loosening
    waits the platform's timelock (perpPlatformBoundsAfterSet). */
export function createPerpPlatformBoundsSetInstruction(args: {
  platformConfigAccountBytes: Uint8Array;
  adminAccountBytes: Uint8Array;
  bounds: PerpConfigBounds;
}): InstructionData {
  const bounds = encodePerpConfigBounds(args.bounds);
  return async (context) => {
    const payload = new PlatformBoundsSetInstructionBuilder()
      .set_reserved0(0)
      .set_platform_config_account_idx(accountIndex(context, args.platformConfigAccountBytes))
      .set_admin_account_idx(accountIndex(context, args.adminAccountBytes))
      .set_reserved1(0)
      .set_bounds(bounds)
      .build();
    return buildPerpInstruction('platform_bounds_set', payload);
  };
}

/** market_authority_propose (0x38): the market authority or the venue admin
    names the next market authority (a pubkey; all zero cancels); it takes
    over when it signs market_authority_accept. */
export function createPerpMarketAuthorityProposeInstruction(args: {
  marketRecordIndex: number;
  signerAccountBytes: Uint8Array;
  newAuthority: Uint8Array;
}): InstructionData {
  if (args.newAuthority.length !== 32) throw new Error('newAuthority must be 32 bytes');
  return async (context) => {
    const payload = new MarketAuthorityProposeInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_signer_account_idx(accountIndex(context, args.signerAccountBytes))
      .set_reserved0(0)
      .set_new_authority(args.newAuthority)
      .build();
    return buildPerpInstruction('market_authority_propose', payload);
  };
}

/** market_authority_accept (0x39): the proposed authority signs and becomes
    the market authority. */
export function createPerpMarketAuthorityAcceptInstruction(args: { marketRecordIndex: number; newAuthorityAccountBytes: Uint8Array }): InstructionData {
  return async (context) => {
    const payload = new MarketAuthorityAcceptInstructionBuilder()
      .set_market_record_idx(assertU8(args.marketRecordIndex, 'marketRecordIndex'))
      .set_new_authority_account_idx(accountIndex(context, args.newAuthorityAccountBytes))
      .set_reserved0(0)
      .build();
    return buildPerpInstruction('market_authority_accept', payload);
  };
}
