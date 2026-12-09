import React from "react";
import { FAQ_DATA } from "./faqData";
import { serializeLd } from "@/lib/site";
import { faqPageSchema } from "@/lib/schema";
import { FaqAccordionList } from "./FaqAccordionList";

export function FaqAccordionSection() {
  return (
    <section id="faq-list" className="cv-auto w-full bg-background py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeLd(faqPageSchema(FAQ_DATA.map((f) => ({ q: f.question, a: f.answer }))), { faq: true }) }}
      />
      <div className="max-w-[880px] mx-auto flex flex-col items-center gap-8 sm:gap-10">
        <div className="flex flex-col items-center gap-4 text-center max-w-[720px]">
          <h2 className="heading-h2 text-primary">Frequently Asked Questions About ESA Letters and Evaluations</h2>
          <p className="body-large text-body-text">
            Explore helpful information about ESA letters, mental health support, housing rights, and the evaluation process.
          </p>
        </div>

        <FaqAccordionList />
      </div>
    </section>
  );
}
