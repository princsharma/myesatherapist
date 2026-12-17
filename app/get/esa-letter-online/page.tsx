import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, X, Phone, Home, PiggyBank, PawPrint, ShieldCheck, Lock } from "lucide-react";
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

const BENEFITS = [
  {
    icon: Home,
    title: "Live with your pet, even in no-pet housing",
    text: "Under the Fair Housing Act you can ask for a reasonable accommodation to keep your emotional support animal at home.",
  },
  {
    icon: PiggyBank,
    title: "No pet rent or pet deposit",
    text: "When an ESA letter is accepted, pet deposits and monthly pet rent typically do not apply, subject to provider review.",
  },
  {
    icon: PawPrint,
    title: "No breed or size limits",
    text: "When an ESA accommodation request is granted, ESAs are generally exempt from breed and size limitations.",
  },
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

const INCLUDED = [
  "Online ESA evaluation",
  "Licensed mental health professional",
  "ESA letter if clinically approved",
  "Secure email delivery",
  "Phone, email and chat support",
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
    q: "What if I have more than one pet, or need a PSD letter?",
    a: "You can add another animal at checkout. A psychiatric service dog letter evaluation is $99, or $179 together with the ESA letter evaluation.",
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

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`font-sans text-[13px] font-bold uppercase tracking-[0.14em] ${light ? "text-accent" : "text-[#8A6A0B]"}`}>{children}</span>
  );
}

function Tick({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${light ? "bg-white/15 text-accent" : "bg-[#E4F1EE] text-[#1D6E72]"}`}>
        <Check aria-hidden strokeWidth={3} className="size-3.5" />
      </span>
      <span className={`font-sans text-[16px] font-semibold leading-6 ${light ? "text-white" : "text-[#1A3D4F]"}`}>{children}</span>
    </li>
  );
}

function Reassure({ light = false }: { light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[13px] font-semibold ${light ? "text-white/85" : "text-[#5F6B6F]"}`}>
      <span className="flex items-center gap-1.5">
        <Lock aria-hidden className="size-3.5" /> Free to start
      </span>
      <span>About 4 minutes</span>
      <span>No charge unless approved</span>
    </p>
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
        <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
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
        {/* Hero: the outcome, the proof, and step one of the evaluation in the same view */}
        <section className="color-gradient relative overflow-hidden">
          <div className="mx-auto grid max-w-[1200px] items-center gap-6 px-4 pb-10 pt-6 sm:gap-8 sm:px-6 sm:pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Stars />
                <span className="font-sans text-[14px] font-bold text-white">4.9 on ConsumerAffairs</span>
                <span className="font-sans text-[14px] font-semibold text-white/80">6,500+ clients</span>
              </div>
              <h1 className="mt-3 font-heading !text-[30px] font-bold !leading-[1.12] text-white sm:mt-4 sm:!text-[48px] lg:!text-[58px]">
                Keep your pet home with you.
                <span className="mt-1 block text-accent">Legit ESA letter, $99.</span>
              </h1>
              <p className="mt-3 font-sans text-[16px] leading-6 text-white/90 sm:hidden">
                A licensed clinician in your state. Pay only if you are approved.
              </p>
              <p className="mt-4 hidden max-w-[540px] font-sans text-[18px] leading-7 text-white/90 sm:block">
                Meet a clinician licensed in your state by video or phone. If you are approved, your ESA letter is emailed to you. If
                not, you pay nothing.
              </p>
              <ul className="mt-6 hidden space-y-3 lg:block">
                <Tick light>Real evaluation, signed by a licensed clinician</Tick>
                <Tick light>100% refund if no ESA letter is issued</Tick>
                <Tick light>Private, HIPAA-compliant visit from home</Tick>
              </ul>
            </div>

            {/* Step one, on the page */}
            <div className="rounded-[26px] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A6A0B]">Step 1 of 3</span>
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-1.5 w-8 rounded-full bg-[#1D6E72]" />
                  <span className="h-1.5 w-8 rounded-full bg-line-200" />
                  <span className="h-1.5 w-8 rounded-full bg-line-200" />
                </span>
              </div>
              <h2 className="mt-3 font-heading text-[26px] font-bold leading-8 text-[#1A3D4F]">Where do you live?</h2>
              <p className="mt-1 font-sans text-[15px] leading-6 text-[#5F6B6F]">We match you with a clinician licensed in your state.</p>
              <div className="mt-4">
                <StateStart stack buttonLabel="See if I qualify" />
              </div>
              <div className="mt-3">
                <Reassure />
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-[16px] bg-[#FBF4DC] p-3.5">
                <Image src="/badges/money-back-guarantee-seal.svg" alt="" width={48} height={48} unoptimized className="size-12 shrink-0" />
                <p className="font-sans text-[14px] font-semibold leading-5 text-[#1A3D4F]">
                  100% refund if no ESA letter is issued. Your card is charged only after you are approved.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust seals */}
        <section aria-label="Why people trust us" className="border-b border-line-200 bg-white">
          <ul className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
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

        {/* What the letter does for the reader */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>Why get an ESA letter</Eyebrow>
              <h2 className="heading-h2 mt-3">Stop choosing between your home and your pet</h2>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {BENEFITS.map((item) => (
                <article key={item.title} className="rounded-[22px] bg-white p-6 ring-1 ring-line-200">
                  <span className="flex size-12 items-center justify-center rounded-full bg-[#1A3D4F] text-accent">
                    <item.icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="mt-4 font-sans text-[19px] font-bold leading-7 text-[#1A3D4F]">{item.title}</h3>
                  <p className="body-text mt-2">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-9 flex flex-col items-center gap-3">
              <SurveyCta>See if I qualify</SurveyCta>
              <Reassure />
            </div>
          </div>
        </section>

        {/* The offer */}
        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="overflow-hidden rounded-[22px] shadow-[0_30px_60px_-34px_rgba(26,61,79,0.7)] ring-1 ring-line-200">
                <Image
                  src="/images/blog/emotional-support-animal-letter-sample-image.webp"
                  alt="Sample ESA letter on a clipboard beside a dog"
                  width={1024}
                  height={576}
                  quality={85}
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="h-auto w-full"
                />
              </div>
              <span className="absolute -top-3 left-4 rounded-full bg-[#1A3D4F] px-4 py-2 font-sans text-[13px] font-bold text-white shadow-lg">
                Sample letter
              </span>
            </div>
            <div>
              <Eyebrow>One price, nothing hidden</Eyebrow>
              <h2 className="heading-h2 mt-3">Your ESA letter evaluation</h2>
              <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
                <span className="font-heading text-[64px] font-bold leading-none text-[#1A3D4F]">$99</span>
                <span className="pb-2 font-sans text-[16px] font-semibold text-[#5F6B6F]">one time, charged only if approved</span>
              </div>
              <ul className="mt-6 space-y-3">
                {INCLUDED.map((item) => (
                  <Tick key={item}>{item}</Tick>
                ))}
              </ul>
              <div className="mt-7 flex flex-col items-start gap-3">
                <SurveyCta letter="esa" className="w-full sm:w-auto">
                  Start my ESA evaluation
                </SurveyCta>
                <Reassure />
              </div>
              <p className="mt-5 font-sans text-[14px] leading-6 text-[#5F6B6F]">
                Need a psychiatric service dog letter? The PSD evaluation is $99, or $179 with the ESA evaluation.{" "}
                <SurveyTextLink className="font-bold text-[#1D6E72] underline underline-offset-4">Start here</SurveyTextLink>
              </p>
            </div>
          </div>
        </section>

        {/* Real evaluation vs registry sites */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Eyebrow>Know the difference</Eyebrow>
              <h2 className="heading-h2 mt-3">A real evaluation, not an online registry</h2>
              <p className="body-large mx-auto mt-3 max-w-[640px]">
                ID cards and registrations are not proof of an assistance animal. A letter from a licensed professional who evaluated
                you is.
              </p>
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
        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>Client stories</Eyebrow>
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

        {/* Steps and clinicians */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
            <div>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="heading-h2 mt-3">Three steps, all from home</h2>
              <ol className="mt-7 space-y-5">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1A3D4F] font-heading text-[20px] font-bold text-accent">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-sans text-[18px] font-bold leading-7 text-[#1A3D4F]">{step.title}</h3>
                      <p className="body-text mt-0.5">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Eyebrow>Who you will meet</Eyebrow>
              <h2 className="heading-h2 mt-3">Licensed clinicians, not a form</h2>
              <ul className="mt-7 space-y-3">
                {CLINICIANS.map((person) => (
                  <li key={person.name} className="flex items-center gap-4 rounded-[18px] bg-white p-3 ring-1 ring-line-200">
                    <span className="color-gradient relative size-16 shrink-0 overflow-hidden rounded-full">
                      <Image src={person.img} alt={person.name} fill sizes="64px" className="object-cover object-top" />
                    </span>
                    <span>
                      <span className="block font-sans text-[17px] font-bold leading-6 text-[#1A3D4F]">
                        {person.name}, {person.title}
                      </span>
                      <span className="block font-sans text-[14px] font-semibold text-[#1D6E72]">Licensed in {person.licensed}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-sans text-[14px] leading-6 text-[#5F6B6F]">
                You are matched with a clinician licensed in your state. Availability varies by state.
              </p>
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="color-gradient py-14 lg:py-20">
          <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
            <span className="flex size-20 items-center justify-center rounded-full bg-white/12 text-accent ring-1 ring-white/25">
              <ShieldCheck aria-hidden className="size-10" />
            </span>
            <h2 className="heading-h2 !text-white">No letter, no charge</h2>
            <p className="max-w-[640px] font-sans text-[18px] leading-8 text-white/90">
              Your card is authorized when you book, to hold your appointment. You are charged only after your evaluation is completed
              and you are approved. If no ESA letter is issued, you get a 100% refund.
            </p>
            <SurveyCta>See if I qualify</SurveyCta>
            <Reassure light />
          </div>
        </section>

        {/* Questions that stop people from starting */}
        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Eyebrow>Before you start</Eyebrow>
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
                  <p className="body-text px-5 pb-5">{faq.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-center font-sans text-[15px] font-semibold text-[#1A3D4F]">
              Still unsure? Call us at{" "}
              <a href={PHONE_HREF} className="font-bold text-[#1D6E72] underline underline-offset-4">
                {PHONE_TEXT}
              </a>
            </p>
          </div>
        </section>

        {/* Last ask */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-[560px] px-4 text-center sm:px-6">
            <h2 className="heading-h2">Find out if you qualify today</h2>
            <p className="body-large mt-3">Pick your state to start. It is free, and you are charged only if you are approved.</p>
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
        <div className="mx-auto max-w-[1200px]">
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
          <p className="mt-6 max-w-[980px] font-sans text-[13px] leading-6 text-white/75">
            My ESA Therapist connects you with independent, state-licensed mental health professionals. An ESA or PSD letter is issued only
            after an evaluation and only when the clinician finds it clinically appropriate. Approval is not guaranteed. Housing providers
            review each accommodation request under the Fair Housing Act and applicable state law. We do not sell registrations,
            certificates or ID cards. Services are available where our clinicians are licensed.
          </p>
          <p className="mt-4 font-sans text-[13px] text-white/75">Questions? Call +1 {PHONE_TEXT} or email info@myesatherapist.com</p>
          <p className="mt-4 font-sans text-[13px] text-white/60">&copy; My ESA Therapist</p>
        </div>
      </footer>

      {/* Sticky action on phones and tablets */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-200 bg-white/95 px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur lg:hidden">
        <SurveyCta className="w-full">See if I qualify</SurveyCta>
        <p className="mt-1.5 text-center font-sans text-[12px] font-semibold text-[#5F6B6F]">$99 only if approved. Free to start.</p>
      </div>
    </div>
  );
}
