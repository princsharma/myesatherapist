import React from "react";
import Image from "next/image";
import { GoldCallout } from "@/components/esa-online/EsaOnlineShared";
import { CheckCircle, SectionHeader } from "./EsaHousingShared";

type LawCard = { title: string; icon: string; text: string; items?: string[] };

const CARDS: LawCard[] = [
  {
    title: "The Fair Housing Act (FHA)",
    icon: "/esa-icons/icon-25.svg",
    text: "The FHA requires landlords to make \"reasonable accommodations\" for tenants with a valid ESA letter, regardless of a building's pet policy. Under this law:",
    items: [
      "Landlords must waive \"no pets\" policies for a legitimate ESA",
      "No pet deposits, pet rent, or additional fees can be charged for an ESA",
      "Breed and weight restrictions typically do not apply to ESAs",
      "Protection applies in most private rentals, though some exemptions exist for owner-occupied buildings with four or fewer units",
    ],
  },
  {
    title: "HUD Guidance on ESA Verification",
    icon: "/esa-icons/icon-17.svg",
    text: "The Department of Housing and Urban Development (HUD) oversees the implementation of FHA housing provisions and regularly updates guidance on how landlords should evaluate ESA accommodation requests. The landlord has to respond in a reasonable period of time to an accommodation demand. Unjustifiable delays can be seen as a denial.",
    items: [
      "HUD recommends evaluating accommodation requests without unnecessary delays.",
      "Landlords should communicate decisions and request missing information promptly.",
    ],
  },
  {
    title: "State-Specific Protections",
    icon: "/esa-icons/icon-20.svg",
    text: "Some states add additional layers of protection or regulation beyond the FHA. For example California's AB 468 sets stricter requirements around who is legally permitted to issue ESA letters that aim to prevent fraudulent online certificates. Renters should check whether their state has similar laws that affect documentation requirements.",
    items: [
      "Some states require a minimum professional-client relationship before issuing ESA letters.",
      "State laws may restrict who can legally provide ESA documentation.",
      "Renters should review state-specific requirements before requesting ESA documentation.",
    ],
  },
];

export function EsaHousingLaws() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-12">
        <SectionHeader title="What Laws Protect Emotional Support Animals in Housing?" titleMax="max-w-[760px]">
          The Fair Housing Act (FHA) is the primary federal law that protects the rights of an individual living with an ESA, even in housing that does not normally allow pets. Understanding these protections enables you to confidently claim your rights with any property manager or landlord.
        </SectionHeader>

        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CARDS.map((card) => (
            <article key={card.title} className="flex flex-col gap-4 rounded-[24px] border-t-[8px] border-accent bg-background px-6 pt-6 pb-8 shadow-[0px_2px_4px_rgba(0,0,0,0.1)]">
              <span aria-hidden className="flex size-[60px] items-center justify-center rounded-full bg-white shadow-[0px_1.89px_3.78px_rgba(0,0,0,0.25)]">
                <Image src={card.icon} alt={`${card.title} icon`} width={30} height={30} unoptimized className="size-[30px] object-contain" />
              </span>
              <h3 className="heading-h3 text-primary">{card.title}</h3>
              <p className="body text-body-text">{card.text}</p>
              {card.items && (
                <ul className="flex flex-col gap-3">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle />
                      <span className="body text-body-text">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <GoldCallout className="max-w-[1062px]">
          <strong>Note:</strong> HUD permanently rescinded its 2020 ESA guidance in May 2026 and now applies the ADA&apos;s training-based standard to FHA complaints. Renters should check state law rather than rely on HUD enforcement for untrained ESAs.
        </GoldCallout>
      </div>
    </section>
  );
}
