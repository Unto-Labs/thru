import { Code, ConnectError, createRouterTransport } from "@connectrpc/connect";
import { create } from "@bufbuild/protobuf";
import { AccountStateFilter, ListAccountsRequestSchema, QueryService } from "@thru/sdk/proto";
import { subscribe, unsubscribe } from "node:diagnostics_channel";
import http2 from "node:http2";
import type { AddressInfo, Socket } from "node:net";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { isThruRateLimitError } from "@thru/sdk";
import { ChainClient } from "./chain-client";

describe("ChainClient rate-limit errors", () => {
  it("rejects with the SDK's ThruRateLimitError, whose message says how to pass a key", async () => {
    const transport = createRouterTransport((router) =>
      router.service(QueryService, {
        getHeight() {
          throw new ConnectError("rate limit for requests without an API key exceeded", Code.ResourceExhausted);
        },
      }),
    );
    const error = await new ChainClient({ transport }).getHeight().catch((err: unknown) => err);
    expect(isThruRateLimitError(error)).toBe(true);
    expect((error as Error).message).toContain("pass apiKey to the client");
  });
});

describe("ChainClient.listAccounts state", () => {
  it.each([
    undefined,
    AccountStateFilter.UNSPECIFIED,
    AccountStateFilter.LIVE,
    AccountStateFilter.COMPRESSED,
    AccountStateFilter.ALL,
  ])("forwards state %s from initializers and complete messages", async (state) => {
    const seen: AccountStateFilter[] = [];
    const transport = createRouterTransport((router) =>
      router.service(QueryService, {
        listAccounts(request) {
          seen.push(request.state);
          return { accounts: [] };
        },
      }),
    );
    const client = new ChainClient({ transport });
    await client.listAccounts({ state });
    await client.listAccounts(create(ListAccountsRequestSchema, { state }));
    expect(seen).toEqual([
      state ?? AccountStateFilter.UNSPECIFIED,
      state ?? AccountStateFilter.UNSPECIFIED,
    ]);
  });
});

/* A ListEvents server that records each call's deadline as the transport
   delivered it, then holds the call until it is cancelled. */
function heldListEvents() {
  const calls: Array<{ timeoutMs: number | undefined; cancelled: Promise<void> }> = [];
  const transport = createRouterTransport((router) =>
    router.service(QueryService, {
      listEvents(_request, context) {
        let markCancelled!: () => void;
        const cancelled = new Promise<void>((resolve) => {
          markCancelled = resolve;
        });
        calls.push({ timeoutMs: context.timeoutMs(), cancelled });
        return new Promise((_resolve, reject) =>
          context.signal.addEventListener(
            "abort",
            () => {
              markCancelled();
              reject(context.signal.reason);
            },
            { once: true },
          ),
        );
      },
    }),
  );
  return { transport, calls };
}

describe("ChainClient.listEvents call options", () => {
  it("cancels the call on the server when the per-call signal aborts", async () => {
    const { transport, calls } = heldListEvents();
    const client = new ChainClient({ transport });
    const call = new AbortController();

    const pending = client.listEvents({}, { signal: call.signal });
    await vi.waitFor(() => expect(calls).toHaveLength(1));
    call.abort(new Error("recovery deadline"));

    await expect(pending).rejects.toThrow();
    await calls[0]!.cancelled;
  });

  it("still honours the client's default signal when a per-call signal is given", async () => {
    const { transport, calls } = heldListEvents();
    const clientDefault = new AbortController();
    const client = new ChainClient({ transport, callOptions: { signal: clientDefault.signal } });

    const pending = client.listEvents({}, { signal: new AbortController().signal });
    await vi.waitFor(() => expect(calls).toHaveLength(1));
    clientDefault.abort(new Error("client closing"));

    await expect(pending).rejects.toThrow();
    await calls[0]!.cancelled;
  });

  it("sends the client's default timeout, and a per-call timeout overrides it", async () => {
    const { transport, calls } = heldListEvents();
    const client = new ChainClient({ transport, callOptions: { timeoutMs: 60_000 } });
    const stop = new AbortController();

    const byDefault = client.listEvents({}, { signal: stop.signal });
    const overridden = client.listEvents({}, { signal: stop.signal, timeoutMs: 5_000 });
    await vi.waitFor(() => expect(calls).toHaveLength(2));
    stop.abort();
    await Promise.allSettled([byDefault, overridden]);

    /* The server sees the time remaining, a little under what was sent. */
    const [first, second] = calls.map((call) => call.timeoutMs);
    expect(first).toBeGreaterThan(55_000);
    expect(first).toBeLessThanOrEqual(60_000);
    expect(second).toBeGreaterThan(1_000);
    expect(second).toBeLessThanOrEqual(5_000);
  });
});

function nextClientSocketClosed() {
  return new Promise<void>((resolve) => {
    const onSocket = (message: unknown) => {
      unsubscribe("net.client.socket", onSocket);
      (message as { socket: Socket }).socket.once("close", () => resolve());
    };
    subscribe("net.client.socket", onSocket);
  });
}

describe("ChainClient keepalive", () => {
  /* connectrpc/connect-es#1795: a destroyed session stops its keepalive timer
     only on a later tick, so a ping due in between ran against it and threw
     out of the timer, exiting the process. A server draining the connection
     with GOAWAY while a stream is open is one way into that window. */
  it("does not ping a session that close() destroyed while the server drained it", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const sessions = new Set<http2.ServerHttp2Session>();
    const server = http2.createServer();
    server.on("session", (session) => {
      sessions.add(session);
      session.on("error", () => {});
    });
    server.on("stream", (stream: http2.ServerHttp2Stream) => {
      stream.on("error", () => {});
      stream.respond({ ":status": 200, "content-type": "application/grpc" });
      stream.session!.goaway(http2.constants.NGHTTP2_NO_ERROR, stream.id);
      stream.write(Buffer.alloc(5)); // one empty StreamEventsResponse
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const client = new ChainClient({ baseUrl: `http://127.0.0.1:${(server.address() as AddressInfo).port}` });
    try {
      const events = client.streamEvents({})[Symbol.asyncIterator]();
      await events.next(); // the GOAWAY arrived ahead of this message
      client.close();

      expect(() => vi.advanceTimersByTime(30_000)).not.toThrow();
    } finally {
      vi.useRealTimers();
      for (const session of sessions) session.destroy();
      await new Promise((resolve) => server.close(resolve));
    }
  });

  /* connect-node before 2.3.0 removed its "error" listener from a session when
     it left it, but Node emits the error given to destroy() only once the
     socket has closed: with no listener left, that error exited the process. */
  it("does not let the error of a ping timeout go uncaught after close()", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const uncaught = vi.fn();
    process.on("uncaughtException", uncaught);
    /* A test that times out never reaches its finally. */
    onTestFinished(() => {
      vi.useRealTimers();
      process.off("uncaughtException", uncaught);
    });
    const socketClosed = nextClientSocketClosed();
    const sessions = new Set<http2.ServerHttp2Session>();
    const server = http2.createServer();
    server.on("session", (session) => {
      sessions.add(session);
      session.on("error", () => {});
    });
    server.on("stream", (stream: http2.ServerHttp2Stream) => {
      stream.on("error", () => {});
      stream.respond({ ":status": 200, "content-type": "application/grpc" });
      stream.write(Buffer.alloc(5));
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const client = new ChainClient({ baseUrl: `http://127.0.0.1:${(server.address() as AddressInfo).port}` });
    try {
      const events = client.streamEvents({})[Symbol.asyncIterator]();
      await events.next();
      vi.advanceTimersByTime(40_000); // the ping, then its timeout
      await expect(events.next()).rejects.toThrow("[unavailable] PING timed out");
      client.close();
      await socketClosed;

      expect(uncaught).not.toHaveBeenCalled();
    } finally {
      for (const session of sessions) session.destroy();
      await new Promise((resolve) => server.close(resolve));
    }
  });
});
