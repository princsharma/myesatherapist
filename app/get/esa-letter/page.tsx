import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, X, Phone, Lock } from "lucide-react";
import { SurveyCta, SurveyTextLink, StateStart } from "@/components/ad-landing/SurveyCta";
import { VideoStory } from "@/components/ad-landing/VideoStory";
import { SituationPicker } from "@/components/ad-landing/SituationPicker";

// Paid-ads landing page, built from the ad and sign-up data. Kept out of search and the sitemap.
export const metadata: Metadata = {
  title: "Legit ESA Letter Online, $99 | My ESA Therapist",
  description:
    "Landlord asked for an ESA letter? Meet a clinician licensed in your state online. $99, charged only if you are approved.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "https://myesatherapist.com/esa-letter-online/" },
};

const PHONE_HREF = "tel:+18884124041";
const PHONE_TEXT = "(888) 412-4041";

const CLINICIANS = [
  { name: "Robert Staaf", title: "LCSW", licensed: "30+ states", img: "/doctors/robert-staff-dr.webp" },
  { name: "Leslie K. Gamble", title: "LICSW", licensed: "15+ states", img: "/doctors/leslie-kgamble-dr.webp" },
  { name: "Gaurav Patel", title: "MD", licensed: "47 states", img: "/doctors/gaurav-patel-dr.webp" },
];

const LEGIT = [
  {
    title: "A licensed clinician evaluates you",
    text: "You meet a mental health professional licensed in your state by video or phone. They decide, based on their own judgment.",
  },
  {
    title: "A signed letter, not a certificate",
    text: "If you are approved, your letter is signed by that clinician and emailed to you as a PDF.",
  },
  {
    title: "No registry, no ID card to buy",
    text: "ID cards and registrations are not proof of an assistance animal. We do not sell them.",
  },
];

const COMPARE: { label: string; us: boolean; them: boolean }[] = [
  { label: "Evaluation by a clinician licensed in your state", us: true, them: false },
  { label: "Live video or phone visit with a real person", us: true, them: false },
  { label: "The documentation housing providers ask for", us: true, them: false },
  { label: "Full refund if no letter is issued", us: true, them: false },
  { label: "Sells ID cards, vests or a paid registry", us: false, them: true },
];

const TIMELINE = [
  { when: "Now", title: "Answer a few questions", text: "About 4 minutes, from your phone.", cost: "$0" },
  { when: "When you book", title: "Pick a visit time", text: "Your card is authorized to hold the appointment. It is not charged.", cost: "$0" },
  { when: "Your visit", title: "Meet your clinician", text: "A video or phone visit with a clinician licensed in your state.", cost: "$0" },
  { when: "If approved", title: "Letter in your inbox", text: "Usually within 24 to 72 hours of your visit. Not approved? No charge is made.", cost: "$99" },
];

const STORIES = [
  { id: "vId0sRVPY0I", name: "Marianne C", quote: "Looking for an ESA letter in Houston was stressful until I found My ESA Therapist. The process was fast, legitimate, and stress-free." },
  { id: "gxdipq0J2No", name: "Leighann", quote: "The doctor was kind and patient during my consultation. The entire experience was smooth, legitimate, and completely stress-free." },
  { id: "Mjf33Y0NvVc", name: "April E", quote: "Customer service was responsive from the start. The consultation was authentic, licensed, and completed without any hassle." },
];

const FAQS = [
  {
    q: "Why do you ask for my card before the visit?",
    a: "To hold your appointment with the clinician. The card is authorized, not charged. You are charged only after your evaluation is completed and you are approved.",
  },
  {
    q: "Will I definitely get a letter?",
    a: "No. Your clinician decides after your evaluation, based on their professional judgment. If no letter is issued, you get a 100% refund.",
  },
  {
    q: "Will my landlord accept it?",
    a: "A letter from a licensed mental health professional is the documentation housing providers usually ask for under the Fair Housing Act. Each request is still reviewed by the housing provider.",
  },
  {
    q: "How fast can I get it?",
    a: "The questions take about 4 minutes. After your visit, approved letters are usually emailed within 24 to 72 hours, depending on clinician availability in your state.",
  },
  {
    q: "I have more than one pet. What then?",
    a: "Each additional animal requires its own clinical evaluation and documentation. You can select this add-on at checkout.",
  },
  {
    q: "Do you also do PSD letters and renewals?",
    a: "Yes. A psychiatric service dog letter evaluation is $99, or $179 together with the ESA letter evaluation. Renewals start from the same questions.",
  },
];

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-accent" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={`${className} fill-current`}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
}

function Reassure({ light = false, center = false }: { light?: boolean; center?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[13px] font-semibold ${center ? "justify-center" : ""} ${
        light ? "text-white/85" : "text-[#5F6B6F]"
      }`}
    >
      <span className="flex items-center gap-1.5">
        <Lock aria-hidden className="size-3.5" /> Free to start
      </span>
      <span>About 4 minutes</span>
      <span>No charge unless approved</span>
    </div>
  );
}

export default function EsaLetterAdPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-[84px] lg:pb-0">
      <style>{`
        .adlp-faq summary::-webkit-details-marker { display: none; }
        .adlp-faq[open] .adlp-faq-plus { transform: rotate(45deg); }
        @media (max-width: 1023px) { .met-live-chat { bottom: calc(96px + env(safe-area-inset-bottom)) !important; } }
      `}</style>

      {/* Header: logo, phone, one action */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#16384A]">
        <div className="mx-auto flex h-[64px] max-w-[1160px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Image src="/common/myesa-logo-light.svg" alt="My ESA Therapist" width={150} height={56} unoptimized priority className="h-10 w-auto" />
          <div className="flex items-center gap-3 sm:gap-5">
            <a href={PHONE_HREF} className="flex items-center gap-2 font-sans text-[15px] font-bold text-white">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/12 text-accent">
                <Phone aria-hidden className="size-4" />
              </span>
              <span className="hidden sm:inline">{PHONE_TEXT}</span>
              <span className="sm:hidden">Call us</span>
            </a>
            <span className="hidden sm:block">
              <SurveyCta className="!h-[44px] !px-5 !text-[15px]">See if I qualify</SurveyCta>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero: the promise on the left, the first step and the full price on the right */}
        <section className="bg-[#16384A]">
          <div className="mx-auto grid max-w-[1160px] items-center gap-6 px-4 pb-10 pt-6 sm:gap-8 sm:px-6 sm:pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Stars />
                <span className="font-sans text-[14px] font-bold text-white">4.9 on ConsumerAffairs</span>
                <span className="font-sans text-[14px] font-semibold text-white/75">6,500+ clients</span>
              </div>
              <h1 className="mt-3 font-heading !text-[31px] font-bold !leading-[1.1] text-white sm:!text-[50px] lg:!text-[58px] lg:!leading-[1.06]">
                Landlord asked for an ESA letter? Get a legit one this week.
              </h1>
              <div className="mt-3 font-sans text-[16px] leading-6 text-white/85 sm:hidden">
                Licensed clinician in your state. $99, only if you are approved.
              </div>
              <div className="mt-4 hidden max-w-[520px] font-sans text-[19px] leading-8 text-white/85 sm:block">
                A real evaluation with a clinician licensed in your state, by video or phone. Approved letters are usually emailed
                within 24 to 72 hours.
              </div>
              <ul className="mt-7 hidden gap-3 lg:grid">
                {["Signed by a licensed clinician, not a registry", "$99, charged only if you are approved", "Private, HIPAA-compliant visit from home"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[#16384A]">
                        <Check aria-hidden strokeWidth={3} className="size-3.5" />
                      </span>
                      <span className="!font-sans !text-[16px] !font-semibold !leading-6 text-white">{item}</span>
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-8 hidden items-center gap-3 lg:flex">
                <span className="flex -space-x-2.5">
                  {CLINICIANS.map((person) => (
                    <span key={person.name} className="relative size-10 overflow-hidden rounded-full bg-[#0F2A38] ring-2 ring-[#16384A]">
                      <Image src={person.img} alt="" fill sizes="40px" className="object-cover object-top" />
                    </span>
                  ))}
                </span>
                <span className="font-sans text-[14px] font-semibold text-white/85">Evaluations by state-licensed clinicians</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
              <div className="relative hidden aspect-[16/9] lg:block">
                <Image
                  src="/get/esa-owner-with-dog-at-home.webp"
                  alt="A woman sitting at home with her golden retriever resting on her lap"
                  fill
                  priority
                  quality={80}
                  sizes="520px"
                  className="object-cover object-[50%_38%]"
                />
              </div>
            <div className="flex flex-col p-5 sm:p-7">
              <div className="order-2 mt-6 border-t border-line-200 pt-5 lg:order-1 lg:mt-0 lg:border-t-0 lg:pt-0">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-heading text-[21px] font-bold leading-7 text-[#16384A] sm:text-[24px]">ESA letter evaluation</div>
                    <div className="mt-0.5 font-sans text-[14px] font-semibold text-[#5F6B6F]">Charged only if approved</div>
                  </div>
                  <div className="font-heading text-[44px] font-bold leading-none text-[#16384A] sm:text-[48px]">$99</div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-[16px] bg-background px-3 py-3 text-center">
                    <div className="font-heading text-[26px] font-bold leading-none text-[#16384A]">$0</div>
                    <div className="mt-1 font-sans text-[13px] font-semibold text-[#5F6B6F]">to start today</div>
                  </div>
                  <div className="rounded-[16px] bg-background px-3 py-3 text-center">
                    <div className="font-heading text-[26px] font-bold leading-none text-[#16384A]">$0</div>
                    <div className="mt-1 font-sans text-[13px] font-semibold text-[#5F6B6F]">if no letter is issued</div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:mt-6">
                <label className="block font-sans text-[15px] font-bold text-[#16384A]">Where do you live?</label>
                <div className="mt-2.5">
                  <StateStart stack buttonLabel="See if I qualify" />
                </div>
                <div className="mt-3">
                  <Reassure center />
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* Trust seals */}
        <section aria-label="Why people trust us" className="border-b border-line-200 bg-white">
          <ul className="mx-auto grid max-w-[1160px] grid-cols-2 gap-x-4 gap-y-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              ["/badges/state-licensed-clinicians-seal.svg", "State-licensed clinicians"],
              ["/badges/hipaa-compliant-seal.svg", "HIPAA-compliant visits"],
              ["/badges/money-back-guarantee-seal.svg", "Money-back guarantee"],
              ["/badges/secure-encrypted-checkout-seal.svg", "Secure, encrypted checkout"],
            ].map(([src, label]) => (
              <li key={label} className="flex items-center gap-3">
                <Image src={src} alt="" width={44} height={44} unoptimized className="size-11 shrink-0" />
                <span className="!font-sans !text-[14px] !font-bold !leading-5 text-[#16384A]">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Find your situation */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-[720px]">
              <h2 className="heading-h2">Where are you with your landlord right now?</h2>
              <div className="body-large mt-4">Pick the one that sounds like you.</div>
            </div>
            <div className="mt-9">
              <SituationPicker />
            </div>
          </div>
        </section>

        {/* The money, step by step */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="heading-h2">You pay nothing until a clinician approves you</h2>
              <div className="body-large mt-4">Here is every step, and what it costs at each one.</div>
            </div>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((step, index) => {
                const last = index === TIMELINE.length - 1;
                return (
                  <li
                    key={step.title}
                    className={`flex flex-col rounded-[24px] p-6 ${last ? "bg-[#16384A]" : "bg-background ring-1 ring-line-200"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-sans text-[14px] font-bold ${last ? "text-accent" : "text-[#8A6A0B]"}`}>{step.when}</span>
                      <span
                        className={`rounded-full px-3 py-1 font-heading text-[20px] font-bold leading-none ${
                          last ? "bg-accent text-[#16384A]" : "bg-white text-[#16384A] ring-1 ring-line-200"
                        }`}
                      >
                        {step.cost}
                      </span>
                    </div>
                    <h3 className={`mt-5 !font-sans !text-[19px] !leading-7 font-bold ${last ? "!text-white" : "text-[#16384A]"}`}>{step.title}</h3>
                    <div className={`mt-2 font-sans text-[15px] leading-6 ${last ? "text-white/85" : "text-[#5F6B6F]"}`}>{step.text}</div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-10 flex flex-col items-center gap-3">
              <SurveyCta letter="esa">Start my ESA evaluation</SurveyCta>
              <Reassure center />
            </div>
          </div>
        </section>

        {/* Is it legit */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div className="relative">
              <div className="overflow-hidden rounded-[28px] ring-1 ring-line-200">
                <Image
                  src="/images/blog/emotional-support-animal-letter-sample-image.webp"
                  alt="Sample ESA letter on a clipboard beside a dog"
                  width={1024}
                  height={576}
                  quality={85}
                  sizes="(min-width: 1024px) 540px, 92vw"
                  className="h-auto w-full"
                />
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-[#16384A] px-4 py-2 font-sans text-[13px] font-bold text-white">Sample letter</span>
            </div>
            <div>
              <h2 className="heading-h2">What makes an ESA letter legit</h2>
              <div className="mt-7 grid gap-6">
                {LEGIT.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-[#16384A]">
                      <Check aria-hidden strokeWidth={3} className="size-4" />
                    </span>
                    <div>
                      <h3 className="!font-sans !text-[19px] !leading-7 font-bold text-[#16384A]">{item.title}</h3>
                      <div className="body-text mt-1">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-[900px] px-4 sm:px-6 lg:mt-16 lg:px-8">
            <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-line-200">
              <div className="grid grid-cols-[1fr_84px_84px] items-end gap-2 border-b border-line-200 bg-cream-100 px-4 py-3 sm:grid-cols-[1fr_150px_150px] sm:px-6">
                <span aria-hidden />
                <span className="text-center font-sans text-[12px] font-bold leading-4 text-[#16384A] sm:text-[14px]">My ESA Therapist</span>
                <span className="text-center font-sans text-[12px] font-bold leading-4 text-[#5F6B6F] sm:text-[14px]">Registry and ID sites</span>
              </div>
              {COMPARE.map((row) => (
                <div key={row.label} className="grid grid-cols-[1fr_84px_84px] items-center gap-2 border-b border-line-200 px-4 py-3.5 last:border-b-0 sm:grid-cols-[1fr_150px_150px] sm:px-6">
                  <span className="font-sans text-[15px] font-semibold leading-[22px] text-[#16384A]">{row.label}</span>
                  {[row.us, row.them].map((yes, i) => (
                    <span key={i} className="flex justify-center">
                      <span className={`flex size-7 items-center justify-center rounded-full ${yes ? "bg-[#E4F1EE] text-[#1D6E72]" : "bg-[#F3EDED] text-[#A14A4A]"}`}>
                        {yes ? <Check aria-hidden strokeWidth={3} className="size-4" /> : <X aria-hidden strokeWidth={3} className="size-4" />}
                        <span className="sr-only">{yes ? "Yes" : "No"}</span>
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clinicians */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[28px]">
              <Image
                src="/get/esa-telehealth-visit-with-cat.webp"
                alt="A man on a video visit at his kitchen table with his cat on his lap"
                fill
                quality={80}
                sizes="(min-width: 1024px) 540px, 92vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="heading-h2">The clinicians who sign the letters</h2>
              <div className="body-large mt-4">Your visit is by video or phone, from home. You are matched with a clinician licensed in your state.</div>
              <div className="mt-7 grid gap-3">
                {CLINICIANS.map((person) => (
                  <article key={person.name} className="flex items-center gap-4 rounded-[20px] bg-background p-3 ring-1 ring-line-200">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-[#16384A]">
                      <Image src={person.img} alt={person.name} fill sizes="64px" className="object-cover object-top" />
                    </span>
                    <span>
                      <span className="block font-sans text-[17px] font-bold leading-6 text-[#16384A]">
                        {person.name}, {person.title}
                      </span>
                      <span className="block font-sans text-[14px] font-semibold text-[#1D6E72]">Licensed in {person.licensed}</span>
                    </span>
                  </article>
                ))}
              </div>
              <div className="mt-4 font-sans text-[14px] leading-6 text-[#5F6B6F]">Availability varies by state.</div>
            </div>
          </div>
        </section>

        {/* Client stories */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="heading-h2">Hear it from people who did it</h2>
              <div className="mt-3 flex items-center justify-center gap-2">
                <Stars className="size-5" />
                <span className="font-sans text-[15px] font-bold text-[#16384A]">4.9 on ConsumerAffairs</span>
              </div>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {STORIES.map((story) => (
                <VideoStory key={story.id} {...story} />
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-3">
              <SurveyCta>See if I qualify</SurveyCta>
              <Reassure center />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
            <h2 className="heading-h2 text-center">Quick answers</h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((faq, index) => (
                <details key={faq.q} open={index === 0} className="adlp-faq rounded-[18px] bg-background ring-1 ring-line-200">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-sans text-[17px] font-bold leading-6 text-[#16384A]">
                    {faq.q}
                    <span aria-hidden className="adlp-faq-plus flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[22px] leading-none text-[#1D6E72] ring-1 ring-line-200 transition-transform">
                      +
                    </span>
                  </summary>
                  <div className="body-text px-5 pb-5">{faq.a}</div>
                </details>
              ))}
            </div>
            <div className="mt-6 text-center font-sans text-[15px] font-semibold text-[#16384A]">
              Rather talk to a person? Call{" "}
              <a href={PHONE_HREF} className="font-bold text-[#1D6E72] underline underline-offset-4">
                {PHONE_TEXT}
              </a>
            </div>
          </div>
        </section>

        {/* Last ask */}
        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-[1160px] items-center gap-8 rounded-[32px] bg-[#16384A] px-5 py-10 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-16">
            <div>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[24px]">
                <Image
                  src="/get/esa-owner-on-sofa-with-dog.webp"
                  alt="A woman on her sofa with her dog asleep beside her"
                  fill
                  quality={80}
                  sizes="(min-width: 1024px) 480px, 88vw"
                  className="object-cover"
                />
              </div>
              <h2 className="heading-h2 mt-7 !text-white">No letter, no charge</h2>
              <div className="mt-3 max-w-[460px] font-sans text-[18px] leading-8 text-white/85">
                Find out if you qualify today. It is free to start, and you are charged only if a clinician approves you.
              </div>
              <div className="mt-5 font-sans text-[14px] leading-6 text-white/75">
                Need a PSD letter instead?{" "}
                <SurveyTextLink className="font-bold text-accent underline underline-offset-4">Start here</SurveyTextLink>
              </div>
            </div>
            <div className="rounded-[24px] bg-white p-5 sm:p-7">
              <label className="block font-sans text-[15px] font-bold text-[#16384A]">Where do you live?</label>
              <div className="mt-2.5">
                <StateStart stack buttonLabel="See if I qualify" />
              </div>
              <div className="mt-3">
                <Reassure center />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer: policies only */}
      <footer className="bg-[#12303E] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              ["Terms", "/terms-of-use/"],
              ["Privacy", "/privacy-policy/"],
              ["Refunds", "/refund-policy/"],
              ["Telehealth consent", "/telehealth-consent/"],
              ["HIPAA", "/hipaa-compliance/"],
              ["Disclaimer", "/disclaimer/"],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="font-sans text-[14px] font-semibold text-white underline-offset-4 hover:underline">
                {label}
              </Link>
            ))}
          </div>
          <div className="mt-6 max-w-[980px] font-sans text-[13px] leading-6 text-white/75">
            My ESA Therapist connects you with independent, state-licensed mental health professionals. An ESA or PSD letter is issued only
            after an evaluation and only when the clinician finds it clinically appropriate. Approval is not guaranteed. Housing providers
            review each accommodation request under the Fair Housing Act and applicable state law. We do not sell registrations,
            certificates or ID cards. Services are available where our clinicians are licensed.
          </div>
          <div className="mt-4 font-sans text-[13px] text-white/75">Questions? Call +1 {PHONE_TEXT} or email info@myesatherapist.com</div>
          <div className="mt-4 font-sans text-[13px] text-white/60">&copy; My ESA Therapist</div>
        </div>
      </footer>

      {/* Sticky action on phones and tablets */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-200 bg-white/95 px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur lg:hidden">
        <SurveyCta className="w-full">See if I qualify</SurveyCta>
        <div className="mt-1.5 text-center font-sans text-[12px] font-semibold text-[#5F6B6F]">$99 only if approved. Free to start.</div>
      </div>
    </div>
  );
}
