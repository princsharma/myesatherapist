"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SurveyCta } from "@/components/ad-landing/SurveyCta";

// The situations come from what real sign-ups told us about their housing.
const SITUATIONS = [
  {
    tab: "My landlord asked for a letter",
    title: "You can hand it in this week",
    text: "This is the most common reason people start. The questions take about 4 minutes. After your visit, approved letters are usually emailed within 24 to 72 hours.",
    cta: "Start my evaluation",
  },
  {
    tab: "I am applying for a new place",
    title: "Have it ready before you sign",
    text: "It is generally best to submit your ESA letter before moving in. Providing documentation early helps avoid delays or misunderstandings.",
    cta: "Start my evaluation",
  },
  {
    tab: "I already live there with my pet",
    title: "It is not too late to ask",
    text: "Housing providers must still consider reasonable accommodation requests even after tenancy has begun. You do not need to have asked at move-in.",
    cta: "See if I qualify",
  },
  {
    tab: "My landlord turned me down",
    title: "Start with proper documentation",
    text: "A landlord may deny a request only when the legal requirements for denial are met. A letter from a licensed clinician who evaluated you is the supporting information a housing provider can ask for.",
    cta: "See if I qualify",
  },
  {
    tab: "Campus, condo or HOA housing",
    title: "The same request applies",
    text: "Students may request an assistance animal as a reasonable accommodation in college or university housing when fair housing laws cover it. You can make the same request to a condo association or HOA.",
    cta: "See if I qualify",
  },
];

export function SituationPicker() {
  const [active, setActive] = useState(0);
  const current = SITUATIONS[active];
  return (
    <div className="grid gap-5 lg:grid-cols-[380px_1fr] lg:gap-8">
      <div role="tablist" aria-label="Your housing situation" className="flex flex-col gap-2.5">
        {SITUATIONS.map((item, index) => {
          const on = index === active;
          return (
            <button
              key={item.tab}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(index)}
              className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-[16px] px-4 py-3 text-left font-sans text-[16px] font-bold leading-6 transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1D6E72] ${
                on ? "bg-[#16384A] text-white" : "bg-white text-[#16384A] ring-1 ring-line-200 hover:bg-[#F1ECE2]"
              }`}
            >
              <span
                aria-hidden
                className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-accent" : "border-[#B9C2C6]"}`}
              >
                {on && <span className="size-2.5 rounded-full bg-accent" />}
              </span>
              {item.tab}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="grid overflow-hidden rounded-[24px] bg-white ring-1 ring-line-200 md:grid-cols-[1fr_0.8fr]">
        <div className="flex flex-col justify-center p-6 sm:p-9">
          <div className="font-heading text-[26px] font-bold leading-[1.2] text-[#16384A] sm:text-[30px]">{current.title}</div>
          <div className="mt-3 font-sans text-[17px] leading-7 text-[#4D5D64]">{current.text}</div>
          <div className="mt-6 flex flex-col items-start gap-3">
            <SurveyCta className="w-full sm:w-auto">{current.cta}</SurveyCta>
            <div className="font-sans text-[13px] font-semibold text-[#5F6B6F]">Free to start. No charge unless approved.</div>
          </div>
        </div>
        <div className="relative order-first aspect-[3/2] md:order-none md:aspect-auto md:min-h-[340px]">
          <Image
            src="/get/esa-new-apartment-keys-with-dog.webp"
            alt="A woman at her apartment door holding keys, her dog sitting beside her"
            fill
            quality={80}
            sizes="(min-width: 1024px) 340px, 92vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
