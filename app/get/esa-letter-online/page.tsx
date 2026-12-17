import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, X, Phone, ShieldCheck, Lock } from "lucide-react";
import { SurveyCta, SurveyTextLink, StateStart } from "@/components/ad-landing/SurveyCta";
import { VideoStory } from "@/components/ad-landing/VideoStory";

// Paid-ads landing page. Kept out of search and the sitemap on purpose.
export const metadata: Metadata = {
  title: "ESA Letter Online From $99 | My ESA Therapist",
  description:
    "Keep your pet at home. Meet a state-licensed clinician online for your ESA letter evaluation. $99, with a full refund if no letter is issued.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "https://myesatherapist.com/esa-letter-online/" },
};

const PHONE_HREF = "tel:+18884124041";
const PHONE_TEXT = "(888) 412-4041";

const CLAUSES = [
  {
    rule: "No pets are allowed on the premises.",
    title: "Live with your pet, even in no-pet housing",
    text: "An emotional support animal is not treated as a pet. You can ask for a reasonable accommodation to keep yours at home.",
  },
  {
    rule: "Monthly pet rent and a pet deposit apply.",
    title: "No pet rent or pet deposit",
    text: "When an ESA letter is accepted, pet deposits and monthly pet rent typically do not apply, subject to provider review.",
  },
  {
    rule: "Restricted breeds and large dogs are not permitted.",
    title: "No breed or size limits",
    text: "When an ESA accommodation request is granted, ESAs are generally exempt from breed and size limitations.",
  },
];

const SITUATIONS = [
  {
    title: "My landlord asked me for a letter",
    text: "This is the most common reason people start. After your visit, approved letters are usually emailed within 24 to 72 hours, so you can hand it in quickly.",
  },
  {
    title: "I am applying for a new place",
    text: "It is generally best to submit your ESA letter before moving in. Providing documentation early helps avoid delays or misunderstandings.",
  },
  {
    title: "I already live there with my pet",
    text: "You can still ask. Housing providers must still consider reasonable accommodation requests even after tenancy has begun.",
  },
  {
    title: "My landlord turned me down",
    text: "A landlord may deny a request only when the legal requirements for denial are met. A letter from a licensed clinician who evaluated you is the supporting information a housing provider can ask for.",
  },
  {
    title: "I live in student or campus housing",
    text: "Students with disabilities may request an assistance animal as a reasonable accommodation in college or university housing when fair housing laws cover the housing.",
  },
  {
    title: "I live in a condo or HOA community",
    text: "You can make the same reasonable accommodation request to a condo association or HOA as you would to a landlord.",
  },
];

const CARD_STEPS = [
  { when: "When you book", text: "You pick a visit time and add your card. It is authorized to hold your appointment. It is not charged." },
  { when: "After your visit", text: "If you are approved, your card is charged $99 and your letter is emailed to you." },
  { when: "If you are not approved", text: "No charge is made. You pay nothing." },
];

const RECEIPT: [string, string][] = [
  ["Online ESA evaluation", "$99"],
  ["Licensed mental health professional", "included"],
  ["ESA letter if clinically approved", "included"],
  ["Secure email delivery", "included"],
  ["Phone, email and chat support", "included"],
];

const COMPARE: { label: string; us: boolean; them: boolean }[] = [
  { label: "Evaluation by a clinician licensed in your state", us: true, them: false },
  { label: "Live video or phone visit with a real person", us: true, them: false },
  { label: "The documentation housing providers ask for", us: true, them: false },
  { label: "Full refund if no letter is issued", us: true, them: false },
  { label: "Sells ID cards, vests or a paid registry", us: false, them: true },
];

const STEPS = [
  { title: "Answer a few questions", text: "About 4 minutes, from your phone. Free to start." },
  { title: "Meet your clinician", text: "A video or phone visit with a clinician licensed in your state." },
  { title: "Get your letter by email", text: "If approved, usually within 24 to 72 hours of your visit." },
];

const CLINICIANS = [
  { name: "Robert Staaf", title: "LCSW", licensed: "30+ states", img: "/doctors/robert-staff-dr.webp" },
  { name: "Leslie K. Gamble", title: "LICSW", licensed: "15+ states", img: "/doctors/leslie-kgamble-dr.webp" },
  { name: "Gaurav Patel", title: "MD", licensed: "47 states", img: "/doctors/gaurav-patel-dr.webp" },
];

const STORIES = [
  { id: "vId0sRVPY0I", name: "Marianne C", quote: "Looking for an ESA letter in Houston was stressful until I found My ESA Therapist. The process was fast, legitimate, and stress-free." },
  { id: "gxdipq0J2No", name: "Leighann", quote: "The doctor was kind and patient during my consultation. The entire experience was smooth, legitimate, and completely stress-free." },
  { id: "Mjf33Y0NvVc", name: "April E", quote: "Customer service was responsive from the start. The consultation was authentic, licensed, and completed without any hassle." },
];

const FAQS = [
  {
    q: "Will I definitely get a letter?",
    a: "No. Your clinician decides after your evaluation, based on their professional judgment. If no letter is issued, you get a 100% refund.",
  },
  {
    q: "When is my card charged?",
    a: "Your card is authorized when you book, to hold your appointment. You are charged only after your evaluation is completed and you are approved. If you are not approved, no charge is made.",
  },
  {
    q: "Will my landlord accept it?",
    a: "A letter from a licensed mental health professional is the documentation housing providers usually ask for under the Fair Housing Act. Each request is still reviewed by the housing provider.",
  },
  {
    q: "Is this a real letter or an online registry?",
    a: "It is a letter signed by a licensed clinician who has evaluated you. We do not sell registrations, certificates or ID cards, because those are not proof of an assistance animal.",
  },
  {
    q: "How fast can I get it?",
    a: "The questions take about 4 minutes. After your visit, approved letters are usually emailed within 24 to 72 hours, depending on clinician availability in your state.",
  },
  {
    q: "I already live there with my pet. Is it too late?",
    a: "No. It is generally best to submit your letter early, but housing providers must still consider reasonable accommodation requests even after tenancy has begun.",
  },
  {
    q: "Why do you ask for my card before the visit?",
    a: "To hold your appointment with the clinician. The card is authorized, not charged. You are charged only after your evaluation is completed and you are approved.",
  },
  {
    q: "What if I have more than one pet, or need a PSD letter?",
    a: "Each additional animal requires its own clinical evaluation and documentation. You can select this add-on at checkout. A psychiatric service dog letter evaluation is $99, or $179 together with the ESA letter evaluation.",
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

function Reassure({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[13px] font-semibold ${light ? "text-white/85" : "text-[#5F6B6F]"}`}>
      <span className="flex items-center gap-1.5">
        <Lock aria-hidden className="size-3.5" /> Free to start
      </span>
      <span>About 4 minutes</span>
      <span>No charge unless approved</span>
    </div>
  );
}

export default function EsaLetterOnlineAdPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-[84px] lg:pb-0">
      <style>{`
        .adlp-faq summary::-webkit-details-marker { display: none; }
        .adlp-faq[open] .adlp-faq-plus { transform: rotate(45deg); }
        @media (max-width: 1023px) { .met-live-chat { bottom: calc(96px + env(safe-area-inset-bottom)) !important; } }
      `}</style>

      {/* Header: logo, phone, one action. No menu, so the only way forward is the evaluation. */}
      <header className="sticky top-0 z-40 border-b border-line-200 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[64px] max-w-[1160px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Image src="/common/myesa-logo.svg" alt="My ESA Therapist" width={150} height={56} unoptimized priority className="h-10 w-auto" />
          <div className="flex items-center gap-3 sm:gap-5">
            <a href={PHONE_HREF} className="flex items-center gap-2 font-sans text-[15px] font-bold text-[#1A3D4F]">
              <span className="flex size-9 items-center justify-center rounded-full bg-[#E4F1EE] text-[#1D6E72]">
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
        {/* Hero */}
        <section className="bg-background">
          <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-20 lg:pt-16">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-2 pr-4 ring-1 ring-line-200">
                <span className="flex -space-x-2">
                  {CLINICIANS.map((person) => (
                    <span key={person.name} className="relative size-7 overflow-hidden rounded-full bg-[#16384A] ring-2 ring-white">
                      <Image src={person.img} alt="" fill sizes="28px" className="object-cover object-top" />
                    </span>
                  ))}
                </span>
                <span className="font-sans text-[13px] font-bold text-[#16384A]">Licensed clinicians in your state</span>
              </div>
              <h1 className="mt-5 font-heading !text-[34px] font-bold !leading-[1.1] text-[#16384A] sm:!text-[50px] lg:!text-[58px] lg:!leading-[1.06]">
                Your lease says no pets. This letter says otherwise.
              </h1>
              <div className="mt-4 max-w-[500px] font-sans text-[17px] leading-7 text-[#4D5D64] sm:text-[19px] sm:leading-8">
                A real ESA letter evaluation with a clinician licensed in your state. $99, and only if you are approved.
              </div>

              <div className="mt-7 rounded-[24px] bg-white p-5 shadow-[0_24px_48px_-32px_rgba(22,56,74,0.55)] ring-1 ring-line-200">
                <label className="block font-sans text-[15px] font-bold text-[#16384A]">Where do you live?</label>
                <div className="mt-2.5">
                  <StateStart buttonLabel="See if I qualify" />
                </div>
                <div className="mt-3">
                  <Reassure />
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <span className="font-heading text-[40px] font-bold leading-none text-[#16384A]">4.9</span>
                <span>
                  <Stars className="size-[18px]" />
                  <span className="mt-1 block font-sans text-[13px] font-semibold text-[#4D5D64]">ConsumerAffairs rating, 6,500+ clients supported</span>
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[440px] lg:max-w-[480px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-[32px] rounded-t-[999px] bg-[#16384A]">
                <Image
                  src="/esa-online/esa-letter-online-esaletterdiffernt-emotinalsupportdog.webp"
                  alt="A woman reading her ESA letter at home beside her dog"
                  fill
                  priority
                  quality={85}
                  sizes="(min-width: 1024px) 480px, 92vw"
                  className="object-cover"
                />
              </div>
              {[
                ["Licensed clinician evaluation", "left-0 top-[26%] sm:-left-8"],
                ["100% refund if no letter", "right-0 top-[52%] sm:-right-8"],
                ["Letter by email in 24 to 72 hours", "left-0 bottom-[8%] sm:-left-8"],
              ].map(([label, pos]) => (
                <span
                  key={label}
                  className={`absolute ${pos} flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-2.5 pr-4 font-sans text-[13px] font-bold text-[#16384A] shadow-[0_14px_30px_-16px_rgba(22,56,74,0.7)] ring-1 ring-line-200 sm:text-[14px]`}
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-accent text-[#16384A]">
                    <Check aria-hidden strokeWidth={3} className="size-4" />
                  </span>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Trust seals */}
        <section aria-label="Why people trust us" className="border-y border-line-200 bg-white">
          <ul className="mx-auto grid max-w-[1160px] grid-cols-2 gap-x-4 gap-y-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              ["/badges/state-licensed-clinicians-seal.svg", "State-licensed clinicians"],
              ["/badges/hipaa-compliant-seal.svg", "HIPAA-compliant visits"],
              ["/badges/money-back-guarantee-seal.svg", "Money-back guarantee"],
              ["/badges/secure-encrypted-checkout-seal.svg", "Secure, encrypted checkout"],
            ].map(([src, label]) => (
              <li key={label} className="flex items-center gap-3">
                <Image src={src} alt="" width={44} height={44} unoptimized className="size-11 shrink-0" />
                <span className="font-sans text-[14px] font-bold leading-5 text-[#1A3D4F]">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* What the letter changes */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="heading-h2">Three lines in your lease that an ESA letter speaks to</h2>
              <div className="body-large mt-4">
                Under the Fair Housing Act you can ask your housing provider for a reasonable accommodation to live with your emotional
                support animal.
              </div>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {CLAUSES.map((clause) => (
                <article key={clause.rule} className="flex flex-col rounded-[24px] bg-white p-6 ring-1 ring-line-200 sm:p-7">
                  <div className="rounded-[14px] bg-background px-4 py-3">
                    <div className="font-sans text-[12px] font-bold text-[#7A8388]">Your lease</div>
                    <div className="mt-0.5 font-heading text-[17px] leading-6 text-[#7A8388] line-through decoration-[#B4432F] decoration-2">
                      {clause.rule}
                    </div>
                  </div>
                  <span className="mt-6 flex size-11 items-center justify-center rounded-full bg-accent text-[#16384A]">
                    <Check aria-hidden strokeWidth={3} className="size-5" />
                  </span>
                  <h3 className="mt-4 !font-sans !text-[20px] !leading-7 font-bold text-[#16384A]">{clause.title}</h3>
                  <div className="body-text mt-2">{clause.text}</div>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-3">
              <SurveyCta>See if I qualify</SurveyCta>
              <Reassure />
            </div>
          </div>
        </section>

        {/* The situations real sign-ups described before they stopped */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="heading-h2">Where are you with your landlord right now?</h2>
              <div className="body-large mt-4">Find your situation. The first step is the same for all of them.</div>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SITUATIONS.map((item) => (
                <article key={item.title} className="rounded-[24px] bg-background p-6 ring-1 ring-line-200 sm:p-7">
                  <h3 className="!font-sans !text-[19px] !leading-7 font-bold text-[#16384A]">&ldquo;{item.title}&rdquo;</h3>
                  <div className="body-text mt-3">{item.text}</div>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-3">
              <SurveyCta>See if I qualify</SurveyCta>
              <Reassure />
            </div>
          </div>
        </section>

        {/* The offer */}
        <section className="px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-[1160px] rounded-[32px] bg-[#16384A] px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="heading-h2 !text-white">One price. Here is the whole bill.</h2>
              <div className="mt-4 max-w-[440px] font-sans text-[18px] leading-8 text-white/85">
                Starting is free. Your card is authorized when you book, and charged only after you are approved.
              </div>
              <div className="mt-7 flex flex-col items-start gap-3">
                <SurveyCta letter="esa" className="w-full sm:w-auto">
                  Start my ESA evaluation
                </SurveyCta>
                <Reassure light />
              </div>
              <div className="mt-6 max-w-[440px] font-sans text-[14px] leading-6 text-white/75">
                Need a psychiatric service dog letter? The PSD evaluation is $99, or $179 with the ESA evaluation.{" "}
                <SurveyTextLink className="font-bold text-accent underline underline-offset-4">Start here</SurveyTextLink>
              </div>
            </div>

            <div className="w-full rounded-[24px] bg-white p-6 font-sans text-[#16384A] sm:p-8">
              <div className="flex items-end justify-between gap-4 border-b border-line-200 pb-5">
                <div>
                  <div className="font-heading text-[22px] font-bold leading-7">ESA letter evaluation</div>
                  <div className="mt-1 text-[14px] font-semibold text-[#5F6B6F]">One time, charged only if approved</div>
                </div>
                <div className="font-heading text-[52px] font-bold leading-none">$99</div>
              </div>
              <div className="space-y-3 py-5 text-[15px]">
                {RECEIPT.slice(1).map(([item]) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#E4F1EE] text-[#1D6E72]">
                      <Check aria-hidden strokeWidth={3} className="size-3.5" />
                    </span>
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-line-200 pt-5">
                <div className="rounded-[16px] bg-background p-4 text-center">
                  <div className="font-heading text-[30px] font-bold leading-none">$0</div>
                  <div className="mt-1.5 text-[13px] font-semibold text-[#5F6B6F]">to start today</div>
                </div>
                <div className="rounded-[16px] bg-background p-4 text-center">
                  <div className="font-heading text-[30px] font-bold leading-none">$0</div>
                  <div className="mt-1.5 text-[13px] font-semibold text-[#5F6B6F]">if no letter is issued</div>
                </div>
              </div>
            </div>
          </div>
            <div className="mt-10 border-t border-white/15 pt-8">
              <h3 className="!font-sans !text-[19px] !leading-7 font-bold text-white">What happens to your card</h3>
              <ol className="mt-5 grid gap-4 lg:grid-cols-3">
                {CARD_STEPS.map((step) => (
                  <li key={step.when} className="rounded-[20px] bg-white/8 p-5 ring-1 ring-white/15">
                    <div className="font-sans text-[15px] font-bold text-accent">{step.when}</div>
                    <div className="mt-1.5 font-sans text-[15px] leading-6 text-white/90">{step.text}</div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Real evaluation vs registry sites */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="heading-h2 mt-3">A real evaluation, not an online registry</h2>
              <div className="body-large mx-auto mt-3 max-w-[640px]">
                ID cards and registrations are not proof of an assistance animal. A letter from a licensed professional who evaluated
                you is.
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-[22px] bg-white ring-1 ring-line-200">
              <div className="grid grid-cols-[1fr_84px_84px] items-end gap-2 border-b border-line-200 bg-cream-100 px-4 py-3 sm:grid-cols-[1fr_150px_150px] sm:px-6">
                <span aria-hidden />
                <span className="text-center font-sans text-[12px] font-bold leading-4 text-[#1A3D4F] sm:text-[14px]">My ESA Therapist</span>
                <span className="text-center font-sans text-[12px] font-bold leading-4 text-[#5F6B6F] sm:text-[14px]">Registry and ID sites</span>
              </div>
              {COMPARE.map((row) => (
                <div key={row.label} className="grid grid-cols-[1fr_84px_84px] items-center gap-2 border-b border-line-200 px-4 py-3.5 last:border-b-0 sm:grid-cols-[1fr_150px_150px] sm:px-6">
                  <span className="font-sans text-[15px] font-semibold leading-[22px] text-[#1A3D4F]">{row.label}</span>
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

        {/* Client stories */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="heading-h2 mt-3">Hear it from people who did it</h2>
              <div className="mt-3 flex items-center justify-center gap-2">
                <Stars className="size-5" />
                <span className="font-sans text-[15px] font-bold text-[#1A3D4F]">4.9 on ConsumerAffairs</span>
              </div>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {STORIES.map((story) => (
                <VideoStory key={story.id} {...story} />
              ))}
            </div>
            <div className="mt-9 flex flex-col items-center gap-3">
              <SurveyCta>See if I qualify</SurveyCta>
              <Reassure />
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <h2 className="heading-h2 text-center">Three steps, all from home</h2>
            <ol className="mt-10 grid gap-6 lg:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative rounded-[24px] bg-white p-6 ring-1 ring-line-200 sm:p-7">
                  <span className="flex size-12 items-center justify-center rounded-[14px] bg-[#16384A] font-heading text-[22px] font-bold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 !font-sans !text-[20px] !leading-7 font-bold text-[#16384A]">{step.title}</h3>
                  <div className="body-text mt-2">{step.text}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Clinicians */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="heading-h2">Licensed clinicians, not a form</h2>
              <div className="body-large mt-4">You are matched with a clinician licensed in your state. Availability varies by state.</div>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {CLINICIANS.map((person) => (
                <article key={person.name} className="text-center">
                  <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-b-[24px] rounded-t-[999px] bg-[#16384A]">
                    <Image src={person.img} alt={person.name} fill sizes="(min-width: 640px) 280px, 70vw" className="object-cover object-top" />
                  </div>
                  <h3 className="mt-5 !font-sans !text-[20px] !leading-7 font-bold text-[#16384A]">
                    {person.name}, {person.title}
                  </h3>
                  <div className="mt-1 font-sans text-[15px] font-semibold text-[#1D6E72]">Licensed in {person.licensed}</div>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-3">
              <SurveyCta>See if I qualify</SurveyCta>
              <Reassure />
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-6 rounded-[32px] bg-[#16384A] px-5 py-12 text-center sm:px-10 lg:py-16">
            <span className="flex size-20 items-center justify-center rounded-full bg-white/12 text-accent ring-1 ring-white/25">
              <ShieldCheck aria-hidden className="size-10" />
            </span>
            <h2 className="heading-h2 !text-white">No letter, no charge</h2>
            <div className="max-w-[640px] font-sans text-[18px] leading-8 text-white/90">
              Your card is authorized when you book, to hold your appointment. You are charged only after your evaluation is completed
              and you are approved. If no ESA letter is issued, you get a 100% refund.
            </div>
            <SurveyCta>See if I qualify</SurveyCta>
            <Reassure light />
          </div>
        </section>

        {/* Questions that stop people from starting */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="heading-h2 mt-3">Quick answers</h2>
            </div>
            <div className="mt-8 space-y-3">
              {FAQS.map((faq, index) => (
                <details key={faq.q} open={index === 0} className="adlp-faq rounded-[18px] bg-background ring-1 ring-line-200">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-sans text-[17px] font-bold leading-6 text-[#1A3D4F]">
                    {faq.q}
                    <span aria-hidden className="adlp-faq-plus flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[22px] leading-none text-[#1D6E72] ring-1 ring-line-200 transition-transform">
                      +
                    </span>
                  </summary>
                  <div className="body-text px-5 pb-5">{faq.a}</div>
                </details>
              ))}
            </div>
            <div className="mt-6 text-center font-sans text-[15px] font-semibold text-[#1A3D4F]">
              Still unsure? Call us at{" "}
              <a href={PHONE_HREF} className="font-bold text-[#1D6E72] underline underline-offset-4">
                {PHONE_TEXT}
              </a>
            </div>
          </div>
        </section>

        {/* Last ask */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[560px] px-4 text-center sm:px-6">
            <h2 className="heading-h2">Find out if you qualify today</h2>
            <div className="body-large mt-3">Pick your state to start. It is free, and you are charged only if you are approved.</div>
            <div className="mt-6 text-left">
              <StateStart stack buttonLabel="See if I qualify" />
            </div>
            <div className="mt-3 flex justify-center">
              <Reassure />
            </div>
          </div>
        </section>
      </main>

      {/* Footer: policies only */}
      <footer className="bg-[#12303E] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1160px]">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              ["Terms", "/terms-of-use/"],
              ["Privacy", "/privacy-policy/"],
              ["Refunds", "/refund-policy/"],
              ["Telehealth consent", "/telehealth-consent/"],
              ["HIPAA", "/hipaa-compliance/"],
              ["Disclaimer", "/disclaimer/"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="font-sans text-[14px] font-semibold text-white underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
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
