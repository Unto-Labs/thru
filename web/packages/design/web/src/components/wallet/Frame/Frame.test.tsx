// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Frame } from "./Frame";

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
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const bar = () => container.querySelector(".tds-frame__bar");
const backButton = () => container.querySelector('button[aria-label="Back"]');

it("keeps the back button's place, with no back button, while holdBack is set", () => {
  act(() => root.render(<Frame onBack={() => {}}>page</Frame>));
  expect(backButton()).not.toBeNull();
  expect(bar()?.classList.contains("tds-frame__bar--float")).toBe(false);

  act(() => root.render(<Frame holdBack>page</Frame>));
  expect(backButton()).toBeNull();
  expect(bar()?.classList.contains("tds-frame__bar--float")).toBe(false);
  const placeholder = container.querySelector<HTMLButtonElement>(".tds-frame__back");
  expect(placeholder?.disabled).toBe(true);
  expect(placeholder?.getAttribute("aria-hidden")).toBe("true");
  expect(placeholder?.style.visibility).toBe("hidden");

  act(() => root.render(<Frame>page</Frame>));
  expect(container.querySelector(".tds-frame__back")).toBeNull();
  expect(bar()?.classList.contains("tds-frame__bar--float")).toBe(true);
});

it("disables the X when there is no close handler", () => {
  const onClose = vi.fn();
  const closeButton = () =>
    container.querySelector<HTMLButtonElement>('button[aria-label="Close"]');
  act(() => root.render(<Frame onClose={onClose}>page</Frame>));
  expect(closeButton()?.disabled).toBe(false);
  act(() => closeButton()?.click());
  expect(onClose).toHaveBeenCalledOnce();

  act(() => root.render(<Frame>page</Frame>));
  expect(closeButton()?.disabled).toBe(true);
});

it("eases on when the content grew during a resize, and only then lets go of the height", async () => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  let natural = 200;
  const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const pinned = parseFloat(this.style.height);
    return { height: Number.isNaN(pinned) ? natural : pinned } as DOMRect;
  });
  act(() =>
    root.render(
      <Frame animateResize>
        <p>page</p>
      </Frame>,
    ),
  );
  const frame = container.querySelector<HTMLElement>(".tds-frame");
  if (!frame) throw new Error("Missing frame");
  const endOfTransition = () =>
    frame.dispatchEvent(Object.assign(new Event("transitionend"), { propertyName: "height" }));

  natural = 300;
  await act(async () => {
    container.querySelector("p")?.append("more");
  });
  expect(frame.style.height).toBe("300px");

  /* An image loads, or a panel opens: taller content with no DOM change. */
  natural = 500;
  endOfTransition();
  expect(frame.style.height).toBe("500px");

  endOfTransition();
  expect(frame.style.height).toBe("");
  rect.mockRestore();
});

function stubPhone(matches = true, reducedMotion = false) {
  const phone = Object.assign(new EventTarget(), { matches });
  vi.stubGlobal("matchMedia", (query: string) => {
    if (query === "(max-width: 640px)") return phone;
    if (query === "(prefers-reduced-motion: reduce)") return { matches: reducedMotion };
    throw new Error(`Unexpected media query: ${query}`);
  });
  vi.stubGlobal("innerWidth", 390);
  return phone;
}

function renderDragFrame(onClose?: () => void, children: React.ReactNode = "Wallet content") {
  act(() => root.render(<Frame onClose={onClose}>{children}</Frame>));
  const frame = container.querySelector<HTMLDivElement>(".tds-frame");
  if (!frame) throw new Error("Missing frame");
  frame.getBoundingClientRect = () => new DOMRect(0, 0, 390, 200);
  return frame;
}

function touch(
  target: Element,
  type: "touchstart" | "touchmove" | "touchend" | "touchcancel",
  y: number,
  time: number,
  { x = 120, secondFinger = false } = {},
) {
  const point: Touch = {
    identifier: 1,
    target,
    clientX: x,
    clientY: y,
    pageX: x,
    pageY: y,
    screenX: x,
    screenY: y,
    radiusX: 1,
    radiusY: 1,
    rotationAngle: 0,
    force: 1,
  };
  const active = type === "touchstart" || type === "touchmove";
  const touches = secondFinger ? [point, { ...point, identifier: 2 }] : [point];
  const event = new TouchEvent(type, {
    bubbles: true,
    cancelable: true,
    touches: active ? touches : [],
    changedTouches: [point],
  });
  Object.defineProperty(event, "timeStamp", { value: time });
  target.dispatchEvent(event);
  return event;
}

it("drags past 30% of the frame height and closes once", () => {
  stubPhone();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  expect(touch(frame, "touchmove", 71, 300).defaultPrevented).toBe(true);
  expect(frame.style.transform).toBe("translateY(61px)");
  touch(frame, "touchend", 71, 450);
  touch(frame, "touchend", 71, 451);

  expect(onClose).toHaveBeenCalledTimes(1);
});

it("keeps a dismissed frame where the finger let go while the overlay slides it out", () => {
  stubPhone();
  vi.useFakeTimers();
  const frame = renderDragFrame(() => frame.parentElement?.setAttribute("data-ending-style", ""));

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 71, 300);
  touch(frame, "touchend", 71, 450);
  vi.runAllTimers();

  expect(frame.style.transform).toBe("translateY(61px)");
});

it("settles back when the close handler keeps the frame open", () => {
  stubPhone();
  vi.useFakeTimers();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 71, 300);
  touch(frame, "touchend", 71, 450);
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(frame.style.transform).toBe("translateY(61px)");
  vi.advanceTimersByTime(250);
  expect(frame.style.transform).toBe("translateY(0px)");
  vi.runAllTimers();
  expect(frame.style.transform).toBe("");
});

it("settles a short, slow drag back to zero and clears its transform", () => {
  stubPhone();
  vi.useFakeTimers();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 35, 200);
  expect(frame.style.transform).toBe("translateY(25px)");
  touch(frame, "touchend", 35, 250);

  expect(onClose).not.toHaveBeenCalled();
  expect(frame.style.transform).toBe("translateY(0px)");
  vi.runAllTimers();
  expect(frame.style.transform).toBe("");
});

it("continues a drag that catches the frame on its way back", () => {
  stubPhone();
  vi.useFakeTimers();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 35, 200);
  touch(frame, "touchend", 35, 250);
  expect(frame.style.transform).toBe("translateY(0px)");

  /* Caught 10 px below rest, part way back. */
  frame.getBoundingClientRect = () => new DOMRect(0, 10, 390, 200);
  touch(frame, "touchstart", 100, 300);
  touch(frame, "touchmove", 152, 350);
  expect(frame.style.transform).toBe("translateY(62px)");
  touch(frame, "touchend", 152, 600);

  /* 10 + 52 px passes 30% of 200 px; 52 px alone would not. */
  expect(onClose).toHaveBeenCalledTimes(1);
});

it("uses recent motion to close on a flick past 12 px", () => {
  stubPhone();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 11, 290);
  touch(frame, "touchmove", 23, 310);
  touch(frame, "touchend", 23, 312);

  expect(onClose).toHaveBeenCalledTimes(1);
});

it("leaves a content button's touch gestures and tap alone", () => {
  stubPhone();
  const onPress = vi.fn();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose, <button onClick={onPress}>Continue</button>);
  const button = frame.querySelector(".tds-frame__content button");
  if (!button) throw new Error("Missing content button");

  touch(button, "touchstart", 70, 0);
  expect(touch(button, "touchmove", 150, 200).defaultPrevented).toBe(false);
  expect(frame.style.transform).toBe("");
  touch(button, "touchend", 150, 250);
  touch(button, "touchstart", 70, 300);
  touch(button, "touchend", 70, 350);
  button.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 }));

  expect(onClose).not.toHaveBeenCalled();
  expect(onPress).toHaveBeenCalledTimes(1);
});

it("leaves touch movement alone without an onClose callback", () => {
  stubPhone();
  const frame = renderDragFrame();

  touch(frame, "touchstart", 10, 0);
  expect(touch(frame, "touchmove", 90, 200).defaultPrevented).toBe(false);
  expect(frame.style.transform).toBe("");
});

it("leaves touches alone with dragToClose off and keeps the close button", () => {
  stubPhone();
  const onClose = vi.fn();
  act(() =>
    root.render(
      <Frame onClose={onClose} dragToClose={false}>
        Wallet content
      </Frame>,
    ),
  );
  const frame = container.querySelector(".tds-frame");
  if (!frame) throw new Error("Missing frame");

  touch(frame, "touchstart", 10, 0);
  expect(touch(frame, "touchmove", 90, 200).defaultPrevented).toBe(false);
  touch(frame, "touchend", 90, 250);
  expect(onClose).not.toHaveBeenCalled();

  act(() => container.querySelector<HTMLButtonElement>('button[aria-label="Close"]')?.click());
  expect(onClose).toHaveBeenCalledTimes(1);
});

it("leaves desktop touches alone and follows changes to the phone breakpoint", () => {
  const phone = stubPhone(false);
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  expect(touch(frame, "touchmove", 90, 200).defaultPrevented).toBe(false);
  touch(frame, "touchend", 90, 250);
  expect(frame.style.transform).toBe("");
  expect(onClose).not.toHaveBeenCalled();

  phone.matches = true;
  phone.dispatchEvent(new Event("change"));
  touch(frame, "touchstart", 10, 300);
  expect(touch(frame, "touchmove", 90, 500).defaultPrevented).toBe(true);
  touch(frame, "touchend", 90, 550);
  expect(onClose).toHaveBeenCalledTimes(1);
});

it("swallows the click after a claimed drag and accepts the next tap", () => {
  stubPhone();
  const onPress = vi.fn();
  const onCapture = vi.fn();
  const frame = renderDragFrame(vi.fn(), <button onClick={onPress}>Continue</button>);
  frame.addEventListener("click", onCapture, true);
  const button = frame.querySelector(".tds-frame__content button");
  if (!button) throw new Error("Missing content button");
  const click = () => button.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 }));

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 35, 200);
  touch(button, "touchend", 35, 250);
  expect(click()).toBe(false);
  expect(onCapture).not.toHaveBeenCalled();
  expect(onPress).not.toHaveBeenCalled();

  touch(button, "touchstart", 70, 300);
  touch(button, "touchend", 70, 350);
  expect(click()).toBe(true);
  expect(onCapture).toHaveBeenCalledTimes(1);
  expect(onPress).toHaveBeenCalledTimes(1);
});

it("preserves mouse and keyboard clicks immediately after a touch drag", () => {
  stubPhone();
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);
  const close = frame.querySelector("button");
  if (!close) throw new Error("Missing Close button");

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 35, 200);
  touch(frame, "touchend", 35, 250);
  expect(onClose).not.toHaveBeenCalled();

  close.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  close.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerType: "mouse" }));
  close.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 }));
  expect(onClose).toHaveBeenCalledTimes(2);
});

it("claims only a downward vertical move past 6 px and damps upward overdrag", () => {
  stubPhone();
  const frame = renderDragFrame(vi.fn());

  touch(frame, "touchstart", 30, 0);
  expect(touch(frame, "touchmove", 15, 100).defaultPrevented).toBe(false);
  expect(touch(frame, "touchmove", 36, 200).defaultPrevented).toBe(false);
  expect(touch(frame, "touchmove", 40, 300, { x: 140 }).defaultPrevented).toBe(false);
  expect(frame.style.transform).toBe("");
  expect(touch(frame, "touchmove", 37, 400).defaultPrevented).toBe(true);
  expect(touch(frame, "touchmove", 10, 500).defaultPrevented).toBe(true);
  expect(frame.style.transform).toBe("translateY(-6px)");
});

it.each([23, 367])("leaves a touch at x=%i to the screen edge gesture", (x) => {
  stubPhone();
  const frame = renderDragFrame(vi.fn());

  touch(frame, "touchstart", 10, 0, { x });
  expect(touch(frame, "touchmove", 90, 200, { x }).defaultPrevented).toBe(false);
  expect(frame.style.transform).toBe("");
});

it.each(["inert", "aria-hidden"])("leaves a frame under %s inactive", (attribute) => {
  stubPhone();
  container.setAttribute(attribute, "true");
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  expect(touch(frame, "touchmove", 90, 200).defaultPrevented).toBe(false);
  touch(frame, "touchend", 90, 250);
  expect(onClose).not.toHaveBeenCalled();
});

it("leaves touches alone with a focused text field or active text selection", () => {
  stubPhone();
  const frame = renderDragFrame(vi.fn(), <><input /><p>Wallet content</p></>);
  const input = frame.querySelector("input");
  const content = frame.querySelector("p");
  const selection = window.getSelection();
  if (!input || !content || !selection) throw new Error("Missing selection or content");

  input.focus();
  touch(frame, "touchstart", 10, 0);
  expect(touch(frame, "touchmove", 90, 200).defaultPrevented).toBe(false);
  touch(frame, "touchend", 90, 250);
  input.blur();

  const range = document.createRange();
  range.selectNodeContents(content);
  selection.addRange(range);
  try {
    touch(frame, "touchstart", 10, 300);
    expect(touch(frame, "touchmove", 90, 500).defaultPrevented).toBe(false);
    expect(frame.style.transform).toBe("");
  } finally {
    selection.removeAllRanges();
  }
});

it("lets scrolled content scroll first and allows a drag once it is at the top", () => {
  stubPhone();
  const frame = renderDragFrame(vi.fn(), <div style={{ overflowY: "auto" }}><p>Wallet content</p></div>);
  const content = frame.querySelector("p");
  const scroller = content?.parentElement;
  if (!content || !scroller) throw new Error("Missing scroll content");
  Object.defineProperties(scroller, { scrollHeight: { value: 200 }, clientHeight: { value: 100 } });

  scroller.scrollTop = 10;
  touch(content, "touchstart", 70, 0);
  expect(touch(content, "touchmove", 150, 200).defaultPrevented).toBe(false);
  touch(content, "touchend", 150, 250);

  scroller.scrollTop = 0;
  touch(content, "touchstart", 70, 300);
  expect(touch(content, "touchmove", 150, 500).defaultPrevented).toBe(true);
  expect(frame.style.transform).toBe("translateY(80px)");
});

it.each(["touchcancel", "second finger"])("returns to rest without animation or dismissal after %s", (reason) => {
  stubPhone(true, true);
  const onClose = vi.fn();
  const frame = renderDragFrame(onClose);

  touch(frame, "touchstart", 10, 0);
  touch(frame, "touchmove", 90, 200);
  expect(frame.style.transform).toBe("translateY(80px)");
  if (reason === "touchcancel") touch(frame, "touchcancel", 90, 220);
  else touch(container, "touchstart", 90, 220, { secondFinger: true });

  expect(frame.style.transform).toBe("");
  touch(frame, "touchend", 90, 250);
  expect(onClose).not.toHaveBeenCalled();
});
