import { create } from "@bufbuild/protobuf";
import { describe, expect, it, vi } from "vitest";
import { createMockAccount, createMockBlock, createMockContext, generateTestPubkey, generateTestSignature, generateTestSignatureString } from "../../__tests__/helpers/test-utils";
import { Account } from "../../domain/accounts";
import { Block } from "../../domain/blocks";
import { ChainEvent } from "../../domain/events";
import { Transaction } from "../../domain/transactions/Transaction";
import { ConsensusStatus } from "@thru/sdk/proto";
import { TransactionExecutionResultSchema, TransactionSchema } from "@thru/sdk/proto";
import { AccountUpdateSchema, StreamAccountUpdatesResponseSchema, StreamEventsResponseSchema, StreamSlotMetricsResponseSchema, TrackTransactionResponseSchema } from "@thru/sdk/proto";
import { TimestampSchema } from "@bufbuild/protobuf/wkt";
import {
  collectStream,
  firstStreamValue,
  forEachStreamValue,
  streamAccountUpdates,
  streamBlocks,
  streamEvents,
  streamSlotMetrics,
  streamTransactions,
  trackTransaction
} from "../streaming";

describe("streaming", () => {
  function createMockTransactionProto(overrides: any = {}) {
    const headerOverrides = overrides.header ?? {};
    const header = {
      version: 1,
      flags: 0,
      readwriteAccountsCount: 0,
      readonlyAccountsCount: 0,
      instructionDataSize: 0,
      requestedComputeUnits: 0,
      requestedStateUnits: 0,
      requestedMemoryUnits: 0,
      expiryAfter: 0,
      fee: 1n,
      nonce: 1n,
      startSlot: 1n,
      feePayerPubkey: { value: generateTestSignature(0x11).slice(0, 32) },
      programPubkey: { value: generateTestSignature(0x22).slice(0, 32) },
      ...headerOverrides,
    };

    return create(TransactionSchema, {
      header,
      ...overrides,
    });
  }

  describe("streamBlocks", () => {
    it("should yield Block instances", async () => {
      const ctx = createMockContext();
      const mockBlock = createMockBlock();

      vi.spyOn(ctx.streaming, "streamBlocks").mockReturnValue(
        (async function* () {
          yield { block: mockBlock };
        })() as AsyncIterable<any>
      );

      const results: Block[] = [];
      for await (const { block } of streamBlocks(ctx)) {
        results.push(block);
      }

      expect(results).toHaveLength(1);
      expect(results[0]).toBeInstanceOf(Block);
    });
  });

  describe("streamAccountUpdates", () => {
    it("should yield domain snapshots", async () => {
      const ctx = createMockContext();
      const accountProto = createMockAccount();
      const response = create(StreamAccountUpdatesResponseSchema, {
        message: {
          case: "snapshot",
          value: accountProto,
        },
      });

      vi.spyOn(ctx.streaming, "streamAccountUpdates").mockReturnValue(
        (async function* () {
          yield response;
        })() as AsyncIterable<any>
      );

      const results = [] as Account[];
      for await (const { update } of streamAccountUpdates(ctx, generateTestPubkey())) {
        expect(update.kind).toBe("snapshot");
        results.push(update.snapshot.account);
      }

      expect(results).toHaveLength(1);
      expect(results[0]).toBeInstanceOf(Account);
    });

    it("should yield deltas with page data", async () => {
      const ctx = createMockContext();
      const updateProto = create(AccountUpdateSchema, {
        slot: 42n,
        meta: createMockAccount().meta,
        page: {
          pageIdx: 1,
          pageSize: 2,
          pageData: new Uint8Array([9, 8]),
        },
        delete: true,
      });
      const response = create(StreamAccountUpdatesResponseSchema, {
        message: {
          case: "update",
          value: updateProto,
        },
      });

      vi.spyOn(ctx.streaming, "streamAccountUpdates").mockReturnValue(
        (async function* () {
          yield response;
        })() as AsyncIterable<any>
      );

      const results = [] as any[];
      for await (const { update } of streamAccountUpdates(ctx, generateTestPubkey())) {
        expect(update.kind).toBe("update");
        results.push(update.update);
      }

      expect(results).toHaveLength(1);
      expect(results[0].slot).toBe(42n);
      expect(results[0].page?.data).toEqual(new Uint8Array([9, 8]));
      expect(results[0].deleted).toBe(true);
    });
  });

  describe("streamEvents", () => {
    it("should yield ChainEvent instances", async () => {
      const ctx = createMockContext();
      const proto = create(StreamEventsResponseSchema, {
        eventId: "evsig:10:7:2:1",
        blockOffset: 7,
        signature: { value: generateTestSignature() },
        program: { value: generateTestSignature(0x33).slice(0, 32) },
        payload: new Uint8Array([1, 2, 3]),
        slot: 10n,
        callIdx: 2,
        timestamp: { seconds: 1n, nanos: 5 },
      });

      vi.spyOn(ctx.streaming, "streamEvents").mockReturnValue(
        (async function* () {
          yield proto;
        })() as AsyncIterable<any>
      );

      const results: ChainEvent[] = [];
      for await (const { event } of streamEvents(ctx)) {
        results.push(event);
      }

      expect(results).toHaveLength(1);
      expect(results[0]).toBeInstanceOf(ChainEvent);
      expect(results[0].id).toBe("evsig:10:7:2:1");
      expect(results[0].slot).toBe(10n);
      expect(results[0].timestampNs).toBe(1_000_000_005n);
    });
  });

  describe("streamTransactions", () => {
    it("should yield Transaction instances", async () => {
      const ctx = createMockContext();
      const mockTransaction = createMockTransactionProto();

      vi.spyOn(ctx.streaming, "streamTransactions").mockReturnValue(
        (async function* () {
          yield { transaction: mockTransaction };
        })() as AsyncIterable<any>
      );

      const results: Transaction[] = [];
      for await (const { transaction } of streamTransactions(ctx)) {
        results.push(transaction);
      }

      expect(results).toHaveLength(1);
      expect(results[0]).toBeInstanceOf(Transaction);
      expect(results[0].fee).toBe(1n);
    });

    it("should expose the consensus status of each publication", async () => {
      const ctx = createMockContext();
      const mockTransaction = createMockTransactionProto();

      vi.spyOn(ctx.streaming, "streamTransactions").mockReturnValue(
        (async function* () {
          yield { transaction: mockTransaction, consensusStatus: ConsensusStatus.INCLUDED };
          yield { transaction: mockTransaction, consensusStatus: ConsensusStatus.LOCALLY_EXECUTED };
        })() as AsyncIterable<any>
      );

      const statuses: number[] = [];
      for await (const update of streamTransactions(ctx)) {
        statuses.push(update.consensusStatus);
      }

      expect(statuses).toEqual([ConsensusStatus.INCLUDED, ConsensusStatus.LOCALLY_EXECUTED]);
    });

    it("should parse transactions when body includes full wire payload", async () => {
      const ctx = createMockContext();

      const localTransaction = new Transaction({
        feePayer: generateTestSignature(0x11).slice(0, 32),
        program: generateTestSignature(0x22).slice(0, 32),
        header: {
          fee: 5n,
          nonce: 2n,
          startSlot: 3n,
        },
      });

      const proto = createMockTransactionProto({
        header: {
          readwriteAccountsCount: localTransaction.readWriteAccounts.length,
          readonlyAccountsCount: localTransaction.readOnlyAccounts.length,
          instructionDataSize: localTransaction.instructionData?.length ?? 0,
          fee: localTransaction.fee,
          nonce: localTransaction.nonce,
          startSlot: localTransaction.startSlot,
        },
        body: localTransaction.toWire(),
      });

      vi.spyOn(ctx.streaming, "streamTransactions").mockReturnValue(
        (async function* () {
          yield { transaction: proto };
        })() as AsyncIterable<any>
      );

      const results: Transaction[] = [];
      for await (const { transaction } of streamTransactions(ctx)) {
        results.push(transaction);
      }

      expect(results).toHaveLength(1);
      expect(results[0].fee).toBe(5n);
      expect(results[0].nonce).toBe(2n);
    });
  });

  describe("trackTransaction", () => {
    it("should return async iterable for transaction tracking", async () => {
      const ctx = createMockContext();
      const mockResponse1 = create(TrackTransactionResponseSchema, { 
        consensusStatus: ConsensusStatus.UNSPECIFIED,
      });
      const mockResponse2 = create(TrackTransactionResponseSchema, { 
        consensusStatus: ConsensusStatus.FINALIZED,
      });
      
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () {
          yield mockResponse1;
          yield mockResponse2;
        })()
      );
      
      const signature = generateTestSignature();
      const iterable = trackTransaction(ctx, signature);
      
      const results = [];
      for await (const response of iterable) {
        results.push(response);
      }
      
      expect(results).toHaveLength(2);
      expect(results[0].statusCode).toBe(ConsensusStatus.UNSPECIFIED);
      expect(results[0].status).toBe("UNSPECIFIED");
      expect(results[1].statusCode).toBe(ConsensusStatus.FINALIZED);
      expect(results[1].status).toBe("FINALIZED");
      expect(ctx.streaming.trackTransaction).toHaveBeenCalledTimes(1);
    });

    it("should accept signature as Uint8Array", async () => {
      const ctx = createMockContext();
      const signature = generateTestSignature();
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () { yield create(TrackTransactionResponseSchema, {}); })()
      );
      
      trackTransaction(ctx, signature);
      
      const callArgs = (ctx.streaming.trackTransaction as any).mock.calls[0][0];
      expect(callArgs.signature.value).toEqual(signature);
    });

    it("should accept signature as string", async () => {
      const ctx = createMockContext();
      const signatureString = generateTestSignatureString();
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () { yield create(TrackTransactionResponseSchema, {}); })()
      );
      
      trackTransaction(ctx, signatureString);
      
      const callArgs = (ctx.streaming.trackTransaction as any).mock.calls[0][0];
      expect(callArgs.signature.value.length).toBe(64);
    });

    it("should convert timeoutMs to seconds and nanos", async () => {
      const ctx = createMockContext();
      const signature = generateTestSignature();
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () { yield create(TrackTransactionResponseSchema, {}); })()
      );
      
      trackTransaction(ctx, signature, { timeoutMs: 2500 });
      
      const callArgs = (ctx.streaming.trackTransaction as any).mock.calls[0][0];
      expect(callArgs.timeout?.seconds).toBe(2n);
      expect(callArgs.timeout?.nanos).toBe(500_000_000);
    });

    it("should handle timeoutMs less than 1000ms", async () => {
      const ctx = createMockContext();
      const signature = generateTestSignature();
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () { yield create(TrackTransactionResponseSchema, {}); })()
      );
      
      trackTransaction(ctx, signature, { timeoutMs: 500 });
      
      const callArgs = (ctx.streaming.trackTransaction as any).mock.calls[0][0];
      expect(callArgs.timeout?.seconds).toBe(0n);
      expect(callArgs.timeout?.nanos).toBe(500_000_000);
    });

    it("should not include timeout when timeoutMs is undefined", async () => {
      const ctx = createMockContext();
      const signature = generateTestSignature();
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () { yield create(TrackTransactionResponseSchema, {}); })()
      );
      
      trackTransaction(ctx, signature);
      
      const callArgs = (ctx.streaming.trackTransaction as any).mock.calls[0][0];
      expect(callArgs.timeout).toBeUndefined();
    });

    it("should pass AbortSignal to streaming client", async () => {
      const ctx = createMockContext();
      const signature = generateTestSignature();
      const abortController = new AbortController();
      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () { yield create(TrackTransactionResponseSchema, {}); })()
      );
      
      trackTransaction(ctx, signature, { signal: abortController.signal });
      
      const callOptions = (ctx.streaming.trackTransaction as any).mock.calls[0][1];
      expect(callOptions.signal).toBe(abortController.signal);
    });

    it("should convert execution result when present", async () => {
      const ctx = createMockContext();
      const executionResultProto = create(TransactionExecutionResultSchema, {
        consumedComputeUnits: 10,
        consumedMemoryUnits: 2,
        consumedStateUnits: 1,
        userErrorCode: 0n,
        vmError: 0,
        executionResult: 0n,
        pagesUsed: 1,
        eventsCount: 0,
        eventsSize: 0,
        readwriteAccounts: [],
        readonlyAccounts: [],
      });
      const response = create(TrackTransactionResponseSchema, {
        consensusStatus: ConsensusStatus.INCLUDED,
        executionResult: executionResultProto,
      });

      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () {
          yield response;
        })()
      );

      const iterator = trackTransaction(ctx, generateTestSignature());
      const updates = [];
      for await (const update of iterator) {
        updates.push(update);
      }

      expect(updates[0].executionResult?.consumedComputeUnits).toBe(10);
    });

    it("should expose non-zero landed slots and hide zero slot sentinels", async () => {
      const ctx = createMockContext();
      const responses = [
        create(TrackTransactionResponseSchema, {
          consensusStatus: ConsensusStatus.INCLUDED,
          slot: 0n,
        }),
        create(TrackTransactionResponseSchema, {
          consensusStatus: ConsensusStatus.FINALIZED,
          slot: 123n,
        }),
      ];

      vi.spyOn(ctx.streaming, "trackTransaction").mockReturnValue(
        (async function* () {
          for (const response of responses) {
            yield response;
          }
        })()
      );

      const updates = [];
      for await (const update of trackTransaction(ctx, generateTestSignature())) {
        updates.push(update);
      }

      expect(updates[0].slot).toBeUndefined();
      expect(updates[1].slot).toBe(123n);
    });
  });

  describe("streamSlotMetrics", () => {
    /* Every field distinct and non-default, so a mapper that copies the wrong
       source property, or drops one, cannot pass by coincidence. */
    const SLOT_METRICS_FIXTURE = {
      slot: 42n,
      globalActivatedStateCounter: 111n,
      globalDeactivatedStateCounter: 222n,
      absentBlockProducerFees: 333n,
      claimedFees: 666n,
      blockTimestamp: create(TimestampSchema, { seconds: 1_700_000_000n, nanos: 500 }),
      consumedComputeUnits: 444n,
      consumedStateUnits: 555,
    };

    function mockOneResponse(ctx: ReturnType<typeof createMockContext>) {
      const response = create(StreamSlotMetricsResponseSchema, SLOT_METRICS_FIXTURE);
      vi.spyOn(ctx.streaming, "streamSlotMetrics").mockReturnValue(
        (async function* () {
          yield response;
        })() as AsyncIterable<any>
      );
      return response;
    }

    it("maps every response field to the result, with wire-faithful types", async () => {
      const ctx = createMockContext();
      mockOneResponse(ctx);

      const [metric] = await collectStream(streamSlotMetrics(ctx));

      expect(metric.slot).toBe(42n);
      expect(metric.globalActivatedStateCounter).toBe(111n);
      expect(metric.globalDeactivatedStateCounter).toBe(222n);
      expect(metric.absentBlockProducerFees).toBe(333n);
      expect(metric.claimedFees).toBe(666n);
      expect(metric.blockTimestamp?.seconds).toBe(1_700_000_000n);
      expect(metric.blockTimestamp?.nanos).toBe(500);
      /* UNTO-2581: these two were on the wire but dropped by the mapper. */
      expect(metric.consumedComputeUnits).toBe(444n);
      expect(metric.consumedStateUnits).toBe(555);

      /* uint64 stays bigint, uint32 stays number — swapping them silently
         breaks arithmetic for consumers. */
      expect(typeof metric.consumedComputeUnits).toBe("bigint");
      expect(typeof metric.consumedStateUnits).toBe("number");
    });

    it("surfaces every field the response schema declares", async () => {
      const ctx = createMockContext();
      mockOneResponse(ctx);

      const [metric] = await collectStream(streamSlotMetrics(ctx));
      const mappedKeys = Object.keys(metric);

      /* This is the guard against the next UNTO-2581: a field added to
         StreamSlotMetricsResponse that nobody remembers to map. The mapper must
         assign every key unconditionally, even when the value is undefined. */
      const missing = StreamSlotMetricsResponseSchema.fields
        .map((field) => field.localName)
        .filter((name) => !mappedKeys.includes(name));

      expect(missing).toEqual([]);
    });

    it("passes startSlot and AbortSignal through to the streaming client", async () => {
      const ctx = createMockContext();
      mockOneResponse(ctx);
      const controller = new AbortController();

      streamSlotMetrics(ctx, { startSlot: 7n, signal: controller.signal });

      const [request, callOptions] = (ctx.streaming.streamSlotMetrics as any).mock.calls[0];
      expect(request.startSlot).toBe(7n);
      expect(callOptions.signal).toBe(controller.signal);
    });

    it("does not ask for the state commitments unless the caller opts in", async () => {
      const ctx = createMockContext();
      mockOneResponse(ctx);

      streamSlotMetrics(ctx);

      const [request] = (ctx.streaming.streamSlotMetrics as any).mock.calls[0];
      /* Opt-in is the whole point: an existing consumer must not start paying
         for commitments it never asked for. */
      expect(request.includeCompressedStateRoot).toBe(false);
      expect(request.includeActiveStateHash).toBe(false);
    });

    it("forwards each commitment opt-in independently", async () => {
      /* Both directions: testing only one flag would pass an implementation
         that hard-codes the other. */
      const hashOnlyCtx = createMockContext();
      mockOneResponse(hashOnlyCtx);
      streamSlotMetrics(hashOnlyCtx, { includeActiveStateHash: true });
      const [hashOnlyReq] = (hashOnlyCtx.streaming.streamSlotMetrics as any).mock.calls[0];
      expect(hashOnlyReq.includeActiveStateHash).toBe(true);
      expect(hashOnlyReq.includeCompressedStateRoot).toBe(false);

      const rootOnlyCtx = createMockContext();
      mockOneResponse(rootOnlyCtx);
      streamSlotMetrics(rootOnlyCtx, { includeCompressedStateRoot: true });
      const [rootOnlyReq] = (rootOnlyCtx.streaming.streamSlotMetrics as any).mock.calls[0];
      expect(rootOnlyReq.includeCompressedStateRoot).toBe(true);
      expect(rootOnlyReq.includeActiveStateHash).toBe(false);
    });

    it("surfaces the state commitments when the server sends them", async () => {
      const ctx = createMockContext();
      const root = new Uint8Array(32).fill(0xa5);
      const hash = new Uint8Array(32).fill(0x5a);
      const response = create(StreamSlotMetricsResponseSchema, {
        ...SLOT_METRICS_FIXTURE,
        compressedStateRoot: root,
        activeStateHash: hash,
      });
      vi.spyOn(ctx.streaming, "streamSlotMetrics").mockReturnValue(
        (async function* () {
          yield response;
        })() as AsyncIterable<any>
      );

      const [metric] = await collectStream(
        streamSlotMetrics(ctx, { includeCompressedStateRoot: true, includeActiveStateHash: true })
      );

      expect(metric.compressedStateRoot).toEqual(root);
      expect(metric.activeStateHash).toEqual(hash);
    });

    it("leaves the commitments undefined when the server omits them", async () => {
      const ctx = createMockContext();
      mockOneResponse(ctx);

      const [metric] = await collectStream(streamSlotMetrics(ctx, { includeCompressedStateRoot: true }));

      /* Absent, not an empty array: a zero-length value would be
         indistinguishable from a legitimately all-zero root once a consumer
         starts comparing bytes. */
      expect(metric.compressedStateRoot).toBeUndefined();
      expect(metric.activeStateHash).toBeUndefined();
    });
  });

  describe("stream helpers", () => {
    async function* asAsync<T>(values: T[]): AsyncIterable<T> {
      for (const value of values) {
        yield value;
      }
    }

    it("collectStream gathers values", async () => {
      const values = await collectStream(asAsync([1, 2, 3]));
      expect(values).toEqual([1, 2, 3]);
    });

    it("firstStreamValue returns the first element", async () => {
      const value = await firstStreamValue(asAsync(["a", "b", "c"]));
      expect(value).toBe("a");
    });

    it("forEachStreamValue iterates sequentially", async () => {
      const seen: number[] = [];
      await forEachStreamValue(asAsync([1, 2, 3]), async (value) => {
        seen.push(value);
      });
      expect(seen).toEqual([1, 2, 3]);
    });

    it("collectStream respects pre-aborted signal", async () => {
      const controller = new AbortController();
      controller.abort();
      await expect(collectStream(asAsync([1, 2, 3]), { signal: controller.signal })).rejects.toThrow(/aborted/i);
    });

    it("forEachStreamValue respects pre-aborted signal on empty stream", async () => {
      const controller = new AbortController();
      controller.abort();
      await expect(forEachStreamValue(asAsync([]), () => {}, { signal: controller.signal })).rejects.toThrow(/aborted/i);
    });

    it("stream helpers reject when aborted before stream ends without yielding", async () => {
      for (const helper of [
        (iterable: AsyncIterable<number>, signal: AbortSignal) => collectStream(iterable, { signal }),
        (iterable: AsyncIterable<number>, signal: AbortSignal) => firstStreamValue(iterable, { signal }),
        (iterable: AsyncIterable<number>, signal: AbortSignal) => forEachStreamValue(iterable, () => {}, { signal }),
      ]) {
        const controller = new AbortController();
        const iterable: AsyncIterable<number> = {
          [Symbol.asyncIterator]() {
            return {
              async next() {
                controller.abort(new Error("aborted before done"));
                return { value: undefined as unknown as number, done: true };
              },
            };
          },
        };
        await expect(helper(iterable, controller.signal)).rejects.toThrow(/aborted before done/i);
      }
    });
  });
});
