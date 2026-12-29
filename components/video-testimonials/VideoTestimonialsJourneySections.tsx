import React from "react";
import { WhyChooseUs, type WhyChooseFeature } from "@/components/home/WhyChooseUs";
import { EsaOnlineHowItWorks, type HowItWorksStep } from "@/components/esa-online/EsaOnlineHowItWorks";

const CLIENT_VALUES: WhyChooseFeature[] = [
  {
    icon: "/esa-icons/icon-34.svg",
    title: "24/7 Customer Support",
    description:
      "Getting help when questions come up makes a difference. Clients appreciate having access to support whenever they need assistance with the process.",
  },
  {
    icon: "/esa-icons/icon-27.svg",
    title: "Regular Application Updates",
    description:
      "Clear communication at every stage helps clients stay informed about their application status, upcoming appointments, and the next steps in the process.",
  },
  {
    icon: "/esa-icons/icon-33.svg",
    title: "Direct Access to Licensed Professionals",
    description:
      "Clients value having their circumstances reviewed by a mental health professional licensed in their state via audio or video call, rather than receiving a generic or automated assessment.",
  },
  {
    icon: "/esa-icons/icon-21.svg",
    title: "Transparent Pricing",
    description:
      "Knowing how much the ESA letter will cost in advance helps clients make informed decisions. Clients value clear pricing without hidden fees or unexpected charges.",
  },
];

const PROCESS_STEPS: HowItWorksStep[] = [
  {
    image: "/esa-renewal/esa-renewal-processworks-step1.webp",
    title: "Tell Us About Your ESA Needs",
    description:
      "Complete the online application with your basic information and details about your need for an emotional support animal to help us understand your situation better.",
  },
  {
    image: "/esa-renewal/esa-renewal-processworks-step2.webp",
    title: "Speak With a State-Licensed Professional",
    description:
      "Attend an individual audio or video consultation with a mental health professional licensed in your state. They will discuss your circumstances and evaluate your need for an ESA.",
  },
  {
    image: "/esa-renewal/esa-renewal-processworks-step3.webp",
    title: "Receive Your Evaluation Results",
    description:
      "After the consultation, the professional will let you know whether an ESA letter is appropriate. If recommended, your documentation will be mailed to you and made available on your online portal. If you don’t qualify, you won’t be charged.",
  },
];

export function VideoTestimonialsValuesSection() {
  return (
    <WhyChooseUs
      bgColor="bg-white"
      title="What Clients Value Most About Their ESA Journey with Us"
      subtitle="Every client’s ESA journey is different, but having clear information and helpful guidance during the evaluation process can make the experience easier. Here’s what clients value most about their experience with My ESA Therapist."
      features={CLIENT_VALUES}
    />
  );
}

export function VideoTestimonialsProcessSection() {
  return (
    <EsaOnlineHowItWorks
      title="How the ESA Evaluation and Letter Process Works"
      subtitle="The ESA evaluation process at My ESA Therapist follows three straightforward steps. From submitting your application to receiving your documentation, here’s a closer look at how each step works."
      steps={PROCESS_STEPS}
      note=""
      wrapTitles
    />
  );
}
