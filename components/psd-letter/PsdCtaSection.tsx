
import React from "react";
import Image from "next/image";
import { CtaButton } from "@/components/common/CtaButton";

const TEAL_GRADIENT = "var(--color-gradient)";

const BULLET_POINTS = [
  "100% HIPAA Compliant & Confidential",
  "Licensed Professionals in All 50 States",
  "Official Letter on Professional Letterhead",
  "Quick 24-72 Hour Response for Qualified Individuals",
];

function CheckmarkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="9" fill="var(--color-accent)" />
      <path
        d="M5.5 9.2L7.8 11.5L12.5 6.5"
        stroke="#2E5A66"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function PsdCtaSection() {
  return (
    <section className="relative w-full bg-background px-4 pb-14 pt-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20 lg:pt-[150px]">
      <div
        className="relative mx-auto max-w-[1280px] rounded-[28px] shadow-[0_40px_80px_-50px_rgba(26,61,79,0.8)] lg:rounded-[32px]"
        style={{ backgroundImage: TEAL_GRADIENT }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] lg:rounded-[32px]">
          <div className="absolute left-[38%] bottom-0 hidden h-[150px] w-[220px] opacity-40 md:block">
            <Image
              quality={90}
              src="/common/cta-section-paw.webp"
              alt="Paw print"
              fill
              sizes="220px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        <div
          className="hidden lg:block absolute right-0 bottom-0 w-[46%] max-w-[620px] h-[500px] xl:h-[530px] pointer-events-none z-20"
          style={{ clipPath: "inset(-400px 0 0 0 round 0 0 32px 0)" }}
        >
          <Image
            quality={90}
            src="/common/cta-banner-background.webp"
            alt="Woman embracing psychiatric service dog"
            fill
            className="object-contain object-right-bottom"
            sizes="620px"
          />
        </div>

        <div className="relative z-10 flex min-h-[420px] items-center px-6 py-10 sm:px-10 sm:py-12 lg:max-w-[60%] lg:px-14 lg:py-14 xl:px-16">
          <div className="space-y-6 text-left">
            <div className="space-y-3">
              <h2 className="heading-h2 text-background">
                Need Help Getting a Psychiatric Service Dog Letter?
              </h2>
              <p className="body-large text-background/90">
                Connect with a state-licensed mental health professional to discuss your needs and see if a psychiatric service dog letter may be right for you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 pb-1">
              {BULLET_POINTS.map((point, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span className="shrink-0 flex items-center justify-center">
                    <CheckmarkIcon />
                  </span>
                  <span className="body-small text-background">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <CtaButton
                href="#pricing"
                stateModal
                letter="psd"
                variant="accent"
                className="w-auto min-w-[240px]"
              >
                Schedule Consultation Now
              </CtaButton>

              <a
                href="tel:+18884124041"
                className="inline-flex items-center justify-center gap-2 px-5 h-[54px] rounded-[58px] border border-background/40 bg-white/10 backdrop-blur-xs text-background hover:bg-white/20 transition-all body-text"
              >
                <PhoneIcon />
                <span>Call +1 (888) 412-4041</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:hidden relative -mt-2 w-full h-[260px] sm:h-[320px] overflow-hidden rounded-b-[28px] pointer-events-none">
          <Image
            quality={90}
            src="/common/cta-banner-background.webp"
            alt="Woman embracing psychiatric service dog"
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 1023px) 100vw, 1px"
          />
        </div>
      </div>
    </section>
  );
}
