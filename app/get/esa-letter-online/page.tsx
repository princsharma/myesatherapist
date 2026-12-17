import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, ShieldCheck, Video, FileText, ClipboardList, CalendarClock } from "lucide-react";
import { SurveyCta, SurveyChoice, SurveyTextLink, StateStart } from "@/components/ad-landing/SurveyCta";

// Paid-ads landing page. Kept out of search and the sitemap on purpose.
export const metadata: Metadata = {
  title: "ESA Letter Online From $99 | My ESA Therapist",
  description:
    "Meet a state-licensed clinician online for your ESA letter evaluation. From $99, with a full refund if no letter is issued.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "https://myesatherapist.com/esa-letter-online/" },
};

const TRUST = [
  "HIPAA-compliant telehealth",
  "State-licensed clinicians",
  "100% money-back guarantee",
  "6,500+ clients supported",
  "7+ years serving",
  "Not charged unless approved",
  "Secure email delivery",
];

const PLANS: {
  tag: string;
  name: string;
  price: string;
  blurb: string;
  points: string[];
  letter: "esa" | "psd" | "both";
  cta: string;
  popular?: boolean;
}[] = [
  {
    tag: "Housing",
    name: "ESA letter evaluation",
    price: "$99",
    blurb: "For an emotional support animal at home.",
    points: ["Evaluation with a clinician licensed in your state", "ESA letter if clinically approved", "Secure email delivery"],
    letter: "esa",
    cta: "Start my ESA evaluation",
    popular: true,
  },
  {
    tag: "Service dog",
    name: "PSD letter evaluation",
    price: "$99",
    blurb: "For a psychiatric service dog trained to help you.",
    points: ["Evaluation with a clinician licensed in your state", "PSD letter if clinically approved", "Secure email delivery"],
    letter: "psd",
    cta: "Start my PSD evaluation",
  },
  {
    tag: "Save $19",
    name: "ESA + PSD evaluation",
    price: "$179",
    blurb: "Both evaluations in one booking.",
    points: ["ESA and PSD needs assessed", "Each letter issued only if clinically approved", "Secure email delivery"],
    letter: "both",
    cta: "Start both evaluations",
  },
];

const STEPS = [
  { when: "Today", title: "Answer a few questions", text: "About 4 minutes, from your phone. Free to start.", icon: ClipboardList },
  { when: "Next", title: "Pick a time", text: "Choose a video or phone slot with a clinician licensed in your state.", icon: CalendarClock },
  { when: "Your visit", title: "Talk with your clinician", text: "They ask about your needs and decide if an ESA letter is appropriate.", icon: Video },
  { when: "If approved", title: "Get your letter by email", text: "Signed by your clinician, usually within 24 to 72 hours.", icon: FileText },
];

const CLINICIANS = [
  { name: "Robert Staaf", title: "Licensed Clinical Social Worker", licensed: "Licensed in 30+ states", img: "/doctors/robert-staff-dr.webp" },
  { name: "Leslie K. Gamble", title: "Licensed Independent Clinical Social Worker", licensed: "Licensed in 15+ states", img: "/doctors/leslie-kgamble-dr.webp" },
  { name: "Gaurav Patel, MD", title: "Family Medicine Physician", licensed: "Licensed in 47 states", img: "/doctors/gaurav-patel-dr.webp" },
];

const STATS = [
  { big: "6,500+", label: "Clients", sub: "Supported so far" },
  { big: "7+", label: "Years", sub: "Serving ESA owners" },
  { big: "100%", label: "Online", sub: "Video or phone visit" },
  { big: "$0", label: "If not approved", sub: "Full refund, no letter fee" },
];

const INCLUDED = [
  "Evaluation with a clinician licensed in your state",
  "ESA letter by email, if you are approved",
  "Secure delivery as a digital PDF",
  "Support from our team by phone, email or chat",
];

const REVIEWS = [
  { name: "Marianne C", quote: "Looking for an ESA letter in Houston was stressful until I found My ESA Therapist. The process was fast, legitimate, and stress-free." },
  { name: "Leighann", quote: "The doctor was kind and patient during my consultation. The entire experience was smooth, legitimate, and completely stress-free." },
  { name: "April E", quote: "Customer service was responsive from the start. The consultation was authentic, licensed, and completed without any hassle." },
];

const FAQS = [
  {
    q: "How does it work?",
    a: "You answer a few questions online, pick a time, and meet a clinician licensed in your state by video or phone. If they decide an ESA letter is appropriate for you, it is emailed to you.",
  },
  {
    q: "Will I definitely get a letter?",
    a: "No. Your clinician makes that decision after your evaluation, based on their professional judgment. A letter is issued only when it is clinically appropriate.",
  },
  {
    q: "When is my card charged?",
    a: "Your card is authorized when you book, to hold your appointment. You are charged only after your evaluation is completed and you are approved. If you are not approved, no charge is made.",
  },
  {
    q: "Is this a real ESA letter or a registry?",
    a: "It is a letter from a licensed mental health professional who has evaluated you. We do not sell registrations, certificates or ID cards, because those are not proof of an assistance animal.",
  },
  {
    q: "Will my landlord accept it?",
    a: "Under the Fair Housing Act, people with a disability can ask for a reasonable accommodation to live with an assistance animal. A letter from a licensed professional is the documentation housing providers usually ask for. Each request is still reviewed by the housing provider.",
  },
  {
    q: "How long does it take?",
    a: "The questions take about 4 minutes. After your visit, approved letters are usually emailed within 24 to 72 hours, depending on clinician availability in your state.",
  },
  {
    q: "What is the difference between an ESA and a PSD?",
    a: "An emotional support animal gives comfort through companionship and is covered by housing law. A psychiatric service dog is trained to do specific tasks for a psychiatric disability and has wider access rights under the ADA. Both need a clinical evaluation.",
  },
  {
    q: "Can I add more than one pet?",
    a: "Yes. You can add a second or additional animal at checkout.",
  },
  {
    q: "Is my information private?",
    a: "Yes. Your visit and records are handled on a HIPAA-compliant platform, and we never sell your information.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`font-sans text-[13px] font-bold uppercase tracking-[0.14em] ${light ? "text-accent" : "text-[#8A6A0B]"}`}>
      {children}
    </span>
  );
}

function Tick({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${light ? "bg-white/15 text-accent" : "bg-cream-100 text-[#1D6E72]"}`}>
        <Check aria-hidden strokeWidth={3} className="size-3.5" />
      </span>
      <span className={`font-sans text-[16px] font-semibold leading-6 ${light ? "text-white" : "text-[#1A3D4F]"}`}>{children}</span>
    </li>
  );
}

export default function EsaLetterOnlineAdPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-[76px] lg:pb-0">
      <style>{`
        @keyframes adlp-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .adlp-marquee { animation: adlp-marquee 38s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .adlp-marquee { animation: none; } }
        .adlp-faq summary::-webkit-details-marker { display: none; }
        .adlp-faq[open] .adlp-faq-plus { transform: rotate(45deg); }
        @media (max-width: 1023px) { .met-live-chat { bottom: calc(88px + env(safe-area-inset-bottom)) !important; } }
      `}</style>

      {/* Announcement bar */}
      <div className="bg-[#1A3D4F] px-4 py-2.5 text-center">
        <span className="font-sans text-[14px] font-semibold text-white">
          100% refund if no ESA letter is issued.{" "}
          <SurveyTextLink className="font-bold text-accent underline underline-offset-4">Start now</SurveyTextLink>
        </span>
      </div>

      {/* Header: logo and one action, no site menu */}
      <header className="sticky top-0 z-40 border-b border-line-200 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Image src="/common/myesa-logo.svg" alt="My ESA Therapist" width={150} height={56} unoptimized priority className="h-11 w-auto" />
          <nav aria-label="On this page" className="hidden items-center gap-8 lg:flex">
            {[
              ["Pricing", "#pricing"],
              ["How it works", "#how-it-works"],
              ["Clinicians", "#clinicians"],
              ["FAQs", "#faqs"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="font-sans text-[16px] font-semibold text-[#1A3D4F] hover:text-[#1D6E72]">
                {label}
              </a>
            ))}
          </nav>
          <SurveyCta className="!h-[46px] !px-5">Get started</SurveyCta>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="overflow-hidden">
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div>
              <Eyebrow>Online ESA letter evaluation</Eyebrow>
              <h1 className="heading-h1 mt-3">
                Your ESA letter evaluation,
                <br className="hidden sm:block" /> from $99*
              </h1>
              <p className="body-large mt-4 max-w-[540px]">
                Meet a clinician licensed in your state by video or phone. If they approve you, your ESA letter arrives by email.
              </p>
              <ul className="mt-6 space-y-3">
                <Tick>Not charged unless you are approved</Tick>
                <Tick>100% refund if no ESA letter is issued</Tick>
                <Tick>Private, HIPAA-compliant visit from home</Tick>
              </ul>
              <div className="mt-8">
                <StateStart />
                <p className="body-small mt-3">Takes about 4 minutes. Free to start.</p>
              </div>
              <p className="mt-6 max-w-[540px] font-sans text-[13px] leading-5 text-[#6B6B6B]">
                *Price for one ESA letter evaluation. A letter is issued only when your clinician finds it clinically appropriate.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="color-gradient absolute -right-6 -top-6 hidden h-full w-full rounded-[32px] opacity-90 lg:block" aria-hidden />
              <div className="relative aspect-square overflow-hidden rounded-[28px] shadow-[0_30px_60px_-34px_rgba(26,61,79,0.7)]">
                <Image
                  src="/esa-online/esa-letter-online-esaletterdiffernt-emotinalsupportdog.webp"
                  alt="A woman reading her ESA letter at home beside her dog"
                  fill
                  priority
                  quality={85}
                  sizes="(min-width: 1024px) 520px, 92vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-[18px] bg-white px-4 py-3 shadow-[0_18px_36px_-22px_rgba(26,61,79,0.7)] ring-1 ring-line-200 sm:left-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-cream-100 text-[#1D6E72]">
                  <ShieldCheck aria-hidden className="size-5" />
                </span>
                <span className="font-sans text-[14px] font-bold leading-5 text-[#1A3D4F]">
                  100% refund
                  <br />
                  if no letter is issued
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <div className="overflow-hidden border-y border-line-200 bg-white py-4" aria-label="Why people trust us">
          <div className="adlp-marquee flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {TRUST.map((item) => (
                  <li key={item} className="flex items-center gap-3 px-6 font-sans text-[13px] font-bold uppercase tracking-[0.12em] text-[#1A3D4F]">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className="heading-h2 mt-3">Pick the letter you need</h2>
              <p className="body-large mt-3">One clear price for each. No registration fees and no add-ons you have to buy.</p>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-[26px] bg-white p-6 sm:p-7 ${plan.popular ? "shadow-[0_26px_50px_-30px_rgba(26,61,79,0.7)] ring-2 ring-[#1D6E72]" : "shadow-[0_18px_40px_-30px_rgba(26,61,79,0.55)] ring-1 ring-line-200"}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-cream-100 px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.1em] text-[#1A3D4F]">{plan.tag}</span>
                    {plan.popular && (
                      <span className="rounded-full bg-[#1D6E72] px-3 py-1 font-sans text-[12px] font-bold uppercase tracking-[0.1em] text-white">Most popular</span>
                    )}
                  </div>
                  <h3 className="heading-h4 mt-5 font-heading font-bold text-primary">{plan.name}</h3>
                  <p className="body-text mt-1">{plan.blurb}</p>
                  <div className="mt-5 flex items-end gap-2">
                    <span className="font-heading text-[52px] font-bold leading-none text-[#1A3D4F]">{plan.price}</span>
                    <span className="pb-1.5 font-sans text-[15px] font-semibold text-[#5F6B6F]">one time</span>
                  </div>
                  <ul className="mt-6 space-y-3 border-t border-line-200 pt-6">
                    {plan.points.map((point) => (
                      <Tick key={point}>{point}</Tick>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <SurveyCta letter={plan.letter} tone={plan.popular ? "gold" : "outline"} className="w-full">
                      {plan.cta}
                    </SurveyCta>
                  </div>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-[760px] text-center font-sans text-[14px] leading-6 text-[#6B6B6B]">
              Have more than one pet? You can add another animal at checkout. Your final price is shown before you book. A letter is
              issued only when clinically appropriate.
            </p>
          </div>
        </section>

        {/* No catch */}
        <section className="color-gradient py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div>
              <Eyebrow light>Pay only if approved</Eyebrow>
              <h2 className="heading-h2 mt-3 !text-white">
                One price.
                <br />
                What&rsquo;s the catch?
              </h2>
              <p className="mt-4 font-sans text-[19px] font-semibold leading-8 text-white">There isn&rsquo;t one. The price you see is the price you pay.</p>
            </div>
            <div className="rounded-[26px] bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-sm sm:p-8">
              <p className="font-sans text-[17px] leading-7 text-white">
                Your card is authorized when you book, to hold your appointment. You are charged only after your evaluation is completed
                and you are approved.
              </p>
              <p className="mt-4 font-sans text-[17px] leading-7 text-white">
                If your clinician does not issue a letter, you are not charged. Refund terms apply.
              </p>
              <div className="mt-7">
                <SurveyCta>See if I qualify</SurveyCta>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-24 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>How it works</Eyebrow>
              <h2 className="heading-h2 mt-3">See a licensed clinician online, without the waiting room</h2>
            </div>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative rounded-[22px] bg-background p-6 ring-1 ring-line-200">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-full bg-[#1A3D4F] text-accent">
                      <step.icon aria-hidden className="size-5" />
                    </span>
                    <span className="font-heading text-[34px] font-bold leading-none text-[#EAE5DC]">0{index + 1}</span>
                  </div>
                  <div className="mt-5 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-[#8A6A0B]">{step.when}</div>
                  <h3 className="mt-1 font-sans text-[19px] font-bold leading-7 text-[#1A3D4F]">{step.title}</h3>
                  <p className="body-text mt-2">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col items-center gap-4">
              <SurveyCta>Get started</SurveyCta>
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {["No hidden fees", "Licensed clinician evaluation", "Full refund if no letter"].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-sans text-[14px] font-semibold text-[#1A3D4F]">
                    <Check aria-hidden strokeWidth={3} className="size-4 text-[#1D6E72]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Clinicians */}
        <section id="clinicians" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
              <div className="max-w-[680px]">
                <Eyebrow>Your clinicians</Eyebrow>
                <h2 className="heading-h2 mt-3">
                  Real clinicians.
                  <br className="hidden sm:block" /> No judgment. All online.
                </h2>
                <p className="body-large mt-3">
                  You talk to a licensed professional, not a form. They listen, ask about your needs, and decide if an ESA letter is right
                  for you.
                </p>
              </div>
              <SurveyCta className="hidden lg:inline-flex">Start my evaluation</SurveyCta>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {CLINICIANS.map((person) => (
                <article key={person.name} className="overflow-hidden rounded-[24px] bg-white shadow-[0_18px_40px_-30px_rgba(26,61,79,0.55)] ring-1 ring-line-200">
                  <div className="color-gradient relative aspect-[4/3] sm:aspect-square">
                    <Image src={person.img} alt={person.name} fill quality={85} sizes="(min-width: 640px) 380px, 92vw" className="object-cover object-top" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-[24px] font-bold leading-8 text-[#1A3D4F]">{person.name}</h3>
                    <div className="mt-1 font-sans text-[15px] font-semibold leading-[22px] text-[#1D6E72]">{person.title}</div>
                    <div className="mt-3 inline-flex rounded-full bg-cream-100 px-3 py-1 font-sans text-[13px] font-bold text-[#1A3D4F]">{person.licensed}</div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 font-sans text-[14px] leading-6 text-[#6B6B6B]">
              You are matched with a clinician who is licensed in your state. Availability varies by state.
            </p>
            <div className="mt-6 lg:hidden">
              <SurveyCta className="w-full sm:w-auto">Start my evaluation</SurveyCta>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-[#1A3D4F] py-14 lg:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <h2 className="heading-h3 text-center !text-white">Why people choose My ESA Therapist</h2>
            <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="rounded-[20px] bg-white/8 p-5 text-center ring-1 ring-white/15">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-heading text-[40px] font-bold leading-none text-accent sm:text-[48px]">{stat.big}</span>
                    <span className="mt-2 block font-sans text-[16px] font-bold text-white">{stat.label}</span>
                    <span className="mt-1 block font-sans text-[14px] leading-5 text-white/80">{stat.sub}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Included */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div className="relative mx-auto aspect-[3/2] w-full max-w-[560px] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-36px_rgba(26,61,79,0.7)]">
              <Image
                src="/esa-online/esa-letter-online-herosection.webp"
                alt="A woman on a telehealth call with her dog beside her"
                fill
                quality={85}
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-cover object-right"
              />
            </div>
            <div>
              <Eyebrow>What you get</Eyebrow>
              <h2 className="heading-h2 mt-3">
                One evaluation.
                <br />
                Everything included.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {INCLUDED.map((item) => (
                  <Tick key={item}>{item}</Tick>
                ))}
              </ul>
              <div className="mt-8">
                <SurveyCta>See if I qualify</SurveyCta>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>Client stories</Eyebrow>
              <h2 className="heading-h2 mt-3">What our clients say</h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {REVIEWS.map((review) => (
                <figure key={review.name} className="flex flex-col rounded-[22px] bg-white p-6 ring-1 ring-line-200">
                  <div className="flex gap-1 text-accent" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <svg key={i} viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-4 font-sans text-[17px] leading-7 text-[#1A3D4F]">&ldquo;{review.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto pt-5 font-sans text-[15px] font-bold text-[#1D6E72]">{review.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faqs" className="scroll-mt-24 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[860px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="heading-h2 mt-3">Questions, answered</h2>
            </div>
            <div className="mt-8 space-y-3">
              {FAQS.map((faq) => (
                <details key={faq.q} className="adlp-faq group rounded-[18px] bg-background ring-1 ring-line-200">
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
          </div>
        </section>

        {/* Final call to action */}
        <section className="color-gradient py-16 lg:py-24">
          <div className="mx-auto max-w-[760px] px-4 text-center sm:px-6 lg:px-8">
            <Eyebrow light>Start here</Eyebrow>
            <h2 className="heading-h2 mt-3 !text-white">Which letter do you need?</h2>
            <div className="mt-8 grid gap-3 text-left">
              <SurveyChoice letter="esa">An ESA letter for housing</SurveyChoice>
              <SurveyChoice letter="psd">A psychiatric service dog letter</SurveyChoice>
              <SurveyChoice letter="both">Both an ESA and a PSD letter</SurveyChoice>
              <SurveyChoice>Not sure yet, help me choose</SurveyChoice>
            </div>
            <p className="mt-5 font-sans text-[15px] font-semibold text-white">Pick one to start. It takes about 4 minutes and is free to start.</p>
          </div>
        </section>
      </main>

      {/* Footer: policies only */}
      <footer className="bg-[#12303E] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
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
          <p className="mt-4 font-sans text-[13px] text-white/75">
            Questions? Call +1 (888) 412-4041 or email info@myesatherapist.com
          </p>
          <p className="mt-4 font-sans text-[13px] text-white/60">&copy; My ESA Therapist</p>
        </div>
      </footer>

      {/* Sticky action on phones and tablets */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <SurveyCta className="w-full">See if I qualify</SurveyCta>
      </div>
    </div>
  );
}
