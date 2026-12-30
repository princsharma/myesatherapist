import React from "react";
import { GoldCallout } from "@/components/esa-online/EsaOnlineShared";
import { EligibilityCheckerButton } from "@/components/state/StateEligibilityClient";
import { SectionHeader } from "./EsaHousingShared";

export function EsaHousingQualify() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-12">
        <SectionHeader title="How to Find Out If You Qualify for an ESA" leadMax="max-w-[938px]">
          The most accurate way to understand whether an emotional support animal may be suitable for you is through an evaluation with a licensed mental health professional. During this assessment, the professional reviews your emotional and mental health concerns, personal background, daily challenges, and whether an ESA may provide appropriate support for your well-being. If the professional determines that an ESA is clinically appropriate based on the evaluation, housing-related documentation may be provided at their discretion. If not, no documentation will be issued.
        </SectionHeader>

        <GoldCallout title="Important to Know" className="max-w-[1050px]">
          An ESA does not require special certification, registration, or testing to begin an evaluation. Self-assessment alone cannot determine eligibility, as approval depends on an evaluation completed by a licensed mental health professional. Generally, you will need basic personal details and your state of residence so the evaluation can meet applicable professional licensing requirements.
        </GoldCallout>

        <EligibilityCheckerButton />
      </div>
    </section>
  );
}
