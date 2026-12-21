# @thru/perps-realtime

The data model of the Thru perps read API and its realtime channels:

- the zod schemas of what the HTTP routes answer (markets, books, seats,
  orders, history, candles, owner snapshots) and of every realtime message;
- `valuation`, `crossAccountView` and the conversions to the perps SDK's
  margin inputs (`sdkMarket`, `sdkSeat`), so a client values a seat with the
  same maths as the server;
- `applyBookChanges` / `diffBook` and a reference `applyAccountChanges`.

`fixtures/messages/` has an example of every message.

## How live data works

The indexer commits every change together with the messages that describe
it, in batches numbered in commit order. Each batch's messages are
published, in batch order, to channels on a realtime gateway (Centrifugo).
A client loads a first copy of what it shows from the HTTP routes, then
applies the messages that come after that copy.

## Channels

A channel is `perps_<type>:<key>`, one gateway namespace per channel type
(`channelName`, `CHANNEL_PREFIX`). The product prefix keeps perps apart from
spot and token (`spot_*`, `token_*`) on the same gateway: one gateway serves
a network, and each namespace set is fed by exactly one relaying indexer.

| Channel | Key | First copy | Carries |
|---|---|---|---|
| `perps_market:<market>` | market address | `GET /v1/markets/{market}` | the market's settings and status: margin, fees, funding (index, samples, rates), risk (loss offsets, bad debt, insurance), flags, open interest |
| `perps_price:<market>` | market address | `GET /v1/markets/{market}/snapshot` (`oracle`, `markAtoms`) | the price source observation and the mark |
| `perps_book:<market>` | market address | `GET /v1/markets/{market}/book?depth=200` | the price levels that changed |
| `perps_trades:<market>` | market address | `GET /v1/markets/{market}/trades` | each fill |
| `perps_candles:<market>` | market address | `GET /v1/markets/{market}/candles?series=trade&resolution=1m&from={from}&to={to}` | the updated one-minute trade candles |
| `perps_account:<owner>` | owner address | four routes, see below | the owner's seats, orders, history events, funding settlements, wallet tokens and margin accounts that changed |
| `perps_status:network` | `network` | `GET /v1/network` | source heights and chain time: on a change of epoch or chain, else a heartbeat every 5 s (`observedAtMs` is the worker's last source contact; count first copies current up to it, delayed after 15 s of silence) |

Every first-copy route answers `{ data, meta }`: `meta.asOfSeq` is the batch
the copy reflects and `meta.epoch` the dataset it belongs to. The candles
route takes the window to show (`from`, `to`, unix seconds); a candle message
replaces the candle at its `bucketStart`.

The account channel's first copy comes from four routes, each with its own
`meta.asOfSeq`. Apply each change on top of its kind's route
(`accountFirstCopy`):

| Change kinds | First copy |
|---|---|
| `seat`, `seat_removed`, `token`, `margin` | `GET /v1/owners/{owner}` (`items[].seat`, `collateralAccounts`, `marginAccounts`) |
| `order`, `order_removed` | `GET /v1/owners/{owner}/orders`, or the owner route's `selectedOrders` when `ordersTruncated` is false |
| `event` | `GET /v1/owners/{owner}/history` |
| `funding`, `funding_removed` | `GET /v1/owners/{owner}/funding` |

All four copies must carry the same `meta.epoch`; otherwise load them again.

The owner route lists margin accounts valued; `marginAccountOf` gives the
account as a `margin` change carries it.

## Messages

Every message carries `epoch` (the dataset) and `batch` (the batch it was
committed in). One batch number runs across all channels.

| Channel | Message |
|---|---|
| market | `{ epoch, batch, market: Market }` |
| price | `{ epoch, batch, oracle: Oracle \| null, markAtoms: string \| null }` |
| book | `{ epoch, batch, previous, changes: [side, priceTicks, lots, orderCount][] }` |
| trades | `{ epoch, batch, trades: HistoryEvent[] }` (order_filled, source order) |
| candles | `{ epoch, batch, candles: Candle[] }` |
| account | `{ epoch, batch, changes: AccountChange[] }` |
| status | `{ epoch, batch, network: Network }` |

Account changes, applied in order; an upsert carries the whole new value:

| `kind` | Payload | Key |
|---|---|---|
| `seat` | `seat: Seat`: balance, position, funding snapshot and settled total, open order totals, builder approval | market, seatIndex |
| `seat_removed` | `market, seatIndex`: the owner no longer holds the seat | market, seatIndex |
| `order` | `order: Order`: placed, partly filled or modified | market, orderId |
| `order_removed` | `market, orderId`: filled, cancelled, expired or removed | market, orderId |
| `event` | `event: HistoryEvent`: fills, liquidations, deposits, withdrawals, fees, margin moves; sent again with the same `eventId` when its participants grow | eventId |
| `funding` | `payment: FundingPayment`: a funding settlement observed on a seat | market, seatIndex, slot |
| `funding_removed` | `market, seatIndex, slot`: a settlement withdrawn (it spanned a close and reopen of the seat by the same owner) | market, seatIndex, slot |
| `token` | `token: Token`: a wallet token account's balance, status or freeze changed | address |
| `margin` | `account: MarginAccount`: a margin account's links changed | address |

## Rules for a subscriber

1. **Subscribe, then load the first copy.** Hold the messages that arrive
   meanwhile.
2. **Epoch:** a message whose `epoch` differs from the first copy's
   `meta.epoch` means the dataset was reset: drop everything and load fresh
   first copies.
3. **Batch:** ignore a message whose `batch` is at or before the first copy's
   `meta.asOfSeq` (for an account change, its kind's route) or the last batch
   applied on that channel. A channel gets at most one message per batch, so
   a message delivered twice is ignored.
4. **Book:** apply a message only when its `previous` equals the book's
   revision: the first copy's `book.revision` (the batch of the book's last
   change), then the `batch` of the last message applied. Otherwise reload the
   book's first copy. Sizes are absolute; `lots` `"0"` removes a level. The
   book is a window of `BOOK_DEPTH` (200) levels per side: a level entering the
   window arrives as a change, one leaving it as size 0.
5. **Gaps:** batch numbers are global and skip on a channel (it only gets the
   batches that changed it). After a disconnect longer than the gateway's
   history, load fresh first copies.
6. **Values that depend on the price** are computed by the client, never
   sent: a seat's valuation with `valuation(sdkMarket(market), sdkSeat(seat),
   oracle, ...)` from the market, price and account channels, margin accounts
   with `crossAccountView`, totals per mint by summing the seats. `markAtoms`
   expires as `valuation` decides (the observation's `lastUpdateNs` plus the
   market's `maxMarkAgeNs`, else the feed's `maxStalenessNs`).
7. **Freshness:** observation times (`observedAtMs`) do not trigger
   messages; the status channel's message at every account cut shows the
   indexer is current.

Prices and sizes in book changes are ticks and lots, exact integers as
strings; the first copy adds atoms (`priceTicks * tickSize`,
`lots * lotSize`).

## Browser client (`@thru/perps-realtime/client`)

A client that follows the rules above, so a front end does not have to:

```ts
import { RealtimeClient, Portfolio, centrifugeTransport } from "@thru/perps-realtime/client";

const api = "https://<indexer API origin>";
const rt = new RealtimeClient(
  async (path, signal) => {
    const r = await fetch(api + path, { signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  },
  centrifugeTransport("wss://<gateway>/connection/websocket"),
);
const book = rt.book(market); // also market, price, trades, candles, account, status
book.subscribe(() => render(book.view.state)); // view: { state, epoch, batch, live, error }
const me = new Portfolio(rt, owner); // the account plus market and price of every market it holds
me.subscribe(() => render(me.seats(BigInt(Date.now()) * 1_000_000n))); // seats with valuation()
// later: book.release(); me.release(); rt.close();
```

Each channel's feed subscribes, then loads its first copy (after the
subscription confirms, or after 2 s without the gateway, loading again
once it confirms), holds the publications that arrive meanwhile, drops
those at or before the copy's batch and applies the rest in order. It
loads the first copy again on a book gap, after a resubscribe that did
not recover every publication, and when a newer epoch appears (every
other feed is then reloaded too). Feeds are shared per channel: release
each one taken.
