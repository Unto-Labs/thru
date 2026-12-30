import { describe, expect, it, vi } from 'vitest';
import { TransactionVmError } from '@thru/sdk/proto';
import {
  PERP_CBOOK_MAX_PRICE_IN_TICKS,
  PERP_SEAT_APPROVAL_PPM_SHIFT,
  PERP_SEAT_APPROVAL_SEAT_SHIFT,
  PERP_SEAT_FLAG_FEE,
  PERP_CONFIG_INSURANCE,
  derivePerpMarginAccountAddress,
  derivePerpMarketConfigAddress,
  perpSettleFunding,
  type PerpMarket,
  type PerpMarketFees,
  type PerpMarketRisk,
} from '../index';
import { createPerpsClient, type PerpsClient } from './client';
import { encodePerpTransaction } from './tx';
import { MarketRecordInstruction } from '../abi/thru/program/perp/MarketRecordInstruction';
import {
  createPerpsIndexer,
  indexerAllItems,
  perpMarketFromIndexer,
  perpOpenOrderFromIndexer,
  perpSeatFromIndexer,
  PERPS_INDEXER_MAX_PAGES,
  PerpsIndexerError,
} from './indexer';
import { TransactionFailedError, perpErrorKind } from './errors';
import { createWalletSigner, type PerpsSigner, type PerpsWalletIntent } from './signers';
import { describePerpsActions, perpsToolDefinitions, runPerpsAction, validatePerpsActionParams } from './describe';
import {
  address,
  cbookBytes,
  fixtureDeployment,
  fixtureMarket,
  marginAccountBytes,
  oracleFeedBytes,
  orderArenaBytes,
  seatArenaBytes,
} from './test-fixtures';

const OWNER = address(40);
const OTHER = address(41);
const A = fixtureMarket(10);
const B = fixtureMarket(20);
const deployment = fixtureDeployment([
  { symbol: 'BTC-UUSD', market: A },
  { symbol: 'ETH-UUSD', market: B },
]);
/* Indexer JSON of a market's funding, risk and fee state (all zero). */
const FUNDING_JSON = {
  index: '0', balance: '0', rateTicks: '0', premiumSum: '0', sampleCount: 0, lastRoundNs: '0', lastSampleNs: '0',
  interestRate: 0, clampSmall: 0, clampBig: 0, premiumMultiplier: 0, impactNotional: '0',
};
const RISK_JSON = {
  socializeCapBps: 0, ifEpochBudgetBps: 0, bankruptLiqRewardBps: 0, feeBalance: '0', insuranceBalance: '0', epochId: 0,
  epochIfDrawn: '0', epochSocTicks: '0', badDebtBoth: '0', lossOffsetLong: '0', lossOffsetShort: '0', ifLiqCapBps: 0,
};
const FEES_JSON = {
  takerFeePpm: 0, makerFeePpm: 0, builderFeeCapPpm: 0, feeInsuranceSharePpm: 0, liqInsuranceSharePpm: 0,
  pendingTakerFeePpm: 0, pendingBuilderFeeCapPpm: 0, pendingActivationNs: '0',
  pendingMakerFeePpm: 0, pendingMaker: false, platformBound: false, platformFeeBalance: '0',
};
/* Indexer JSON of a market's config fields (all zero: no ramp, no OI cap, default funding interval). */
const CONFIG_JSON = {
  markSource: 0, mmRampFromBps: 0, mmRampStartNs: '0', mmRampEndNs: '0', configFlags: 0, maxOpenInterestLots: '0', positionBoundLots: '0',
  fundingRoundNs: '0', fundingSampleNs: '0', oracleCooldownUntilNs: '0', pendingAuthority: null, pendingAuthorityProposer: null, seatBond: '0', maxOrdersPerSeat: 256, fundingForfeit: '0', seatBondBalance: '0',
};

/** The chain: OWNER is cross in BTC (seat 1, a resting bid) and ETH (seat 1),
    linked by margin account 0 on the shared vault; OTHER is isolated in BTC. */
async function chain() {
  const margin = await derivePerpMarginAccountAddress({ ownerAddress: OWNER, vaultAddress: A.quoteVault, accountId: 0, perpProgramAddress: deployment.perpProgram });
  const bestBid = PERP_CBOOK_MAX_PRICE_IN_TICKS - 84_000n;
  const accounts = new Map<string, Uint8Array>([
    [A.seatArena, seatArenaBytes(A, [
      { authority: OWNER, quantityQuote: -5_000n, openBidLots: 1n, openBidNotional: 84_000_000n, headOrderEntryIndex: 1, cross: true },
      { authority: OTHER, quantityQuote: 10_000_000n },
    ], { funding: true })],
    [B.seatArena, seatArenaBytes(B, [{ authority: OWNER, quantityQuote: 50_000_000n, cross: true }])],
    [A.orderArena, orderArenaBytes([{ seatIndex: 1, levelIndex: 0, lots: 1n, orderId: 4n }])],
    [A.bidsCbook, cbookBytes(10, bestBid, [[0, 1]])],
    [A.asksCbook, cbookBytes(10)],
    [B.orderArena, orderArenaBytes([])],
    [B.bidsCbook, cbookBytes(10)],
    [B.asksCbook, cbookBytes(10)],
    [margin.address, marginAccountBytes({ owner: OWNER, vault: A.quoteVault, accountId: 0, links: [{ market: B.seatArena, seatIndex: 1 }, { market: A.seatArena, seatIndex: 1 }] })],
  ]);
  const reads: string[] = [];
  const thru = {
    accounts: {
      get: vi.fn(async (addr: string) => {
        reads.push(addr);
        const data = accounts.get(addr);
        if (!data) throw new Error(`account ${addr} not found`);
        return { data: { data }, meta: { nonce: 3n } };
      }),
    },
    transactions: {
      sendAndTrack: vi.fn(),
      send: vi.fn(),
      getStatus: vi.fn(),
    },
    helpers: await import('@thru/sdk').then(({ deriveAddress, deriveProgramAddress }) => ({ deriveAddress, deriveProgramAddress })),
  };
  return { thru, accounts, reads, margin: margin.address };
}

async function client(extra: Record<string, unknown> = {}): Promise<{ client: PerpsClient; env: Awaited<ReturnType<typeof chain>> }> {
  const env = await chain();
  return { client: await createPerpsClient({ deployment, thru: env.thru as never, ...extra }), env };
}

describe('createPerpsClient', () => {
  it('loads the record without reading the program account', async () => {
    const { client: perps, env } = await client();
    expect(perps.programAddress).toBe(deployment.perpProgram);
    expect(env.reads).not.toContain(deployment.perpProgram);
    await expect(createPerpsClient({ network: 'nowhere' })).rejects.toThrow('no deployment record registered for network "nowhere"');
  });

  it('reads markets, seats, funding, margin accounts and open orders over RPC', async () => {
    const { client: perps, env } = await client();
    const market = await perps.getMarket('btc-uusd');
    expect(market.state).toMatchObject({ tickSize: 1_000n, initialMarginBps: 500, crossUpnlHaircutBps: 0 });
    expect(await perps.getSeat('BTC-UUSD', OWNER)).toMatchObject({ seatIndex: 1, cross: true, quantityQuote: -5_000n });
    expect(await perps.getSeat('ETH-UUSD', OTHER)).toBeNull();
    expect(await perps.getFunding('BTC-UUSD')).toMatchObject({ enabled: true, nextRoundNs: 10_800_000_000_000n });
    expect((await perps.getFunding('ETH-UUSD')).enabled).toBe(false);
    const accounts = await perps.getMarginAccounts(OWNER);
    expect(accounts).toEqual([{ address: env.margin, accountId: 0, owner: OWNER, vault: A.quoteVault, links: [{ market: B.seatArena, seatIndex: 1 }, { market: A.seatArena, seatIndex: 1 }] }]);
    const orders = await perps.getOpenOrders('BTC-UUSD', OWNER);
    expect(orders).toEqual([
      expect.objectContaining({ orderId: 4n, orderEntryIndex: 1, seatIndex: 1, side: 'buy', price: 84_000_000n, priceTicks: 84_000n, lots: 1n, quantity: 1n }),
    ]);
    const book = await perps.getBook('BTC-UUSD');
    expect(book.bids).toEqual([{ side: 'buy', price: 84_000_000n, priceTicks: 84_000n, lots: 1n, quantity: 1n, orderCount: 1 }]);
  });

  it('builds a cross order with the margin record and the state units the book needs', async () => {
    const { client: perps, env } = await client();
    const built = await perps.placeOrder({ market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '42000', size: '0.001', postOnly: true });
    expect(built.meta).toMatchObject({ action: 'placeOrders', seatIndex: 1, cross: true, marginAccount: env.margin, stateUnits: 0 });
    expect(built.meta).not.toHaveProperty('abiVersion');
    expect(built.transaction.instructions.map((ix) => ix.ix)).toEqual(['margin_record', 'market_record', 'create_order_entry']);
    expect(built.transaction.instructions[2]).toMatchObject({ side: 'buy', orderType: 'alo', price: '42000000', quantity: '1' });
    expect(built.transaction.readOnly).toEqual([deployment.exchangeMeta, B.oracleFeed, env.margin, A.seatArena, A.oracleFeed]);
    await expect(perps.placeOrder({ market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '42000.5', size: '0.001' })).rejects.toThrow('not a multiple of 1000');
    await expect(perps.placeOrder({ market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '1', priceAtoms: '1000', size: '0.001' })).rejects.toThrow('exactly one of price, priceAtoms');
    await expect(perps.placeOrder({ market: 'ETH-UUSD', owner: OTHER, side: 'buy', price: '1', size: '0.001' })).rejects.toThrow('has no seat');
  });

  it.each([
    { name: 'unchanged', change: false, fresh: false, refreshRecord: false },
    { name: 'switch on existing client', change: true, fresh: false, refreshRecord: false },
    { name: 'switch on fresh client with old deployment', change: true, fresh: true, refreshRecord: false },
    { name: 'switch with refreshed deployment', change: true, fresh: true, refreshRecord: true },
  ])('encodes the current oracle for isolated orders: $name', async ({ change, fresh, refreshRecord }) => {
    const { client: existing, env } = await client();
    const expectedFeed = change ? address(70) : A.oracleFeed;
    env.accounts.set(A.seatArena, seatArenaBytes({ ...A, oracleFeed: expectedFeed }, [
      { authority: OWNER, quantityQuote: -5_000n, cross: true },
      { authority: OTHER, quantityQuote: 10_000_000n },
    ]));
    const perps = fresh ? await createPerpsClient({
      thru: env.thru as never,
      deployment: refreshRecord ? fixtureDeployment([{ symbol: 'BTC-UUSD', market: { ...A, oracleFeed: expectedFeed } }, { symbol: 'ETH-UUSD', market: B }]) : deployment,
    }) : existing;
    expect((await perps.getMarket('BTC-UUSD', { source: 'rpc' })).state.oracleFeed).toBe(expectedFeed);
    const built = await perps.placeOrder({ market: 'BTC-UUSD', owner: OTHER, side: 'buy', price: '84000', size: '0.001', postOnly: true });
    const { accounts, data } = await encodePerpTransaction(built.transaction, OTHER, perps.programAddress);
    expect(data[0]).toBe(0);
    const record = MarketRecordInstruction.from_array(data.subarray(1, 32))!;
    expect(record).not.toBeNull();
    expect(accounts[record.get_oracle_feed_account_idx()]).toBe(expectedFeed);
  });

  it.each([false, true])('encodes the current oracle for linked cross markets (switch=%s)', async (change) => {
    const { client: perps, env } = await client();
    const expectedFeed = change ? address(70) : A.oracleFeed;
    env.accounts.set(A.seatArena, seatArenaBytes({ ...A, oracleFeed: expectedFeed }, [
      { authority: OWNER, quantityQuote: -5_000n, openBidLots: 1n, openBidNotional: 84_000_000n, headOrderEntryIndex: 1, cross: true },
      { authority: OTHER, quantityQuote: 10_000_000n },
    ], { funding: true }));
    expect((await perps.getMarket('BTC-UUSD', { source: 'rpc' })).state.oracleFeed).toBe(expectedFeed);
    const built = await perps.placeOrder({ market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '42000', size: '0.001', postOnly: true });
    const { accounts, data } = await encodePerpTransaction(built.transaction, OWNER, perps.programAddress);
    const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    expect(built.transaction.instructions[0]?.ix).toBe('margin_record');
    expect(data[4]).toBe(2);
    const entries = [0, 1].map(i => [accounts[view.getUint16(8 + 4*i, true)], accounts[view.getUint16(10 + 4*i, true)]]);
    expect(entries).toEqual([[B.seatArena, B.oracleFeed], [A.seatArena, expectedFeed]]);
  });

  it.each(['order', 'unlink', 'liquidate'] as const)('encodes updated feeds in cross %s records', async (action) => {
    const { client: perps, env } = await client();
    const feedA = address(70);
    const feedB = address(71);
    env.accounts.set(A.seatArena, seatArenaBytes({ ...A, oracleFeed: feedA }, [
      { authority: OWNER, quantityQuote: -5_000n, openBidLots: 1n, openBidNotional: 84_000_000n, headOrderEntryIndex: 1, cross: true },
      { authority: OTHER, quantityQuote: 10_000_000n },
    ], { funding: true }));
    env.accounts.set(B.seatArena, seatArenaBytes({ ...B, oracleFeed: feedB }, [
      { authority: OWNER, quantityQuote: 50_000_000n, cross: true },
    ]));

    const built = action === 'order'
      ? await perps.placeOrder({ market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '42000', size: '0.001', postOnly: true })
      : action === 'unlink'
        ? await perps.unlinkMargin({ market: 'ETH-UUSD', owner: OWNER })
        : await perps.liquidate({ market: 'BTC-UUSD', owner: OTHER, targetSeatIndex: 1 });
    expect(built.transaction.instructions[0]).toMatchObject({
      ix: 'margin_record',
      entries: [{ seatArena: B.seatArena, oracleFeed: feedB }, { seatArena: A.seatArena, oracleFeed: feedA }],
    });
    expect(built.transaction.instructions[1]).toMatchObject({
      ix: 'market_record',
      oracleFeed: action === 'liquidate' ? feedA : feedB,
    });
    expect(built.transaction.readOnly).toContain(feedA);
    expect(built.transaction.readOnly).toContain(feedB);
    expect(built.transaction.readOnly).not.toContain(A.oracleFeed);
    expect(built.transaction.readOnly).not.toContain(B.oracleFeed);
  });

  it('cancels every open order, withdraws and settles through the right accounts', async () => {
    const { client: perps, env } = await client();
    const cancelAll = await perps.cancelAll({ market: 'BTC-UUSD', owner: OWNER });
    expect(cancelAll.transaction.instructions.map((ix) => ix.ix)).toEqual(['margin_record', 'market_record', 'modify_order_entry']);
    expect(cancelAll.transaction.instructions[2]).toMatchObject({ orderEntryIndex: 1, orderId: '4', quantity: '0' });

    const withdraw = await perps.withdraw({ market: 'ETH-UUSD', owner: OWNER, amount: '12.5' });
    expect(withdraw.transaction.instructions[2]).toMatchObject({ ix: 'token_withdraw', amount: '12500000', from: A.quoteVault });
    expect(withdraw.meta.cross).toBe(true);

    const settle = await perps.settleAccountFunding({ owner: OWNER });
    expect(settle.transaction.instructions).toEqual([
      expect.objectContaining({ ix: 'market_record', marketRecordIndex: 1, seatArena: B.seatArena }),
      { ix: 'settle_funding', marketRecordIndex: 1, targetSeatIndex: 1 },
      expect.objectContaining({ ix: 'market_record', marketRecordIndex: 2, seatArena: A.seatArena }),
      { ix: 'settle_funding', marketRecordIndex: 2, targetSeatIndex: 1 },
    ]);
    const unlink = await perps.unlinkMargin({ market: 'ETH-UUSD', owner: OWNER });
    expect(unlink.transaction.readWrite).toContain(env.margin);

    const liquidate = await perps.liquidate({ market: 'BTC-UUSD', owner: OTHER, targetSeatIndex: 1 });
    expect(liquidate.transaction.instructions.map((ix) => ix.ix)).toEqual(['margin_record', 'market_record', 'liquidate']);
    expect(liquidate.meta.cross).toBe(false);
  });

  it('reads through the indexer when given and falls back to RPC when it fails', async () => {
    const fetch = vi.fn(async (url: string) => {
      if (url.endsWith(`/v1/markets/${A.seatArena}`)) {
        return new Response(JSON.stringify({
          data: {
            statusFlags: 0, exchangeStatusFlags: 0, lotSize: '1', tickSize: '5000', nextOrderId: '1', priceCap: '9', maxPositionLots: '9', openInterestLots: '0', badDebt: '0',
            orderArena: A.orderArena, bidsCbook: A.bidsCbook, asksCbook: A.asksCbook, quoteVault: A.quoteVault, marketAuthority: A.marketAuthority, oracleFeed: A.oracleFeed,
            markNum: '1', markDen: '1', initialMarginBps: 500, maintenanceMarginBps: 250, liquidationFeeBps: 100, oracleExponent: -8, maxMarkAgeNs: '0', crossUpnlHaircutBps: 1000,
            funding: FUNDING_JSON, risk: RISK_JSON, fees: FEES_JSON, ...CONFIG_JSON,
          },
          meta: {},
        }), { status: 200 });
      }
      return new Response('{}', { status: 503 });
    });
    const { client: perps, env } = await client({ indexerUrl: 'https://indexer.example/', fetch });
    expect((await perps.getMarket('BTC-UUSD')).state).toMatchObject({ tickSize: 5_000n, crossUpnlHaircutBps: 1000 });
    expect(env.reads).not.toContain(A.seatArena);
    expect((await perps.getMarket('ETH-UUSD')).state.tickSize).toBe(1_000n);
    expect(env.reads).toContain(B.seatArena);
    /* Builders read the seat, its account and the market from the chain, never the indexer. */
    const fetched = fetch.mock.calls.length;
    const built = await perps.cancelAll({ market: 'BTC-UUSD', owner: OWNER });
    expect(built.meta.cross).toBe(true);
    expect(fetch.mock.calls.length).toBe(fetched);
    expect(env.reads).toContain(A.seatArena);
  });

  it('reads the platform binding from the indexer', async () => {
    const indexed = (fees: Record<string, unknown>) => vi.fn(async (url: string) => {
      if (!url.endsWith(`/v1/markets/${A.seatArena}`)) return new Response('{}', { status: 503 });
      return new Response(JSON.stringify({
        data: {
          statusFlags: 0, exchangeStatusFlags: 0, lotSize: '1', tickSize: '5000', nextOrderId: '1', priceCap: '9', maxPositionLots: '9', openInterestLots: '0', badDebt: '0',
          orderArena: A.orderArena, bidsCbook: A.bidsCbook, asksCbook: A.asksCbook, quoteVault: A.quoteVault, marketAuthority: A.marketAuthority, oracleFeed: A.oracleFeed,
          markNum: '1', markDen: '1', initialMarginBps: 500, maintenanceMarginBps: 250, liquidationFeeBps: 100, oracleExponent: -8, maxMarkAgeNs: '0', crossUpnlHaircutBps: 0,
          funding: FUNDING_JSON, risk: RISK_JSON, fees: { ...FEES_JSON, takerFeePpm: 300, ...fees }, ...CONFIG_JSON,
        },
        meta: {},
      }), { status: 200 });
    });
    const live = { takerFeePpm: 100, makerFeePpm: 20, maxMarketTakerPpm: 0, maxMarketMakerPpm: 0, minMarketMakerPpm: 0, timelockNs: 0n };
    const config = {
      admin: OWNER, pendingAdmin: null, live, pending: null, activationNs: 0n, claimedTotal: 0n, createdNs: 0n,
      bounds: { timelockNs: 0n, oracleBandBps: 0, minImBps: 0 }, pendingBounds: null, boundsActivationNs: 0n,
    };

    /* A current indexer: the binding, the signed maker fee and the platform balance come from it. */
    const bound = await client({ indexerUrl: 'https://indexer.example', fetch: indexed({ makerFeePpm: 50, pendingMakerFeePpm: 0, pendingMaker: false, platformBound: true, platformFeeBalance: '77' }) });
    const platformConfig = vi.spyOn(bound.client, 'getPlatformConfig').mockResolvedValue(config);
    expect(await bound.client.getFees('BTC-UUSD')).toMatchObject({
      marketFees: { takerFeePpm: 300, makerFeePpm: 50 },
      platform: { takerFeePpm: 100, makerFeePpm: 20 },
      effective: { takerFeePpm: 400, makerFeePpm: 70 },
      platformBound: true,
      platformFeeBalance: 77n,
    });
    expect(platformConfig).toHaveBeenCalledTimes(1);
    expect(bound.env.reads).not.toContain(A.seatArena);

    /* An unbound market from a current indexer: no chain read, no platform config. */
    const unbound = await client({ indexerUrl: 'https://indexer.example', fetch: indexed({ makerFeePpm: 0, platformBound: false, platformFeeBalance: '0' }) });
    const unboundConfig = vi.spyOn(unbound.client, 'getPlatformConfig');
    expect(await unbound.client.getFees('BTC-UUSD')).toMatchObject({ platformBound: false, platform: { takerFeePpm: 0, makerFeePpm: 0 }, effective: { takerFeePpm: 300 } });
    expect(unboundConfig).not.toHaveBeenCalled();
    expect(unbound.env.reads).not.toContain(A.seatArena);

  });

  /* An indexer serving `total` items in pages of the requested limit. */
  function pagedIndexer(routes: Record<string, { total: number; item: (i: number) => Record<string, unknown>; endless?: boolean }>) {
    const calls: URL[] = [];
    const fetch = vi.fn(async (input: string) => {
      const url = new URL(input);
      calls.push(url);
      const route = routes[url.pathname];
      if (!route) return new Response('{}', { status: 503 });
      const limit = Number(url.searchParams.get('limit') ?? 50);
      const start = Number(url.searchParams.get('cursor')?.replace('c', '') ?? 0);
      const end = Math.min(start + limit, route.total);
      const items = Array.from({ length: end - start }, (_, i) => route.item(start + i));
      return new Response(JSON.stringify({ data: { items, nextCursor: route.endless ? `c${start + limit}` : end < route.total ? `c${end}` : null }, meta: {} }), { status: 200 });
    });
    return { fetch, calls };
  }
  const orderJson = (i: number) => ({
    market: A.seatArena, orderId: String(i + 1), entryIndex: i, seatIndex: 1, side: i % 2 ? 'sell' : 'buy',
    priceAtoms: '84000000', priceTicks: '84000', lots: '1', baseAtoms: '1', clientIdHex: '', expirationNs: '0',
  });
  const marginJson = (i: number) => ({ address: address(100 + (i % 100)), accountId: i, owner: OWNER, vault: A.quoteVault, links: [] });

  it('reads every page of open orders and margin accounts from the indexer', async () => {
    const { fetch, calls } = pagedIndexer({
      [`/v1/owners/${OWNER}/orders`]: { total: 405, item: orderJson },
      [`/v1/owners/${OWNER}/margin`]: { total: 19, item: marginJson },
    });
    const { client: perps, env } = await client({ indexerUrl: 'https://indexer.example', fetch });
    const orders = await perps.getOpenOrders('BTC-UUSD', OWNER);
    expect(orders).toHaveLength(405);
    expect(orders.map((order) => order.orderId)).toEqual(Array.from({ length: 405 }, (_, i) => BigInt(i + 1)));
    const orderCalls = calls.filter((url) => url.pathname.endsWith('/orders'));
    expect(orderCalls.map((url) => [url.searchParams.get('market'), url.searchParams.get('limit'), url.searchParams.get('cursor')])).toEqual([
      [A.seatArena, '200', null],
      [A.seatArena, '200', 'c200'],
      [A.seatArena, '200', 'c400'],
    ]);
    const accounts = await perps.getMarginAccounts(OWNER);
    expect(accounts.map((account) => account.accountId)).toEqual(Array.from({ length: 19 }, (_, i) => i));
    expect(calls.filter((url) => url.pathname.endsWith('/margin')).map((url) => url.searchParams.get('cursor'))).toEqual([null, 'c16']);
    /* All from the indexer: the chain's order arena and margin accounts were never read. */
    expect(env.reads).not.toContain(A.orderArena);
    expect(env.reads).not.toContain(env.margin);
  });

  it('reads every page of the owner\'s seats from the indexer, so a fee seat on a later page is found', async () => {
    const seatJson = (i: number) => ({
      seat: {
        market: A.seatArena, seatIndex: i + 1, authority: OWNER, collateralAtoms: i === 204 ? '12' : '0', cross: false, longLots: '0', shortLots: '0',
        openBidLots: '0', openAskLots: '0', headOrderEntryIndex: 0, entryNotionalAtoms: '0', openBidNotionalAtoms: '0', openAskNotionalAtoms: '0',
        feeReceiver: i === 204, builderApproval: null,
      },
    });
    const { fetch, calls } = pagedIndexer({ [`/v1/owners/${OWNER}`]: { total: 205, item: seatJson } });
    const { client: perps, env } = await client({ indexerUrl: 'https://indexer.example', fetch });
    expect(await perps.getBuilderCode('BTC-UUSD', OWNER)).toEqual({ market: A.seatArena, owner: OWNER, seatIndex: 205, balance: 12n });
    expect(calls.filter((url) => url.pathname === `/v1/owners/${OWNER}`).map((url) => [url.searchParams.get('market'), url.searchParams.get('cursor')])).toEqual([
      [A.seatArena, null],
      [A.seatArena, 'c200'],
    ]);
    expect(env.reads).not.toContain(A.seatArena);
  });

  it('reads the chain instead of returning a list the indexer cannot page to the end', async () => {
    const { fetch } = pagedIndexer({
      [`/v1/owners/${OWNER}/orders`]: { total: 0, item: orderJson, endless: true },
      [`/v1/owners/${OWNER}/margin`]: { total: 0, item: marginJson, endless: true },
    });
    const { client: perps, env } = await client({ indexerUrl: 'https://indexer.example', fetch });
    expect(await perps.getOpenOrders('BTC-UUSD', OWNER)).toEqual([expect.objectContaining({ orderId: 4n, orderEntryIndex: 1 })]);
    expect(fetch.mock.calls.filter(([url]) => String(url).includes('/orders')).length).toBe(PERPS_INDEXER_MAX_PAGES);
    expect(env.reads).toContain(A.orderArena);
    expect(await perps.getMarginAccounts(OWNER)).toEqual([expect.objectContaining({ address: env.margin, accountId: 0 })]);
  });
});

describe('perpMarketFromIndexer', () => {
  const market = {
    statusFlags: 0, exchangeStatusFlags: 0, lotSize: '1', tickSize: '5000', nextOrderId: '1', priceCap: '9', maxPositionLots: '9', openInterestLots: '2', badDebt: '0',
    orderArena: A.orderArena, bidsCbook: A.bidsCbook, asksCbook: A.asksCbook, quoteVault: A.quoteVault, marketAuthority: A.marketAuthority, oracleFeed: A.oracleFeed,
    markNum: '1', markDen: '1', initialMarginBps: 500, maintenanceMarginBps: 250, liquidationFeeBps: 100, oracleExponent: -8, maxMarkAgeNs: '0',
    crossUpnlHaircutBps: 0, funding: FUNDING_JSON, risk: RISK_JSON, fees: FEES_JSON, ...CONFIG_JSON,
  };
  const risk = {
    socializeCapBps: 300, ifEpochBudgetBps: 2000, bankruptLiqRewardBps: 50, feeBalance: '7', insuranceBalance: '5000', epochId: 3,
    epochIfDrawn: '10', epochSocTicks: '1000000', badDebtBoth: '0', lossOffsetLong: '1000000', lossOffsetShort: '-250000', ifLiqCapBps: 2500,
  };

  it('reads the loss waterfall state, so seats settle against the side index', () => {
    const m = perpMarketFromIndexer({ ...market, risk });
    expect(m.risk).toEqual({
      socializeCapBps: 300, ifEpochBudgetBps: 2000, bankruptLiqRewardBps: 50, feeBalance: 7n, insuranceBalance: 5_000n, epochId: 3,
      epochIfDrawn: 10n, epochSocTicks: 1_000_000n, badDebtBoth: 0n, lossOffsetLong: 1_000_000n, lossOffsetShort: -250_000n, ifLiqCapBps: 2500,
    });
    /* A long snapped before the charge pays it: 2 lots * 1e6 ticks = 2 atoms. */
    const seat = {
      quantityQuote: 100n, longLots: 2n, shortLots: 0n, openBidLots: 0n, openAskLots: 0n, entryNotional: 0n, openBidNotional: 0n, openAskNotional: 0n,
      cross: false, fundingSnapshot: 0n, fundingCarry: 0,
    };
    expect(perpSettleFunding(m, seat).seat.quantityQuote).toBe(98n);
    /* A long snapped after it owes nothing (without risk, its snapshot would read as 2 atoms owed to it). */
    expect(perpSettleFunding(m, { ...seat, fundingSnapshot: 1_000_000n }).seat.quantityQuote).toBe(100n);
  });

  it('refuses a market without its risk state', () => {
    expect(() => perpMarketFromIndexer({ ...market, risk: null })).toThrow('indexer field risk is not an object');
    expect(() => perpMarketFromIndexer({ ...market, risk: undefined })).toThrow('indexer field risk is not an object');
    expect(() => perpMarketFromIndexer({ ...market, risk: { ...risk, lossOffsetLong: 1.5 } })).toThrow('risk.lossOffsetLong');
    for (const bad of ['invalid', false, 0, [], true]) expect(() => perpMarketFromIndexer({ ...market, risk: bad })).toThrow('indexer field risk is not an object');
  });

  it('reads the fee rates, a seat\'s fee state and an order\'s builder code', () => {
    const fees = {
      takerFeePpm: 300, makerFeePpm: 40, builderFeeCapPpm: 50, feeInsuranceSharePpm: 250_000, liqInsuranceSharePpm: 0,
      pendingTakerFeePpm: 400, pendingBuilderFeeCapPpm: 0, pendingActivationNs: '7200000000000',
      pendingMakerFeePpm: 60, pendingMaker: true, platformBound: true, platformFeeBalance: '12',
    };
    expect(perpMarketFromIndexer({ ...market, fees }).fees).toEqual({ ...fees, pendingActivationNs: 7_200_000_000_000n, platformFeeBalance: 12n });
    expect(() => perpMarketFromIndexer({ ...market, fees: { ...fees, platformFeeBalance: 1.5 } })).toThrow('fees.platformFeeBalance');
    expect(() => perpMarketFromIndexer({ ...market, fees: { ...fees, makerFeePpm: undefined } })).toThrow('fees.makerFeePpm');
    expect(() => perpMarketFromIndexer({ ...market, fees: null })).toThrow('indexer field fees is not an object');
    expect(() => perpMarketFromIndexer({ ...market, fees: 'x' })).toThrow('indexer field fees is not an object');
    const seat = {
      seatIndex: 2, authority: A.marketAuthority, collateralAtoms: '0', cross: false, longLots: '0', shortLots: '0', openBidLots: '0', openAskLots: '0',
      headOrderEntryIndex: 0, entryNotionalAtoms: '0', openBidNotionalAtoms: '0', openAskNotionalAtoms: '0',
    };
    expect(perpSeatFromIndexer({ ...seat, feeReceiver: true, builderApproval: null })).toMatchObject({ feeReceiver: true });
    const approving = perpSeatFromIndexer({ ...seat, feeReceiver: false, builderApproval: { builderSeatIndex: 7, maxFeePpm: 20 } });
    expect(approving.builderApproval).toEqual({ builderSeatIndex: 7, maxFeePpm: 20 });
    expect('feeReceiver' in approving).toBe(false);
    expect('builderApproval' in perpSeatFromIndexer(seat)).toBe(false);
    const order = {
      market: A.seatArena, orderId: '5', entryIndex: 3, seatIndex: 2, side: 'buy', priceAtoms: '10000', priceTicks: '2', lots: '1', baseAtoms: '1',
      clientIdHex: '', expirationNs: '9',
    };
    expect(perpOpenOrderFromIndexer({ ...order, builder: { builderSeatIndex: 7, feePpm: 25 } }).builder).toEqual({ builderSeatIndex: 7, feePpm: 25 });
    expect('builder' in perpOpenOrderFromIndexer({ ...order, builder: null })).toBe(false);
  });
});

describe('indexerAllItems', () => {
  const indexerOf = (pages: Array<{ items: unknown[]; nextCursor?: unknown }>) => {
    const seen: Array<string | null> = [];
    const indexer = createPerpsIndexer({
      url: 'https://indexer.example',
      fetch: (async (input: string) => {
        const cursor = new URL(input).searchParams.get('cursor');
        seen.push(cursor);
        const page = pages[cursor === null ? 0 : Number(cursor)]!;
        return new Response(JSON.stringify({ data: page }), { status: 200 });
      }) as never,
    });
    return { indexer, seen };
  };

  it('follows nextCursor to a null cursor and keeps the query', async () => {
    const { indexer, seen } = indexerOf([{ items: [1, 2], nextCursor: '1' }, { items: [3], nextCursor: '2' }, { items: [4], nextCursor: null }]);
    expect(await indexerAllItems(indexer, '/v1/x', { limit: 2 })).toEqual([1, 2, 3, 4]);
    expect(seen).toEqual([null, '1', '2']);
    /* A bare array or a page without nextCursor is one page. */
    expect(await indexerAllItems(indexerOf([{ items: [9] }]).indexer, '/v1/x')).toEqual([9]);
  });

  it('throws past the page cap or on a repeated cursor instead of returning part of the list', async () => {
    const pages = [{ items: [1], nextCursor: '1' }, { items: [2], nextCursor: '2' }, { items: [3], nextCursor: null }];
    await expect(indexerAllItems(indexerOf(pages).indexer, '/v1/x', {}, { maxPages: 2 })).rejects.toThrow(new PerpsIndexerError('/v1/x', null, 'perps indexer /v1/x: more than 2 pages (2 items read); not returning a partial list'));
    expect(await indexerAllItems(indexerOf(pages).indexer, '/v1/x', {}, { maxPages: 3 })).toEqual([1, 2, 3]);
    await expect(indexerAllItems(indexerOf([{ items: [1], nextCursor: '1' }, { items: [2], nextCursor: '1' }]).indexer, '/v1/x')).rejects.toThrow('nextCursor repeated');
    await expect(indexerAllItems(indexerOf([{ items: [1], nextCursor: 7 }]).indexer, '/v1/x')).rejects.toThrow('nextCursor is not a string');
  });
});

describe('PerpsClient.getMark', () => {
  const NOW = 1_000_000_000_000n;
  async function markClient(feed: Parameters<typeof oracleFeedBytes>[0] | null, maxMarkAgeNs = 0n) {
    const env = await chain();
    env.accounts.set(A.seatArena, seatArenaBytes(A, [{ authority: OWNER, quantityQuote: 0n }], { maxMarkAgeNs }));
    if (feed) env.accounts.set(A.oracleFeed, oracleFeedBytes(feed));
    return createPerpsClient({ deployment, thru: env.thru as never, nowNs: () => NOW });
  }

  it('gives the mark of a fresh feed, up to and including the boundary age', async () => {
    for (const age of [0n, 5_000_000_000n]) {
      const perps = await markClient({ price: 84_000_000n, lastUpdateNs: NOW - age, maxStalenessNs: 5_000_000_000n });
      expect(await perps.getMark('BTC-UUSD')).toEqual({
        market: A.seatArena, mark: 84_000_000n, feedPrice: 84_000_000n, exponent: -8, lastUpdateNs: NOW - age, maxAgeNs: 5_000_000_000n, stale: false, error: null,
      });
    }
  });

  it("is stale one nanosecond past the feed's max staleness when the market's max age is 0", async () => {
    const perps = await markClient({ price: 84_000_000n, lastUpdateNs: NOW - 5_000_000_001n, maxStalenessNs: 5_000_000_000n });
    expect(await perps.getMark('BTC-UUSD')).toEqual({
      market: A.seatArena, mark: null, feedPrice: 84_000_000n, exponent: -8, lastUpdateNs: NOW - 5_000_000_001n, maxAgeNs: 5_000_000_000n, stale: true,
      error: 'oracle feed is stale: last updated 5000000001 ns ago, the market accepts at most 5000000000 ns',
    });
  });

  it("applies the market's maxMarkAgeNs over the feed's staleness when it is set", async () => {
    const feed = { price: 84_000_000n, maxStalenessNs: 60_000_000_000n };
    const atLimit = await (await markClient({ ...feed, lastUpdateNs: NOW - 2_000_000_000n }, 2_000_000_000n)).getMark('BTC-UUSD');
    expect(atLimit).toMatchObject({ mark: 84_000_000n, maxAgeNs: 2_000_000_000n, stale: false, error: null });
    const past = await (await markClient({ ...feed, lastUpdateNs: NOW - 2_000_000_001n }, 2_000_000_000n)).getMark('BTC-UUSD');
    expect(past).toMatchObject({ mark: null, maxAgeNs: 2_000_000_000n, stale: true });
    /* A shorter feed staleness does not apply once the market sets its own. */
    const longer = await (await markClient({ price: 84_000_000n, maxStalenessNs: 1n, lastUpdateNs: NOW - 1_000_000_000n }, 2_000_000_000n)).getMark('BTC-UUSD');
    expect(longer).toMatchObject({ mark: 84_000_000n, stale: false });
  });

  it('is stale when the feed is stamped after the current time', async () => {
    const perps = await markClient({ price: 84_000_000n, lastUpdateNs: NOW + 1n, maxStalenessNs: 5_000_000_000n });
    expect(await perps.getMark('BTC-UUSD')).toMatchObject({
      mark: null, stale: true, error: `oracle feed is stale: its last update (${NOW + 1n} ns) is after the current time (${NOW} ns)`,
    });
  });

  it("reports a feed of the wrong exponent before its age, as the program does, and a missing feed", async () => {
    const perps = await markClient({ price: 84_000_000n, lastUpdateNs: 0n, maxStalenessNs: 1n, exponent: -6 });
    expect(await perps.getMark('BTC-UUSD')).toMatchObject({ mark: null, stale: false, error: expect.stringContaining('exponent -6 differs') });
    expect(await (await markClient(null)).getMark('BTC-UUSD')).toMatchObject({ mark: null, stale: false, maxAgeNs: null, error: expect.stringContaining('not found') });
  });
});

describe('PerpsClient.send', () => {
  const signerFor = (results: Array<{ nonceCached?: boolean }>): PerpsSigner & { calls: Array<boolean | undefined> } => {
    const calls: Array<boolean | undefined> = [];
    return {
      kind: 'test',
      address: OWNER,
      calls,
      async sign({ fresh }) {
        calls.push(fresh);
        const raw = new Uint8Array(176);
        raw[175] = calls.length;
        return { raw, ...(results[calls.length - 1] ?? {}) };
      },
    };
  };
  const stream = (vmError: number, userErrorCode = 0n) =>
    async function* () {
      yield { status: 1 };
      yield { executionResult: { vmError, userErrorCode } };
    };

  it('returns the signature of an executed transaction', async () => {
    const { client: perps, env } = await client();
    env.thru.transactions.sendAndTrack.mockImplementation(stream(0));
    const built = await perps.createSeat({ market: 'ETH-UUSD', owner: OTHER });
    const signer = signerFor([{}]);
    const result = await perps.send(built, signer);
    expect(result.label).toBe('create seat');
    expect(signer.calls).toEqual([false]);
    expect(env.thru.transactions.sendAndTrack).toHaveBeenCalledTimes(1);
  });

  it('names program errors and retries a stale cached nonce once with a fresh one', async () => {
    const { client: perps, env } = await client();
    env.thru.transactions.sendAndTrack.mockImplementationOnce(stream(-1, BigInt.asUintN(64, -213n)));
    const signer = signerFor([{}]);
    const error = await perps.send(await perps.createSeat({ market: 'ETH-UUSD', owner: OTHER }), signer).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(TransactionFailedError);
    expect(error).toMatchObject({ code: 'ORACLE_STALE', kind: 'oracle', retryable: true });
    expect((error as TransactionFailedError).message).toContain('oracle feed is stale');
    expect(signer.calls).toEqual([false]);

    env.thru.transactions.sendAndTrack.mockImplementationOnce(stream(TransactionVmError.TRANSACTION_VM_ERROR_NONCE_TOO_LOW)).mockImplementationOnce(stream(0));
    const retried = signerFor([{ nonceCached: true }, {}]);
    await perps.send(await perps.createSeat({ market: 'ETH-UUSD', owner: OTHER }), retried);
    expect(retried.calls).toEqual([false, true]);

    env.thru.transactions.sendAndTrack.mockImplementationOnce(stream(TransactionVmError.TRANSACTION_VM_ERROR_SU_EXHAUSTED));
    const exhausted = signerFor([{ nonceCached: true }]);
    await expect(perps.send(await perps.createSeat({ market: 'ETH-UUSD', owner: OTHER }), exhausted)).rejects.toMatchObject({ kind: 'state-units', vmErrorName: 'SU_EXHAUSTED' });
    expect(exhausted.calls).toEqual([false]);
  });

  it('a wallet signer hands the wallet an intent with the perp program first among the read-only accounts', async () => {
    const { client: perps, env } = await client();
    env.thru.transactions.sendAndTrack.mockImplementation(stream(0));
    const feePayer = address(70);
    const intents: PerpsWalletIntent[] = [];
    const wallet = {
      getSigningContext: async () => ({ feePayerPublicKey: feePayer }),
      signTransaction: async (intent: PerpsWalletIntent) => {
        intents.push(intent);
        return btoa(String.fromCharCode(...new Uint8Array(176)));
      },
    };
    const built = await perps.placeOrder({ market: 'ETH-UUSD', owner: OWNER, side: 'sell', priceAtoms: 90_000_000n, lots: 2n });
    await perps.send(built, createWalletSigner({ wallet, walletAddress: OWNER }));
    expect(intents).toHaveLength(1);
    expect(intents[0]).toMatchObject({ walletAddress: OWNER, programAddress: deployment.perpProgram, stateUnits: built.transaction.stateUnits });
    /* It states the fee payer it built against, so the wallet refuses another signer. */
    expect(intents[0]!.feePayerPublicKey).toBe(feePayer);
    expect(intents[0]!.readOnlyAddresses).toContain(deployment.perpProgram);
    expect(intents[0]!.readWriteAddresses).toContain(OWNER);
    expect(typeof intents[0]!.instructionData).toBe('string');
  });
});

/** A chain for builder codes: in BTC, OWNER trades from seat 1 and
    approves builder code 2 up to 300 ppm; BUILDER's seat 2 is its fee seat
    (97 atoms earned); NEWB holds an empty seat 3; the market authority holds
    seat 4; `more` adds seats from 5 on. */
const BUILDER = address(42);
const NEWB = address(43);
async function builderChain(extra: Record<string, unknown> = {}, more: Parameters<typeof seatArenaBytes>[1] = []) {
  const approval = 1n | (300n << PERP_SEAT_APPROVAL_PPM_SHIFT) | (2n << PERP_SEAT_APPROVAL_SEAT_SHIFT);
  const accounts = new Map<string, Uint8Array>([
    [A.seatArena, seatArenaBytes(A, [
      { authority: OWNER, quantityQuote: 10_000_000n, flags: approval },
      { authority: BUILDER, quantityQuote: 97n, flags: 1n | PERP_SEAT_FLAG_FEE },
      { authority: NEWB, quantityQuote: 0n },
      { authority: A.marketAuthority, quantityQuote: 0n },
      ...more,
    ])],
    [A.orderArena, orderArenaBytes([])],
    [A.bidsCbook, cbookBytes(10)],
    [A.asksCbook, cbookBytes(10)],
  ]);
  const thru = {
    accounts: {
      get: vi.fn(async (addr: string) => {
        const data = accounts.get(addr);
        if (!data) throw new Error(`account ${addr} not found`);
        return { data: { data }, meta: { nonce: 3n } };
      }),
    },
    transactions: { sendAndTrack: vi.fn(), send: vi.fn(), getStatus: vi.fn() },
    /* A creation proof for an account that does not exist yet (the market config account). */
    proofs: { generate: vi.fn(async () => ({ proof: Uint8Array.of(7, 7) })) },
    helpers: await import('@thru/sdk').then(({ deriveAddress, deriveProgramAddress }) => ({ deriveAddress, deriveProgramAddress })),
  };
  const perps = await createPerpsClient({ deployment, thru: thru as never, nowNs: () => 1_000n, ...extra });
  return perps;
}

/** perps.getMarket with fee rates and balances in the market state. */
function withFees(perps: PerpsClient, fees: Partial<PerpMarketFees>, risk: Partial<PerpMarketRisk> = {}) {
  const read = perps.getMarket.bind(perps);
  vi.spyOn(perps, 'getMarket').mockImplementation(async (market, options) => {
    const info = await read(market, options);
    const zero: PerpMarketFees = {
      takerFeePpm: 0, makerFeePpm: 0, builderFeeCapPpm: 0, feeInsuranceSharePpm: 0, liqInsuranceSharePpm: 0, pendingTakerFeePpm: 0, pendingBuilderFeeCapPpm: 0, pendingActivationNs: 0n,
      pendingMakerFeePpm: 0, pendingMaker: false, platformBound: false, platformFeeBalance: 0n,
    };
    return { ...info, state: { ...info.state, fees: { ...zero, ...fees }, risk: { ...info.state.risk, ...risk } } };
  });
}

describe('builder codes and fees', () => {
  it('tells a trading seat from a fee seat and reads builder codes', async () => {
    const perps = await builderChain();
    expect(await perps.getSeat('BTC-UUSD', OWNER)).toMatchObject({ seatIndex: 1, builderApproval: { builderSeatIndex: 2, maxFeePpm: 300 } });
    expect(await perps.getSeat('BTC-UUSD', BUILDER)).toMatchObject({ seatIndex: 2, feeReceiver: true });
    expect(await perps.getBuilderCode('BTC-UUSD', BUILDER)).toEqual({ market: A.seatArena, owner: BUILDER, seatIndex: 2, balance: 97n });
    expect(await perps.getBuilderCode('BTC-UUSD', OWNER)).toBeNull();
    expect((await perps.getSeats('BTC-UUSD', NEWB)).map((seat) => seat.seatIndex)).toEqual([3]);
  });

  it('trades from a key\'s trading seat when its fee seat comes first', async () => {
    /* BOTH's fee seat 5 comes before its trading seat 6. */
    const BOTH = address(44);
    const perps = await builderChain({}, [
      { authority: BOTH, quantityQuote: 12n, flags: 1n | PERP_SEAT_FLAG_FEE },
      { authority: BOTH, quantityQuote: 5_000_000n },
    ]);
    expect((await perps.getSeats('BTC-UUSD', BOTH)).map((seat) => seat.seatIndex)).toEqual([5, 6]);
    expect(await perps.getSeat('BTC-UUSD', BOTH)).toMatchObject({ seatIndex: 6 });
    expect(await perps.getBuilderCode('BTC-UUSD', BOTH)).toMatchObject({ seatIndex: 5, balance: 12n });
    expect((await perps.deposit({ market: 'BTC-UUSD', owner: BOTH, amount: '1' })).meta).toMatchObject({ action: 'deposit', seatIndex: 6 });
  });

  it('reads the rates in effect and a pending increase', async () => {
    const perps = await builderChain();
    expect(await perps.getFees('BTC-UUSD')).toMatchObject({ pending: null, rates: { takerFeePpm: 0, builderFeeCapPpm: 0 } });
    withFees(perps, { takerFeePpm: 300, makerFeePpm: -100, builderFeeCapPpm: 1000, pendingTakerFeePpm: 500, pendingActivationNs: 2_000n }, { feeBalance: 59n, insuranceBalance: 15n });
    expect(await perps.getFees('BTC-UUSD')).toEqual({
      market: A.seatArena,
      rates: { takerFeePpm: 300, makerFeePpm: -100, builderFeeCapPpm: 1000, feeInsuranceSharePpm: 0, liqInsuranceSharePpm: 0 },
      pending: { takerFeePpm: 500, builderFeeCapPpm: 0, activationNs: 2_000n },
      feeBalance: 59n,
      insuranceBalance: 15n,
      /* An unbound market: no platform level. */
      marketFees: { takerFeePpm: 300, makerFeePpm: -100 },
      platform: { takerFeePpm: 0, makerFeePpm: 0 },
      effective: { takerFeePpm: 300, makerFeePpm: -100 },
      platformBound: false,
      platformFeeBalance: 0n,
    });
    /* Once due, the increase is the rate in effect. */
    const later = await builderChain({ nowNs: () => 2_000n });
    withFees(later, { takerFeePpm: 300, pendingTakerFeePpm: 500, pendingActivationNs: 2_000n });
    expect(await later.getFees('BTC-UUSD')).toMatchObject({ rates: { takerFeePpm: 500 }, pending: null });
  });

  it('registers a builder code on an empty seat only, unless a seat is named', async () => {
    const perps = await builderChain();
    const built = await perps.registerBuilderCode({ market: 'BTC-UUSD', owner: NEWB });
    expect(built.meta).toMatchObject({ action: 'registerBuilderCode', seatIndex: 3, owner: NEWB });
    expect(built.transaction.instructions).toEqual([
      expect.objectContaining({ ix: 'market_record', seatIndex: 3 }),
      expect.objectContaining({ ix: 'seat_set_fee_receiver' }),
    ]);
    await expect(perps.registerBuilderCode({ market: 'BTC-UUSD', owner: BUILDER })).rejects.toThrow('already has builder code #2');
    /* OWNER's seat holds collateral: converting it takes an explicit seatIndex. */
    await expect(perps.registerBuilderCode({ market: 'BTC-UUSD', owner: OWNER })).rejects.toThrow('no empty seat');
    expect((await perps.registerBuilderCode({ market: 'BTC-UUSD', owner: OWNER, seatIndex: 1 })).meta.seatIndex).toBe(1);
    await expect(perps.registerBuilderCode({ market: 'BTC-UUSD', owner: OWNER, seatIndex: 3 })).rejects.toThrow('not a seat of');
  });

  it('approves and revokes a builder for maker fills', async () => {
    const perps = await builderChain();
    const approve = await perps.approveBuilder({ market: 'BTC-UUSD', owner: OWNER, builder: 2, maxFeePpm: 300 });
    expect(approve.meta).toMatchObject({ action: 'approveBuilder', seatIndex: 1 });
    expect(approve.transaction.instructions[1]).toMatchObject({ ix: 'seat_set_builder_approval', builderSeatIndex: 2, maxFeePpm: 300 });
    const revoke = await perps.revokeBuilder({ market: 'BTC-UUSD', owner: OWNER });
    expect(revoke.transaction.instructions[1]).toMatchObject({ ix: 'seat_set_builder_approval', builderSeatIndex: 0, maxFeePpm: 0 });
    await expect(perps.approveBuilder({ market: 'BTC-UUSD', owner: OWNER, builder: 3, maxFeePpm: 300 })).rejects.toThrow('is not a builder');
    await expect(perps.approveBuilder({ market: 'BTC-UUSD', owner: OWNER, builder: 2, maxFeePpm: 10_001 })).rejects.toThrow('1..10000');
    await expect(perps.approveBuilder({ market: 'BTC-UUSD', owner: BUILDER, builder: 2, maxFeePpm: 300 })).rejects.toThrow('own authority');
  });

  it('puts a builder code on an order transaction', async () => {
    const perps = await builderChain();
    const built = await perps.placeOrder({ market: 'BTC-UUSD', owner: OWNER, side: 'buy', price: '84000', lots: 1n, orderType: 'ioc', builder: { seatIndex: 2, feePpm: 500 } });
    expect(built.transaction.instructions.map((ix) => ix.ix)).toEqual(['market_record', 'create_order_entry']);
    expect(built.transaction.instructions[0]).toMatchObject({ seatIndex: 1, builderSeatIndex: 2, builderFeePpm: 500 });
    await expect(perps.placeOrder({ market: 'BTC-UUSD', owner: OWNER, side: 'buy', price: '84000', lots: 1n, builder: { seatIndex: 2, feePpm: 0 } })).rejects.toThrow('builder.feePpm');
  });

  it('gives fee and loss waterfall errors their own kinds', () => {
    expect(perpErrorKind(-1, -233n)).toBe('fees');
    expect(perpErrorKind(-1, -234n)).toBe('fees');
    expect(perpErrorKind(-1, -231n)).toBe('fees');
    expect(perpErrorKind(-1, -229n)).toBe('loss-waterfall');
    expect(perpErrorKind(-1, -232n)).toBe('seat');
  });

  it('sets an order\'s expiry in block time', async () => {
    const perps = await builderChain();
    const built = await perps.placeOrder({ market: 'BTC-UUSD', owner: OWNER, side: 'buy', price: '84000', lots: 1n, expiresAtNs: 1_900_000_000_000_000_000n });
    expect(built.transaction.instructions[1]).toMatchObject({ ix: 'create_order_entry', expirationTime: '1900000000000000000' });
    await expect(perps.placeOrder({ market: 'BTC-UUSD', owner: OWNER, side: 'buy', price: '84000', lots: 1n, expiresAtNs: 0n })).rejects.toThrow('expiresAtNs');
  });

  it('withdraws a builder\'s earnings from its fee seat', async () => {
    const perps = await builderChain();
    const built = await perps.withdraw({ market: 'BTC-UUSD', owner: BUILDER, amountAtoms: 97n, seatIndex: 2 });
    expect(built.meta).toMatchObject({ action: 'withdraw', seatIndex: 2 });
    expect(built.transaction.instructions[0]).toMatchObject({ ix: 'market_record', seatIndex: 2 });
    await expect(perps.withdraw({ market: 'BTC-UUSD', owner: OWNER, amountAtoms: 1n, seatIndex: 2 })).rejects.toThrow('not a seat of');
  });

  it('sets fees and claims the fee balance as the market authority', async () => {
    const perps = await builderChain();
    const rates = { takerFeePpm: 300, makerFeePpm: -100, builderFeeCapPpm: 1000, feeInsuranceSharePpm: 250_000, liqInsuranceSharePpm: 0 };
    const set = await perps.setFees({ market: 'BTC-UUSD', authority: A.marketAuthority, ...rates });
    expect(set.transaction.instructions[1]).toMatchObject({ ix: 'market_set_fees', ...rates });
    await expect(perps.setFees({ market: 'BTC-UUSD', authority: OWNER, ...rates })).rejects.toThrow('not the market authority');
    await expect(perps.setFees({ market: 'BTC-UUSD', authority: A.marketAuthority, ...rates, makerFeePpm: -400 })).rejects.toThrow('makerFeePpm');

    await expect(perps.claimFees({ market: 'BTC-UUSD', authority: A.marketAuthority })).rejects.toThrow('no protocol fees');
    withFees(perps, rates, { feeBalance: 59n });
    const claim = await perps.claimFees({ market: 'BTC-UUSD', authority: A.marketAuthority });
    expect(claim.meta).toMatchObject({ action: 'claimFees', seatIndex: 4 });
    expect(claim.transaction.instructions).toEqual([
      expect.objectContaining({ ix: 'market_record', seatIndex: 4, marketAuthority: A.marketAuthority }),
      expect.objectContaining({ ix: 'fee_claim', amount: '59' }),
    ]);
    await expect(perps.claimFees({ market: 'BTC-UUSD', authority: A.marketAuthority, amountAtoms: 60n })).rejects.toThrow('exceeds the fee balance 59');
    await expect(perps.claimFees({ market: 'BTC-UUSD', authority: OWNER })).rejects.toThrow('not the market authority');
  });

  it('runs the builder code actions for agents', async () => {
    const perps = await builderChain();
    expect(await runPerpsAction(perps, 'getBuilderCode', { market: 'BTC-UUSD', owner: BUILDER })).toMatchObject({ ok: true, result: { seatIndex: 2, balance: '97' } });
    const order = await runPerpsAction(perps, 'placeOrder', { market: 'BTC-UUSD', owner: OWNER, side: 'buy', price: '84000', lots: '1', builder: { seatIndex: 2, feePpm: 500 } });
    expect(order).toMatchObject({ ok: true });
    expect(validatePerpsActionParams('approveBuilder', { market: 'BTC-UUSD', owner: OWNER, builder: 2, maxFeePpm: 20_000 })).toEqual(['params.maxFeePpm must be <= 10000']);
  });
});

/** perps.getMarket with parts of the market state replaced (risk merged). */
function withState(perps: PerpsClient, patch: Partial<Omit<PerpMarket, 'risk'>> & { risk?: Partial<PerpMarketRisk> }) {
  const read = perps.getMarket.bind(perps);
  vi.spyOn(perps, 'getMarket').mockImplementation(async (market, options) => {
    const info = await read(market, options);
    const { risk, ...rest } = patch;
    return { ...info, state: { ...info.state, ...rest, risk: { ...info.state.risk, ...risk } } };
  });
}

describe('loss waterfall', () => {
  it('deposits a seat\'s collateral into insurance, within its settled collateral', async () => {
    const perps = await builderChain();
    const built = await perps.depositInsurance({ market: 'BTC-UUSD', owner: OWNER, amount: '2.5' });
    expect(built.meta).toMatchObject({ action: 'depositInsurance', owner: OWNER, seatIndex: 1, cross: false });
    expect(built.transaction.instructions).toEqual([
      expect.objectContaining({ ix: 'market_record', seatAuthority: OWNER, seatIndex: 1, oracleFeed: A.oracleFeed }),
      { ix: 'insurance_deposit', marketRecordIndex: 1, amount: '2500000' },
    ]);
    expect(built.transaction.readWrite).toContain(A.seatArena);
    expect(built.transaction.readWrite).not.toContain(A.quoteVault);
    await expect(perps.depositInsurance({ market: 'BTC-UUSD', owner: OWNER, amountAtoms: 10_000_001n })).rejects.toThrow('exceeds the collateral of seat #1');
    await expect(perps.depositInsurance({ market: 'BTC-UUSD', owner: OWNER, amountAtoms: 0n })).rejects.toThrow('amount must be positive');
    /* A builder pays in from its fee seat. */
    expect((await perps.depositInsurance({ market: 'BTC-UUSD', owner: BUILDER, amountAtoms: 97n, seatIndex: 2 })).meta.seatIndex).toBe(2);
    await expect(perps.depositInsurance({ market: 'BTC-UUSD', owner: BUILDER, amountAtoms: 98n, seatIndex: 2 })).rejects.toThrow('exceeds the collateral');
  });

  it('carries a cross seat\'s margin record and leaves its free margin to the program', async () => {
    const { client: perps, env } = await client();
    const built = await perps.depositInsurance({ market: 'BTC-UUSD', owner: OWNER, amountAtoms: 1_000n });
    expect(built.meta).toMatchObject({ cross: true, marginAccount: env.margin });
    expect(built.transaction.instructions.map((ix) => ix.ix)).toEqual(['margin_record', 'market_record', 'insurance_deposit']);
  });

  it('resolves bad debt only when some stage could cover it', async () => {
    const perps = await builderChain();
    await expect(perps.resolveBadDebt({ market: 'BTC-UUSD' })).rejects.toThrow('BTC-UUSD: the market has no bad debt');
    withState(perps, { badDebt: 500n, openInterestLots: 0n, risk: { socializeCapBps: 100 } });
    await expect(perps.resolveBadDebt({ market: 'BTC-UUSD' })).rejects.toThrow('no fee balance, no insurance balance and no loss socialization (no open interest)');
    vi.restoreAllMocks();
    withState(perps, { badDebt: 500n, openInterestLots: 2n, risk: { socializeCapBps: 0 } });
    await expect(perps.resolveBadDebt({ market: 'BTC-UUSD' })).rejects.toThrow('(socializeCapBps is 0)');
    vi.restoreAllMocks();
    withState(perps, { badDebt: 500n, risk: { insuranceBalance: 40n } });
    const built = await perps.resolveBadDebt({ market: 'BTC-UUSD' });
    expect(built.meta).toMatchObject({ action: 'resolveBadDebt', market: A.seatArena });
    expect(built.meta.owner).toBeUndefined();
    expect(built.transaction.instructions).toEqual([
      expect.objectContaining({ ix: 'market_record', oracleFeed: A.oracleFeed }),
      { ix: 'resolve_bad_debt', marketRecordIndex: 1 },
    ]);
    expect(built.transaction.instructions[0]).not.toHaveProperty('seatAuthority');
    vi.restoreAllMocks();
    /* Socialization alone may cover it: the program decides (mark, cap left). */
    withState(perps, { badDebt: 500n, openInterestLots: 2n, risk: { socializeCapBps: 100 } });
    expect((await perps.resolveBadDebt({ market: 'BTC-UUSD' })).meta.action).toBe('resolveBadDebt');
  });

  it('sets risk params as the market authority through an INSURANCE bundle, within the market\'s limits', async () => {
    const perps = await builderChain();
    /* The fixture market: initial 500, maintenance 250, liquidation fee 100 bps. */
    const risk = { socializeCapBps: 250, ifEpochBudgetBps: 2_000, bankruptLiqRewardBps: 100 };
    const built = await perps.setRiskParams({ market: 'BTC-UUSD', authority: A.marketAuthority, ...risk, ifLiqCapBps: 1_000 });
    expect(built.meta).toMatchObject({ action: 'setRiskParams', owner: A.marketAuthority });
    const config = (await derivePerpMarketConfigAddress({ marketAddress: A.seatArena, perpProgramAddress: deployment.perpProgram })).address;
    expect(built.transaction.instructions).toEqual([
      expect.objectContaining({ ix: 'market_record', oracleFeed: A.oracleFeed }),
      expect.objectContaining({
        ix: 'market_config_propose', marketRecordIndex: 1, signer: A.marketAuthority, config,
        bundle: expect.objectContaining({ present: PERP_CONFIG_INSURANCE, ...risk, ifLiqCapBps: 1_000 }),
      }),
    ]);
    expect(built.transaction.readWrite).toContain(config);
    /* The config account does not exist yet: the bundle carries its creation proof. */
    expect(built.transaction.instructions[1]).toMatchObject({ proof: '0707' });
    const set = (patch: Partial<typeof risk>, authority = A.marketAuthority) => perps.setRiskParams({ market: 'BTC-UUSD', authority, ...risk, ...patch });
    await expect(set({ socializeCapBps: 251 })).rejects.toThrow('socializeCapBps must be at most the initial minus maintenance margin, 250 bps');
    await expect(set({ ifEpochBudgetBps: 10_001 })).rejects.toThrow('ifEpochBudgetBps must be at most 10000');
    await expect(set({ bankruptLiqRewardBps: 101 })).rejects.toThrow('bankruptLiqRewardBps must be at most the liquidation fee, 100 bps');
    await expect(set({ socializeCapBps: 70_000 })).rejects.toThrow('0..65535');
    await expect(set({}, OWNER)).rejects.toThrow('is not the market authority');
  });

  it('runs the waterfall actions for agents', async () => {
    const perps = await builderChain();
    expect(await runPerpsAction(perps, 'resolveBadDebt', { market: 'BTC-UUSD' })).toMatchObject({ ok: false, error: { message: 'BTC-UUSD: the market has no bad debt' } });
    const deposit = await runPerpsAction(perps, 'depositInsurance', { market: 'BTC-UUSD', owner: OWNER, amountAtoms: '5' });
    expect(deposit).toMatchObject({ ok: true, result: { meta: { action: 'depositInsurance' } } });
    expect(validatePerpsActionParams('setRiskParams', { market: 'BTC-UUSD', authority: A.marketAuthority, socializeCapBps: 1, ifEpochBudgetBps: 10_001, bankruptLiqRewardBps: 0 })).toEqual([
      'params.ifEpochBudgetBps must be <= 10000',
    ]);
  });
});

describe('agent actions', () => {
  it('describes every action with a JSON Schema', () => {
    const all = describePerpsActions();
    expect(all.map((action) => action.name)).toEqual([
      'getMarkets', 'getMarket', 'getBook', 'getMark', 'getFunding', 'getSeat', 'getMarginAccounts', 'getOpenOrders',
      'createSeat', 'placeOrder', 'placeOrders', 'cancel', 'cancelAll', 'modify', 'deposit', 'withdraw', 'closeSeat',
      'createMarginAccount', 'linkMargin', 'unlinkMargin', 'settleFunding', 'settleAccountFunding', 'liquidate',
      'getFees', 'getBuilderCode', 'registerBuilderCode', 'approveBuilder', 'revokeBuilder', 'setFees', 'claimFees',
      'depositInsurance', 'resolveBadDebt', 'setRiskParams',
    ]);
    for (const action of all) {
      expect(action.parameters.type).toBe('object');
      expect(action.parameters.additionalProperties).toBe(false);
      for (const required of action.parameters.required ?? []) expect(action.parameters.properties).toHaveProperty(required);
      expect(JSON.parse(JSON.stringify(action))).toEqual(action);
    }
    expect(all.find((action) => action.name === 'placeOrder')!.parameters).toMatchObject({
      required: ['market', 'owner', 'side'],
      properties: { side: { enum: ['buy', 'sell'] }, orderType: { enum: ['gtc', 'ioc', 'fok', 'alo', 'mtl'] } },
    });
    expect(perpsToolDefinitions()[0]).toEqual({ name: 'perps_getMarkets', description: expect.any(String), input_schema: expect.objectContaining({ type: 'object' }) });
  });

  it('validates params and runs actions to JSON-safe results', async () => {
    const { client: perps, env } = await client();
    expect(validatePerpsActionParams('placeOrder', { market: 'BTC-UUSD', owner: OWNER, side: 'hold', bogus: 1 })).toEqual([
      'params.side must be one of buy, sell',
      'params.bogus is not a parameter',
    ]);
    const seat = await runPerpsAction(perps, 'getSeat', { market: 'BTC-UUSD', owner: OWNER });
    expect(seat).toMatchObject({ ok: true, result: { seatIndex: 1, quantityQuote: '-5000', cross: true } });
    expect(JSON.parse(JSON.stringify(seat))).toEqual(seat);

    const unsigned = await runPerpsAction(perps, 'placeOrder', { market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '42000', size: '0.001' });
    expect(unsigned.ok && (unsigned.result as { transaction: { instructions: Array<{ ix: string }> } }).transaction.instructions.map((ix) => ix.ix)).toEqual([
      'margin_record', 'market_record', 'create_order_entry',
    ]);

    env.thru.transactions.sendAndTrack.mockImplementation(async function* () {
      yield { executionResult: { vmError: -1, userErrorCode: BigInt.asUintN(64, -403n) } };
    });
    const signer: PerpsSigner = { kind: 'test', address: OWNER, sign: async () => ({ raw: new Uint8Array(176) }) };
    const failed = await runPerpsAction(perps, 'placeOrder', { market: 'ETH-UUSD', owner: OWNER, side: 'buy', price: '42000', size: '0.001' }, { signer });
    expect(failed).toMatchObject({ ok: false, error: { code: 'INSUFFICIENT_COLLATERAL', kind: 'insufficient-margin', retryable: false } });
    expect(await runPerpsAction(perps, 'placeOrder', { market: 'ETH-UUSD', owner: OTHER, side: 'buy', price: '1', size: '1' }, { signer })).toMatchObject({
      ok: false,
      error: { message: expect.stringContaining('has no seat') },
    });
    expect(await runPerpsAction(perps, 'nope', {})).toMatchObject({ ok: false, error: { message: 'invalid parameters: unknown action nope' } });
  });
});
