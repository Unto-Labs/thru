import { useLayoutEffect, useRef, type RefObject } from "react";
import {
  sheetDragPosition,
  shouldClaimSheetGesture,
  singleSheetReleaseTarget,
} from "../../../../../mobile/src/sheetGesture";

const EDITABLE = "[contenteditable]:not([contenteditable='false'])";
const INTERACTIVE = `button, a, input, select, textarea, ${EDITABLE}, [role='button'], [role='slider'], [role='checkbox'], [role='radio'], [role='switch'], video, audio, iframe`;
const TEXT_INPUT_TYPES = new Set(["email", "number", "password", "search", "tel", "text", "url"]);
const SETTLE_CLASS = "tds-frame--settling";
const SETTLE_MS = 200;
const VELOCITY_WINDOW_MS = 100;
const CLICK_WINDOW_MS = 400;
const CLOSE_CHECK_MS = 250;

type Sample = { y: number; time: number };
/* `base`: where the sheet was when this drag took it, above 0 when caught on its way back. */
type Drag = { start: Touch; base: number; claimed: boolean; samples: Sample[] };

function canStartIn(frame: HTMLElement, target: Element) {
  if (target === frame || target.closest(".tds-frame__bar")) return true;
  if (target.closest(INTERACTIVE)) return false;
  for (let node: Element | null = target; node && node !== frame; node = node.parentElement) {
    if (node.scrollTop <= 0) continue;
    const { overflowY } = window.getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") return false;
  }
  return true;
}

export function useFrameDrag(frameRef: RefObject<HTMLDivElement | null>, onClose?: () => void) {
  const closeRef = useRef(onClose);
  useLayoutEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof window.matchMedia !== "function") return;
    const phone = window.matchMedia("(max-width: 640px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let drag: Drag | null = null;
    let settleTimer: number | undefined;
    let ignoreClickUntil = -Infinity;
    let restTop = 0;

    const isEnabled = () => {
      if (!closeRef.current || frame.closest('[inert], [aria-hidden="true"], [data-ending-style]')) return false;
      const focused = frame.ownerDocument.activeElement;
      if (!focused || !frame.contains(focused)) return true;
      if (focused instanceof HTMLInputElement) return !TEXT_INPUT_TYPES.has(focused.type);
      return !focused.matches("textarea") && !focused.closest(EDITABLE);
    };

    const clearMotion = () => {
      window.clearTimeout(settleTimer);
      settleTimer = undefined;
      frame.classList.remove(SETTLE_CLASS);
      frame.style.transform = "";
    };

    const settle = () => {
      if (reducedMotion.matches) {
        clearMotion();
        return;
      }
      frame.classList.add(SETTLE_CLASS);
      frame.style.transform = "translateY(0px)";
      settleTimer = window.setTimeout(clearMotion, SETTLE_MS);
    };

    const finish = (target: ReturnType<typeof singleSheetReleaseTarget>) => {
      const claimed = drag?.claimed;
      drag = null;
      if (!claimed) return;
      ignoreClickUntil = performance.now() + CLICK_WINDOW_MS;
      if (target === "open") {
        settle();
        return;
      }
      closeRef.current?.();
      /* The overlay slides the sheet out from where the finger let go; a close that kept it open settles it back. */
      settleTimer = window.setTimeout(() => {
        settleTimer = undefined;
        if (frame.isConnected && !frame.closest("[data-ending-style]")) settle();
      }, CLOSE_CHECK_MS);
    };

    const cancel = () => finish("open");

    const onStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        cancel();
        return;
      }
      ignoreClickUntil = -Infinity;
      const { target } = event;
      if (!(target instanceof Element) || !frame.contains(target) || !isEnabled()) return;
      const start = event.touches[0];
      if (start.clientX < 24 || start.clientX > window.innerWidth - 24) return;
      if (frame.ownerDocument.getSelection()?.isCollapsed === false || !canStartIn(frame, target)) return;
      drag = { start, base: 0, claimed: false, samples: [{ y: start.clientY, time: event.timeStamp }] };
    };

    const onMove = (event: TouchEvent) => {
      if (!drag) return;
      const touch = event.touches[0];
      if (event.touches.length !== 1 || touch.identifier !== drag.start.identifier || !isEnabled()) {
        cancel();
        return;
      }
      const { clientY: y } = touch;
      const time = event.timeStamp;
      const dy = y - drag.start.clientY;
      const dx = touch.clientX - drag.start.clientX;
      while (drag.samples.length && time - drag.samples[0].time > VELOCITY_WINDOW_MS) {
        drag.samples.shift();
      }
      drag.samples.push({ y, time });

      if (!drag.claimed) {
        if (!event.cancelable || !shouldClaimSheetGesture({ dx, dy, numberActiveTouches: 1 })) return;
        const { top } = frame.getBoundingClientRect();
        if (settleTimer === undefined) restTop = top;
        else clearMotion();
        drag.base = top - restTop;
        drag.claimed = true;
      }
      event.preventDefault();
      frame.style.transform = `translateY(${sheetDragPosition(drag.base, dy)}px)`;
    };

    const onEnd = (event: TouchEvent) => {
      if (!drag?.claimed || event.touches.length !== 0 || !isEnabled()) {
        cancel();
        return;
      }
      const { start, base, samples } = drag;
      const touch = Array.from(event.changedTouches).find(({ identifier }) => identifier === start.identifier);
      if (!touch) {
        cancel();
        return;
      }
      const dy = base + touch.clientY - start.clientY;
      const time = event.timeStamp;
      const sample = samples.find((point) => time - point.time <= VELOCITY_WINDOW_MS && point.time < time);
      const velocity = sample ? (touch.clientY - sample.y) / (time - sample.time) : 0;
      const height = frame.getBoundingClientRect().height;
      finish(singleSheetReleaseTarget({ dy, velocity, height }));
    };

    const onClick = (event: MouseEvent) => {
      if (performance.now() >= ignoreClickUntil || event.detail === 0) return;
      if ("pointerType" in event && event.pointerType && event.pointerType !== "touch") return;
      ignoreClickUntil = -Infinity;
      event.preventDefault();
      event.stopImmediatePropagation();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") ignoreClickUntil = -Infinity;
    };

    const detachTouchListeners = () => {
      frame.ownerDocument.removeEventListener("touchstart", onStart, true);
      frame.removeEventListener("touchmove", onMove, true);
      frame.removeEventListener("touchend", onEnd, true);
      frame.removeEventListener("touchcancel", cancel, true);
      frame.removeEventListener("pointerdown", onPointerDown, true);
      if (drag?.claimed || settleTimer !== undefined) clearMotion();
      drag = null;
      ignoreClickUntil = -Infinity;
    };

    const syncTouchListeners = () => {
      if (!phone.matches) {
        detachTouchListeners();
        return;
      }
      /* A second finger can land outside the frame. */
      frame.ownerDocument.addEventListener("touchstart", onStart, { capture: true, passive: true });
      frame.addEventListener("touchmove", onMove, { capture: true, passive: false });
      frame.addEventListener("touchend", onEnd, { capture: true, passive: true });
      frame.addEventListener("touchcancel", cancel, { capture: true, passive: true });
      frame.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });
    };

    frame.addEventListener("click", onClick, true);
    phone.addEventListener?.("change", syncTouchListeners);
    syncTouchListeners();
    return () => {
      phone.removeEventListener?.("change", syncTouchListeners);
      frame.removeEventListener("click", onClick, true);
      detachTouchListeners();
    };
  }, [frameRef]);
}
