import { Pubkey, type Account } from '@thru/sdk';
import {
  PERP_DEFAULT_MARKET_RECORD_INDEX,
  PERP_MARGIN_MAX_RECORDS,
  derivePerpPlatformConfigAddress,
  estimatePerpOrderStateUnits,
  parsePerpCbookHeader,
  parsePerpOrderArenaAccount,
  parsePerpMarketAccount,
  parsePerpArenaFill,
  perpArenaFillFromArena,
  perpArenaGrowth,
  perpArenaHeadSize,
  perpMarketAccountAddresses,
  perpMarketReadOnlyAddresses,
  PERP_CONFIG_ORACLE,
  PERP_CONFIG_PROPOSE_FLAG_EMERGENCY,
  PERP_CONFIG_PROPOSE_FLAG_GRADUATION,
  PERP_MARKET_CONFIG_FLAG_GRAD_BUNDLE,
  PERP_MARKET_CONFIG_STATE_UNITS,
  type InstructionData,
  type PerpArenaFill,
  type PerpCbookHeader,
  type PerpConfigBounds,
  type PerpConfigBundle,
  type PerpFeeParams,
  type PerpPlatformParams,
  type PerpMarginAccount,
  type PerpMarket,
  type PerpOrderEntry,
  type PerpOrderSide,
  type PerpOrderType,
} from '../index';
import { bytesToHex, encodePerpInstructions, perpConfigBoundsToSpec, perpConfigBundleToSpec, perpPlatformParamsToSpec, type PerpInstructionSpec } from './instructions';
import { readAccount, type ReadAccountOptions, type ThruClient } from './rpc';

/* Perp transactions as instruction specs plus their account lists.

   Every builder returns a PerpTransaction: the instructions (JSON specs,
   see instructions.ts), the read-write and read-only accounts besides the
   fee payer and the program, and the state units to request.  Its
   `instructionData` encodes the specs against whatever account order the
   signer settles on, so the same transaction signs with a local key
   (transactions.build: fee payer, program, sorted read-write, sorted
   read-only) or through a wallet (its fee payer and wallet program first,
   the perp program among the read-only accounts).

   Every trading instruction shares one market record at
   PERP_DEFAULT_MARKET_RECORD_INDEX that names the market's oracle feed.

   Cross margin: a seat linked into a margin account (seat.cross) needs the
   account's margin record in every transaction that takes a margin
   decision about it, and the program reads every linked market's seat
   arena and oracle feed through it.

   Platform fees: a market bound to the platform (market.platformBound,
   PerpMarketFees.platformBound) fills only when its record names the
   platform config, so ordersTx, marketSetFeesTx and marketSetFeesV2Tx add
   it (read-only, derivePerpPlatformConfigAddress of deployment.perpProgram,
   or deployment.platformConfig) for a bound market; `{ platformConfig }`
   forces it (true, or an address) or leaves it out (false).  The platform
   admin's own transactions are at the end of this file.  Pass `{ margin }` (a
   PerpCrossAccountRef: the account and its links in link order, each with
   its market's feed; perpCrossAccountRef builds it from the parsed
   account) to ordersTx, depositTx, withdrawTx, modifyOrderTx and
   liquidateTx: the margin record (index 0) goes first and the account,
   the other markets' seat arenas and every feed join the read-only
   accounts.  A cancel, a deposit or a reducing modify takes no margin
   decision, but carrying the record is harmless and keeps one shape for
   every cross transaction. */

export interface MarketRef {
  deployment: {
    exchangeMeta: string;
    tokenProgram: string;
    /** The perp program: the platform config is its program-defined address of seed "platform_config". */
    perpProgram?: string;
    /** The platform config's address (else derived from perpProgram). */
    platformConfig?: string;
  };
  market: {
    seatArena: string;
    orderArena: string;
    bidsCbook: string;
    asksCbook: string;
    quoteVault: string;
    oracleFeed: string;
    /** The market pays platform fees (PerpMarketFees.platformBound): its
        order and fee-set transactions name the platform config. */
    platformBound?: boolean;
  };
}

/** The parts every perp transaction has (the tools' and the app's submit paths take this). */
export interface PerpTxParts {
  instructionData: InstructionData;
  readWrite: string[];
  readOnly: string[];
  /** State growth to reserve, in 4 KiB units per account; the runtime
      default (1) when absent. */
  stateUnits?: number;
}

/** An unsigned perp transaction: JSON-serialisable but for instructionData,
    which JSON.stringify drops (rebuild it with perpTransactionFromJSON). */
export interface PerpTransaction extends PerpTxParts {
  /** What it does, e.g. "buy 2 lots of BTC-UUSD at 84250". */
  label: string;
  instructions: PerpInstructionSpec[];
}

/** JSON form of a PerpTransaction. */
export interface PerpTransactionJSON {
  label: string;
  instructions: PerpInstructionSpec[];
  readWrite: string[];
  readOnly: string[];
  stateUnits?: number;
}

export interface OrderRequest {
  side: PerpOrderSide;
  /** Default gtc; alo is post-only. */
  orderType?: PerpOrderType;
  /** Quote atoms per base atom, multiple of the tick size. */
  price: bigint;
  /** Base atoms, multiple of the lot size. */
  quantity: bigint;
  clientId?: Uint8Array;
  /** Default: never (i64 max). */
  expirationTime?: bigint;
}

export interface CancelRequest {
  orderEntryIndex: number;
  orderId: bigint;
}

/** A margin account as a margin record names it: every link in the
    account's order, the market's seat arena and its oracle feed. */
export interface CrossAccountRef {
  address: string;
  links: Array<{ seatArena: string; oracleFeed?: string }>;
}

export type PerpCrossAccountRef = CrossAccountRef;

/** A builder code: the fee seat an order transaction's market record
    names and the rate it pays it, ppm of filled notional (capped by the
    market's builder cap).  The seat authority signs it with the record. */
export interface PerpBuilderCode {
  builderSeatIndex: number;
  feePpm: number;
}

export interface PerpTxOptions {
  /** The seat's margin account, when the seat is cross. */
  margin?: CrossAccountRef;
  /** ordersTx only: the builder its orders pay as taker, and that its
      resting orders carry as maker. */
  builder?: PerpBuilderCode;
  /** Name the platform config in the market record: true (the derived
      address) or an address forces it, false leaves it out; by default
      ordersTx and the fee setters add it for a bound market. */
  platformConfig?: boolean | string;
  label?: string;
}

/** The platform config's address for a deployment: deployment.platformConfig,
    or the program-defined address of deployment.perpProgram. */
export function perpPlatformConfigAddress(ref: Pick<MarketRef, 'deployment'>): string {
  if (ref.deployment.platformConfig) return ref.deployment.platformConfig;
  if (ref.deployment.perpProgram) return derivePerpPlatformConfigAddress(ref.deployment.perpProgram).address;
  throw new Error('the platform config address is unknown: set deployment.platformConfig or deployment.perpProgram');
}

/** The platform config a market's transaction names (see PerpTxOptions.platformConfig), or undefined. */
export function perpPlatformConfigFor(ref: MarketRef, options: Pick<PerpTxOptions, 'platformConfig'> = {}): string | undefined {
  const force = options.platformConfig;
  if (force === false) return undefined;
  if (typeof force === 'string') return force;
  if (force === true || ref.market.platformBound) return perpPlatformConfigAddress(ref);
  return undefined;
}

/** A margin account's record shape from its parsed account
    (parsePerpMarginAccount / decode.marginAccount) and the markets it may
    link: every link's oracle feed is required (the program reads the mark
    of every linked market with a position or orders). */
export function perpCrossAccountRef(
  address: string,
  account: { links: readonly Pick<PerpMarginAccount['links'][number], 'market'>[] },
  markets: Iterable<{ seatArena: string; oracleFeed: string }> | ((seatArena: string) => string | undefined),
): CrossAccountRef {
  const feedOf =
    typeof markets === 'function'
      ? markets
      : (() => {
          const map = new Map<string, string>();
          for (const market of markets) map.set(market.seatArena, market.oracleFeed);
          return (seatArena: string) => map.get(seatArena);
        })();
  return {
    address,
    links: account.links.map((link) => {
      const oracleFeed = feedOf(link.market);
      if (!oracleFeed) throw new Error(`margin account ${address} links market ${link.market}, whose oracle feed is unknown`);
      return { seatArena: link.market, oracleFeed };
    }),
  };
}

export function marketAccountAddresses(market: MarketRef['market']): string[] {
  return perpMarketAccountAddresses(market);
}

/** Read-only accounts every trading transaction carries: the exchange meta
    and the oracle feed. */
export function marketReadOnlyAddresses(ref: MarketRef): string[] {
  return perpMarketReadOnlyAddresses({ exchangeMeta: ref.deployment.exchangeMeta, oracleFeed: ref.market.oracleFeed });
}

/** A transaction from specs. */
export function perpTransaction(label: string, instructions: PerpInstructionSpec[], readWrite: string[], readOnly: string[], stateUnits?: number): PerpTransaction {
  return {
    label,
    instructions,
    readWrite: dedupe(readWrite),
    readOnly: dedupe(readOnly).filter((address) => !readWrite.includes(address)),
    ...(stateUnits === undefined ? {} : { stateUnits }),
    instructionData: encodePerpInstructions(instructions),
  };
}

export function perpTransactionToJSON(tx: PerpTransaction): PerpTransactionJSON {
  return {
    label: tx.label,
    instructions: tx.instructions,
    readWrite: tx.readWrite,
    readOnly: tx.readOnly,
    ...(tx.stateUnits === undefined ? {} : { stateUnits: tx.stateUnits }),
  };
}

export function perpTransactionFromJSON(json: PerpTransactionJSON): PerpTransaction {
  if (!json || !Array.isArray(json.instructions) || !Array.isArray(json.readWrite) || !Array.isArray(json.readOnly)) {
    throw new Error('not a perp transaction JSON object (label, instructions, readWrite, readOnly)');
  }
  return perpTransaction(json.label ?? 'perp transaction', json.instructions, json.readWrite, json.readOnly, json.stateUnits);
}

/** The account order of a transaction a key signs (transactions.build, and
    the LiteVM builder): the fee payer, the program, then the read-write
    and the read-only accounts each sorted by their bytes. */
export function perpTransactionAccountOrder(tx: Pick<PerpTxParts, 'readWrite' | 'readOnly'>, feePayer: string, programAddress: string): string[] {
  const sorted = (addresses: string[]) =>
    dedupe(addresses)
      .filter((address) => address !== feePayer && address !== programAddress)
      .map((address) => ({ address, bytes: Pubkey.from(address).toBytes() }))
      .sort((a, b) => {
        for (let i = 0; i < 32; i++) if (a.bytes[i] !== b.bytes[i]) return a.bytes[i]! - b.bytes[i]!;
        return 0;
      })
      .map((entry) => entry.address);
  const readWrite = sorted(tx.readWrite);
  return [feePayer, programAddress, ...readWrite, ...sorted(tx.readOnly.filter((address) => !readWrite.includes(address)))];
}

/** The instruction bytes of a transaction a key signs (fee payer
    `feePayer`), and its account order. */
export async function encodePerpTransaction(tx: PerpTxParts, feePayer: string, programAddress: string): Promise<{ accounts: string[]; data: Uint8Array }> {
  const accounts = perpTransactionAccountOrder(tx, feePayer, programAddress);
  const data = await tx.instructionData({
    getAccountIndex(pubkey: Uint8Array) {
      const index = accounts.indexOf(Pubkey.from(pubkey).toThruFmt());
      if (index < 0) throw new Error(`account ${Pubkey.from(pubkey).toThruFmt()} is not in the transaction`);
      return index;
    },
  });
  return { accounts, data };
}

/* Records ************************************************************************/

type MarketRecordSpec = Extract<PerpInstructionSpec, { ix: 'market_record' }>;

function baseRecord(ref: MarketRef, marketRecordIndex = PERP_DEFAULT_MARKET_RECORD_INDEX): MarketRecordSpec {
  return {
    ix: 'market_record',
    marketRecordIndex,
    seatArena: ref.market.seatArena,
    orderArena: ref.market.orderArena,
    bidsCbook: ref.market.bidsCbook,
    asksCbook: ref.market.asksCbook,
    exchangeMeta: ref.deployment.exchangeMeta,
  };
}

/** The market record of a seat's trading instruction; `withVault` adds the
    token program and quote vault for deposits and withdrawals. */
export function marketRecordSpec(ref: MarketRef, seatAuthority: string, seatIndex: number, withVault: boolean): MarketRecordSpec {
  return {
    ...baseRecord(ref),
    seatAuthority,
    seatIndex,
    ...(withVault ? { tokenProgram: ref.deployment.tokenProgram, quoteVault: ref.market.quoteVault } : {}),
    oracleFeed: ref.market.oracleFeed,
  };
}

/** marketRecordSpec as instruction data (kept for callers of the old API). */
export function marketRecord(ref: MarketRef, seatAuthority: string, seatIndex: number, withVault: boolean): InstructionData {
  return encodePerpInstructions([marketRecordSpec(ref, seatAuthority, seatIndex, withVault)]);
}

function marginRecordSpec(exchangeMeta: string, account: CrossAccountRef, marginRecordIndex: number): PerpInstructionSpec {
  if (marginRecordIndex < 0 || marginRecordIndex >= PERP_MARGIN_MAX_RECORDS) throw new Error(`margin record index must be 0..${PERP_MARGIN_MAX_RECORDS - 1}`);
  return {
    ix: 'margin_record',
    marginRecordIndex,
    marginAccount: account.address,
    exchangeMeta,
    entries: account.links.map((link) => (link.oracleFeed ? { seatArena: link.seatArena, oracleFeed: link.oracleFeed } : { seatArena: link.seatArena })),
  };
}

/** `tx` preceded by `account`'s margin record (index `marginRecordIndex`,
    default 0).  The account, its linked markets and feeds and the exchange
    meta join the read-only accounts (the account read-write when `writable`: link and
    unlink write it). */
export function withMarginRecord(tx: PerpTransaction, ref: { deployment: Pick<MarketRef['deployment'], 'exchangeMeta'> }, account: CrossAccountRef, writable = false, marginRecordIndex = 0): PerpTransaction {
  const readWrite = [...tx.readWrite];
  const readOnly = [...tx.readOnly];
  const seen = new Set([...readWrite, ...readOnly]);
  if (writable && !seen.has(account.address)) {
    readWrite.push(account.address);
    seen.add(account.address);
  }
  /* The record verifies the exchange meta (its status flags gate the
     account's withdrawals, links and transfers). */
  for (const address of [account.address, ...account.links.flatMap((link) => (link.oracleFeed ? [link.seatArena, link.oracleFeed] : [link.seatArena])), ref.deployment.exchangeMeta]) {
    if (seen.has(address)) continue;
    seen.add(address);
    readOnly.push(address);
  }
  return perpTransaction(tx.label, [marginRecordSpec(ref.deployment.exchangeMeta, account, marginRecordIndex), ...tx.instructions], readWrite, readOnly, tx.stateUnits);
}

function crossAware(tx: PerpTransaction, ref: MarketRef, options: PerpTxOptions): PerpTransaction {
  const labelled = options.label ? { ...tx, label: options.label } : tx;
  if (!options.margin) return labelled;
  if (!options.margin.links.some((link) => link.seatArena === ref.market.seatArena)) {
    throw new Error(`margin account ${options.margin.address} does not link market ${ref.market.seatArena}`);
  }
  return withMarginRecord(labelled, ref, options.margin);
}

/* Seats and collateral **********************************************************/

export interface SeatCreateOptions {
  /** The authority's quote token account.  Required when the market has a
      seat bond (seat_create takes it from this wallet into the vault); with
      it the transaction always names the bond accounts. */
  wallet?: { address: string };
  /** The market's seat bond (PerpMarket.seatBond), when known: a nonzero
      one without `wallet` throws (the program would fail with SEAT_BOND). */
  seatBond?: bigint;
  /** The seat arena's fill (parsePerpArenaFill): a full arena grows and
      the transaction requests the state units. */
  seatArena?: PerpArenaFill;
}

/** Seat creation: the record names the authority but has no seat index yet.
    A market with a seat bond takes it from `options.wallet` (the record
    then carries the token program and vault, as a deposit's does) into the
    vault, held outside the seat's collateral (the seat starts with none)
    until seat_close refunds it; a full seat arena grows, paid by this
    transaction (options.seatArena gives the state units). */
export function seatCreateTx(ref: MarketRef, authority: string, options: SeatCreateOptions = {}): PerpTransaction {
  const { wallet, seatBond, seatArena } = options;
  if (seatBond && !wallet) {
    throw new Error(`market ${ref.market.seatArena} takes a seat bond of ${seatBond} quote atoms: give the wallet it comes from`);
  }
  const record: MarketRecordSpec = wallet ? { ...baseRecord(ref), tokenProgram: ref.deployment.tokenProgram, quoteVault: ref.market.quoteVault } : baseRecord(ref);
  const stateUnits = seatArena ? perpArenaGrowth('seat', seatArena, 1).stateUnits : 0;
  return perpTransaction(
    seatBond ? `create seat (bond ${seatBond})` : 'create seat',
    [
      record,
      {
        ix: 'seat_create',
        marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
        seatAuthority: authority,
        ...(wallet ? { from: wallet.address, to: ref.market.quoteVault } : {}),
      },
    ],
    wallet ? [...marketAccountAddresses(ref.market), wallet.address, ref.market.quoteVault] : marketAccountAddresses(ref.market),
    wallet ? [ref.deployment.exchangeMeta, ref.deployment.tokenProgram] : [ref.deployment.exchangeMeta],
    stateUnits || undefined,
  );
}

/** What seatCreateTx needs from the chain, from one short read of the seat
    arena (the market header and the arena header): the market's seat
    bond (the market itself) and the arena's fill. */
export async function readSeatCreateState(
  sdk: Pick<ThruClient, 'accounts'>,
  market: { seatArena: string },
  options: ReadAccountOptions = {},
): Promise<{ market: PerpMarket; seatArena: PerpArenaFill }> {
  const head = await readAccount(sdk, market.seatArena, { ...options, dataSlice: { offset: 0, length: perpArenaHeadSize('seat') } });
  return { market: parsePerpMarketAccount(head), seatArena: parsePerpArenaFill('seat', head) };
}

/** seat_close: the authority's seat (flat, no resting orders, not linked
    into a margin account, not a builder fee seat) leaves the market; its
    whole collateral and its bond (a bonded seat) go from the vault to
    `wallet` and its index is freed
    for a later seat_create.  Withdrawals must be open (market and exchange
    status, no bad debt, no dated settlement pending). */
export function seatCloseTx(ref: MarketRef, authority: string, seatIndex: number, wallet: { address: string }, options: Pick<PerpTxOptions, 'label'> = {}): PerpTransaction {
  return crossAware(
    perpTransaction(
      `close seat #${seatIndex}`,
      [marketRecordSpec(ref, authority, seatIndex, true), { ix: 'seat_close', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, from: ref.market.quoteVault, to: wallet.address }],
      [...marketAccountAddresses(ref.market), wallet.address, ref.market.quoteVault],
      [...marketReadOnlyAddresses(ref), ref.deployment.tokenProgram],
    ),
    ref,
    options,
  );
}

function collateralTx(ref: MarketRef, authority: string, seatIndex: number, wallet: { address: string }, deposit: boolean, amount: bigint, options: PerpTxOptions): PerpTransaction {
  const spec: PerpInstructionSpec = {
    ix: deposit ? 'token_deposit' : 'token_withdraw',
    marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
    tokenProgram: ref.deployment.tokenProgram,
    from: deposit ? wallet.address : ref.market.quoteVault,
    to: deposit ? ref.market.quoteVault : wallet.address,
    amount: amount.toString(),
  };
  return crossAware(
    perpTransaction(
      `${deposit ? 'deposit' : 'withdraw'} ${amount}`,
      [marketRecordSpec(ref, authority, seatIndex, true), spec],
      [...marketAccountAddresses(ref.market), wallet.address, ref.market.quoteVault],
      [...marketReadOnlyAddresses(ref), ref.deployment.tokenProgram],
    ),
    ref,
    options,
  );
}

/** Moves `amount` quote atoms from the wallet's token account into the seat. */
export function depositTx(ref: MarketRef, authority: string, seatIndex: number, wallet: { address: string }, amount: bigint, options: PerpTxOptions = {}): PerpTransaction {
  return collateralTx(ref, authority, seatIndex, wallet, true, amount, options);
}

/** Moves `amount` quote atoms from the seat to the wallet's token account.
    The program settles the seat's funding first and checks free margin
    (over the whole account for a cross seat, whose balance may go
    negative): no settle_funding is needed before it. */
export function withdrawTx(ref: MarketRef, authority: string, seatIndex: number, wallet: { address: string }, amount: bigint, options: PerpTxOptions = {}): PerpTransaction {
  return collateralTx(ref, authority, seatIndex, wallet, false, amount, options);
}

/* Orders ************************************************************************/

/** The book an order transaction is sized against: the market's tick size,
    both cbooks (null when unreadable) and, when the transaction cancels,
    the order arena's active entries. See readOrderBookState. */
export interface OrderBookState {
  tickSize: bigint;
  bidsCbook: PerpCbookHeader | null;
  asksCbook: PerpCbookHeader | null;
  restingOrders?: PerpOrderEntry[];
  /** The order arena's fill: a full arena grows when an order rests. */
  orderArena?: PerpArenaFill;
}

/** Reads what ordersTx needs to request state units: both cbooks and the
    order arena (with `withOrders` all of it, for the cancels and an exact
    free count; else only its header, which tells whether it is full).  A
    part that cannot be read is left out (its growth is then not counted)
    rather than failing the order: the program is the authority and the
    estimate only has to cover the growth. */
export async function readOrderBookState(
  sdk: Pick<ThruClient, 'accounts'>,
  market: { tickSize: string | bigint; bidsCbook: string; asksCbook: string; orderArena: string },
  options: ReadAccountOptions & { withOrders?: boolean } = {},
): Promise<OrderBookState> {
  const read = async <T>(address: string, parse: (account: Account) => T): Promise<T | null> => {
    try {
      return parse(await readAccount(sdk, address, options));
    } catch {
      return null;
    }
  };
  const readHead = async (): Promise<PerpArenaFill | null> => {
    try {
      /* Not the archived state: that read costs another round trip on the
         order's critical path (an archived arena is restored before the
         order anyway, and is then counted as not full). */
      return parsePerpArenaFill('order', await readAccount(sdk, market.orderArena, { ...options, archived: false, dataSlice: { offset: 0, length: perpArenaHeadSize('order') } }));
    } catch {
      return null;
    }
  };
  const [bidsCbook, asksCbook, arena, head] = await Promise.all([
    read(market.bidsCbook, parsePerpCbookHeader),
    read(market.asksCbook, parsePerpCbookHeader),
    options.withOrders ? read(market.orderArena, parsePerpOrderArenaAccount) : Promise.resolve(null),
    options.withOrders ? Promise.resolve(null) : readHead(),
  ]);
  const orderArena = arena ? perpArenaFillFromArena(arena) : head;
  return {
    tickSize: BigInt(market.tickSize),
    bidsCbook,
    asksCbook,
    ...(arena ? { restingOrders: arena.orders } : {}),
    ...(orderArena ? { orderArena } : {}),
  };
}

/** Cancels then new orders, atomically, each preceded by the one record.
    With `book` the transaction requests the state units resting the orders
    grows the cbooks and a full order arena by (estimatePerpOrderStateUnits);
    without it none, so an order outside a side's level range, or one that
    rests in a full order arena, fails with SU_EXHAUSTED. */
export function ordersTx(
  ref: MarketRef,
  authority: string,
  seatIndex: number,
  orders: OrderRequest[],
  cancels: CancelRequest[] = [],
  book?: OrderBookState,
  options: PerpTxOptions = {},
): PerpTransaction {
  const platformConfig = perpPlatformConfigFor(ref, options);
  const record = { ...marketRecordSpec(ref, authority, seatIndex, false), ...(platformConfig ? { platformConfig } : {}) };
  const instructions: PerpInstructionSpec[] = [
    options.builder ? { ...record, builderSeatIndex: options.builder.builderSeatIndex, builderFeePpm: options.builder.feePpm } : record,
  ];
  for (const cancel of cancels) instructions.push(cancelSpec(cancel));
  for (const order of orders) {
    instructions.push({
      ix: 'create_order_entry',
      marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
      side: order.side,
      orderType: order.orderType ?? 'gtc',
      price: order.price.toString(),
      quantity: order.quantity.toString(),
      ...(order.expirationTime === undefined ? {} : { expirationTime: order.expirationTime.toString() }),
      ...(order.clientId ? { clientId: bytesToHex(order.clientId) } : {}),
    });
  }
  const label =
    [
      ...cancels.map((cancel) => `cancel #${cancel.orderId}`),
      ...orders.map((order) => `${order.side} ${order.orderType ?? 'gtc'} ${order.quantity} @ ${order.price}`),
    ].join(', ') || 'no-op';
  const stateUnits = book ? estimatePerpOrderStateUnits({ ...book, cancels, orders }).stateUnits : undefined;
  const readOnly = [...marketReadOnlyAddresses(ref), ...(platformConfig ? [platformConfig] : [])];
  return crossAware(perpTransaction(label, instructions, marketAccountAddresses(ref.market), readOnly, stateUnits), ref, options);
}

function cancelSpec(cancel: CancelRequest): PerpInstructionSpec {
  return {
    ix: 'modify_order_entry',
    marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
    orderEntryIndex: cancel.orderEntryIndex,
    quantity: '0',
    expirationTime: '0',
    orderId: cancel.orderId.toString(),
  };
}

/** Cancels the given resting orders of the seat (ordersTx without orders). */
export function cancelOrdersTx(ref: MarketRef, authority: string, seatIndex: number, cancels: CancelRequest[], options: PerpTxOptions = {}): PerpTransaction {
  if (!cancels.length) throw new Error('nothing to cancel');
  return ordersTx(ref, authority, seatIndex, [], cancels, undefined, options);
}

export interface ModifyRequest extends CancelRequest {
  /** The new quantity in base atoms: at most the order's current one (0 cancels). */
  quantity: bigint;
  /** The new expiration time (default: never). */
  expirationTime?: bigint;
  /** Fail instead of clamping when quantity is out of range. */
  failIfOutOfRange?: boolean;
}

/** Reduces (or re-dates) resting orders; the program refuses an increase. */
export function modifyOrderTx(ref: MarketRef, authority: string, seatIndex: number, modifies: ModifyRequest[], options: PerpTxOptions = {}): PerpTransaction {
  if (!modifies.length) throw new Error('nothing to modify');
  const instructions: PerpInstructionSpec[] = [marketRecordSpec(ref, authority, seatIndex, false)];
  for (const modify of modifies) {
    instructions.push({
      ix: 'modify_order_entry',
      marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
      orderEntryIndex: modify.orderEntryIndex,
      quantity: modify.quantity.toString(),
      expirationTime: (modify.expirationTime ?? 9_223_372_036_854_775_807n).toString(),
      orderId: modify.orderId.toString(),
      ...(modify.failIfOutOfRange ? { failIfOutOfRange: true } : {}),
    });
  }
  const label = modifies.map((modify) => `modify #${modify.orderId} to ${modify.quantity}`).join(', ');
  return crossAware(perpTransaction(label, instructions, marketAccountAddresses(ref.market), marketReadOnlyAddresses(ref)), ref, options);
}

/* Liquidation *********************************************************************/

export interface LiquidateOptions extends PerpTxOptions {
  /** The target's margin account when the target seat is cross (margin record 0). */
  target?: CrossAccountRef;
  /** The liquidator's own account when the liquidator's seat is cross
      (margin record 1; `margin` is accepted as an alias). */
  liquidator?: CrossAccountRef;
}

/** The signer's seat liquidates `targetSeatIndex`: the target's resting
    orders are cancelled and its position moves to the liquidator at the
    mark (clamped to an isolated target's bankruptcy price), plus the
    liquidation fee.  A cross target needs its account's margin record, a
    cross liquidator its own.  Fails with NOT_LIQUIDATABLE (-215) while the
    target's equity covers its maintenance margin, INSUFFICIENT_COLLATERAL
    (-403) when the liquidator cannot carry the position. */
export function liquidateTx(ref: MarketRef, authority: string, seatIndex: number, targetSeatIndex: number, options: LiquidateOptions = {}): PerpTransaction {
  let tx = perpTransaction(
    options.label ?? `liquidate seat #${targetSeatIndex}`,
    [
      marketRecordSpec(ref, authority, seatIndex, false),
      { ix: 'liquidate', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, targetSeatIndex },
    ],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
  const liquidator = options.liquidator ?? options.margin;
  if (liquidator) tx = withMarginRecord(tx, ref, liquidator, false, 1);
  if (options.target) tx = withMarginRecord(tx, ref, options.target, false, 0);
  return tx;
}

/** Liquidation of a cross seat: the target's margin record (index 0), the
    liquidator's market record and the liquidation. */
export function crossLiquidateTx(ref: MarketRef, authority: string, seatIndex: number, targetSeatIndex: number, account: CrossAccountRef): PerpTransaction {
  return liquidateTx(ref, authority, seatIndex, targetSeatIndex, { target: account });
}

/* Margin accounts **********************************************************************/

/** Creates margin account `accountId` of `owner` on `vault` (its address
    derivePerpMarginAccountAddress); `proof` is the account's creation proof.
    The owner is carried read-only: `margin_account_create` encodes its
    index and the program reads the account, it does not write it (the
    margin account itself is the writable one). */
export function marginAccountCreateTx(
  deployment: { exchangeMeta: string },
  owner: string,
  vault: string,
  margin: { address: string },
  accountId: number,
  proof: Uint8Array,
): PerpTransaction {
  void deployment;
  return perpTransaction(
    `create margin account ${accountId}`,
    [{ ix: 'margin_account_create', owner, marginAccount: margin.address, vault, accountId, proof: bytesToHex(proof) }],
    [margin.address],
    [owner, vault],
    1,
  );
}

/** Links (or unlinks) the owner's seat in `ref` into (out of) the margin
    account, whose record lists its links before the change.  A link needs
    the market on the account's vault (MARGIN_VAULT_MISMATCH otherwise) and
    the account with the new seat to meet initial margin; an unlink a flat
    seat with a nonnegative balance. */
export function marginLinkTx(ref: MarketRef, owner: string, seatIndex: number, account: CrossAccountRef, link: boolean): PerpTransaction {
  const spec: PerpInstructionSpec = { ix: link ? 'margin_link' : 'margin_unlink', marginRecordIndex: 0, marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX };
  return withMarginRecord(
    perpTransaction(
      `${link ? 'link' : 'unlink'} seat #${seatIndex}`,
      [marketRecordSpec(ref, owner, seatIndex, false), spec],
      marketAccountAddresses(ref.market),
      marketReadOnlyAddresses(ref),
    ),
    ref,
    account,
    true,
  );
}

/** Moves collateral between two linked seats of the account (a ledger move
    in the shared vault): both seat arenas are written.  The owner is
    carried read-only: `margin_transfer` encodes its index and the program
    reads the account to check it against the margin record's. */
export function marginTransferTx(
  deployment: { exchangeMeta: string },
  owner: string,
  account: CrossAccountRef,
  fromLink: number,
  toLink: number,
  amount: bigint,
): PerpTransaction {
  const from = account.links[fromLink];
  const to = account.links[toLink];
  if (!from || !to || fromLink === toLink) throw new Error(`margin transfer links ${fromLink} -> ${toLink} are not two links of the account`);
  const base = perpTransaction(
    `move ${amount} from link ${fromLink} to link ${toLink}`,
    [{ ix: 'margin_transfer', marginRecordIndex: 0, fromLink, toLink, owner, amount: amount.toString() }],
    [from.seatArena, to.seatArena],
    [owner],
  );
  return withMarginRecord(base, { deployment }, account);
}

/* Funding ******************************************************************************/

/** The record funding needs: the market accounts and the oracle feed, no
    seat (funding_update and settle_funding are permissionless), plus the
    market authority for the market authority's instructions. */
function fundingRecord(ref: MarketRef, marketAuthority?: string, marketRecordIndex = PERP_DEFAULT_MARKET_RECORD_INDEX): MarketRecordSpec {
  return {
    ...baseRecord(ref, marketRecordIndex),
    ...(marketAuthority ? { marketAuthority } : {}),
    oracleFeed: ref.market.oracleFeed,
  };
}

/** Funding crank: runs a due hourly round and a due premium sample; anyone
    may send it.  `settleSeats` then settles those seats in the same
    transaction (settle_funding, also permissionless), so seats that never
    trade still pay.  No order instruction may share the transaction
    (FUNDING_UPDATE_NOT_ALONE).  Rejected with FUNDING_DISABLED (-217) on a
    market without funding, ORACLE_STALE while the feed is stale. */
export function fundingUpdateTx(ref: MarketRef, settleSeats: number[] = []): PerpTransaction {
  return perpTransaction(
    'funding update',
    [
      fundingRecord(ref),
      { ix: 'funding_update', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX },
      ...settleSeats.map((targetSeatIndex): PerpInstructionSpec => ({ ix: 'settle_funding', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, targetSeatIndex })),
    ],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/** Settles seats' funding in one market (settle_funding, permissionless:
    any seat).  The program settles a seat itself before it reads its
    equity (orders, withdrawals, liquidations, links), so this is never
    required; it brings the on-chain balance (and an indexer's view of it)
    up to date, e.g. before showing a withdrawable amount. */
export function settleFundingTx(ref: MarketRef, seatIndexes: number[], options: PerpTxOptions = {}): PerpTransaction {
  if (!seatIndexes.length) throw new Error('no seats to settle');
  return perpTransaction(
    options.label ?? `settle funding of seat${seatIndexes.length > 1 ? 's' : ''} ${seatIndexes.map((seat) => `#${seat}`).join(', ')}`,
    [
      baseRecord(ref),
      ...seatIndexes.map((targetSeatIndex): PerpInstructionSpec => ({ ix: 'settle_funding', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, targetSeatIndex })),
    ],
    marketAccountAddresses(ref.market),
    [ref.deployment.exchangeMeta],
  );
}

/** Settles the funding of every seat a margin account links, in one
    transaction: one market record per linked market (indexes 1..n), each
    followed by settle_funding of the account's seat there.  `markets`
    resolves a linked seat arena to its market's accounts. */
export function settleAccountFundingTx(
  deployment: MarketRef['deployment'],
  account: Pick<PerpMarginAccount, 'links'>,
  markets: Iterable<MarketRef['market']> | ((seatArena: string) => MarketRef['market'] | undefined),
  options: PerpTxOptions = {},
): PerpTransaction {
  const marketOf =
    typeof markets === 'function'
      ? markets
      : (() => {
          const map = new Map<string, MarketRef['market']>();
          for (const market of markets) map.set(market.seatArena, market);
          return (seatArena: string) => map.get(seatArena);
        })();
  if (!account.links.length) throw new Error('the margin account links no seat');
  const instructions: PerpInstructionSpec[] = [];
  const readWrite: string[] = [];
  account.links.forEach((link, i) => {
    const market = marketOf(link.market);
    if (!market) throw new Error(`linked market ${link.market} is not known`);
    const ref = { deployment, market };
    instructions.push(baseRecord(ref, i + 1), { ix: 'settle_funding', marketRecordIndex: i + 1, targetSeatIndex: link.seatIndex });
    readWrite.push(...marketAccountAddresses(market));
  });
  return perpTransaction(options.label ?? `settle funding of ${account.links.length} linked seat(s)`, instructions, readWrite, [deployment.exchangeMeta]);
}

/* Exchange and market administration *********************************/

/** Exchange-wide status flags (PERP_STATUS_FLAG_*), OR-ed into every
    market's: the exchange admin signs. */
export function exchangeSetStatusTx(deployment: { exchangeMeta: string }, exchangeAdmin: string, statusFlags: number): PerpTransaction {
  return perpTransaction('set exchange status', [{ ix: 'exchange_set_status', exchangeMeta: deployment.exchangeMeta, exchangeAdmin, statusFlags }], [deployment.exchangeMeta], []);
}

/** One market's status flags: the market authority signs. */
export function marketSetStatusTx(ref: MarketRef, marketAuthority: string, statusFlags: number): PerpTransaction {
  return perpTransaction(
    'set market status',
    [fundingRecord(ref, marketAuthority), { ix: 'market_set_status', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, statusFlags }],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/** Moves the market's own ledger share from its quote vault to newVault and
    repoints it: the exchange admin signs.  newVault must be the current
    quote vault of the live market whose seat arena is donorArena (a market
    only joins a vault another market uses).  Refused while the market has a
    cross seat. */
export function marketSetVaultTx(ref: MarketRef, exchangeAdmin: string, newVault: string, donorArena: string): PerpTransaction {
  return perpTransaction(
    'set market vault',
    [
      { ...baseRecord(ref), tokenProgram: ref.deployment.tokenProgram, quoteVault: ref.market.quoteVault },
      { ix: 'market_set_vault', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, exchangeAdmin, newVault, donorArena },
    ],
    [...marketAccountAddresses(ref.market), ref.market.quoteVault, newVault],
    [ref.deployment.exchangeMeta, ref.deployment.tokenProgram, donorArena],
  );
}

/* Trading fees and builder codes *************************************/

/** Market authority: set the fee rates with a signed maker fee
    (market_set_fees; < 0 a rebate, > 0 the maker pays).  Raises (a
    rebate cut too) are pending for PERP_FEE_INCREASE_DELAY_NS
    (perpFeesAfterSet previews the result).  A rebate above the taker fee
    in effect is never refused: the live rebate drops to the taker fee at
    once and the rest waits (perpFeesRebateClamped); a bound market's fees must sit
    in the platform's bounds (FEE_OUT_OF_BOUNDS, -240;
    perpPlatformMarketFeesProblem).  Rejected with FEE_PARAM_INVALID (-231). */
export function marketSetFeesTx(ref: MarketRef, marketAuthority: string, params: PerpFeeParams, options: PerpTxOptions = {}): PerpTransaction {
  const platformConfig = perpPlatformConfigFor(ref, options);
  return perpTransaction(
    options.label ?? 'set fees',
    [
      { ...fundingRecord(ref, marketAuthority), ...(platformConfig ? { platformConfig } : {}) },
      {
        ix: 'market_set_fees',
        marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
        takerFeePpm: params.takerFeePpm,
        makerFeePpm: params.makerFeePpm,
        builderFeeCapPpm: params.builderFeeCapPpm,
        feeInsuranceSharePpm: params.feeInsuranceSharePpm,
        liqInsuranceSharePpm: params.liqInsuranceSharePpm,
      },
    ],
    marketAccountAddresses(ref.market),
    [...marketReadOnlyAddresses(ref), ...(platformConfig ? [platformConfig] : [])],
  );
}

/** Market authority: moves `amount` of the market's protocol fees into its
    own seat `seatIndex`, which then withdraws it normally.  The program needs
    both the market authority and the seat authority to authorize the record,
    and a transaction here has one authorizing fee payer, so the seat must
    belong to the market authority.  Refused with FEE_CLAIM_BLOCKED (-234)
    while the market has bad debt or for more than its fee balance. */
export function feeClaimTx(ref: MarketRef, authority: string, seatIndex: number, amount: bigint, options: PerpTxOptions = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? `claim ${amount} protocol fees`,
    [
      { ...marketRecordSpec(ref, authority, seatIndex, false), marketAuthority: authority },
      { ix: 'fee_claim', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, amount: amount.toString() },
    ],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/** The seat (isolated, flat, no resting orders) becomes a builder's fee
    seat: irreversible, it never trades again.  Refused with FEE_SEAT (-232). */
export function seatSetFeeReceiverTx(ref: MarketRef, authority: string, seatIndex: number, options: PerpTxOptions = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? `make seat #${seatIndex} a fee seat`,
    [marketRecordSpec(ref, authority, seatIndex, false), { ix: 'seat_set_fee_receiver', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX }],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/** The seat approves the fee seat builderSeatIndex to charge its resting
    orders up to maxFeePpm as maker (replacing any approval); 0 / 0 revokes. */
export function seatSetBuilderApprovalTx(
  ref: MarketRef,
  authority: string,
  seatIndex: number,
  approval: { builderSeatIndex: number; maxFeePpm: number },
  options: PerpTxOptions = {},
): PerpTransaction {
  const label = approval.builderSeatIndex ? `approve builder #${approval.builderSeatIndex} up to ${approval.maxFeePpm} ppm` : 'revoke builder approval';
  return perpTransaction(
    options.label ?? label,
    [
      marketRecordSpec(ref, authority, seatIndex, false),
      { ix: 'seat_set_builder_approval', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, builderSeatIndex: approval.builderSeatIndex, maxFeePpm: approval.maxFeePpm },
    ],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/* Loss waterfall ****************************************************************/

/** The seat moves `amount` quote atoms of its free collateral into the
    market's insurance balance (INSURANCE event).  The program settles the
    seat's funding first and moves only what a withdrawal could take:
    INSUFFICIENT_FUNDS_QUOTE (-401) beyond it.  A cross seat needs
    `{ margin }`.  Allowed while the market is frozen for bad debt. */
export function insuranceDepositTx(ref: MarketRef, authority: string, seatIndex: number, amount: bigint, options: PerpTxOptions = {}): PerpTransaction {
  return crossAware(
    perpTransaction(
      `deposit ${amount} into insurance`,
      [marketRecordSpec(ref, authority, seatIndex, false), { ix: 'insurance_deposit', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, amount: amount.toString() }],
      marketAccountAddresses(ref.market),
      marketReadOnlyAddresses(ref),
    ),
    ref,
    options,
  );
}

/** Permissionless: runs the market's bad debt through the loss waterfall
    (fees, insurance, then a per-lot charge on open positions priced at the
    oracle mark; a stale feed resolves from fees and insurance alone).  The
    record names no seat.  Fails with NOTHING_RESOLVED (-229) unless the
    bad debt falls (perpResolveBadDebtProblem). */
export function resolveBadDebtTx(ref: MarketRef, options: PerpTxOptions = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? 'resolve bad debt',
    [fundingRecord(ref), { ix: 'resolve_bad_debt', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX }],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/* Platform fees: the platform admin's transactions ***********************/

/* Signers (the admin, the upgrade authority, a claim seat's authority)
   are not listed: they are in the transaction as its signers (a keypair
   signs as the fee payer).  Accounts that only need to be named are. */

/** The program's upgrade authority creates the platform config (its address
    derivePerpPlatformConfigAddress; `proof` its creation state proof) with
    `admin` (need not sign) and `params` live. */
export function platformConfigInitTx(args: {
  platformConfig: string;
  /** The perp program's Manager meta account. */
  programMeta: string;
  /** Its authority (the upgrade authority), the signer. */
  authority: string;
  admin: string;
  params: PerpPlatformParams;
  proof: Uint8Array;
  label?: string;
}): PerpTransaction {
  return perpTransaction(
    args.label ?? 'create platform config',
    [
      {
        ix: 'platform_config_init',
        platformConfig: args.platformConfig,
        programMeta: args.programMeta,
        authority: args.authority,
        admin: args.admin,
        params: perpPlatformParamsToSpec(args.params),
        proof: bytesToHex(args.proof),
      },
    ],
    [args.platformConfig],
    /* The authority signs (the fee payer); the admin need not. */
    [args.programMeta, ...(args.admin === args.authority ? [] : [args.admin])],
    1,
  );
}

/** The platform admin requests a whole parameter set: cuts apply at once,
    raises (a higher taker or maker fee, a higher max bound, a shorter
    timelock) wait the live timelock; a rebate the cuts would leave above
    the taker fee drops to it at once, the rest waiting
    (perpPlatformConfigAfterSet). */
export function platformConfigSetTx(platformConfig: string, admin: string, params: PerpPlatformParams, options: { label?: string } = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? 'set platform fees',
    [{ ix: 'platform_config_set', platformConfig, admin, params: perpPlatformParamsToSpec(params) }],
    [platformConfig],
    [],
  );
}

/** Permissionless: makes the pending platform set live once due. */
export function platformConfigActivateTx(platformConfig: string, options: { label?: string } = {}): PerpTransaction {
  return perpTransaction(options.label ?? 'activate platform fees', [{ ix: 'platform_config_activate', platformConfig }], [platformConfig], []);
}

/** The platform admin proposes `newAdmin` (proposing itself cancels). */
export function platformAdminProposeTx(platformConfig: string, admin: string, newAdmin: string, options: { label?: string } = {}): PerpTransaction {
  return perpTransaction(options.label ?? `propose platform admin ${newAdmin}`, [{ ix: 'platform_admin_propose', platformConfig, admin, newAdmin }], [platformConfig], newAdmin === admin ? [] : [newAdmin]);
}

/** The pending admin signs and becomes the platform admin. */
export function platformAdminAcceptTx(platformConfig: string, newAdmin: string, options: { label?: string } = {}): PerpTransaction {
  return perpTransaction(options.label ?? 'accept platform admin', [{ ix: 'platform_admin_accept', platformConfig, newAdmin }], [platformConfig], []);
}

/** One market's platform fee claim: `amount` of its platform fee balance into seat `seatIndex` of `seatAuthority`. */
export interface PlatformClaim {
  ref: MarketRef;
  seatAuthority: string;
  seatIndex: number;
  amount: bigint;
}

/** The platform admin claims platform fees of one or more markets (one
    market record per market, indexes 1..n, each followed by
    platform_fee_claim) into seats whose authorities sign through the
    records: with one signer the seats are the admin's own.  The config is
    written (claimed_total).  Refused with PLATFORM_CLAIM_BLOCKED (-241)
    while a market has bad debt, for 0 or beyond its balance. */
export function platformFeeClaimTx(admin: string, claims: readonly PlatformClaim[], options: { platformConfig?: string; label?: string } = {}): PerpTransaction {
  if (!claims.length) throw new Error('nothing to claim');
  const platformConfig = options.platformConfig ?? perpPlatformConfigAddress(claims[0]!.ref);
  const instructions: PerpInstructionSpec[] = [];
  const readWrite: string[] = [platformConfig];
  const readOnly: string[] = [];
  claims.forEach((claim, i) => {
    const marketRecordIndex = PERP_DEFAULT_MARKET_RECORD_INDEX + i;
    instructions.push(
      { ...marketRecordSpec(claim.ref, claim.seatAuthority, claim.seatIndex, false), marketRecordIndex, platformConfig },
      { ix: 'platform_fee_claim', marketRecordIndex, admin, amount: claim.amount.toString() },
    );
    readWrite.push(...marketAccountAddresses(claim.ref.market));
    readOnly.push(...marketReadOnlyAddresses(claim.ref));
  });
  const label = options.label ?? (claims.length === 1 ? `claim ${claims[0]!.amount} platform fees` : `claim platform fees of ${claims.length} markets`);
  return perpTransaction(label, instructions, readWrite, readOnly);
}

/** The platform admin binds a market: it pays platform fees from now on
    (its fills then need the platform config), and the admin holds a seat in
    it to claim them into.  `adminSeatIndex` 0 (the default) creates a new
    seat for the admin (SEAT_ASSIGNED), otherwise it must be an existing
    seat of the admin (else MISMATCH_SEAT_AUTH_PUBKEY, -803).  On a bound
    market only the seat step runs: a new admin reserves its seat this way.
    The seat arena is always read-write (marketAccountAddresses). */
export function platformMarketBindTx(
  ref: MarketRef,
  admin: string,
  options: { platformConfig?: string; label?: string; adminSeatIndex?: number; /** The seat arena's fill: creating the admin's seat in a full arena grows it (readSeatCreateState). */ seatArena?: PerpArenaFill } = {},
): PerpTransaction {
  const platformConfig = options.platformConfig ?? perpPlatformConfigAddress(ref);
  const adminSeatIndex = options.adminSeatIndex ?? 0;
  const stateUnits = !adminSeatIndex && options.seatArena ? perpArenaGrowth('seat', options.seatArena, 1).stateUnits : 0;
  return perpTransaction(
    options.label ?? (adminSeatIndex ? 'bind market to the platform' : "bind market to the platform (create the admin's seat)"),
    [{ ...baseRecord(ref), platformConfig }, { ix: 'platform_market_bind', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, admin, adminSeatIndex }],
    marketAccountAddresses(ref.market),
    [ref.deployment.exchangeMeta, platformConfig],
    stateUnits || undefined,
  );
}

function dedupe(addresses: string[]): string[] {
  return [...new Set(addresses)];
}

/* Mark sources (../mark.ts) ********************************/

/** The mark account of an ema_book or dated market is its header's oracle
    feed (ref.market.oracleFeed); the cranks write it. */

/** mark_crank: permissionless, alone in its transaction.  `feed` is the
    dated index feed, or the target feed while an ema_book market blends. */
export function markCrankTx(ref: MarketRef, feed?: string): PerpTransaction {
  return perpTransaction(
    'mark crank',
    [baseRecordWithFeed(ref), { ix: 'mark_crank', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, ...(feed ? { feed } : {}) }],
    [...marketAccountAddresses(ref.market), ref.market.oracleFeed],
    [ref.deployment.exchangeMeta, ...(feed ? [feed] : [])],
  );
}

/** graduation_announce: the market authority announces (or pushes later)
    the switch to `targetFeed` at conversionAtNs.  With `options.bundle`
    the same transaction stores it for the graduation (market_config_propose
    with PERP_CONFIG_PROPOSE_FLAG_GRADUATION, after the announce: checked
    now, applied by the final graduation crank; the timelock counts to
    conversionAtNs).  `config` is the market's config account, `proof` its
    creation proof when it does not exist yet. */
export function graduationAnnounceTx(
  ref: MarketRef,
  marketAuthority: string,
  args: { targetFeed: string; targetExponent: number; conversionAtNs: bigint; targetMarkNum: bigint; targetMarkDen: bigint },
  options: { bundle?: PerpConfigBundle; config?: string; proof?: Uint8Array; platformConfig?: boolean | string } = {},
): PerpTransaction {
  if (options.bundle && !options.config) throw new Error('a graduation bundle needs the market config account');
  const propose = options.bundle ? marketConfigProposeTx(ref, marketAuthority, options.bundle, { config: options.config, proof: options.proof, flags: PERP_CONFIG_PROPOSE_FLAG_GRADUATION, platformConfig: options.platformConfig }) : null;
  const { record } = propose ? configRecord(ref, options) : { record: baseRecordWithFeed(ref) };
  return perpTransaction(
    propose ? 'announce graduation with a config bundle' : 'announce graduation',
    [
      { ...record, marketAuthority },
      {
        ix: 'graduation_announce',
        marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
        targetFeed: args.targetFeed,
        targetExponent: args.targetExponent,
        conversionAtNs: args.conversionAtNs.toString(),
        targetMarkNum: args.targetMarkNum.toString(),
        targetMarkDen: args.targetMarkDen.toString(),
      },
      ...(propose ? [propose.instructions[1]!] : []),
    ],
    [...marketAccountAddresses(ref.market), ref.market.oracleFeed, ...(propose?.readWrite ?? [])],
    [ref.deployment.exchangeMeta, args.targetFeed, ...(propose?.readOnly ?? [])],
    propose?.stateUnits,
  );
}

/** graduation_crank: permissionless; observes the target feed, starts the
    blend when due, switches to the oracle once the blend has run and the
    published mark is within the oracle continuity band of the oracle mark
    (the venue's, made stricter by the platform's for a bound market, whose
    record therefore names the platform config).  A graduation that carries
    a config bundle (market.configFlags & PERP_MARKET_CONFIG_FLAG_GRAD_BUNDLE)
    needs the market's config account (`config`,
    derivePerpMarketConfigAddress): the final crank applies the bundle.
    With `header` (the market as read) the header decides: `config` is
    named only when a bundle waits, and the platform config when the market
    is bound. */
export function graduationCrankTx(
  ref: MarketRef,
  targetFeed: string,
  options: { config?: string; platformConfig?: boolean | string; header?: Pick<PerpMarket, 'configFlags' | 'fees'> } = {},
): PerpTransaction {
  const { header } = options;
  const config = header && !(header.configFlags & PERP_MARKET_CONFIG_FLAG_GRAD_BUNDLE) ? undefined : options.config;
  /* The switch meets the oracle band, the platform's for a bound market:
     its record names the platform config. */
  const configRef = header ? { ...ref, market: { ...ref.market, platformBound: !!header.fees.platformBound } } : ref;
  const { record, platformConfig } = configRecord(configRef, options);
  return perpTransaction(
    'graduation crank',
    [record, { ix: 'graduation_crank', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, targetFeed, ...(config ? { config } : {}) }],
    [...marketAccountAddresses(ref.market), ref.market.oracleFeed, ...(config ? [config] : [])],
    [ref.deployment.exchangeMeta, targetFeed, ...(platformConfig ? [platformConfig] : [])],
  );
}

/** settle_seat for each seat (permissionless, idempotent) after expiry. */
export function settleSeatsTx(ref: MarketRef, seatIndexes: number[]): PerpTransaction {
  if (!seatIndexes.length) throw new Error('no seats to settle');
  return perpTransaction(
    `settle seat${seatIndexes.length > 1 ? 's' : ''} ${seatIndexes.map((s) => `#${s}`).join(', ')}`,
    [
      baseRecordWithFeed(ref),
      ...seatIndexes.map((targetSeatIndex): PerpInstructionSpec => ({ ix: 'settle_seat', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, targetSeatIndex })),
    ],
    [...marketAccountAddresses(ref.market), ref.market.oracleFeed],
    [ref.deployment.exchangeMeta],
  );
}

/** mark_tighten: the market authority tightens the terms. */
export function markTightenTx(
  ref: MarketRef,
  marketAuthority: string,
  t: { moveCapBps: number; basisCapBps: number; stableRangeBps: number; blendWindowNs: bigint; minNoticeNs: bigint; stableNs: bigint; reduceOnlyNs: bigint },
): PerpTransaction {
  return perpTransaction(
    'tighten mark terms',
    [
      { ...baseRecordWithFeed(ref), marketAuthority },
      {
        ix: 'mark_tighten',
        marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
        moveCapBps: t.moveCapBps,
        basisCapBps: t.basisCapBps,
        stableRangeBps: t.stableRangeBps,
        blendWindowNs: t.blendWindowNs.toString(),
        minNoticeNs: t.minNoticeNs.toString(),
        stableNs: t.stableNs.toString(),
        reduceOnlyNs: t.reduceOnlyNs.toString(),
      },
    ],
    [...marketAccountAddresses(ref.market), ref.market.oracleFeed],
    [ref.deployment.exchangeMeta],
  );
}

/** market_seed: quote from `fromWallet` (its owner signs) into insurance,
    and an optional budget into the seat of `seatAuthority` / `seatIndex`. */
export function marketSeedTx(
  ref: MarketRef,
  fromWallet: string,
  args: { insuranceAmount: bigint; budgetAmount?: bigint; seatAuthority?: string; seatIndex?: number; origin?: string },
): PerpTransaction {
  const budget = args.budgetAmount ?? 0n;
  if (budget > 0n && (args.seatAuthority === undefined || args.seatIndex === undefined)) throw new Error('a budget needs the seat it goes to');
  const record: PerpInstructionSpec = {
    ...baseRecord(ref),
    tokenProgram: ref.deployment.tokenProgram,
    quoteVault: ref.market.quoteVault,
    ...(budget > 0n ? { seatAuthority: args.seatAuthority!, seatIndex: args.seatIndex! } : {}),
  };
  return perpTransaction(
    'seed market',
    [
      record,
      {
        ix: 'market_seed',
        marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
        from: fromWallet,
        insuranceAmount: args.insuranceAmount.toString(),
        ...(budget > 0n ? { budgetAmount: budget.toString() } : {}),
        ...(args.origin ? { origin: args.origin } : {}),
      },
    ],
    [...marketAccountAddresses(ref.market), ref.market.quoteVault, fromWallet],
    [ref.deployment.exchangeMeta, ref.deployment.tokenProgram],
  );
}

function baseRecordWithFeed(ref: MarketRef): MarketRecordSpec {
  return { ...baseRecord(ref), oracleFeed: ref.market.oracleFeed };
}

/* Market config (../index.ts perpConfigProposePreview) ************************/

/** The record of a market config transaction: anonymous (the signer is
    named in the instruction), the market's current oracle feed (or mark
    account: funding rounds and oracle switches read it, a graduation
    bundle reads the mark state) and, for a bound market, the platform
    config (its bounds join the venue's). */
function configRecord(ref: MarketRef, options: Pick<PerpTxOptions, 'platformConfig'>): { record: MarketRecordSpec; platformConfig?: string } {
  const platformConfig = perpPlatformConfigFor(ref, options);
  return { record: { ...baseRecordWithFeed(ref), ...(platformConfig ? { platformConfig } : {}) }, ...(platformConfig ? { platformConfig } : {}) };
}

export interface MarketConfigProposeOptions extends Pick<PerpTxOptions, 'platformConfig' | 'label'> {
  /** The market's config account (derivePerpMarketConfigAddress): needed
      when the bundle is stored (timelocked, or a graduation bundle);
      harmless otherwise. */
  config?: string;
  /** Its creation proof, when the config account does not exist yet. */
  proof?: Uint8Array;
  /** PERP_CONFIG_PROPOSE_FLAG_* (emergency, graduation). */
  flags?: number;
}

/** market_config_propose: the market authority or the venue admin (`signer`,
    the fee payer) proposes `bundle`.  A bundle that only reduces risk (or
    any under a zero timelock) applies in this transaction; otherwise it is
    stored in `config` until the timelock passes (marketConfigApplyTx).
    An ORACLE bundle's new feed joins the read-only accounts. */
export function marketConfigProposeTx(ref: MarketRef, signer: string, bundle: PerpConfigBundle, options: MarketConfigProposeOptions = {}): PerpTransaction {
  const { record, platformConfig } = configRecord(ref, options);
  const flags = options.flags ?? 0;
  const feed = bundle.present & PERP_CONFIG_ORACLE ? bundle.oracleFeed : undefined;
  const label = options.label
    ?? (flags & PERP_CONFIG_PROPOSE_FLAG_EMERGENCY ? 'emergency oracle switch' : flags & PERP_CONFIG_PROPOSE_FLAG_GRADUATION ? 'propose graduation config' : 'propose market config');
  return perpTransaction(
    label,
    [
      record,
      {
        ix: 'market_config_propose',
        marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX,
        signer,
        ...(options.config ? { config: options.config } : {}),
        ...(feed ? { feed } : {}),
        ...(flags ? { flags } : {}),
        bundle: perpConfigBundleToSpec(bundle),
        ...(options.proof?.length ? { proof: bytesToHex(options.proof) } : {}),
      },
    ],
    [...marketAccountAddresses(ref.market), ...(options.config ? [options.config] : [])],
    [...marketReadOnlyAddresses(ref), ...(feed ? [feed] : []), ...(platformConfig ? [platformConfig] : [])],
    options.proof?.length ? PERP_MARKET_CONFIG_STATE_UNITS : undefined,
  );
}

/** market_config_apply: permissionless; applies the market's stored bundle
    once due (CONFIG_NOT_DUE before), checked against the market as it is
    then, or discards a graduation bundle of a market that can no longer
    graduate.  `feed` is the stored bundle's new feed (ORACLE). */
export function marketConfigApplyTx(ref: MarketRef, config: string, options: Pick<PerpTxOptions, 'platformConfig' | 'label'> & { feed?: string } = {}): PerpTransaction {
  const { record, platformConfig } = configRecord(ref, options);
  return perpTransaction(
    options.label ?? 'apply market config',
    [record, { ix: 'market_config_apply', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, config, ...(options.feed ? { feed: options.feed } : {}) }],
    [...marketAccountAddresses(ref.market), config],
    [...marketReadOnlyAddresses(ref), ...(options.feed ? [options.feed] : []), ...(platformConfig ? [platformConfig] : [])],
  );
}

/** market_config_cancel: the market authority or the venue admin (`signer`)
    drops the market's stored bundle. */
export function marketConfigCancelTx(ref: MarketRef, signer: string, config: string, options: Pick<PerpTxOptions, 'label'> = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? 'cancel market config',
    [baseRecordWithFeed(ref), { ix: 'market_config_cancel', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, signer, config }],
    [...marketAccountAddresses(ref.market), config],
    marketReadOnlyAddresses(ref),
  );
}

/** market_authority_propose: the market authority or the venue admin
    (`signer`) names `newAuthority` (the system address cancels). */
export function marketAuthorityProposeTx(ref: MarketRef, signer: string, newAuthority: string, options: Pick<PerpTxOptions, 'label'> = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? `propose market authority ${newAuthority}`,
    [baseRecordWithFeed(ref), { ix: 'market_authority_propose', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, signer, newAuthority }],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/** market_authority_accept: the proposed authority (`newAuthority`, the fee
    payer) signs and becomes the market authority. */
export function marketAuthorityAcceptTx(ref: MarketRef, newAuthority: string, options: Pick<PerpTxOptions, 'label'> = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? 'accept market authority',
    [baseRecordWithFeed(ref), { ix: 'market_authority_accept', marketRecordIndex: PERP_DEFAULT_MARKET_RECORD_INDEX, newAuthority }],
    marketAccountAddresses(ref.market),
    marketReadOnlyAddresses(ref),
  );
}

/** exchange_config_set: the venue (exchange) admin tightens the venue's
    market config bounds (perpExchangeConfigSetProblem). */
export function exchangeConfigSetTx(deployment: { exchangeMeta: string }, exchangeAdmin: string, bounds: PerpConfigBounds, options: { label?: string } = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? 'set venue config bounds',
    [{ ix: 'exchange_config_set', exchangeMeta: deployment.exchangeMeta, exchangeAdmin, bounds: perpConfigBoundsToSpec(bounds) }],
    [deployment.exchangeMeta],
    [],
  );
}

/** platform_bounds_set: the platform admin sets the market config bounds of
    bound markets (tightening at once, a loosening after the platform's
    timelock: perpPlatformBoundsAfterSet). */
export function platformBoundsSetTx(platformConfig: string, admin: string, bounds: PerpConfigBounds, options: { label?: string } = {}): PerpTransaction {
  return perpTransaction(
    options.label ?? 'set platform config bounds',
    [{ ix: 'platform_bounds_set', platformConfig, admin, bounds: perpConfigBoundsToSpec(bounds) }],
    [platformConfig],
    [],
  );
}
