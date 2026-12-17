"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { STATE_INDEX } from "@/data/stateIndex";

const SURVEY_URL = "https://survey.myesatherapist.com/v1";
// Ad click IDs and campaign tags on the landing URL are carried into the survey
// so a sale can be tied back to the ad. No personal data is passed.
const PASS_THROUGH = /^(gclid|gbraid|wbraid|gad_source|gad_campaignid|utm_[a-z]+)$/;

type Letter = "esa" | "psd" | "both";

let chosenState = "";
const listeners = new Set<() => void>();
function setChosenState(next: string) {
  chosenState = next;
  listeners.forEach((fn) => fn());
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function useChosenState() {
  return useSyncExternalStore(subscribe, () => chosenState, () => "");
}

const noSubscribe = () => () => {};
function readTracking() {
  const out = new URLSearchParams();
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (PASS_THROUGH.test(key) && value) out.set(key, value.slice(0, 200));
  });
  return out.toString();
}

function useSurveyHref(letter?: Letter) {
  const state = useChosenState();
  const tracking = useSyncExternalStore(noSubscribe, readTracking, () => "");
  const params = new URLSearchParams(tracking);
  if (state) params.set("state", state);
  if (letter) params.set("letter", letter);
  const query = params.toString();
  return query ? `${SURVEY_URL}?${query}` : SURVEY_URL;
}

export function SurveyCta({
  children,
  letter,
  tone = "gold",
  className = "",
  showArrow = false,
}: {
  children: React.ReactNode;
  letter?: Letter;
  tone?: "gold" | "teal" | "outline";
  className?: string;
  showArrow?: boolean;
}) {
  const href = useSurveyHref(letter);
  return (
    <a
      href={href}
      data-event="cta_click"
      className={`cta3d cta3d--${tone} inline-flex h-[54px] items-center justify-center gap-2.5 px-6 text-[16px] leading-tight select-none ${className}`}
    >
      <span className="whitespace-nowrap text-inherit">{children}</span>
      {showArrow && <ArrowRight aria-hidden strokeWidth={2.5} className="cta-arrow size-[18px] shrink-0" />}
    </a>
  );
}

export function SurveyTextLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const href = useSurveyHref();
  return (
    <a href={href} data-event="cta_click" className={className}>
      {children}
    </a>
  );
}

export function SurveyChoice({ children, letter }: { children: React.ReactNode; letter?: Letter }) {
  const href = useSurveyHref(letter);
  return (
    <a
      href={href}
      data-event="cta_click"
      className="group flex min-h-[60px] items-center justify-between gap-4 rounded-[16px] bg-white px-5 py-4 font-sans text-[17px] font-bold text-[#1A3D4F] shadow-[0_10px_24px_-18px_rgba(0,0,0,0.6)] ring-1 ring-white/40 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span>{children}</span>
      <ArrowRight aria-hidden strokeWidth={2.5} className="size-5 shrink-0 text-[#1D6E72] transition-transform group-hover:translate-x-1" />
    </a>
  );
}

export function StateStart({ buttonLabel = "See if I qualify", stack = false }: { buttonLabel?: string; stack?: boolean }) {
  const state = useChosenState();
  return (
    <div className={`flex w-full flex-col gap-3 ${stack ? "" : "max-w-[520px] sm:flex-row sm:items-center"}`}>
      <label className="relative block flex-1">
        <span className="sr-only">Your state</span>
        <select
          value={state}
          onChange={(event) => setChosenState(event.target.value)}
          className="h-[54px] w-full appearance-none rounded-[14px] border border-line-200 bg-white pl-4 pr-10 font-sans text-[16px] font-semibold text-[#1A3D4F] shadow-[0_2px_6px_rgba(26,61,79,0.06)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D6E72]"
        >
          <option value="">Select your state</option>
          {STATE_INDEX.map((entry) => (
            <option key={entry.slug} value={entry.name}>
              {entry.name}
            </option>
          ))}
        </select>
        <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-[#1D6E72]">
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>
      <SurveyCta className={stack ? "w-full !h-[58px] !text-[17px]" : "w-full sm:w-auto"}>{buttonLabel}</SurveyCta>
    </div>
  );
}
