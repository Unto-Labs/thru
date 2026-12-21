import { describe, expect, it } from 'vitest';
import { Pubkey } from '@thru/sdk';
import {
  PERP_ACCOUNT_TYPE_MARKET,
  PERP_ACCOUNT_TYPE_ORDER_ARENA,
  PERP_CBOOK_EMPTY_PRICE_IN_TICKS,
  PERP_MAX_ARENA_CAPACITY,
  PERP_MAX_BOOK_LEVELS,
  PERP_SEAT_ARENA_ENTRIES_OFFSET,
  estimatePerpOrderStateUnits,
  parsePerpArenaFill,
  perpAccountStateUnits,
  perpArenaAccountSize,
  perpArenaCapacity,
  perpArenaGrowth,
  perpArenaHeadSize,
  perpArenaNextCapacity,
  perpBookSpanProblem,
  perpCbookAfterPost,
  perpInsuranceAvailable,
  perpInsuranceCover,
  perpSeatIsBonded,
  perpSeatOpenOrders,
  type PerpMarket,
} from './index';
import { PerpInstruction } from './abi/thru/program/perp/types';
import { encodePerpTransaction, seatCloseTx, seatCreateTx, type MarketRef } from './sdk/tx';

/* Seat and order arena growth, the per-seat order count, the book span
   bound and seat create / close (utils/market.h, process/seat_manager.c,
   process/market_manager.h perp_arena_grow). */

const address = (id: number) => {
  const bytes = new Uint8Array(32);
  bytes[0] = id;
  bytes[31] = 0xa0 + id;
  return Pubkey.from(bytes).toThruFmt();
};
const ref: MarketRef = {
  deployment: { exchangeMeta: address(1), tokenProgram: address(2) },
  market: { seatArena: address(10), orderArena: address(11), bidsCbook: address(12), asksCbook: address(13), quoteVault: address(9), oracleFeed: address(14) },
};
const OWNER = address(40);
const WALLET = { address: address(42) };
const PROGRAM = address(61);

describe('arena sizes and growth', () => {
  it('sizes arenas as the program interprets them', () => {
    /* market_create's default arenas: 128,896 bytes of seats and 64,072 of orders (capacity 1000 each). */
    expect(perpArenaCapacity('seat', 128_896)).toBe(1000);
    expect(perpArenaCapacity('order', 64_072)).toBe(1000);
    expect(perpArenaAccountSize('seat', 1000)).toBe(128_896);
    expect(perpArenaAccountSize('order', 1000)).toBe(64_072);
    expect(perpArenaHeadSize('seat')).toBe(PERP_SEAT_ARENA_ENTRIES_OFFSET);
    expect(perpArenaHeadSize('order')).toBe(72);
  });

  it('doubles up to 65,536 entries', () => {
    expect(perpArenaNextCapacity(1000)).toBe(2000);
    expect(perpArenaNextCapacity(32_768)).toBe(65_536);
    expect(perpArenaNextCapacity(40_000)).toBe(PERP_MAX_ARENA_CAPACITY);
    expect(perpArenaNextCapacity(PERP_MAX_ARENA_CAPACITY)).toBeNull();
  });

  it('charges the growth only when the free list runs out', () => {
    expect(perpArenaGrowth('seat', { capacity: 1000, freeEntries: 1 }, 1)).toEqual({ stateUnits: 0, capacityAfter: 1000 });
    const grown = perpArenaGrowth('seat', { capacity: 1000, freeEntries: 0 }, 1);
    expect(grown.capacityAfter).toBe(2000);
    expect(grown.stateUnits).toBe(perpAccountStateUnits(896 + 2000 * 128) - perpAccountStateUnits(128_896));
    /* Three orders with one free entry: the second grows the arena once. */
    const orders = perpArenaGrowth('order', { capacity: 1000, freeEntries: 1 }, 3);
    expect(orders.capacityAfter).toBe(2000);
    expect(orders.stateUnits).toBe(perpAccountStateUnits(72 + 2000 * 64) - perpAccountStateUnits(64_072));
    /* At the maximum it requests nothing and lets the program decide (the
       header may hide free entries; a fully filled order takes none). */
    expect(perpArenaGrowth('order', { capacity: PERP_MAX_ARENA_CAPACITY, freeEntries: 0 }, 1)).toEqual({ stateUnits: 0, capacityAfter: PERP_MAX_ARENA_CAPACITY });
    expect(perpArenaGrowth('seat', { capacity: 40_000, freeEntries: 0 }, 3).capacityAfter).toBe(PERP_MAX_ARENA_CAPACITY);
  });

  it('reads the fill from the head of an arena account', () => {
    const head = new Uint8Array(perpArenaHeadSize('seat'));
    head[0] = PERP_ACCOUNT_TYPE_MARKET;
    expect(parsePerpArenaFill('seat', head, 128_896)).toEqual({ capacity: 1000, freeEntries: 0 });
    new DataView(head.buffer).setUint32(perpArenaHeadSize('seat') - 12, 5, true);
    expect(parsePerpArenaFill('seat', head, 128_896)).toEqual({ capacity: 1000, freeEntries: 1 });
    expect(() => parsePerpArenaFill('order', head, 128_896)).toThrow(/not a perp order arena/);
    const orders = new Uint8Array(72);
    orders[0] = PERP_ACCOUNT_TYPE_ORDER_ARENA;
    expect(parsePerpArenaFill('order', orders, 64_072)).toEqual({ capacity: 1000, freeEntries: 0 });
  });

  it('adds the order arena growth to an order transaction, after the cancels free entries', () => {
    const empty = { levelCount: 10, bestPriceInTicks: PERP_CBOOK_EMPTY_PRICE_IN_TICKS, bestLevelIndex: 0 };
    const base = { tickSize: 1n, bidsCbook: empty, asksCbook: empty, orders: [{ side: 'sell' as const, price: 100n }] };
    const full = estimatePerpOrderStateUnits({ ...base, orderArena: { capacity: 1000, freeEntries: 0 } });
    expect(full.orderArena).toEqual({ capacityBefore: 1000, capacityAfter: 2000 });
    expect(full.stateUnits).toBe(perpAccountStateUnits(72 + 2000 * 64) - perpAccountStateUnits(64_072));
    const cancelled = estimatePerpOrderStateUnits({ ...base, cancels: [{ orderEntryIndex: 4 }], orderArena: { capacity: 1000, freeEntries: 0 } });
    expect(cancelled).toMatchObject({ stateUnits: 0, orderArena: { capacityAfter: 1000 } });
    /* IOC never rests. */
    expect(estimatePerpOrderStateUnits({ ...base, orders: [{ side: 'sell', orderType: 'ioc', price: 100n }], orderArena: { capacity: 1000, freeEntries: 0 } }).stateUnits).toBe(0);
  });
});

describe('book span', () => {
  it('bounds price_cap / tick_size to 2^19 levels', () => {
    expect(PERP_MAX_BOOK_LEVELS).toBe(524_288n);
    expect(perpBookSpanProblem(PERP_MAX_BOOK_LEVELS * 10n, 10n)).toBeUndefined();
    expect(perpBookSpanProblem((PERP_MAX_BOOK_LEVELS + 1n) * 10n, 10n)).toMatch(/at most 524288 levels/);
    expect(perpBookSpanProblem(15n, 10n)).toMatch(/multiple/);
    expect(perpBookSpanProblem(0n, 10n)).toMatch(/nonzero/);
  });

  it('caps a cbook doubling at the span', () => {
    /* 10 levels, span 12: a price 10 behind the best needs 11, doubling would give 20, the span caps it at 12. */
    expect(perpCbookAfterPost({ levelCount: 10, bestPriceInTicks: 0n }, 10n, 12n).levelCount).toBe(12);
    expect(perpCbookAfterPost({ levelCount: 10, bestPriceInTicks: 0n }, 10n).levelCount).toBe(20);
  });
});

describe('seat flags and insurance', () => {
  it('counts the resting orders in flags bits 48-63', () => {
    expect(perpSeatOpenOrders(1n)).toBe(0);
    expect(perpSeatOpenOrders(1n | (256n << 48n) | (3n << 8n))).toBe(256);
  });

  it('marks a bonded seat in flags bit 3', () => {
    expect(perpSeatIsBonded(1n)).toBe(false);
    expect(perpSeatIsBonded(1n | 8n | (3n << 48n))).toBe(true);
  });

  it('caps the reserve on every run and lets fresh insurance pay in full', () => {
    const market = (openInterestLots: bigint): Pick<PerpMarket, 'openInterestLots' | 'risk'> => ({
      openInterestLots,
      risk: {
        socializeCapBps: 0, ifEpochBudgetBps: 5_000, bankruptLiqRewardBps: 0, feeBalance: 0n, insuranceBalance: 1_000n, epochId: 7,
        epochIfDrawn: 0n, epochSocTicks: 0n, badDebtBoth: 0n, lossOffsetLong: 0n, lossOffsetShort: 0n, ifLiqCapBps: 2_000,
      },
    });
    /* With open interest: min(20% of 1000, 50% of the 1000 opening balance) = 200. */
    expect(perpInsuranceAvailable(market(5n), 7)).toBe(200n);
    /* Without open interest too: every run keeps the caps. */
    expect(perpInsuranceAvailable(market(0n), 7)).toBe(200n);
    /* Fresh insurance (just deposited, included in the balance) pays in full, the reserve before it under the caps:
       400 fresh + min(20% of 600, 50% of 600) = 400 + 120. */
    expect(perpInsuranceAvailable(market(5n), 7, 400n)).toBe(520n);
    expect(perpInsuranceAvailable(market(5n), 7, 1_000n)).toBe(1_000n);
    expect(perpInsuranceAvailable(market(5n), 7, 5_000n)).toBe(1_000n);
    /* Only the reserve's draw counts in the epoch budget (fresh_cover): a
       600 deficit with 400 fresh is 400 fresh + 120 of the reserve (capped). */
    expect(perpInsuranceCover(market(5n), 7, 600n, 400n)).toEqual({ cover: 520n, freshCover: 400n, epochIfDrawnAfter: 120n });
    expect(perpInsuranceCover(market(5n), 7, 300n, 400n)).toEqual({ cover: 300n, freshCover: 300n, epochIfDrawnAfter: 0n });
    expect(perpInsuranceCover(market(5n), 8, 50n)).toEqual({ cover: 50n, freshCover: 0n, epochIfDrawnAfter: 50n });
    /* The epoch budget counts what the epoch drew: 500 drawn of a 1500 opening balance leaves 250. */
    const drawn = market(5n);
    drawn.risk = { ...drawn.risk, ifLiqCapBps: 0, epochIfDrawn: 500n };
    expect(perpInsuranceAvailable(drawn, 7)).toBe(250n);
    expect(perpInsuranceAvailable(drawn, 8)).toBe(500n);
  });
});

describe('seat create and close transactions', () => {
  const walk = async (tx: ReturnType<typeof seatCreateTx>) => {
    const { accounts, data } = await encodePerpTransaction(tx, OWNER, PROGRAM);
    const index = (a: string) => accounts.indexOf(a);
    return { data, index };
  };

  it('seat_create without a bond leaves the bond accounts out', async () => {
    const tx = seatCreateTx(ref, OWNER);
    expect(tx.readWrite).not.toContain(WALLET.address);
    expect(tx.stateUnits).toBeUndefined();
    const { data } = await walk(tx);
    const create = data.subarray(data.length - 8);
    expect(create[0]).toBe(1); /* seat_create */
    expect(PerpInstruction.from_array(create)).not.toBeNull();
  });

  it('seat_create with a bond names the wallet, the vault and the token program', async () => {
    expect(() => seatCreateTx(ref, OWNER, { seatBond: 5n })).toThrow(/wallet/);
    const tx = seatCreateTx(ref, OWNER, { wallet: WALLET, seatBond: 5_000_000n, seatArena: { capacity: 999, freeEntries: 0 } });
    expect(tx.readWrite).toEqual(expect.arrayContaining([WALLET.address, ref.market.quoteVault, ref.market.seatArena]));
    expect(tx.readOnly).toContain(ref.deployment.tokenProgram);
    expect(tx.instructions[0]).toMatchObject({ ix: 'market_record', tokenProgram: ref.deployment.tokenProgram, quoteVault: ref.market.quoteVault });
    expect(tx.instructions[1]).toEqual({ ix: 'seat_create', marketRecordIndex: 1, seatAuthority: OWNER, from: WALLET.address, to: ref.market.quoteVault });
    expect(tx.stateUnits).toBe(perpArenaGrowth('seat', { capacity: 999, freeEntries: 0 }, 1).stateUnits);
    const { data, index } = await walk(tx);
    const create = new DataView(data.buffer, data.byteOffset + data.length - 8);
    expect(create.getUint8(0)).toBe(1);
    expect(create.getUint16(2, true)).toBe(index(OWNER));
    expect(create.getUint16(4, true)).toBe(index(WALLET.address));
    expect(create.getUint16(6, true)).toBe(index(ref.market.quoteVault));
  });

  it('seat_close (0x3A) pays the vault out to the wallet', async () => {
    const tx = seatCloseTx(ref, OWNER, 7, WALLET);
    expect(tx.instructions[0]).toMatchObject({ ix: 'market_record', seatAuthority: OWNER, seatIndex: 7, tokenProgram: ref.deployment.tokenProgram, quoteVault: ref.market.quoteVault });
    expect(tx.instructions[1]).toEqual({ ix: 'seat_close', marketRecordIndex: 1, from: ref.market.quoteVault, to: WALLET.address });
    const { data, index } = await walk(tx);
    const close = new DataView(data.buffer, data.byteOffset + data.length - 8);
    expect(close.getUint8(0)).toBe(0x3a);
    expect(close.getUint8(1)).toBe(1);
    expect(close.getUint16(2, true)).toBe(index(ref.market.quoteVault));
    expect(close.getUint16(4, true)).toBe(index(WALLET.address));
    expect(close.getUint16(6, true)).toBe(0);
  });
});
