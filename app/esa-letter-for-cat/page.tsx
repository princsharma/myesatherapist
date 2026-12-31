import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { applySheetSeo } from "@/lib/seo";
import { serializeLd } from "@/lib/site";
import { esaLetterForCatSchema } from "@/data/schemas/esaLetterForCatSchema";
import { CAT_BENEFITS, CAT_BREEDS, CAT_FAQS, CAT_RIGHTS, CAT_WHY } from "@/data/esaCatPage";
import { TopBanner } from "@/components/layout/TopBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EsaCatsHero } from "@/components/esa-cats/EsaCatsHero";
import { EsaCatsConditions } from "@/components/esa-cats/EsaCatsConditions";
import { EsaDogsBenefits, EsaDogsBreeds, EsaDogsWhy, EsaLetterDisclaimer, IconRow } from "@/components/esa-dogs/EsaDogsSections";
import { EsaOnlineHowItWorks } from "@/components/esa-online/EsaOnlineHowItWorks";
import { TherapistsSection } from "@/components/home/TherapistsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBanner } from "@/components/home/CtaBanner";

const META_TITLE = "ESA Letter for Cat From Licensed Therapists";
const META_DESCRIPTION =
  "Need an ESA letter for your cat? Connect with a licensed therapist in your state, complete an online evaluation, and explore your housing rights.";
const PAGE_URL = "https://myesatherapist.com/esa-letter-for-cat/";
const OG_TITLE = `${META_TITLE} | My ESA Therapist`;
const FEATURED_IMAGE = "https://myesatherapist.com/og/esa-letter-for-cat-1200x630.jpg";
const FEATURED_IMAGE_ALT = "Woman hugging her emotional support cat on a couch";

export const metadata: Metadata = applySheetSeo({
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  openGraph: {
    type: "website",
    siteName: "My ESA Therapist",
    locale: "en_US",
    url: PAGE_URL,
    title: OG_TITLE,
    description: META_DESCRIPTION,
    images: [{ url: FEATURED_IMAGE, width: 1200, height: 630, type: "image/jpeg", alt: FEATURED_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@MyESATherapist",
    creator: "@MyESATherapist",
    title: OG_TITLE,
    description: META_DESCRIPTION,
    images: [{ url: FEATURED_IMAGE, alt: FEATURED_IMAGE_ALT }],
  },
});

export default function EsaLetterForCatPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeLd(esaLetterForCatSchema) }}
      />
      <TopBanner />
      <Header />
      <main className="flex-1">
        <EsaCatsHero />
        <EsaDogsWhy
          description="Get personalized ESA evaluations, connect with state-licensed professionals, and enjoy convenient online consultations throughout the process."
          items={CAT_WHY}
        />
        <EsaDogsBenefits
          title="Benefits of Having an Emotional Support Cat"
          description="An emotional support cat can bring comfort, ease loneliness, reduce stress, and help people with mental health challenges."
          items={CAT_BENEFITS}
        />
        <EsaCatsConditions />
        <EsaOnlineHowItWorks
          className="bg-white"
          title="Three Steps to Get an ESA Letter for Cat Online"
          subtitle="Complete your ESA evaluation to find out if an emotional support cat letter is right for you."
          buttonText="Get Started"
          note="Not approved after your ESA evaluation? You get a full refund!"
          steps={[
            {
              image: "/esa-renewal/esa-renewal-processworks-step1.webp",
              title: "Set Up Your Appointment",
              description:
                "Create your account and choose a time that works for you to connect with a licensed mental health professional.",
            },
            {
              image: "/esa-renewal/esa-renewal-processworks-step2.webp",
              title: "Speak With Professionals",
              description:
                "During the consultation, the professional reviews your emotional and mental health concerns and assesses whether an ESA cat is appropriate.",
            },
            {
              image: "/esa-renewal/esa-renewal-processworks-step3.webp",
              title: "Clinical Determination",
              description:
                "Following the professional evaluation, if deemed appropriate by the licensed professional, emotional support animal documentation is sent directly to your email. If not, no documentation is issued.",
            },
          ]}
        />
        <section className="bg-white px-4 pb-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1062px] rounded-[20px] border-l-[5px] border-[#EFBF2F] bg-[#FEF8EC] p-6 shadow-[0px_1px_4px_rgba(0,0,0,0.06)] sm:p-8">
            <p className="body text-body-text">
              <strong className="font-bold text-primary">Note:</strong> Want to know what an ESA letter for a cat looks like? Check out a{" "}
              <Link href="/blog/esa-guide/esa-letter-sample/" className="font-semibold text-[#8A6A0B] hover:underline">
                sample ESA letter for a cat
              </Link>{" "}
              to understand what information is usually included in an ESA letter.
            </p>
          </div>
        </section>
        <TherapistsSection
          bgColor="bg-background"
          title="Our Licensed Mental Health Professionals"
          subtitle="We connect individuals with licensed mental health professionals who are qualified to conduct evaluations and provide recommendations when clinically appropriate."
          refundText="Not approved after your ESA evaluation? You get a full refund!"
        />
        <IconRow
          title="Your Emotional Support Cat Housing Rights"
          description="The Fair Housing Act may allow you to live with your emotional support cat. An emotional support animal cat letter can help you request housing support. However, an ESA letter does not guarantee access to public places and air travel."
          items={CAT_RIGHTS}
        />
        <EsaDogsBreeds
          title="Popular Breeds for Emotional Support Cats"
          description="No single cat breed is perfect for emotional support. Some breeds are friendly, gentle, and enjoy spending time with people."
          breeds={CAT_BREEDS}
        />
        <PricingSection
          heading="ESA Letter for Cat Cost and Pricing"
          descriptionOverride="Find out how much an ESA letter for your cat costs and explore straightforward pricing for your online evaluation."
          ctaHref="/pricing/"
        />
        <TestimonialsSection
          title="Loved by Emotional Support Cat Owners"
          subtitle="Here’s what clients say about their ESA evaluation."
        />
        <FaqSection
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about ESA letters for cats, eligibility, housing rules, and evaluations."
          faqs={CAT_FAQS}
          image={{
            src: "/blog-images/esa-for-autism/calico-cat-sleeping-on-a-lap.webp",
            alt: "Calico cat sleeping on a person's lap",
            position: "58% center",
          }}
        />
        <CtaBanner
          buttonHref="/pricing/"
          image="/esa-cats/cta-woman-hugging-orange-cat.webp"
          imageAlt="Woman hugging an orange tabby cat"
          className="pb-10 sm:pb-10 lg:pb-12"
        />
        <EsaLetterDisclaimer />
      </main>
      <Footer />
    </div>
  );
}
