"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { openEsaEligibilityChecker } from "@/components/common/evaluationCta";

export function ExpandableImportantNote({ noteBody, longNote }: { noteBody: string; longNote: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-w-0 font-sans text-[14px] leading-[22px] text-body-text">
      <span className={open || !longNote ? "block" : "line-clamp-2"}>
        <span className="font-bold text-primary">Important: </span>
        {noteBody}
      </span>
      {longNote && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-1 cursor-pointer font-bold text-primary underline decoration-accent decoration-2 underline-offset-4"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

export function EligibilityCheckerButton() {
  return (
    <button
      type="button"
      onClick={() => openEsaEligibilityChecker()}
      className="cta3d cta3d--gold inline-flex h-[54px] shrink-0 items-center justify-center gap-2 self-center px-6 font-sans text-[16px] lg:self-auto"
    >
      Check My Eligibility, Free
      <ArrowRight aria-hidden strokeWidth={2.5} className="cta-arrow size-[18px]" />
    </button>
  );
}
