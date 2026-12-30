import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GoldCallout } from "@/components/esa-online/EsaOnlineShared";
import { NOTE_LINK, SectionHeader } from "./EsaHousingShared";

const REASONS = [
  {
    title: "Invalid or Unverified ESA Documentation",
    icon: "/esa-icons/icon-17.svg",
    description:
      "A housing provider may deny your request if the ESA letter is incomplete, appears fraudulent, or was not issued by a licensed mental health professional authorized to practice in your state.",
  },
  {
    title: "Undue Financial or Administrative Burden",
    icon: "/esa-icons/icon-21.svg",
    description:
      "A landlord may refuse an ESA accommodation if granting the request would create a significant financial or administrative burden beyond what is considered reasonable under housing laws.",
  },
  {
    title: "Direct Threat to Health or Safety",
    icon: "/esa-icons/glyph-2.svg",
    description:
      "If an ESA has a documented history of aggressive behavior or poses a direct threat to the health or safety of others, the accommodation request may be denied.",
  },
  {
    title: "Significant Property Damage",
    icon: "/esa-icons/icon-44.svg",
    description:
      "An ESA may be refused if there is reliable evidence that the animal has caused substantial property damage or is likely to cause serious damage that cannot be reasonably prevented.",
  },
  {
    title: "Housing Not Covered by FHA",
    icon: "/esa-icons/icon-20.svg",
    description:
      "Some housing types are exempt from certain Fair Housing Act requirements. In these limited situations, a housing provider may not be legally required to accommodate an emotional support animal.",
  },
];

export function EsaHousingLandlordRefuse() {
  return (
    <section className="w-full bg-background py-14 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-12">
        <SectionHeader title="Can a Landlord Legally Deny an ESA?" titleMax="max-w-[644px]" leadMax="max-w-[1062px]">
          A landlord may deny an emotional support animal only in specific situations permitted under the Fair Housing Act, not simply because pets are prohibited. Understanding these exceptions can help you know your housing rights and when an ESA request may be lawfully refused.
        </SectionHeader>

        <div className="w-full max-w-[1062px] overflow-hidden rounded-[30px] shadow-[0px_1px_4px_rgba(0,0,0,0.06)]">
          <div className="relative w-full aspect-[7/5] sm:aspect-[1344/690]">
            <Image
            quality={90}
              src="/esa-housing/esa-letter-housing-landlord-no-pets.webp"
              alt="Tenant with her dog talking to a landlord outside a building with a no pets allowed sign"
              fill
              className="object-cover object-[49%_50%]"
              sizes="(min-width: 1100px) 1062px, (min-width: 640px) 100vw, 150vw"
            />
          </div>

          <ul className="flex flex-col gap-5 bg-[#E42529]/10 px-5 sm:px-12 lg:px-[72px] pt-8 pb-10">
            {REASONS.map((r) => (
              <li key={r.title} className="flex items-start gap-4">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-[0px_1px_4px_rgba(0,0,0,0.12)]">
                  <Image quality={90} src={r.icon} alt={r.title} width={22}
          sizes="22px" height={22} unoptimized className="h-[22px] w-[22px] object-contain" />
                </span>
                <div className="flex flex-col">
                  <h3 className="heading-h3 font-sans font-semibold text-[#CC191D]">{r.title}</h3>
                  <p className="body text-body-text">{r.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <GoldCallout className="max-w-[1062px]">
          <strong>Note:</strong> To get more detailed information on cases where housing providers can refuse an emotional support animal, read our detailed guide on:{" "}
          <Link href="/blog/esa-guide/can-landlords-deny-emotional-support-animals/" className={NOTE_LINK}>Can a landlord deny an ESA? Know what the law says.</Link>
        </GoldCallout>
      </div>
    </section>
  );
}
