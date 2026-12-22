import type { BlogDisclaimer } from "./blogsData";

const card = {
  label: "Important Information",
  title: "Medical Disclaimer",
  urgent:
    "**Need urgent help?** If you are in crisis or thinking about harming yourself, call or text [988](tel:988) (Suicide & Crisis Lifeline, U.S.). For a medical emergency, call [911](tel:911).",
  footer: "See our [Terms of Use](/terms-of-use/) and [Privacy Policy](/privacy-policy/).",
};

/**
 * Medical Disclaimer card for qualifying-conditions posts. The wording is the
 * reviewed depression text; only the condition name changes.
 *
 * diagnosis: "A panic disorder"; subject: "Panic disorder"; managing: "their panic disorder"
 */
export function conditionDisclaimer(diagnosis: string, subject: string, managing: string): BlogDisclaimer {
  return {
    ...card,
    intro: `This content is for general information and is not a substitute for professional medical advice. ${diagnosis} diagnosis or DSM-5-TR criteria alone does not automatically determine ESA eligibility. A licensed mental health professional must assess your individual symptoms, needs, and circumstances.`,
    items: [
      {
        title: `${subject} doesn't stay contained to one part of your life.`,
        text: `It shows up at work, school, in relationships, and at home. A lot of people managing ${managing} lean on an emotional support animal as one piece of a bigger mental health treatment plan. An ESA is not a fix, just something steady to hold onto throughout the course of treatment.`,
      },
      {
        title: "An ESA isn't a service dog or a pet.",
        text: "No task training or special skills are required to be an ESA. The animal is there for emotional comfort and regulation, plain and simple. But if you want the legal protections that come with an ESA, you will need a formal assessment and recommendation from a licensed mental health professional first.",
      },
    ],
  };
}

/** PTSD keeps its own reviewed wording, which differs slightly from the shared text. */
export const ptsdDisclaimer: BlogDisclaimer = {
  ...card,
  intro:
    "This content is for general information and is not a substitute for professional medical advice. A PTSD diagnosis or DSM-5-TR criteria alone does not automatically determine ESA eligibility. A licensed mental health professional must assess your individual symptoms, needs, and circumstances.",
  items: [
    {
      title: "PTSD doesn't stay contained to one part of your life.",
      text: "It shows up at work, school, in relationships, and even at home. A lot of people managing their PTSD lean on an emotional support animal as one piece of a bigger mental health treatment plan; an ESA is not a fix, just something steady to hold onto throughout the course of treatment.",
    },
    {
      title: "An ESA isn't a service dog.",
      text: "No task training or special skills are required. The animal is there for comfort and regulation, plain and simple. But if you want the legal protections that come with an ESA, you will need a recommendation from a licensed mental health professional first.",
    },
  ],
};

/** Shown on every post outside Qualifying Conditions unless the post sets its own. */
export const generalDisclaimer: BlogDisclaimer = {
  ...card,
  footer: undefined,
  intro:
    "The information provided in this article is intended for general educational purposes and should not be considered a substitute for professional medical advice, diagnosis, or treatment. Always seek guidance from a qualified healthcare professional regarding any medical or mental health concerns.",
  items: [],
  urgent:
    "For immediate mental health crisis support, contact the [988](tel:988) Suicide & Crisis Lifeline by calling or texting any time of day or night.",
};
