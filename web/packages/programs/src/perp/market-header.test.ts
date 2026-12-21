import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import {
  PERP_ACCOUNT_TYPE_MARKET,
  PERP_MARKET_ACCOUNT_SIZE,
  PERP_MARK_SOURCE_DATED,
  PERP_MARK_SOURCE_EMA_BOOK,
  PERP_MARK_SOURCE_ORACLE,
  PERP_SEAT_ARENA_ENTRIES_OFFSET,
  PERP_SEAT_ENTRY_SIZE,
  parsePerpMarketAccount,
  parsePerpSeatArenaAccount,
  perpIsMarketAccountType,
  perpMarketUsesMarkAccount,
} from './index';

/* Market seat arenas recorded from the perp program: an oracle, an
   ema_book and a dated market right after mark_init, and the dated market
   at expiry with its long seat settled.  Each record carries the arena's
   market and arena headers and its used seat entries; the seats go back at
   their offsets (free slots stay zero, which the parser skips). */

interface Recorded {
  name: string;
  markSource: number;
  arenaSize: number;
  header: string;
  seats: Array<{ index: number; entry: string }>;
}

const FIXTURE: { markets: Recorded[] } = JSON.parse(
  readFileSync(new URL('./fixtures/market-header.json', import.meta.url), 'utf8'),
);

const hex = (s: string) => Uint8Array.from(Buffer.from(s, 'hex'));

function arena(r: Recorded): Uint8Array {
  const data = new Uint8Array(r.arenaSize);
  data.set(hex(r.header), 0);
  for (const seat of r.seats) data.set(hex(seat.entry), PERP_SEAT_ARENA_ENTRIES_OFFSET + (seat.index - 1) * PERP_SEAT_ENTRY_SIZE);
  return data;
}

const recorded = (name: string) => {
  const r = FIXTURE.markets.find((m) => m.name === name);
  if (!r) throw new Error(`no recorded market ${name}`);
  return r;
};

describe('market header', () => {
  it('records one market for each mark source', () => {
    expect(FIXTURE.markets.map((m) => [m.name, m.markSource])).toEqual([
      ['oracle', PERP_MARK_SOURCE_ORACLE],
      ['ema_book', PERP_MARK_SOURCE_EMA_BOOK],
      ['dated', PERP_MARK_SOURCE_DATED],
      ['dated settling', PERP_MARK_SOURCE_DATED],
    ]);
  });

  for (const r of FIXTURE.markets) {
    it(`decodes the ${r.name} market the same way from the header and from the seat arena`, () => {
      const data = arena(r);
      expect(data[0]).toBe(PERP_ACCOUNT_TYPE_MARKET);
      const header = parsePerpMarketAccount(data.subarray(0, PERP_MARKET_ACCOUNT_SIZE));
      const parsed = parsePerpSeatArenaAccount(data);
      expect(header.markSource).toBe(r.markSource);
      expect(perpIsMarketAccountType(data[0])).toBe(true);
      expect(parsed.market).toEqual(header);
      expect(perpMarketUsesMarkAccount(parsed.market)).toBe(r.markSource !== PERP_MARK_SOURCE_ORACLE);
      expect(parsed.seats.map((s) => s.seatIndex).sort((a, b) => a - b)).toEqual(r.seats.map((s) => s.index).sort((a, b) => a - b));
    });
  }

  it('reads a settling dated market: open interest counts the open longs only', () => {
    const { market, seats } = parsePerpSeatArenaAccount(arena(recorded('dated settling')));
    const longs = seats.reduce((n, s) => n + s.longLots, 0n);
    const shorts = seats.reduce((n, s) => n + s.shortLots, 0n);
    expect(market.markSource).toBe(PERP_MARK_SOURCE_DATED);
    expect(market.openInterestLots).toBe(longs);
    expect(longs).toBe(0n);
    expect(shorts).toBe(2n);
  });

  it('keeps an ema_book or dated market on its mark account', () => {
    const oracle = parsePerpSeatArenaAccount(arena(recorded('oracle'))).market;
    for (const name of ['ema_book', 'dated']) {
      const market = parsePerpSeatArenaAccount(arena(recorded(name))).market;
      expect(market.oracleFeed).not.toBe(oracle.oracleFeed);
      expect(market.maxMarkAgeNs).toBeGreaterThan(0n);
    }
  });
});
