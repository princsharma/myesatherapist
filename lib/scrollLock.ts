/**
 * Stops the page behind a menu or dialog from scrolling, without touching styles.
 *
 * Setting overflow:hidden on <html> or <body> makes Chrome recalculate styles for
 * the whole document (about 300 ms on a throttled phone profile), and that landed
 * on every menu and dialog tap (INP). Blocking the scroll gestures costs nothing.
 * Scrollable areas inside the open panel keep working.
 */

const SCROLL_KEYS: Record<string, number> = {
  ArrowUp: -1,
  PageUp: -1,
  Home: -1,
  ArrowDown: 1,
  PageDown: 1,
  End: 1,
  " ": 1,
};

let locks = 0;
let startX = 0;
let startY = 0;

/** True when something between the target and <body> can still scroll that way. */
function innerCanScroll(target: EventTarget | null, direction: number) {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.scrollHeight > el.clientHeight) {
      const { overflowY } = getComputedStyle(el);
      if (overflowY === "auto" || overflowY === "scroll") {
        const canMove = direction < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1;
        if (canMove) return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

function onTouchStart(event: TouchEvent) {
  startX = event.touches[0].clientX;
  startY = event.touches[0].clientY;
}

function onTouchMove(event: TouchEvent) {
  // Leave pinch zoom and sideways swipes alone.
  if (event.touches.length > 1 || !event.cancelable) return;
  const dx = event.touches[0].clientX - startX;
  const dy = event.touches[0].clientY - startY;
  if (Math.abs(dx) > Math.abs(dy)) return;
  if (!innerCanScroll(event.target, dy > 0 ? -1 : 1)) event.preventDefault();
}

function onWheel(event: WheelEvent) {
  if (event.ctrlKey || !event.deltaY) return;
  if (!innerCanScroll(event.target, event.deltaY)) event.preventDefault();
}

function onKeyDown(event: KeyboardEvent) {
  const direction = SCROLL_KEYS[event.key];
  if (!direction || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target as HTMLElement;
  if (target.isContentEditable || target.closest?.("input, textarea, select")) return;
  // Space activates a focused control.
  if (event.key === " " && target.closest?.("button, a, summary, [role='button']")) return;
  if (!innerCanScroll(target, event.key === " " && event.shiftKey ? -1 : direction)) event.preventDefault();
}

/** Locks page scroll and returns the unlock function. Safe to nest. */
export function lockScroll() {
  locks += 1;
  if (locks === 1) {
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("keydown", onKeyDown);
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks > 0) return;
    document.removeEventListener("touchstart", onTouchStart);
    document.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("wheel", onWheel);
    document.removeEventListener("keydown", onKeyDown);
  };
}
