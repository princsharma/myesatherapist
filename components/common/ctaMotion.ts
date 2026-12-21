export function playCtaClick(event: { currentTarget: EventTarget & Element; detail: number; clientX: number; clientY: number }) {
  const target = event.currentTarget;
  if (target instanceof HTMLButtonElement && target.disabled) return;

  const clientX = event.clientX;
  const clientY = event.clientY;
  const detail = event.detail;
  // Measuring and animating here used to run inside the click, on both
  // phones and desktops. Let the click paint first: rAF + timeout runs after
  // the next frame is presented, so the ripple never lands in the INP frame.
  const afterPaint = (fn: () => void) => requestAnimationFrame(() => window.setTimeout(fn, 0));
  afterPaint(() => {
    if (!target.isConnected) return;
    const rect = target.getBoundingClientRect();
    const fromPointer = detail !== 0;
    const x = fromPointer ? clientX - rect.left : rect.width / 2;
    const y = fromPointer ? clientY - rect.top : rect.height / 2;

    const ripple = document.createElement("span");
    ripple.className = "cta-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    target.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 650);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    target.animate(
      [
        { scale: 1, offset: 0 },
        { scale: 0.92, offset: 0.22 },
        { scale: 1.04, offset: 0.58 },
        { scale: 1, offset: 1 },
      ],
      { duration: 460, easing: "linear" },
    );
    target.querySelector(".cta-icon")?.animate(
      [
        { transform: "scale(1)", offset: 0 },
        { transform: "scale(0.88)", offset: 0.22 },
        { transform: "scale(1)", offset: 1 },
      ],
      { duration: 460, easing: "linear" },
    );
  });
}
