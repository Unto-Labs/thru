import { afterEach, describe, expect, it, vi } from "vitest";
import { RealtimeClient, Portfolio, accountSpec } from "./index";
import { channelName, STATUS_KEY } from "../realtime";
import { Sim, FakeTransport, flush, specs, states, fresh, MARKET, OWNER, NOW_NS } from "./test/sim";

const M = MARKET.address;
const clients: RealtimeClient[] = [];
afterEach(() => {
  clients.splice(0).forEach((c) => c.close());
  vi.useRealTimers();
});

function setup(seed = 1) {
  const sim = new Sim(seed);
  const transport = new FakeTransport();
  const rt = new RealtimeClient((path) => sim.fetch(path), transport);
  clients.push(rt);
  const feeds = specs().map((s) => rt.open(s));
  return { sim, transport, rt, feeds };
}
const count = (sim: Sim, route: string) => sim.requests.filter((r) => r === route).length;

describe("realtime feeds", () => {
  it("subscribes, then loads the first copy, holding what arrives meanwhile and dropping what the copy reflects", async () => {
    const { sim, transport, feeds } = setup();
    expect(sim.requests).toEqual([]);
    let open!: () => void;
    sim.gate = new Promise((r) => (open = r));
    transport.confirmAll();
    /* Batches committed while the copies load: some before the copy's cut
       (dropped), some after (applied). */
    transport.deliver(sim.step());
    transport.deliver(sim.step());
    sim.gate = null;
    open();
    await flush();
    for (let i = 0; i < 3; i++) transport.deliver(sim.step());
    expect(states(feeds)).toEqual(await fresh(sim));
    expect(feeds.every((f) => f.view.live && f.view.batch !== null)).toBe(true);
  });

  it("replaying recorded batches gives the state a fresh first load gives", async () => {
    const { sim, transport, feeds } = setup(7);
    transport.confirmAll();
    await flush();
    const loads = sim.requests.length;
    for (let i = 0; i < 300; i++) {
      transport.deliver(sim.step());
      if (i % 50 === 49) expect(states(feeds)).toEqual(await fresh(sim));
    }
    /* No first copy was loaded again: the book route was read once, then
       by the six fresh() checks. */
    expect(feeds.every((f) => f.view.error === null)).toBe(true);
    expect(loads).toBeGreaterThan(0);
    expect(count(sim, `/v1/markets/${M}/book`)).toBe(1 + 6);
  });

  it("ignores a message delivered twice and messages older than the state", async () => {
    const { sim, transport, feeds } = setup(3);
    transport.confirmAll();
    await flush();
    const before = sim.requests.length;
    for (let i = 0; i < 100; i++) {
      const batch = sim.step();
      transport.deliver(batch);
      transport.deliver(batch);
      if (i > 5) transport.deliver(sim.log.slice(-40, -20));
    }
    expect(sim.requests.length).toBe(before);
    expect(states(feeds)).toEqual(await fresh(sim));
  });

  it("loads the book again when a message's previous is not the book's revision", async () => {
    const { sim, transport, feeds } = setup(5);
    transport.confirmAll();
    await flush();
    const book = feeds[2];
    let lost = 0;
    for (let i = 0; i < 60; i++) {
      const batch = sim.step();
      /* Lose every twentieth book message (three gaps: within the reloads made at once). */
      transport.deliver(batch.filter((p) => !(p.channel === channelName("book", M) && i % 20 === 0 && ++lost)));
      await flush();
    }
    expect(lost).toBe(3);
    expect(count(sim, `/v1/markets/${M}/book`)).toBe(1 + lost);
    expect(states(feeds)).toEqual(await fresh(sim));
    expect(book.view.state.revision).toBe(sim.bookRevision);
  });

  it("loads every first copy again after a resubscribe that did not recover, and nothing after one that did", async () => {
    const { sim, transport, feeds } = setup(11);
    transport.confirmAll();
    await flush();
    const loads = sim.requests.length;
    transport.interruptAll();
    expect(feeds.every((f) => !f.view.live)).toBe(true);
    const missed = [sim.step(), sim.step()].flat();
    transport.confirmAll(true);
    transport.deliver(missed);
    await flush();
    expect(sim.requests.length).toBe(loads);
    expect(states(feeds)).toEqual(await fresh(sim));
    const fresher = sim.requests.length;
    transport.interruptAll();
    sim.step();
    sim.step();
    transport.confirmAll(false);
    await flush();
    expect(sim.requests.length - fresher).toBe(loads);
    transport.deliver(sim.step());
    expect(states(feeds)).toEqual(await fresh(sim));
  });

  it("drops every state and loads it again when the dataset epoch changes", async () => {
    const { sim, transport, rt, feeds } = setup(13);
    const epochs: string[] = [];
    rt.onEpoch((e) => epochs.push(e));
    transport.confirmAll();
    await flush();
    for (let i = 0; i < 20; i++) transport.deliver(sim.step());
    sim.resetEpoch();
    /* The first message of the new dataset reaches one channel; its batch
       is lower than every batch seen before. */
    const next = sim.step();
    transport.deliver(next.filter((p) => p.channel === channelName("status", STATUS_KEY)));
    await flush();
    expect(epochs).toEqual(["2"]);
    expect(rt.epoch).toBe("2");
    expect(feeds.every((f) => f.view.epoch === "2")).toBe(true);
    for (let i = 0; i < 20; i++) transport.deliver(sim.step());
    expect(states(feeds)).toEqual(await fresh(sim));
    /* A late message of the old dataset changes nothing. */
    transport.deliver(sim.log.slice(0, 30));
    expect(states(feeds)).toEqual(await fresh(sim));
  });

  it("loads the first copy without the gateway, and again once it subscribes", async () => {
    vi.useFakeTimers();
    const { sim, transport, feeds } = setup(17);
    await vi.advanceTimersByTimeAsync(1900);
    expect(sim.requests).toEqual([]);
    await vi.advanceTimersByTimeAsync(200);
    expect(feeds.every((f) => f.view.state !== null && !f.view.live)).toBe(true);
    const loads = sim.requests.length;
    sim.step();
    transport.confirmAll();
    await vi.advanceTimersByTimeAsync(10);
    expect(sim.requests.length).toBe(2 * loads);
    vi.useRealTimers();
    expect(states(feeds)).toEqual(await fresh(sim));
  });

  it("retries a failed first copy", async () => {
    vi.useFakeTimers();
    const { sim, transport, feeds } = setup(19);
    const fetch = sim.fetch;
    let fail = true;
    sim.fetch = async (path) => {
      if (fail) throw new Error("HTTP 503");
      return fetch(path);
    };
    transport.confirmAll();
    await vi.advanceTimersByTimeAsync(10);
    expect(feeds[0].view.error).toBe("HTTP 503");
    fail = false;
    await vi.advanceTimersByTimeAsync(2000);
    expect(feeds.every((f) => f.view.error === null && f.view.state !== null)).toBe(true);
  });

  it("shares one feed per channel and closes it with its last holder", async () => {
    const sim = new Sim();
    const transport = new FakeTransport();
    const rt = new RealtimeClient(sim.fetch, transport);
    clients.push(rt);
    const a = rt.book(M),
      b = rt.book(M);
    expect(a).toBe(b);
    expect(transport.subs.size).toBe(1);
    a.release();
    expect(transport.subs.size).toBe(1);
    b.release();
    expect(transport.subs.size).toBe(0);
  });
});

describe("account first copy", () => {
  it("flags seats and orders past the rows it reads", async () => {
    const sim = new Sim(5);
    const owner = `/v1/owners/${OWNER}`, orders = `${owner}/orders`;
    /* The first copy's flags when the routes answer with these fields. */
    const flags = async (patches: Record<string, object> = {}) => {
      const fetch = async (p: string) => {
        const r = (await sim.fetch(p)) as { data: object };
        const extra = patches[p.split("?")[0]];
        return extra ? { ...r, data: { ...r.data, ...extra } } : r;
      };
      const { state } = await accountSpec(OWNER).load(fetch, new AbortController().signal);
      return [state.seatsTruncated, state.ordersTruncated];
    };
    expect(await flags()).toEqual([false, false]);
    expect(await flags({ [owner]: { nextCursor: "next" } })).toEqual([true, false]);
    expect(await flags({ [owner]: { ordersTruncated: true } })).toEqual([false, false]);
    expect(await flags({ [owner]: { ordersTruncated: true }, [orders]: { nextCursor: "next" } })).toEqual([false, true]);
  });
});

describe("portfolio", () => {
  it("follows the market and price channels of every market the account holds", async () => {
    const sim = new Sim(23);
    const transport = new FakeTransport();
    const rt = new RealtimeClient(sim.fetch, transport);
    clients.push(rt);
    const p = new Portfolio(rt, OWNER);
    transport.confirmAll();
    await flush();
    transport.confirmAll(true);
    await flush();
    expect([...transport.subs.keys()].sort()).toEqual([channelName("account", OWNER), channelName("market", M), channelName("price", M)]);
    expect(p.live()).toBe(true);
    for (let i = 0; i < 30; i++) transport.deliver(sim.step());
    const [{ seat, valuation }] = p.seats(NOW_NS);
    expect(seat).toEqual([...sim.account.seats.values()][0]);
    expect(valuation?.markAtoms).not.toBeNull();
    expect(p.marginAccounts(NOW_NS)).toHaveLength(1);
    /* A second portfolio on the already loaded account follows its markets at once. */
    const q = new Portfolio(rt, OWNER);
    expect(q.seats(NOW_NS)[0].valuation).not.toBeNull();
    q.release();
    p.release();
    expect(transport.subs.size).toBe(0);
  });
});
