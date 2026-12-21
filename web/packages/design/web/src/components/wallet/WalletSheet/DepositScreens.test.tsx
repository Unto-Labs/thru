// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { WalletSheet } from "./WalletSheet";

let container: HTMLDivElement;
let root: Root;
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

const renderChooser = () =>
  act(async () =>
    root.render(
      <WalletSheet.Deposit
        methods={["crypto", "bank", "card", "faucet"]}
        destination={{ name: "Main", address: "taAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD" }}
      />,
    ),
  );
const rowTitles = () =>
  Array.from(container.querySelectorAll(".tds-dep__method-title")).map((title) => title.textContent);
const rowNamed = (title: string) =>
  Array.from(container.querySelectorAll<HTMLButtonElement>(".tds-dep__method")).find(
    (row) => row.querySelector(".tds-dep__method-title")?.textContent === title,
  );

it("offers deposit methods only, with no tag", async () => {
  await renderChooser();
  expect(rowTitles()).toEqual(["From your bank", "Apple Pay or Google Pay", "Deposit crypto", "Test faucet"]);
  expect(rowNamed("From your bank")?.querySelector(".tds-dep__method-sub")?.textContent).toBe("1-3 business days");
  expect(container.querySelector(".tds-tag")).toBeNull();
});

it("shows three decorative logos led by Thru in the crypto row", async () => {
  await renderChooser();
  const row = rowNamed("Deposit crypto");
  const marks = row?.querySelectorAll(".tds-dep__method-art .tds-dep__fan");
  expect(marks).toHaveLength(3);
  expect(marks?.[0]?.querySelector('svg.tds-thru-disc[aria-hidden="true"]')).toBeTruthy();
  expect(row?.textContent).toBe("Deposit cryptoAny chain, any token · from a wallet or exchange");
  expect(row?.querySelector("title")).toBeNull();
  expect(Array.from(row?.querySelectorAll("img") ?? [], (img) => img.getAttribute("alt"))).toEqual(["", ""]);
});

it("draws Move funds with a US bank transfer row, and Send when the host offers it", async () => {
  const onBank = vi.fn();
  await act(async () => root.render(<WalletSheet.Withdraw onBank={onBank} />));
  expect(container.querySelector(".tds-screen__header")?.textContent).toBe("Move funds");
  expect(rowTitles()).toEqual(["Bank transfer"]);
  const row = rowNamed("Bank transfer");
  expect(row?.querySelector(".tds-dep__method-sub")?.textContent).toBe("To a US bank");
  expect(container.querySelector(".tds-tag")).toBeNull();
  await act(async () => row?.click());
  expect(onBank).toHaveBeenCalledTimes(1);
  const onSend = vi.fn();
  await act(async () => root.render(<WalletSheet.Withdraw onBank={onBank} onSend={onSend} />));
  expect(rowTitles()).toEqual(["Send", "Bank transfer"]);
  await act(async () => rowNamed("Send")?.click());
  expect(onSend).toHaveBeenCalledTimes(1);
});

it("draws a pending footer only when it has a note or a Close", async () => {
  await act(async () => root.render(<WalletSheet.DepositPending method="bank" title="Checking your details" note={null} />));
  expect(container.querySelector(".tds-dep__pending-foot")).toBeNull();
  expect(container.querySelector("button")).toBeNull();

  const onClose = vi.fn();
  await act(async () => root.render(<WalletSheet.DepositPending method="crypto" onClose={onClose} />));
  expect(container.querySelector(".tds-dep__pending-foot")?.textContent).toBe("Safe to close. We’ll notify you when it lands.Close");
});
