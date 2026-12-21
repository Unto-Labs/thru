import { Centrifuge, type Options } from "centrifuge";

/** What a transport tells a channel's feed. */
export interface ChannelHandlers {
  /** The gateway confirmed the subscription. `recovered`: a resubscribe
      after which every publication missed meanwhile is delivered, in order. */
  subscribed(recovered: boolean): void;
  /** One publication's data, as published. */
  publication(data: unknown): void;
  /** The subscription dropped (disconnect or error): publications are missed
      until the next subscribed(). */
  interrupted(): void;
}

/** A realtime gateway connection: one subscription per channel. */
export interface RealtimeTransport {
  /** Subscribes to `channel`; the returned function unsubscribes. */
  subscribe(channel: string, handlers: ChannelHandlers): () => void;
  close(): void;
}

/** A transport over a Centrifugo gateway (`url`: its websocket endpoint).
    `options` pass through to centrifuge-js (token, getToken, ...). */
export function centrifugeTransport(url: string, options: Partial<Options> = {}): RealtimeTransport {
  const centrifuge = new Centrifuge(url, options);
  centrifuge.connect();
  return {
    subscribe(channel, h) {
      const sub = centrifuge.newSubscription(channel);
      sub.on("subscribed", (ctx) => h.subscribed(ctx.wasRecovering && ctx.recovered));
      sub.on("publication", (ctx) => h.publication(ctx.data));
      sub.on("subscribing", () => h.interrupted());
      sub.on("unsubscribed", () => h.interrupted());
      sub.subscribe();
      return () => {
        sub.removeAllListeners();
        sub.unsubscribe();
        centrifuge.removeSubscription(sub);
      };
    },
    close: () => centrifuge.disconnect(),
  };
}
