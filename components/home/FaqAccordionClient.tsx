"use client";

import React, { useState } from "react";
import { FaqRow, type FaqItem } from "@/components/home/FaqRow";

export function FaqAccordionClient({
  items,
  variant = "light",
}: {
  items: (FaqItem & { num: string })[];
  variant?: "classic" | "light";
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (variant === "light") {
    return (
      <div className="divide-y divide-primary/10 border-y border-primary/10">
        {items.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <FaqRow
              key={idx}
              num={faq.num}
              q={faq.q}
              a={faq.a}
              open={isOpen}
              onToggle={() => setOpenIdx(isOpen ? null : idx)}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="w-full max-w-[566px] lg:max-w-none lg:flex-1 space-y-3.5 sm:space-y-5 xl:space-y-[25px] flex flex-col justify-center">
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <details
            key={idx}
            open={isOpen}
            className="w-full rounded-[20px] overflow-hidden shadow-sm transition-shadow duration-200"
          >
            <summary
              onClick={(event) => {
                event.preventDefault();
                const details = event.currentTarget.parentElement;
                if (details instanceof HTMLDetailsElement) details.open = !isOpen;
                const next = isOpen ? null : idx;
                requestAnimationFrame(() => {
                  window.setTimeout(() => setOpenIdx(next), 0);
                });
              }}
              className="w-full min-h-[58px] sm:min-h-[68px] xl:min-h-[74px] flex items-stretch text-left rounded-[20px] overflow-hidden transition-colors duration-200 relative color-gradient cursor-pointer list-none [&::-webkit-details-marker]:hidden"
            >
              <div className="w-[56px] sm:w-[68px] xl:w-[78px] shrink-0 bg-accent flex items-center justify-center heading-h3 text-primary leading-none rounded-l-[20px] self-stretch">
                {faq.num}
              </div>

              <div className="flex-1 py-2.5 sm:py-3 px-3.5 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
                <h3 className="heading-h3 text-white m-0">{faq.q}</h3>

                <span
                  className={`w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M9 3V15M3 9H15"
                      stroke="var(--color-background)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </summary>

            <div className="bg-background px-5 sm:px-7 py-4 sm:py-5 font-sans font-medium text-[16px] leading-[26px] border border-primary/10 border-t-0 rounded-b-[20px] whitespace-pre-line">
              {faq.a}
            </div>
          </details>
        );
      })}
    </div>
  );
}
