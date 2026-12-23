"use client";

import { useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { ChristmasDecor } from "@/components/layout/ChristmasDecor";
import { CLOSED_KEY, PROMO } from "@/components/layout/promoConfig";

/** Sale strip above the header on every page. Hidden by CSS in globals.css (.promo-banner). */
export function PromoBanner() {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: select the code so it can be copied by hand.
      if (codeRef.current) window.getSelection()?.selectAllChildren(codeRef.current);
    }
  };

  const close = () => {
    document.documentElement.setAttribute("data-promo-closed", "");
    try {
      localStorage.setItem(CLOSED_KEY, "1");
    } catch {}
  };

  const Icon = copied ? Check : Copy;
  return (
    <aside aria-label="Christmas offer" className="promo-banner color-gradient relative w-full border-b-2 border-accent px-10 pb-2.5 pt-2 text-white sm:px-14">
      <ChristmasDecor />
      <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:gap-x-4">
        <span className="font-heading text-[20px] font-bold leading-7 lining-nums">
          {PROMO.text} <span className="text-accent">{PROMO.offer}</span>
        </span>
        <span className="flex items-center gap-2 sm:gap-4">
          <code ref={codeRef} className="rounded-[8px] border border-dashed border-accent bg-[#1A3D4F]/70 px-3 py-1 font-sans text-base font-extrabold leading-6 tracking-[0.06em]">
            {PROMO.code}
          </code>
          <button
            type="button"
            onClick={copy}
            className="cta3d cta3d--gold inline-flex h-9 min-w-[134px] cursor-pointer items-center justify-center gap-2 px-4 text-base"
          >
            <Icon aria-hidden className="size-4" />
            <span aria-live="polite" className="text-inherit">{copied ? "Copied!" : "Copy code"}</span>
          </button>
        </span>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close offer"
        className="absolute right-0.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white hover:bg-white/15 sm:right-4"
      >
        <X aria-hidden className="size-5" />
      </button>
    </aside>
  );
}
