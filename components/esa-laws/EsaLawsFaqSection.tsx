"use client";

import { useState } from "react";
import Image from "next/image";
import { ESA_LAWS_FAQS } from "@/data/esaLawsFaqs";

const TEAL_GRADIENT = "var(--color-gradient)";

export function EsaLawsFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="w-full bg-background py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1178px] mx-auto">
        <div className="text-center max-w-[900px] mx-auto mb-10 sm:mb-14 space-y-2">
          <h2 className="heading-h2 font-heading font-bold text-primary tracking-[-0.0066em]">
            Frequently Asked Questions
          </h2>
          <p className="text-body-text text-base sm:text-[18px] font-semibold leading-[26px] sm:leading-[30px] font-sans">
            Get clear answers to the most frequently asked questions about emotional support animal laws and regulations.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 xl:gap-[60px]">
          <div className="w-full max-w-[551px] lg:w-[380px] xl:w-[500px] h-[360px] sm:h-[440px] lg:h-[500px] xl:h-[540px] relative rounded-[20px] overflow-hidden shrink-0 shadow-md">
            <Image
              quality={90}
              src="/images/common/reading-esa-faqs-on-phone-with-dog.webp"
              alt="Woman reading answers about ESA letters on her phone while her dog sleeps beside her"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 380px, (max-width: 639px) 430px, 90vw"
            />
          </div>

          <div className="w-full max-w-[566px] lg:max-w-none lg:flex-1 space-y-4 sm:space-y-5 flex flex-col justify-center">
            {ESA_LAWS_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <details key={idx} open={isOpen} className="w-full rounded-[20px] overflow-hidden shadow-sm transition-all duration-200">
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
                    className="w-full min-h-[58px] sm:min-h-[68px] xl:min-h-[74px] flex items-stretch text-left rounded-[20px] overflow-hidden transition-all duration-200 relative cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                    style={{ backgroundImage: TEAL_GRADIENT }}
                  >
                    <div className="w-[56px] sm:w-[68px] xl:w-[78px] shrink-0 bg-accent flex items-center justify-center font-sans font-extrabold text-lg sm:text-xl xl:text-[28px] text-[#29515B] leading-none rounded-l-[20px] self-stretch">
                      {faq.num}
                    </div>

                    <div className="flex-1 py-2.5 sm:py-3 px-3.5 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
                      <h3 className="heading-h3 text-white m-0 capitalize">
                        {faq.q}
                      </h3>
                      <span
                        className={`w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                          }`}
                      >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9 3V15M3 9H15" stroke="var(--color-background)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </summary>

                  <div className="bg-white px-5 sm:px-7 py-4 sm:py-5 font-sans font-medium text-[16px] leading-[26px] border border-primary/10 border-t-0 rounded-b-[20px]">
                    {faq.a}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
