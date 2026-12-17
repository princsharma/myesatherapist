"use client";

import React from "react";
import Image from "next/image";
import { useChosenState } from "@/components/ad-landing/SurveyCta";

// An illustration of the letter, clearly marked as a sample. The state the visitor
// picks in the form is written onto it, so the page answers their first action.
export function LetterPreview() {
  const state = useChosenState();
  return (
    <div className="relative mx-auto mb-14 w-full max-w-[420px] lg:mx-0 lg:mb-0 lg:max-w-none lg:translate-y-14" aria-label="Sample ESA letter" role="img">
      <div className="relative bg-[#FFFEFA] px-6 pb-8 pt-7 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.75)] sm:px-9 sm:pb-10 sm:pt-9 lg:rotate-[-2.5deg]">
        <span className="absolute right-5 top-5 rounded-[4px] border-2 border-[#B4432F] px-2 py-0.5 font-sans text-[11px] font-extrabold tracking-[0.12em] text-[#B4432F] rotate-[6deg]">
          SAMPLE
        </span>
        <div className="flex items-center gap-2.5">
          <Image src="/common/myesa-logo.svg" alt="" width={110} height={40} unoptimized className="h-8 w-auto" />
        </div>
        <div className="mt-5 font-heading text-[22px] font-bold leading-7 text-[#16384A] sm:text-[25px]">Emotional Support Animal Letter</div>
        <div className="mt-4 font-sans text-[13px] font-semibold text-[#7A8388]">To the housing provider in</div>
        <div className="mt-0.5 min-h-[34px] border-b-2 border-[#16384A] pb-1 font-heading text-[24px] font-bold leading-8 text-[#16384A]">
          {state ? (
            <span key={state} className="adlp-write inline-block">
              {state}
            </span>
          ) : (
            <span className="font-sans text-[15px] font-semibold text-[#A9AFB2]">your state goes here</span>
          )}
        </div>
        <div className="mt-5 font-sans text-[14px] leading-6 text-[#3F5560]">
          I am a licensed mental health professional{state ? ` in ${state}` : ""}. Based on my evaluation, I recommend an emotional
          support animal for this person.
        </div>
        <div aria-hidden className="mt-4 space-y-2.5">
          <span className="block h-2 w-full rounded-full bg-[#E9E4D8]" />
          <span className="block h-2 w-[92%] rounded-full bg-[#E9E4D8]" />
          <span className="block h-2 w-[64%] rounded-full bg-[#E9E4D8]" />
        </div>
        <div className="mt-7 flex items-end justify-between gap-4">
          <div>
            <svg aria-hidden viewBox="0 0 170 46" className="h-11 w-40 text-[#16384A]">
              <path
                d="M4 34c10-20 18-28 22-22s-8 26-2 26 14-26 20-24-2 20 4 20 10-14 16-14 0 14 8 12 12-18 20-18-4 20 6 18 22-12 34-14 22 2 34 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="border-t border-[#16384A] pt-1.5 font-sans text-[12px] font-semibold text-[#7A8388]">Licensed clinician, license number</div>
          </div>
          <Image src="/badges/state-licensed-clinicians-seal.svg" alt="" width={72} height={72} unoptimized className="hidden size-[76px] shrink-0 lg:block" />
        </div>
      </div>

      {/* The reason for the letter, clipped to it */}
      <div className="absolute -bottom-14 -right-1 w-[104px] rotate-[7deg] lg:-bottom-6 bg-white p-1.5 pb-5 shadow-[0_18px_30px_-14px_rgba(0,0,0,0.7)] sm:-right-6 sm:w-[136px]">
        <div className="relative aspect-square overflow-hidden">
          <Image src="/home/journey-section-two.webp" alt="" fill sizes="136px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
