/* The client against a real Centrifugo (run with RT_GATEWAY_WS, the
   websocket endpoint, and RT_GATEWAY_API plus RT_GATEWAY_KEY, its HTTP API
   and key, set; skipped otherwise).  The simulated indexer publishes each
   batch through the gateway's API, as the relay does. */
import { afterEach, describe, expect, it } from "vitest";
import { RealtimeClient, centrifugeTransport, type Feed } from "./index";
import { Sim, specs, strip, fresh, type Published } from "./test/sim";

const ws = process.env.RT_GATEWAY_WS;
const api = process.env.RT_GATEWAY_API;
const key = process.env.RT_GATEWAY_KEY ?? "";

async function call(method: string, body: unknown) {
  const r = await fetch(`${api}/api/${method}`, { method: "POST", headers: { "X-API-Key": key, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(`${method}: ${JSON.stringify(j)}`);
}
const publish = async (messages: Published[]) => {
  for (const m of messages) await call("publish", { channel: m.channel, data: m.data });
};
async function until(ok: () => boolean, ms = 10000) {
  const end = Date.now() + ms;
  while (!ok()) {
    if (Date.now() > end) throw new Error("timed out");
    await new Promise((r) => setTimeout(r, 25));
  }
}

const cleanup: Array<() => void> = [];
afterEach(() => cleanup.splice(0).forEach((f) => f()));

describe.skipIf(!ws || !api)("realtime client through a Centrifugo gateway", () => {
  it("replays the published batches to the state of a fresh first load, across a reconnect", async () => {
    /* Channel history persists in the gateway: start past every batch an
       earlier run published, so the first copy is ahead of it. */
    const sim = new Sim(42);
    sim.batch = Date.now();
    sim.bookRevision = String(sim.batch);
    const transport = centrifugeTransport(ws!);
    const rt = new RealtimeClient(sim.fetch, transport);
    cleanup.push(() => (rt.close(), transport.close()));
    const feeds: Feed<any, any>[] = specs().map((s) => rt.open(s));
    await until(() => feeds.every((f) => f.view.live && f.view.state !== null));
    for (let i = 0; i < 60; i++) await publish(sim.step());
    await until(() => feeds[5].view.batch === String(sim.batch));
    expect(feeds.map((f) => strip(f.view.state))).toEqual(await fresh(sim));
    const loads = sim.requests.length;

    /* The gateway drops the connection; batches published meanwhile are
       recovered from its history on resubscribe, without a first copy. */
    await call("disconnect", { user: "", disconnect: { code: 3000, reason: "test reconnect" } });
    await until(() => feeds.some((f) => !f.view.live), 5000);
    for (let i = 0; i < 10; i++) await publish(sim.step());
    await until(() => feeds.every((f) => f.view.live) && feeds[5].view.batch === String(sim.batch));
    for (let i = 0; i < 10; i++) await publish(sim.step());
    await until(() => feeds[5].view.batch === String(sim.batch));
    await new Promise((r) => setTimeout(r, 200));
    expect(feeds.map((f) => strip(f.view.state))).toEqual(await fresh(sim));
    /* Only the fresh first loads above were read (nine requests: the owner
       route carries every order here). */
    expect(sim.requests.length - loads).toBe(9);
  }, 60000);
});
