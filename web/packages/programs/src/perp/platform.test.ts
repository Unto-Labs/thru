import { Pubkey } from '@thru/sdk';
import { describe, expect, it } from 'vitest';
import {
  PERP_ACCOUNT_TYPE_MARKET,
  PERP_ACCOUNT_TYPE_MARKET_V2,
  PERP_ACCOUNT_TYPE_PLATFORM_CONFIG,
  PERP_EVENT_FEE,
  PERP_EVENT_PLATFORM,
  PERP_FEE_EVENT_LEGACY_SIZE,
  PERP_FEE_EVENT_SIZE,
  PERP_FEE_INCREASE_DELAY_NS,
  PERP_INSTRUCTION_MARKET_CONVERT_V1,
  PERP_INSTRUCTION_MARKET_RECORD,
  PERP_INSTRUCTION_MARKET_SET_FEES_V2,
  PERP_INSTRUCTION_PLATFORM_ADMIN_ACCEPT,
  PERP_INSTRUCTION_PLATFORM_ADMIN_PROPOSE,
  PERP_INSTRUCTION_PLATFORM_CONFIG_ACTIVATE,
  PERP_INSTRUCTION_PLATFORM_CONFIG_INIT,
  PERP_INSTRUCTION_PLATFORM_CONFIG_SET,
  PERP_INSTRUCTION_PLATFORM_FEE_CLAIM,
  PERP_INSTRUCTION_PLATFORM_MARKET_BIND,
  PERP_PLATFORM_CONFIG_ACCOUNT_SIZE,
  PERP_PLATFORM_EVENT_SIZE,
  PERP_PLATFORM_TIMELOCK_DEFAULT_NS,
  PERP_PLATFORM_TIMELOCK_MIN_NS,
  PerpEvent,
  PerpInstruction,
  PerpProgramAccount,
  createPerpMarketConvertV1Instruction,
  createPerpMarketRecordInstruction,
  createPerpMarketSetFeesV2Instruction,
  createPerpPlatformAdminAcceptInstruction,
  createPerpPlatformAdminProposeInstruction,
  createPerpPlatformConfigActivateInstruction,
  createPerpPlatformConfigInitInstruction,
  createPerpPlatformConfigSetInstruction,
  createPerpPlatformFeeClaimInstruction,
  createPerpPlatformMarketBindInstruction,
  derivePerpExchangeMetaAddress,
  derivePerpPlatformConfigAddress,
  parsePerpEvent,
  parsePerpMarketAccount,
  parsePerpPlatformConfigAccount,
  parsePerpSeatArenaAccount,
  perpEffectiveFeeRates,
  perpFeePerLot,
  perpFeesAfterSet,
  perpFeesRebateClamped,
  perpFeeParamsV2Problem,
  perpPlatformConfigAfterSet,
  perpPlatformFeesFor,
  perpPlatformMarketFeesProblem,
  perpPlatformParamsProblem,
  perpPlatformParamsRaises,
  perpQuoteTakerFees,
  type InstructionData,
  type PerpMarketFees,
  type PerpPlatformConfig,
  type PerpPlatformParams,
} from './index';
import { address, fixtureMarket, key, seatArenaBytes } from './sdk/test-fixtures';
import { encodePerpTransaction, marketSetFeesV2Tx, ordersTx, platformFeeClaimTx, platformMarketBindTx, type MarketRef } from './sdk/tx';

/* Platform fees, signed maker fees and market fee bounds.  Every layout
   below is written byte by byte at the offsets of the C structs (utils/platform.h,
   utils/market.h, utils/instructions.h, process/event_emission.h) and read
   back through the ABI-generated reader, so the ABI is checked against the
   program, not against itself. */

const ADMIN = address(40);
const NEW_ADMIN = address(41);
const CONFIG = address(42);
const META = address(43);
const AUTHORITY = address(44);

const PARAMS: PerpPlatformParams = {
  takerFeePpm: 200,
  makerFeePpm: -50,
  maxMarketTakerPpm: 800,
  maxMarketMakerPpm: 300,
  minMarketMakerPpm: -400,
  timelockNs: PERP_PLATFORM_TIMELOCK_DEFAULT_NS,
};
const PENDING: PerpPlatformParams = { ...PARAMS, takerFeePpm: 250, makerFeePpm: 20, timelockNs: PERP_PLATFORM_TIMELOCK_MIN_NS * 2n };

/** tn_perp_platform_params_t, 32 bytes, at `at`. */
function writeParams(view: DataView, at: number, p: PerpPlatformParams) {
  view.setUint32(at + 0, p.takerFeePpm, true);
  view.setInt32(at + 4, p.makerFeePpm, true);
  view.setUint32(at + 8, p.maxMarketTakerPpm, true);
  view.setInt32(at + 12, p.maxMarketMakerPpm, true);
  view.setInt32(at + 16, p.minMarketMakerPpm, true);
  view.setUint32(at + 20, 0, true);
  view.setBigUint64(at + 24, p.timelockNs, true);
}

function expectParams(view: { get_taker_fee_ppm(): number; get_maker_fee_ppm(): number; get_max_market_taker_ppm(): number; get_max_market_maker_ppm(): number; get_min_market_maker_ppm(): number; get_reserved0(): number; get_timelock_ns(): bigint }, p: PerpPlatformParams) {
  expect(view.get_taker_fee_ppm()).toBe(p.takerFeePpm);
  expect(view.get_maker_fee_ppm()).toBe(p.makerFeePpm);
  expect(view.get_max_market_taker_ppm()).toBe(p.maxMarketTakerPpm);
  expect(view.get_max_market_maker_ppm()).toBe(p.maxMarketMakerPpm);
  expect(view.get_min_market_maker_ppm()).toBe(p.minMarketMakerPpm);
  expect(view.get_reserved0()).toBe(0);
  expect(view.get_timelock_ns()).toBe(p.timelockNs);
}

/** platform_config_t, 200 bytes. */
function platformConfigBytes(): Uint8Array {
  const data = new Uint8Array(PERP_PLATFORM_CONFIG_ACCOUNT_SIZE);
  const view = new DataView(data.buffer);
  data[0] = PERP_ACCOUNT_TYPE_PLATFORM_CONFIG;
  data.set(Pubkey.from(ADMIN).toBytes(), 8);
  data.set(Pubkey.from(NEW_ADMIN).toBytes(), 40);
  writeParams(view, 72, PARAMS);
  writeParams(view, 104, PENDING);
  view.setBigUint64(136, 9_000_000_000_000n, true); /* activation_ns */
  view.setBigUint64(144, 12_345n, true); /* claimed_total */
  view.setBigUint64(152, 1_000n, true); /* created_ns */
  return data;
}

/** The context an encoder resolves accounts through: account i of `order` is index i. */
function context(order: string[]) {
  return {
    getAccountIndex(pubkey: Uint8Array) {
      const index = order.indexOf(Pubkey.from(pubkey).toThruFmt());
      if (index < 0) throw new Error(`account ${Pubkey.from(pubkey).toThruFmt()} not in the test transaction`);
      return index;
    },
  };
}
const ORDER = [address(30), address(31), CONFIG, META, AUTHORITY, ADMIN, NEW_ADMIN];
const at = (a: string) => ORDER.indexOf(a);
const encode = (instruction: InstructionData) => instruction(context(ORDER));

function decodeInstruction(bytes: Uint8Array) {
  const parsed = PerpInstruction.from_array(bytes);
  expect(parsed).not.toBeNull();
  return parsed!;
}

describe('platform ABI: accounts', () => {
  it('decodes a platform_config_v1 account through the ABI reader and the SDK parser', () => {
    const data = platformConfigBytes();
    const root = PerpProgramAccount.from_array(data);
    expect(root).not.toBeNull();
    expect(root!.get_account_type()).toBe(7);
    expect(root!.payloadVariant()?.name).toBe('platform_config_v1');
    const view = root!.payload().asPlatformConfigV1();
    expect(view).not.toBeNull();
    expect(view!.get_flags()).toBe(0);
    expect(view!.get_reserved0()).toBe(0);
    expect(view!.get_reserved1()).toBe(0);
    expect(Pubkey.from(new Uint8Array(view!.get_admin().get_bytes())).toThruFmt()).toBe(ADMIN);
    expect(Pubkey.from(new Uint8Array(view!.get_pending_admin().get_bytes())).toThruFmt()).toBe(NEW_ADMIN);
    expectParams(view!.get_live(), PARAMS);
    expectParams(view!.get_pending(), PENDING);
    expect(view!.get_activation_ns()).toBe(9_000_000_000_000n);
    expect(view!.get_claimed_total()).toBe(12_345n);
    expect(view!.get_created_ns()).toBe(1_000n);
    expect(view!.get_reserved2()).toEqual(new Array(40).fill(0));

    expect(parsePerpPlatformConfigAccount(data)).toEqual({
      admin: ADMIN,
      pendingAdmin: NEW_ADMIN,
      live: PARAMS,
      pending: PENDING,
      activationNs: 9_000_000_000_000n,
      claimedTotal: 12_345n,
      createdNs: 1_000n,
    });
    /* Nothing pending, no proposal. */
    const idle = platformConfigBytes();
    idle.fill(0, 40, 72);
    new DataView(idle.buffer).setBigUint64(136, 0n, true);
    expect(parsePerpPlatformConfigAccount(idle)).toMatchObject({ pendingAdmin: null, pending: null, activationNs: 0n });
    expect(() => parsePerpPlatformConfigAccount(data.subarray(0, 199))).toThrow(/200 bytes/);
    const wrongType = data.slice();
    wrongType[0] = PERP_ACCOUNT_TYPE_MARKET;
    expect(() => parsePerpPlatformConfigAccount(wrongType)).toThrow(/not a perp platform config account/);
  });

  it('decodes a market_v2 header: signed maker fee at 300, fee flags at 318, pending maker fee at 484, platform fee balance at 504', () => {
    const market = fixtureMarket(10);
    const data = seatArenaBytes(market, [{ authority: address(20), quantityQuote: 5n }]);
    const view = new DataView(data.buffer);
    data[0] = PERP_ACCOUNT_TYPE_MARKET_V2;
    view.setUint32(296, 300, true); /* taker_fee_ppm */
    view.setInt32(300, -150, true); /* maker_fee_ppm */
    view.setUint32(304, 40, true); /* builder_fee_cap_ppm */
    view.setUint16(316, 7, true); /* bankrupt_liq_reward_bps */
    data[318] = 3; /* fee_flags: BOUND | PENDING_MAKER */
    data[319] = 0; /* reserved3 */
    view.setUint32(480, 77, true); /* epoch_id */
    view.setInt16(484, -60, true); /* pending_maker_fee_ppm */
    view.setUint16(486, 0, true); /* reserved5 */
    view.setUint32(488, 0, true); /* pending_taker_fee_ppm */
    view.setBigUint64(496, 5_000n, true); /* pending_activation_ns */
    view.setBigUint64(504, 987_654_321n, true); /* platform_fee_balance */

    const root = PerpProgramAccount.from_array(data);
    expect(root!.payloadVariant()?.name).toBe('market_v2');
    const arena = root!.payload().asMarketV2();
    expect(arena).not.toBeNull();
    const header = arena!.get_market();
    expect(header.get_taker_fee_ppm()).toBe(300);
    expect(header.get_maker_fee_ppm()).toBe(-150);
    expect(header.get_builder_fee_cap_ppm()).toBe(40);
    expect(header.get_bankrupt_liq_reward_bps()).toBe(7);
    expect(header.get_fee_flags()).toBe(3);
    expect(header.get_reserved3()).toBe(0);
    expect(header.get_epoch_id()).toBe(77);
    expect(header.get_pending_maker_fee_ppm()).toBe(-60);
    expect(header.get_reserved5()).toBe(0);
    expect(header.get_pending_activation_ns()).toBe(5_000n);
    expect(header.get_platform_fee_balance()).toBe(987_654_321n);
    expect(header.get_initial_margin_bps()).toBe(500);
    expect(arena!.get_header().get_next_entry_idx()).toBe(2);
    expect(arena!.get_entries_length()).toBe(1);

    const parsed = parsePerpSeatArenaAccount(data);
    expect(parsed.market.fees).toEqual({
      takerFeePpm: 300,
      makerRebatePpm: 150,
      makerFeePpm: -150,
      builderFeeCapPpm: 40,
      feeInsuranceSharePpm: 0,
      liqInsuranceSharePpm: 0,
      pendingTakerFeePpm: 0,
      pendingBuilderFeeCapPpm: 0,
      pendingActivationNs: 5_000n,
      pendingMaker: true,
      pendingMakerFeePpm: -60,
      platformBound: true,
      platformFeeBalance: 987_654_321n,
      accountType: PERP_ACCOUNT_TYPE_MARKET_V2,
    });
    expect(parsed.seats.map((seat) => seat.quantityQuote)).toEqual([5n]);
    expect(parsePerpMarketAccount(data.subarray(0, 512)).fees).toEqual(parsed.market.fees);
    /* The pending maker fee is in effect once due. */
    expect(perpEffectiveFeeRates(parsed.market, 4_999n)).toMatchObject({ makerFeePpm: -150, makerRebatePpm: 150 });
    expect(perpEffectiveFeeRates(parsed.market, 5_000n)).toMatchObject({ makerFeePpm: -60, makerRebatePpm: 60 });

    /* A positive maker fee has no rebate. */
    view.setInt32(300, 120, true);
    expect(parsePerpMarketAccount(data).fees).toMatchObject({ makerFeePpm: 120, makerRebatePpm: 0 });

    /* A v1 market reads as v2: maker fee = -rebate, nothing bound, no platform balance. */
    const v1 = seatArenaBytes(market, []);
    new DataView(v1.buffer).setUint32(300, 80, true);
    expect(parsePerpMarketAccount(v1).fees).toMatchObject({ makerRebatePpm: 80, makerFeePpm: -80, platformBound: false, pendingMaker: false, platformFeeBalance: 0n, accountType: PERP_ACCOUNT_TYPE_MARKET });
  });
});

describe('platform ABI: instructions', () => {
  it('names the platform config at bytes 30-31 of the market record (0 = none)', () => {
    const market = fixtureMarket(10);
    const order = [...ORDER, market.seatArena, market.orderArena, market.bidsCbook, market.asksCbook, address(1)];
    const record = (platformConfigAccountBytes?: Uint8Array) =>
      createPerpMarketRecordInstruction({
        marketRecordIndex: 1,
        seatArenaAccountBytes: Pubkey.from(market.seatArena).toBytes(),
        orderArenaAccountBytes: Pubkey.from(market.orderArena).toBytes(),
        bidsCbookAccountBytes: Pubkey.from(market.bidsCbook).toBytes(),
        asksCbookAccountBytes: Pubkey.from(market.asksCbook).toBytes(),
        exchangeMetaAccountBytes: key(1),
        platformConfigAccountBytes,
      })(context(order));
    const bound = record(Pubkey.from(CONFIG).toBytes());
    return Promise.all([bound, record()]).then(([withConfig, without]) => {
      expect(withConfig.length).toBe(32);
      expect(withConfig[0]).toBe(PERP_INSTRUCTION_MARKET_RECORD);
      expect(new DataView(withConfig.buffer, withConfig.byteOffset).getUint16(30, true)).toBe(order.indexOf(CONFIG));
      expect(decodeInstruction(withConfig).payload().asMarketRecord()!.get_platform_config_account_idx()).toBe(order.indexOf(CONFIG));
      expect(new DataView(without.buffer, without.byteOffset).getUint16(30, true)).toBe(0);
      expect(withConfig.subarray(0, 30)).toEqual(without.subarray(0, 30));
    });
  });

  it('platform_config_init: 48 bytes then the proof', async () => {
    const proof = Uint8Array.from([9, 8, 7, 6, 5]);
    const bytes = new Uint8Array(48 + proof.length);
    const view = new DataView(bytes.buffer);
    bytes[0] = PERP_INSTRUCTION_PLATFORM_CONFIG_INIT;
    view.setUint16(2, at(CONFIG), true);
    view.setUint16(4, at(META), true);
    view.setUint16(6, at(AUTHORITY), true);
    view.setUint16(8, at(ADMIN), true);
    view.setUint32(12, proof.length, true);
    writeParams(view, 16, PARAMS);
    bytes.set(proof, 48);
    const ix = decodeInstruction(bytes).payload().asPlatformConfigInit()!;
    expect(ix.get_reserved0()).toBe(0);
    expect(ix.get_platform_config_account_idx()).toBe(at(CONFIG));
    expect(ix.get_program_meta_account_idx()).toBe(at(META));
    expect(ix.get_authority_account_idx()).toBe(at(AUTHORITY));
    expect(ix.get_admin_account_idx()).toBe(at(ADMIN));
    expect(ix.get_reserved1()).toBe(0);
    expect(ix.get_proof_sz()).toBe(5);
    expectParams(ix.get_params(), PARAMS);
    expect(ix.get_proof()).toEqual([9, 8, 7, 6, 5]);
    expect(
      await encode(
        createPerpPlatformConfigInitInstruction({
          platformConfigAccountBytes: Pubkey.from(CONFIG).toBytes(),
          programMetaAccountBytes: Pubkey.from(META).toBytes(),
          authorityAccountBytes: Pubkey.from(AUTHORITY).toBytes(),
          adminAccountBytes: Pubkey.from(ADMIN).toBytes(),
          params: PARAMS,
          stateProof: proof,
        }),
      ),
    ).toEqual(bytes);
  });

  it('platform_config_set: 40 bytes', async () => {
    const bytes = new Uint8Array(40);
    const view = new DataView(bytes.buffer);
    bytes[0] = PERP_INSTRUCTION_PLATFORM_CONFIG_SET;
    view.setUint16(2, at(CONFIG), true);
    view.setUint16(4, at(ADMIN), true);
    writeParams(view, 8, PENDING);
    const ix = decodeInstruction(bytes).payload().asPlatformConfigSet()!;
    expect(ix.get_reserved0()).toBe(0);
    expect(ix.get_platform_config_account_idx()).toBe(at(CONFIG));
    expect(ix.get_admin_account_idx()).toBe(at(ADMIN));
    expect(ix.get_reserved1()).toBe(0);
    expectParams(ix.get_params(), PENDING);
    expect(
      await encode(createPerpPlatformConfigSetInstruction({ platformConfigAccountBytes: Pubkey.from(CONFIG).toBytes(), adminAccountBytes: Pubkey.from(ADMIN).toBytes(), params: PENDING })),
    ).toEqual(bytes);
  });

  it('platform_config_activate, platform_admin_propose, platform_admin_accept: 8 bytes each', async () => {
    const activate = new Uint8Array(8);
    activate[0] = PERP_INSTRUCTION_PLATFORM_CONFIG_ACTIVATE;
    new DataView(activate.buffer).setUint16(2, at(CONFIG), true);
    const a = decodeInstruction(activate).payload().asPlatformConfigActivate()!;
    expect([a.get_reserved0(), a.get_platform_config_account_idx(), a.get_reserved1()]).toEqual([0, at(CONFIG), 0]);
    expect(await encode(createPerpPlatformConfigActivateInstruction({ platformConfigAccountBytes: Pubkey.from(CONFIG).toBytes() }))).toEqual(activate);

    const propose = new Uint8Array(8);
    propose[0] = PERP_INSTRUCTION_PLATFORM_ADMIN_PROPOSE;
    new DataView(propose.buffer).setUint16(2, at(CONFIG), true);
    new DataView(propose.buffer).setUint16(4, at(ADMIN), true);
    new DataView(propose.buffer).setUint16(6, at(NEW_ADMIN), true);
    const p = decodeInstruction(propose).payload().asPlatformAdminPropose()!;
    expect([p.get_reserved0(), p.get_platform_config_account_idx(), p.get_admin_account_idx(), p.get_new_admin_account_idx()]).toEqual([0, at(CONFIG), at(ADMIN), at(NEW_ADMIN)]);
    expect(
      await encode(
        createPerpPlatformAdminProposeInstruction({
          platformConfigAccountBytes: Pubkey.from(CONFIG).toBytes(),
          adminAccountBytes: Pubkey.from(ADMIN).toBytes(),
          newAdminAccountBytes: Pubkey.from(NEW_ADMIN).toBytes(),
        }),
      ),
    ).toEqual(propose);

    const accept = new Uint8Array(8);
    accept[0] = PERP_INSTRUCTION_PLATFORM_ADMIN_ACCEPT;
    new DataView(accept.buffer).setUint16(2, at(CONFIG), true);
    new DataView(accept.buffer).setUint16(4, at(NEW_ADMIN), true);
    const c = decodeInstruction(accept).payload().asPlatformAdminAccept()!;
    expect([c.get_reserved0(), c.get_platform_config_account_idx(), c.get_new_admin_account_idx(), c.get_reserved1()]).toEqual([0, at(CONFIG), at(NEW_ADMIN), 0]);
    expect(
      await encode(createPerpPlatformAdminAcceptInstruction({ platformConfigAccountBytes: Pubkey.from(CONFIG).toBytes(), newAdminAccountBytes: Pubkey.from(NEW_ADMIN).toBytes() })),
    ).toEqual(accept);
  });

  it('platform_fee_claim (16 bytes), platform_market_bind and market_convert_v1 (8 bytes)', async () => {
    const claim = new Uint8Array(16);
    claim[0] = PERP_INSTRUCTION_PLATFORM_FEE_CLAIM;
    claim[1] = 3;
    new DataView(claim.buffer).setUint16(2, at(ADMIN), true);
    new DataView(claim.buffer).setBigUint64(8, 123_456_789_012n, true);
    const c = decodeInstruction(claim).payload().asPlatformFeeClaim()!;
    expect([c.get_market_record_idx(), c.get_admin_account_idx(), c.get_reserved0(), c.get_amount()]).toEqual([3, at(ADMIN), 0, 123_456_789_012n]);
    expect(await encode(createPerpPlatformFeeClaimInstruction({ marketRecordIndex: 3, adminAccountBytes: Pubkey.from(ADMIN).toBytes(), amount: 123_456_789_012n }))).toEqual(claim);
    expect(() => createPerpPlatformFeeClaimInstruction({ marketRecordIndex: 1, adminAccountBytes: key(1), amount: 0n })).toThrow(/positive/);

    const bind = new Uint8Array(8);
    bind[0] = PERP_INSTRUCTION_PLATFORM_MARKET_BIND;
    bind[1] = 1;
    new DataView(bind.buffer).setUint16(2, at(ADMIN), true);
    const b = decodeInstruction(bind).payload().asPlatformMarketBind()!;
    expect([b.get_market_record_idx(), b.get_admin_account_idx(), b.get_admin_seat_idx()]).toEqual([1, at(ADMIN), 0]);
    expect(await encode(createPerpPlatformMarketBindInstruction({ marketRecordIndex: 1, adminAccountBytes: Pubkey.from(ADMIN).toBytes() }))).toEqual(bind);
    /* admin_seat_idx (u32 at offset 4): an existing seat of the admin; 0 creates one. */
    const bindSeat = bind.slice();
    new DataView(bindSeat.buffer).setUint32(4, 7, true);
    expect(decodeInstruction(bindSeat).payload().asPlatformMarketBind()!.get_admin_seat_idx()).toBe(7);
    expect(await encode(createPerpPlatformMarketBindInstruction({ marketRecordIndex: 1, adminAccountBytes: Pubkey.from(ADMIN).toBytes(), adminSeatIndex: 7 }))).toEqual(bindSeat);
    await expect(encode(createPerpPlatformMarketBindInstruction({ marketRecordIndex: 1, adminAccountBytes: Pubkey.from(ADMIN).toBytes(), adminSeatIndex: -1 }))).rejects.toThrow(/adminSeatIndex/);

    const convert = new Uint8Array(8);
    convert[0] = PERP_INSTRUCTION_MARKET_CONVERT_V1;
    convert[1] = 1;
    new DataView(convert.buffer).setUint16(2, 0xffff, true);
    const v = decodeInstruction(convert).payload().asMarketConvertV1()!;
    expect([v.get_market_record_idx(), v.get_admin_account_idx(), v.get_reserved0()]).toEqual([1, 0xffff, 0]);
    expect(await encode(createPerpMarketConvertV1Instruction({ marketRecordIndex: 1 }))).toEqual(convert);
    new DataView(convert.buffer).setUint16(2, at(ADMIN), true);
    expect(await encode(createPerpMarketConvertV1Instruction({ marketRecordIndex: 1, adminAccountBytes: Pubkey.from(ADMIN).toBytes() }))).toEqual(convert);
  });

  it('market_set_fees_v2: 24 bytes, a signed maker fee at 8', async () => {
    const bytes = new Uint8Array(24);
    const view = new DataView(bytes.buffer);
    bytes[0] = PERP_INSTRUCTION_MARKET_SET_FEES_V2;
    bytes[1] = 1;
    view.setUint32(4, 300, true);
    view.setInt32(8, -100, true);
    view.setUint32(12, 50, true);
    view.setUint32(16, 250_000, true);
    view.setUint32(20, 500_000, true);
    const ix = decodeInstruction(bytes).payload().asMarketSetFeesV2()!;
    expect(ix.get_market_record_idx()).toBe(1);
    expect(ix.get_reserved0()).toBe(0);
    expect(ix.get_taker_fee_ppm()).toBe(300);
    expect(ix.get_maker_fee_ppm()).toBe(-100);
    expect(ix.get_builder_fee_cap_ppm()).toBe(50);
    expect(ix.get_fee_insurance_share_ppm()).toBe(250_000);
    expect(ix.get_liq_insurance_share_ppm()).toBe(500_000);
    const args = { marketRecordIndex: 1, takerFeePpm: 300, makerFeePpm: -100, builderFeeCapPpm: 50, feeInsuranceSharePpm: 250_000, liqInsuranceSharePpm: 500_000 };
    expect(await encode(createPerpMarketSetFeesV2Instruction(args))).toEqual(bytes);
    expect(() => createPerpMarketSetFeesV2Instruction({ ...args, makerFeePpm: -301 })).toThrow(/at least -takerFeePpm/);
    expect(() => createPerpMarketSetFeesV2Instruction({ ...args, makerFeePpm: 10_001 })).toThrow(/at most 10000/);
    expect(perpFeeParamsV2Problem({ ...args, makerFeePpm: 10_000 })).toBeNull();
  });
});

/** A FEE event (tn_perp_event_fee_t, 288 bytes). */
function feeEventBytes(): Uint8Array {
  const bytes = new Uint8Array(PERP_FEE_EVENT_SIZE);
  const view = new DataView(bytes.buffer);
  view.setBigUint64(0, BigInt(PERP_EVENT_FEE), true);
  bytes.set(key(10), 8); /* market */
  view.setUint32(40, 4, true); /* seat_idx */
  view.setUint32(44, 6, true); /* builder_seat_idx */
  bytes[48] = 0; /* kind TRADE */
  bytes[49] = 3; /* fill_cnt */
  view.setUint32(52, 300, true); /* taker_fee_ppm */
  view.setUint32(56, 100, true); /* maker_rebate_ppm */
  view.setUint32(60, 20, true); /* builder_fee_ppm */
  const u64s: Array<[number, bigint]> = [
    [64, 1_000_000n], [72, 300n], [80, 1n], [88, 90n], [96, 20n], [104, 2n], [112, 3n], [120, 158n], [128, 52n], [136, 9_158n], [144, 7_052n],
    [152, 0b100n], [160, 0n], [168, 0b010n], [176, 0n],
  ];
  for (const [offset, value] of u64s) view.setBigUint64(offset, value, true);
  view.setInt32(184, -100, true); /* maker_fee_ppm */
  view.setUint32(188, 200, true); /* platform_taker_fee_ppm */
  view.setInt32(192, 30, true); /* platform_maker_fee_ppm */
  view.setUint32(196, 0, true); /* reserved2 */
  const tail: Array<[number, bigint]> = [
    [200, 11n], [208, 12n], [216, 200n], [224, 13n], [232, 14n], [240, 30n], [248, 15n], [256, 216n], [264, 4_216n], [272, 0b001n], [280, 1n << 63n],
  ];
  for (const [offset, value] of tail) view.setBigUint64(offset, value, true);
  return bytes;
}

describe('platform ABI: events', () => {
  it('decodes the extended FEE event through the ABI reader and parsePerpEvent', () => {
    const bytes = feeEventBytes();
    const root = PerpEvent.from_array(bytes);
    expect(root!.payloadVariant()?.name).toBe('fee');
    const ev = root!.payload().asFee()!;
    expect(ev.get_seat_idx()).toBe(4);
    expect(ev.get_builder_seat_idx()).toBe(6);
    expect(ev.get_fill_cnt()).toBe(3);
    expect(ev.get_maker_rebate_ppm()).toBe(100);
    expect(ev.get_insurance_balance()).toBe(7_052n);
    expect(ev.get_maker_fee_map()).toEqual([0b010n, 0n]);
    expect(ev.get_maker_fee_ppm()).toBe(-100);
    expect(ev.get_platform_taker_fee_ppm()).toBe(200);
    expect(ev.get_platform_maker_fee_ppm()).toBe(30);
    expect(ev.get_reserved2()).toBe(0);
    expect(ev.get_maker_fees()).toBe(11n);
    expect(ev.get_maker_fees_waived()).toBe(12n);
    expect(ev.get_platform_taker_fee()).toBe(200n);
    expect(ev.get_platform_taker_fee_waived()).toBe(13n);
    expect(ev.get_platform_maker_rebates()).toBe(14n);
    expect(ev.get_platform_maker_fees()).toBe(30n);
    expect(ev.get_platform_maker_fees_waived()).toBe(15n);
    expect(ev.get_platform_fee()).toBe(216n);
    expect(ev.get_platform_fee_balance()).toBe(4_216n);
    expect(ev.get_maker_waived_map()).toEqual([1n, 1n << 63n]);

    const parsed = parsePerpEvent(bytes);
    expect(parsed).toMatchObject({
      variant: 'fee',
      market: address(10),
      kind: 'trade',
      fillCount: 3,
      seatIndex: 4,
      builderSeatIndex: 6,
      takerFeePpm: 300,
      makerRebatePpm: 100,
      builderFeePpm: 20,
      notional: 1_000_000n,
      takerFee: 300n,
      takerFeeWaived: 1n,
      makerRebates: 90n,
      builderFee: 20n,
      builderFeeWaived: 2n,
      makerBuilderFees: 3n,
      protocolFee: 158n,
      insurance: 52n,
      feeBalance: 9_158n,
      insuranceBalance: 7_052n,
      waivedFills: [2],
      makerBuilderFeeFills: [1],
      makerFeePpm: -100,
      platformTakerFeePpm: 200,
      platformMakerFeePpm: 30,
      makerFees: 11n,
      makerFeesWaived: 12n,
      platformTakerFee: 200n,
      platformTakerFeeWaived: 13n,
      platformMakerRebates: 14n,
      platformMakerFees: 30n,
      platformMakerFeesWaived: 15n,
      platformFee: 216n,
      platformFeeBalance: 4_216n,
      makerWaivedFills: [0, 127],
    });
  });

  it('decodes a FEE event from before the platform fields as market level only', () => {
    const legacy = feeEventBytes().slice(0, PERP_FEE_EVENT_LEGACY_SIZE);
    expect(PerpEvent.from_array(legacy)).toBeNull();
    const parsed = parsePerpEvent(legacy);
    expect(parsed).toMatchObject({
      variant: 'fee',
      takerFee: 300n,
      makerRebatePpm: 100,
      makerFeePpm: -100,
      platformTakerFeePpm: 0,
      platformFee: 0n,
      platformFeeBalance: 0n,
      makerWaivedFills: [],
    });
    expect(parsed.payload.length).toBe(PERP_FEE_EVENT_LEGACY_SIZE - 8);
  });

  it('decodes the PLATFORM event (21) through the ABI reader and parsePerpEvent', () => {
    const bytes = new Uint8Array(PERP_PLATFORM_EVENT_SIZE);
    const view = new DataView(bytes.buffer);
    view.setBigUint64(0, BigInt(PERP_EVENT_PLATFORM), true);
    bytes.set(Pubkey.from(CONFIG).toBytes(), 8);
    bytes.set(Pubkey.from(ADMIN).toBytes(), 40);
    bytes.set(key(10), 72); /* subject: the market */
    bytes[104] = 5; /* CLAIM */
    writeParams(view, 112, PARAMS);
    writeParams(view, 144, PENDING);
    view.setBigUint64(176, 3_600n, true);
    view.setBigUint64(184, 777n, true);
    view.setBigUint64(192, 223n, true);
    const ev = PerpEvent.from_array(bytes)!.payload().asPlatform()!;
    expect(Pubkey.from(new Uint8Array(ev.get_config().get_bytes())).toThruFmt()).toBe(CONFIG);
    expect(Pubkey.from(new Uint8Array(ev.get_signer().get_bytes())).toThruFmt()).toBe(ADMIN);
    expect(Pubkey.from(new Uint8Array(ev.get_subject().get_bytes())).toThruFmt()).toBe(address(10));
    expect(ev.get_kind()).toBe(5);
    expect(ev.get_reserved()).toEqual([0, 0, 0, 0, 0, 0, 0]);
    expectParams(ev.get_live(), PARAMS);
    expectParams(ev.get_pending(), PENDING);
    expect([ev.get_activation_ns(), ev.get_amount(), ev.get_balance()]).toEqual([3_600n, 777n, 223n]);
    expect(parsePerpEvent(bytes)).toMatchObject({
      variant: 'platform',
      eventType: 21n,
      kind: 'claim',
      config: CONFIG,
      signer: ADMIN,
      subject: address(10),
      live: PARAMS,
      pending: PENDING,
      activationNs: 3_600n,
      amount: 777n,
      balance: 223n,
    });
    bytes[104] = 8;
    expect(() => parsePerpEvent(bytes)).toThrow(/unknown perp platform event kind 8/);
  });
});

describe('platform fee math (utils/fees.h, process/obook_match_tmpl.h)', () => {
  const RATES = { takerFeePpm: 300, makerRebatePpm: 0, makerFeePpm: -100, builderFeeCapPpm: 0, feeInsuranceSharePpm: 250_000, liqInsuranceSharePpm: 0 };

  it('charges each level separately: taker telescoped per level, maker rebates clamped to that fill\'s level taker fee', () => {
    /* Market 300 / -100, platform 200 / 30; fills 1,234,567 and 765,433 (N = 2,000,000). */
    const quote = perpQuoteTakerFees(RATES, [1_234_567n, 765_433n], 0, { takerFeePpm: 200, makerFeePpm: 30 });
    /* market taker: ceil(370.3701) = 371, ceil(600) - 371 = 229 */
    expect(quote.fills.map((f) => f.takerFee)).toEqual([371n, 229n]);
    /* platform taker: ceil(246.9134) = 247, 400 - 247 = 153 */
    expect(quote.fills.map((f) => f.platformTakerFee)).toEqual([247n, 153n]);
    /* market rebate floor(123.4567) = 123, floor(76.5433) = 76 */
    expect(quote.fills.map((f) => f.makerRebate)).toEqual([123n, 76n]);
    /* platform maker fee floor(37.03701) = 37, floor(22.96299) = 22 */
    expect(quote.fills.map((f) => f.platformMakerFee)).toEqual([37n, 22n]);
    expect(quote).toMatchObject({
      takerFee: 600n,
      platformTakerFee: 400n,
      makerRebates: 199n,
      makerFees: 0n,
      platformMakerRebates: 0n,
      platformMakerFees: 59n,
      /* market net 401: insurance floor(100.25) = 100, fee balance 301 */
      insurance: 100n,
      protocolFee: 301n,
      platformFee: 459n,
      total: 1_000n,
      makerFeePpm: -100,
      makerRebatePpm: 100,
    });
  });

  it('pays no rebate on a fill whose level taker fee is 0, and clamps it to that fee', () => {
    /* taker 10 ppm telescoped: 1, 0, 0; rebate 10 ppm floors to 0.194 = 0 anyway: use a rebate at the taker rate on bigger fills. */
    const quote = perpQuoteTakerFees({ ...RATES, takerFeePpm: 10, makerFeePpm: -10 }, [150_000n, 150_000n, 150_000n]);
    /* taker: ceil(1.5) = 2, ceil(3) - 2 = 1, ceil(4.5) - 3 = 2; rebate floor(1.5) = 1 each */
    expect(quote.fills.map((f) => [f.takerFee, f.makerRebate])).toEqual([[2n, 1n], [1n, 1n], [2n, 1n]]);
    const tiny = perpQuoteTakerFees({ ...RATES, takerFeePpm: 10, makerFeePpm: -10 }, [190_000n, 50_000n, 50_000n]);
    /* ceil(1.9) = 2, ceil(2.4) - 2 = 1, ceil(2.9) - 3 = 0: the third fill's rebate floor(0.5) = 0 and its fee 0 */
    expect(tiny.fills.map((f) => [f.takerFee, f.makerRebate])).toEqual([[2n, 1n], [1n, 0n], [0n, 0n]]);
    /* Clamp: the platform pays a rebate equal to its taker fee per lot at most what that fill charged. */
    const clamp = perpQuoteTakerFees({ ...RATES, takerFeePpm: 0, makerFeePpm: 0 }, [1_500_000n, 1_500_000n], 0, { takerFeePpm: 1, makerFeePpm: -1 });
    /* platform taker ceil(1.5) = 2, ceil(3) - 2 = 1; rebate min(floor(1.5) = 1, fee) */
    expect(clamp.fills.map((f) => [f.platformTakerFee, f.platformMakerRebate])).toEqual([[2n, 1n], [1n, 1n]]);
    expect(clamp.platformFee).toBe(1n);
  });

  it('charges a positive market maker fee to the maker and splits the market net to insurance and the fee balance', () => {
    const quote = perpQuoteTakerFees({ ...RATES, makerFeePpm: 50 }, [1_000_000n]);
    expect(quote).toMatchObject({ takerFee: 300n, makerFees: 50n, makerRebates: 0n, insurance: 87n, protocolFee: 263n, makerRebatePpm: 0 });
    /* A v1 rates object (no makerFeePpm) reads its rebate as before. */
    expect(perpQuoteTakerFees({ ...RATES, makerFeePpm: undefined, makerRebatePpm: 100 }, [1_000_000n])).toMatchObject({ makerRebates: 100n, makerFeePpm: -100 });
  });

  it('bounds taker capacity by both levels (fee_per_lot)', () => {
    const market = { lotSize: 3n };
    /* lot notional 3 * 33,333 = 99,999: ceil(29.9997) + ceil(19.9998) + ceil(1.99998) = 30 + 20 + 2 */
    expect(perpFeePerLot(market, 33_333n, 300, 20, 200)).toBe(52n);
    expect(perpFeePerLot(market, 33_333n, 300, 20)).toBe(32n);
  });

  it('applies a signed fee set like fee_set: a rebate cut is a pending maker raise, a cut applies at once', () => {
    const now = 1_000n;
    const v1: PerpMarketFees = {
      takerFeePpm: 300, makerRebatePpm: 100, builderFeeCapPpm: 0, feeInsuranceSharePpm: 0, liqInsuranceSharePpm: 0,
      pendingTakerFeePpm: 0, pendingBuilderFeeCapPpm: 0, pendingActivationNs: 0n,
    };
    const base = { takerFeePpm: 300, builderFeeCapPpm: 0, feeInsuranceSharePpm: 0, liqInsuranceSharePpm: 0 };
    /* rebate 100 -> 50 (maker -100 -> -50) waits; the market becomes v2. */
    const cut = perpFeesAfterSet(v1, now, { ...base, makerRebatePpm: 50 })!;
    expect(cut).toMatchObject({ makerFeePpm: -100, makerRebatePpm: 100, pendingMaker: true, pendingMakerFeePpm: -50, pendingActivationNs: now + PERP_FEE_INCREASE_DELAY_NS, accountType: PERP_ACCOUNT_TYPE_MARKET_V2 });
    expect(perpEffectiveFeeRates({ fees: cut }, now + PERP_FEE_INCREASE_DELAY_NS)).toMatchObject({ makerFeePpm: -50, makerRebatePpm: 50 });
    /* A bigger rebate applies at once and stays v1. */
    expect(perpFeesAfterSet(v1, now, { ...base, makerFeePpm: -200 })).toMatchObject({ makerFeePpm: -200, pendingMaker: false, pendingActivationNs: 0n, accountType: PERP_ACCOUNT_TYPE_MARKET });
    /* A positive maker fee waits too. */
    expect(perpFeesAfterSet(v1, now, { ...base, makerFeePpm: 40 })).toMatchObject({ makerFeePpm: -100, pendingMaker: true, pendingMakerFeePpm: 40 });
    /* A request whose own rebate exceeds its taker fee is invalid. */
    expect(perpFeesAfterSet(v1, now, { ...base, takerFeePpm: 50, makerFeePpm: -100 })).toBeNull();
    /* The rebate never exceeds the taker fee in effect (no two-step rule):
       a taker cut takes the live rebate down with it at once ... */
    const req = { ...base, takerFeePpm: 50, makerFeePpm: -50 };
    expect(perpFeesAfterSet(v1, now, req)).toMatchObject({ takerFeePpm: 50, makerFeePpm: -50, makerRebatePpm: 50, pendingMaker: false, pendingActivationNs: 0n, accountType: PERP_ACCOUNT_TYPE_MARKET });
    expect(perpFeesRebateClamped(v1, now, req)).toBe(true);
    /* ... and the rest of a maker raise waits. */
    expect(perpFeesAfterSet(v1, now, { ...base, takerFeePpm: 50, makerFeePpm: 20 })).toMatchObject({ takerFeePpm: 50, makerFeePpm: -50, pendingMaker: true, pendingMakerFeePpm: 20, pendingActivationNs: now + PERP_FEE_INCREASE_DELAY_NS });
    /* A bigger rebate above a taker raise that waits: the live rebate goes to
       the taker fee in effect, the rest waits with the taker raise. */
    const raise = { ...base, takerFeePpm: 500, makerFeePpm: -400 };
    expect(perpFeesAfterSet(v1, now, raise)).toMatchObject({ takerFeePpm: 300, makerFeePpm: -300, pendingTakerFeePpm: 500, pendingMaker: true, pendingMakerFeePpm: -400, accountType: PERP_ACCOUNT_TYPE_MARKET_V2 });
    expect(perpFeesRebateClamped(v1, now, raise)).toBe(true);
    expect(perpFeesRebateClamped(v1, now, { ...base, makerFeePpm: -200 })).toBe(false);
  });
});

describe('platform parameters (utils/platform.h)', () => {
  const config: PerpPlatformConfig = { admin: ADMIN, pendingAdmin: null, live: PARAMS, pending: null, activationNs: 0n, claimedTotal: 0n, createdNs: 0n };

  it('validates a set like platform_params_valid', () => {
    expect(perpPlatformParamsProblem(PARAMS)).toBeNull();
    expect(perpPlatformParamsProblem({ ...PARAMS, makerFeePpm: -201 })).toMatch(/at least -takerFeePpm/);
    expect(perpPlatformParamsProblem({ ...PARAMS, maxMarketTakerPpm: 9_801 })).toMatch(/takerFeePpm \+ maxMarketTakerPpm/);
    expect(perpPlatformParamsProblem({ ...PARAMS, makerFeePpm: 100, maxMarketMakerPpm: 9_901 })).toMatch(/makerFeePpm \+ maxMarketMakerPpm/);
    expect(perpPlatformParamsProblem({ ...PARAMS, minMarketMakerPpm: 301 })).toMatch(/minMarketMakerPpm must not exceed/);
    expect(perpPlatformParamsProblem({ ...PARAMS, minMarketMakerPpm: -10_001 })).toMatch(/minMarketMakerPpm/);
    expect(perpPlatformParamsProblem({ ...PARAMS, timelockNs: PERP_PLATFORM_TIMELOCK_MIN_NS - 1n })).toMatch(/timelockNs/);
  });

  it('applies cuts at once and makes raises pending (platform_config_apply)', () => {
    const next: PerpPlatformParams = { ...PARAMS, takerFeePpm: 150, makerFeePpm: -20, maxMarketTakerPpm: 900, minMarketMakerPpm: -300, timelockNs: PERP_PLATFORM_TIMELOCK_MIN_NS };
    expect(perpPlatformParamsRaises(PARAMS, next)).toEqual(['makerFeePpm', 'maxMarketTakerPpm', 'timelockNs']);
    const after = perpPlatformConfigAfterSet(config, next, 5n)!;
    expect(after.cuts).toEqual(['takerFeePpm', 'minMarketMakerPpm']);
    expect(after.config.live).toEqual({ ...PARAMS, takerFeePpm: 150, minMarketMakerPpm: -300 });
    expect(after.config.pending).toEqual(next);
    /* due after the timelock in effect after the cuts (the timelock itself is a raise: still 24 h) */
    expect(after.config.activationNs).toBe(5n + PERP_PLATFORM_TIMELOCK_DEFAULT_NS);
    /* All cuts: nothing pending. */
    const cuts = perpPlatformConfigAfterSet(config, { ...PARAMS, takerFeePpm: 100 }, 5n)!;
    expect(cuts.config).toMatchObject({ pending: null, activationNs: 0n, live: { takerFeePpm: 100 } });
    /* A taker cut below the live rebate while the rebate cut would wait: the
       live rebate drops to the taker fee at once (no two-step rule) ... */
    expect(perpPlatformConfigAfterSet(config, { ...PARAMS, takerFeePpm: 40, makerFeePpm: -40 }, 5n)).toMatchObject({
      config: { live: { ...PARAMS, takerFeePpm: 40, makerFeePpm: -40 }, pending: null, activationNs: 0n }, raises: [], makerClamped: true,
    });
    /* ... and the rest of the maker change waits in the pending set. */
    const clamped = perpPlatformConfigAfterSet(config, { ...PARAMS, takerFeePpm: 40, makerFeePpm: 10 }, 5n)!;
    expect(clamped).toMatchObject({ raises: ['makerFeePpm'], cuts: ['takerFeePpm'], makerClamped: true });
    expect(clamped.config.live).toEqual({ ...PARAMS, takerFeePpm: 40, makerFeePpm: -40 });
    expect(clamped.config.pending).toMatchObject({ makerFeePpm: 10 });
    /* A lower min bound is not a raise: it applies at once. */
    expect(perpPlatformParamsRaises(PARAMS, { ...PARAMS, minMarketMakerPpm: -500 })).toEqual([]);
    expect(perpPlatformConfigAfterSet(config, { ...PARAMS, minMarketMakerPpm: -500 }, 5n)).toMatchObject({
      config: { live: { minMarketMakerPpm: -500 }, pending: null }, cuts: ['minMarketMakerPpm'], makerClamped: false,
    });
  });

  it('checks a bound market against the bounds and gives an unbound market no platform fees', () => {
    const bound = { fees: { platformBound: true } };
    expect(perpPlatformMarketFeesProblem(bound, config, 800, -400)).toBeNull();
    expect(perpPlatformMarketFeesProblem(bound, config, 801, 0)).toMatch(/above the platform's bound 800/);
    expect(perpPlatformMarketFeesProblem(bound, config, 0, 301)).toMatch(/above the platform's bound 300/);
    expect(perpPlatformMarketFeesProblem(bound, config, 0, -401)).toMatch(/below the platform's bound -400/);
    expect(perpPlatformMarketFeesProblem(bound, null, 0, 0)).toMatch(/missing/);
    expect(perpPlatformMarketFeesProblem({ fees: {} }, null, 10_000, 10_000)).toBeNull();
    expect(perpPlatformFeesFor(bound, config)).toEqual({ takerFeePpm: 200, makerFeePpm: -50 });
    expect(perpPlatformFeesFor({ fees: { platformBound: false } }, config)).toEqual({ takerFeePpm: 0, makerFeePpm: 0 });
    expect(perpPlatformFeesFor(bound, null)).toEqual({ takerFeePpm: 0, makerFeePpm: 0 });
  });
});

describe('platform transactions', () => {
  const market = fixtureMarket(10);
  const PROGRAM = address(5);
  const ref = (platformBound: boolean): MarketRef => ({
    deployment: { exchangeMeta: derivePerpExchangeMetaAddress(PROGRAM).address, tokenProgram: address(2), perpProgram: PROGRAM },
    market: { ...market, platformBound },
  });
  const platformConfig = derivePerpPlatformConfigAddress(PROGRAM).address;
  const recordOf = (tx: { instructions: Array<{ ix: string }> }) => tx.instructions.find((ix) => ix.ix === 'market_record') as { platformConfig?: string } | undefined;

  it('names the platform config (read-only) in a bound market\'s orders and fee sets, and only when asked otherwise', async () => {
    const order = { side: 'buy' as const, price: 100_000n, quantity: 1n };
    const bound = ordersTx(ref(true), ADMIN, 1, [order]);
    expect(recordOf(bound)?.platformConfig).toBe(platformConfig);
    expect(bound.readOnly).toContain(platformConfig);
    expect(bound.readWrite).not.toContain(platformConfig);
    const unbound = ordersTx(ref(false), ADMIN, 1, [order]);
    expect(recordOf(unbound)?.platformConfig).toBeUndefined();
    expect(unbound.readOnly).not.toContain(platformConfig);
    expect(recordOf(ordersTx(ref(false), ADMIN, 1, [order], [], undefined, { platformConfig: true }))?.platformConfig).toBe(platformConfig);
    expect(recordOf(ordersTx(ref(true), ADMIN, 1, [order], [], undefined, { platformConfig: false }))?.platformConfig).toBeUndefined();
    expect(recordOf(ordersTx(ref(false), ADMIN, 1, [order], [], undefined, { platformConfig: CONFIG }))?.platformConfig).toBe(CONFIG);
    const fees = marketSetFeesV2Tx(ref(true), market.marketAuthority, { takerFeePpm: 300, makerFeePpm: -100, builderFeeCapPpm: 0, feeInsuranceSharePpm: 0, liqInsuranceSharePpm: 0 });
    expect(recordOf(fees)?.platformConfig).toBe(platformConfig);
    /* The encoded record carries the config's index at bytes 30-31. */
    const { accounts, data } = await encodePerpTransaction(bound, ADMIN, PROGRAM);
    expect(new DataView(data.buffer, data.byteOffset).getUint16(30, true)).toBe(accounts.indexOf(platformConfig));
  });

  it('claims several markets in one transaction, writing the config', () => {
    const other = fixtureMarket(20);
    const tx = platformFeeClaimTx(ADMIN, [
      { ref: ref(true), seatAuthority: ADMIN, seatIndex: 3, amount: 10n },
      { ref: { ...ref(true), market: { ...other, platformBound: true } }, seatAuthority: ADMIN, seatIndex: 1, amount: 20n },
    ]);
    expect(tx.instructions.map((ix) => [ix.ix, (ix as { marketRecordIndex?: number }).marketRecordIndex])).toEqual([
      ['market_record', 1], ['platform_fee_claim', 1], ['market_record', 2], ['platform_fee_claim', 2],
    ]);
    expect(tx.readWrite).toContain(platformConfig);
    expect(tx.readWrite).toEqual(expect.arrayContaining([market.seatArena, other.seatArena]));
    expect(() => platformFeeClaimTx(ADMIN, [])).toThrow(/nothing to claim/);
    const bind = platformMarketBindTx(ref(false), ADMIN);
    expect(recordOf(bind)?.platformConfig).toBe(platformConfig);
    expect(bind.readOnly).toEqual(expect.arrayContaining([platformConfig]));
    /* The seat arena is written (a new seat for the admin by default). */
    expect(bind.readWrite).toContain(market.seatArena);
    expect(bind.instructions[1]).toMatchObject({ ix: 'platform_market_bind', adminSeatIndex: 0 });
    expect(platformMarketBindTx(ref(false), ADMIN, { adminSeatIndex: 9 }).instructions[1]).toMatchObject({ ix: 'platform_market_bind', adminSeatIndex: 9 });
  });
});
