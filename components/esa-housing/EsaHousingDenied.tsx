import React from "react";
import Image from "next/image";
import Link from "next/link";
import { WaveImage } from "@/components/esa-online/EsaOnlineShared";
import { NOTE_LINK, SCALED_H2 } from "./EsaHousingShared";

const STEPS = [
  {
    title: "Request the Reason in Writing",
    icon: "/esa-icons/icon-17.svg",
    description:
      "Ask your landlord to explain why your ESA accommodation was denied. A written statement clarifies whether the denial is due to a legal exception or a misunderstanding.",
  },
  {
    title: "Review Your ESA Documentation",
    icon: "/esa-icons/icon-18.svg",
    description:
      "Ensure your ESA letter was issued by a licensed mental health professional and meets applicable state requirements. Missing or invalid documentation can result in a lawful denial.",
  },
  {
    title: "File a Fair Housing Complaint",
    icon: "/esa-icons/icon-25.svg",
    description:
      "If your ESA accommodation is unlawfully denied, contact a local fair housing agency or HUD's FHEO. Seek legal guidance to understand your rights and available options.",
  },
];

export function EsaHousingDenied() {
  return (
    <section className="w-full bg-white relative overflow-hidden lg:min-h-[min(57.8vw,832px)]">
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[min(51.7%,745px)]">
        <Image
          quality={90}
          src="/esa-housing/esa-letter-housing-esaisdenied.webp"
          alt="Woman looking worried at an ESA denied notice with legal books beside her"
          fill
          className="object-cover object-left-top"
          sizes="(min-width: 1440px) 745px, 52vw"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:pl-[min(5.56vw,80px)] lg:pr-0 pb-14 sm:pb-20 lg:py-[min(4.5vw,65px)] lg:flex lg:items-center lg:min-h-[inherit]">
        <div className="lg:hidden">
          <WaveImage
            alt="Woman looking worried at an ESA denied notice with legal books beside her"
            mobile={{ src: "/esa-housing/esa-letter-housing-ifesadeniend-mobile.webp", w: 390, h: 512, crop: { x: 0, y: 165, w: 390, h: 346 } }}
            tablet={{ src: "/esa-housing/esa-letter-housing-ifesadeniend-tablet.webp", w: 834, h: 1049, crop: { x: 0, y: 211, w: 834, h: 838 } }}
          />
        </div>
        <div className="w-full max-w-[626px] lg:max-w-[min(41vw,590px)] flex flex-col gap-8 lg:gap-[min(2.5vw,36px)]">
          <h2 className={`heading-h2 ${SCALED_H2} text-center lg:text-left lg:max-w-[min(43.5vw,626px)]`}>What to Do When an ESA Accommodation Is Denied?</h2>

          <div className="flex flex-col gap-5 lg:gap-[min(1.5vw,22px)]">
            {STEPS.map((s) => (
              <div key={s.title} className="flex overflow-hidden rounded-[20px] bg-background shadow-[0px_2px_4px_rgba(0,0,0,0.12)]">
                <div className="w-[10px] sm:w-[13px] shrink-0 bg-[#1D6E72]" />
                <div className="flex items-center gap-4 sm:gap-6 lg:gap-[min(1.7vw,24px)] py-5 lg:py-[min(1.3vw,18px)] pl-4 sm:pl-6 lg:pl-[min(1.7vw,24px)] pr-5 lg:pr-[min(1.4vw,20px)]">
                  <div className="flex h-[60px] w-[60px] sm:h-[74px] sm:w-[74px] lg:h-[min(5.2vw,74px)] lg:w-[min(5.2vw,74px)] shrink-0 items-center justify-center rounded-full bg-white shadow-[0px_1.89px_3.78px_rgba(0,0,0,0.25)]">
                    <Image quality={90} src={s.icon} alt={s.title} width={32}
          sizes="32px" height={32} unoptimized className="h-8 w-8 object-contain" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="heading-h3 font-heading font-bold text-primary">{s.title}</h3>
                    <p className="body text-body-text">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="body-small text-body-text text-center lg:text-left">
            <strong>Note:</strong>{" "}
            <Link href="/blog/esa-guide/hud-guidance-for-emotional-support-animals/" className={NOTE_LINK}>HUD&apos;s May 22, 2026, enforcement guidance</Link>{" "}
            changed how FHEO handles complaints involving untrained emotional support animals. The Fair Housing Act itself remains unchanged. Check the latest HUD updates and applicable state laws for current requirements.
          </p>
        </div>

      </div>
    </section>
  );
}
