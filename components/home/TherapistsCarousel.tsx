"use client";

import React, { useEffect, useRef, useState } from "react";

export function TherapistsCarousel({
  names,
  gridCols,
  children,
}: {
  names: string[];
  gridCols: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const card = el.querySelector<HTMLElement>("[data-card]");
        if (!card) return;
        const gap = parseFloat(getComputedStyle(el).columnGap) || 16;
        const next = Math.min(names.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + gap)));
        setActive((prev) => (prev === next ? prev : next));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, [names.length]);

  const goTo = (i: number) => {
    const el = railRef.current;
    const card = el?.querySelectorAll<HTMLElement>("[data-card]")[i];
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={railRef}
        className={`-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-auto lg:grid lg:snap-none lg:gap-7 lg:overflow-visible lg:px-0 ${gridCols}`}
        style={{ scrollbarWidth: "none" }}
      >
        {children}
      </div>

      {names.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-1 lg:hidden">
          {names.map((name, idx) => (
            <button
              key={name}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Show ${name}`}
              className="flex size-7 cursor-pointer items-center justify-center"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${idx === active ? "w-5 bg-primary" : "w-2 bg-[#CBD5E1]"}`} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
