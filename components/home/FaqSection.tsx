import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { serializeLd } from "@/lib/site";
import { faqPageSchema } from "@/lib/schema";
import { FaqAccordionClient } from "@/components/home/FaqAccordionClient";
import { FaqRow, type FaqItem } from "@/components/home/FaqRow";

export { FaqRow, type FaqItem };

const defaultFaqs: FaqItem[] = [
  {
    num: "01.",
    q: "Is My ESA Therapist legitimate?",
    a: "Yes. My ESA Therapist connects individuals directly with independent, state-licensed mental health professionals (LMHPs) who conduct clinical assessments designed to support applicable Fair Housing Act requirements and relevant HUD guidance.",
  },
  {
    num: "02.",
    q: "How does My ESA Therapist work?",
    a: (
      <div>
        <p className="mb-2">Our process is simple and transparent:</p>
        <ol className="list-decimal list-outside pl-5 space-y-1.5">
          <li>Complete a confidential online pre-screening questionnaire</li>
          <li>Schedule a telehealth consultation with a licensed clinician in your state</li>
          <li>If qualified, receive your official ESA recommendation letter delivered securely via email.</li>
        </ol>
      </div>
    ),
  },
  {
    num: "03.",
    q: "Is my information safe with My ESA Therapist?",
    a: "Yes. We take privacy extremely seriously. All personal and clinical information is encrypted, transmitted securely, and protected under strict HIPAA-compliant protocols. We will never share or sell your private information.",
  },
  {
    num: "04.",
    q: "What are the housing protections for ESAs?",
    a: "Under the Fair Housing Act, individuals with disabilities may request a reasonable accommodation to keep an assistance animal when the animal is needed because of their disability. When the disability or disability-related need is not readily apparent, reliable documentation from a healthcare professional may help support the request.",
  },
  {
    num: "05.",
    q: "How quickly can I receive my ESA letter?",
    a: "After you complete your telehealth evaluation with a licensed provider, approved ESA letters are usually mailed within 24 to 48 hours. However, some states have additional requirements, such as a 30-day provider-client relationship, which may affect the evaluation timeline.",
  },
  {
    num: "06.",
    q: "What if I don’t qualify for an ESA letter?",
    a: "You are charged nothing if you do not qualify for an ESA letter. Your card is authorized when you book your appointment to confirm your payment method. You are charged only if an ESA letter is issued. If you do not qualify for an ESA letter, you receive a 100% refund.",
  },
];

interface FaqSectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  faqs?: FaqItem[];
  bg?: string;
  className?: string;
  /** "light": white question rows with gold numbers (state-page redesign). */
  variant?: "classic" | "light";
  /** Optional photo for the light variant's side column. */
  image?: { src: string; alt: string; position?: string };
}

export function FaqSection({
  id = "faq",
  title = "Frequently Asked Questions About ESA Letters and Evaluations",
  subtitle = "Get answers to common questions about ESA letters and our service.",
  faqs: customFaqs,
  bg = "bg-background",
  className,
  variant = "light",
  image,
}: FaqSectionProps = {}) {
  const rawList = customFaqs && customFaqs.length > 0 ? customFaqs : defaultFaqs;
  const items = rawList.map((f, i) => ({
    ...f,
    num: f.num || `${String(i + 1).padStart(2, "0")}.`,
  }));
  const jsonLd = serializeLd(faqPageSchema(items), { faq: true });

  if (variant === "light") {
    return (
      <section id={id} data-section="faq" className={cn("cv-auto relative px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20", bg, className)}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {id !== "faq" && <div id="faq" className="sr-only" />}
        <div className="mx-auto max-w-[1180px]">
          <div className="mx-auto mb-10 max-w-[880px] text-center lg:mb-12">
            <h2 className="heading-h2 text-primary">{title}</h2>
            {subtitle && <p className="body-large mx-auto mt-3 max-w-[760px] text-body-text">{subtitle}</p>}
          </div>

          <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-[0_24px_50px_-36px_rgba(26,61,79,0.6)]">
                  <Image
                    quality={85}
                    src={image?.src ?? "/images/common/reading-esa-faqs-on-phone-with-dog.webp"}
                    alt={image?.alt ?? "Woman reading answers about ESA letters on her phone while her dog sleeps beside her"}
                    fill
                    sizes="320px"
                    className="object-cover"
                    style={image?.position ? { objectPosition: image.position } : undefined}
                  />
                </div>
                <div className="rounded-[20px] bg-cream-100 p-5">
                  <div className="font-heading text-[20px] font-bold leading-[28px] text-primary">Still have a question?</div>
                  <div className="mt-1 font-sans text-base leading-[26px] text-body-text">Our team is happy to help.</div>
                  <div className="mt-3 flex flex-col gap-1.5 font-sans text-base font-semibold">
                    <a href="tel:+18884124041" className="text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-[#1D6E72]">
                      +1 (888) 412-4041
                    </a>
                    <a href="mailto:info@myesatherapist.com" className="text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-[#1D6E72]">
                      info@myesatherapist.com
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <FaqAccordionClient items={items} variant="light" />

            <div className="rounded-[20px] bg-cream-100 p-5 lg:hidden">
              <div className="font-heading text-[20px] font-bold leading-[28px] text-primary">Still have a question?</div>
              <div className="mt-1 font-sans text-base leading-[26px] text-body-text">Our team is happy to help.</div>
              <div className="mt-3 flex flex-col gap-1.5 font-sans text-base font-semibold">
                <a href="tel:+18884124041" className="text-primary underline decoration-accent decoration-2 underline-offset-4">
                  +1 (888) 412-4041
                </a>
                <a href="mailto:info@myesatherapist.com" className="text-primary underline decoration-accent decoration-2 underline-offset-4">
                  info@myesatherapist.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={cn("cv-auto relative pt-12 sm:pt-16 lg:pt-16 xl:pt-24 pb-10 sm:pb-12 lg:pb-10 xl:pb-24", bg, className)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {id !== "faq" && <div id="faq" className="sr-only" />}
      <div className="max-w-[1442px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-[1254px] mx-auto mb-14 space-y-2">
          <h2 className="heading-h2">{title}</h2>
          {subtitle && <p className="body-large">{subtitle}</p>}
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-8 xl:gap-[60px] max-w-[1184px] mx-auto relative">
          <div className="w-full max-w-[551px] lg:w-[380px] xl:w-[551px] h-[360px] sm:h-[440px] lg:h-[540px] xl:h-[673px] shrink-0 self-center mx-auto lg:self-start lg:mx-0 lg:sticky lg:top-[104px]">
            <div className="relative w-full h-full rounded-[20px] overflow-hidden shadow-md">
              <Image
                quality={90}
                src="/images/common/reading-esa-faqs-on-phone-with-dog.webp"
                alt="Woman reading answers about ESA letters on her phone while her dog sleeps beside her"
                fill
                className="object-cover"
                sizes="(min-width: 1280px) 551px, (min-width: 1024px) 380px, 90vw"
              />
            </div>
          </div>

          <FaqAccordionClient items={items} variant="classic" />
        </div>
      </div>
    </section>
  );
}
