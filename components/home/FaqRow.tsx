"use client";

import React from "react";
import { track } from "@/lib/track";

export interface FaqItem {
  num?: string;
  q: string;
  a: React.ReactNode;
}

/** Shared FAQ row (number, question, round +/x toggle) used by every FAQ list on the site. */
export function FaqRow({
  num,
  q,
  a,
  open,
  onToggle,
}: {
  num?: string;
  q: string;
  a: React.ReactNode;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <details open={open} className="cv-auto-sm group">
      <summary
        onClick={(event) => {
          event.preventDefault();
          const details = event.currentTarget.parentElement;
          if (details instanceof HTMLDetailsElement) details.open = !open;
          const wasClosed = !open;
          requestAnimationFrame(() => {
            window.setTimeout(() => {
              if (wasClosed) track("faq_open", { question: q.slice(0, 100) });
              onToggle();
            }, 0);
          });
        }}
        className="flex w-full cursor-pointer list-none items-start gap-4 py-5 text-left sm:gap-6 [&::-webkit-details-marker]:hidden"
      >
        <span className="mt-[3px] w-7 shrink-0 font-heading text-[16px] font-bold leading-[24px] text-gold-600 tabular-nums">
          {num?.replace(/\.$/, "")}
        </span>
        <h3 className={`heading-h3 m-0 flex-1 font-heading font-bold transition-colors ${open ? "text-primary" : "text-primary/90 group-hover:text-primary"}`}>
          {q}
        </h3>
        <span
          aria-hidden
          className={`mr-0.5 mt-[2px] flex size-7 shrink-0 items-center justify-center rounded-full ring-1 ring-inset transition-[transform,background-color,color] duration-200 ${
            open ? "rotate-45 bg-accent text-primary ring-accent" : "text-primary ring-primary/20 group-hover:ring-primary/40"
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 18 18" fill="none">
            <path d="M9 3V15M3 9H15" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </span>
      </summary>
      <div className="whitespace-pre-line pb-6 pl-11 pr-11 font-sans text-[16px] leading-[27px] text-body-text sm:pl-[52px]">
        {a}
      </div>
    </details>
  );
}
