import type { BlogArticle } from "./blogsData";
import { areOnlineEsaLettersLegitSchema } from "./schemas/areOnlineEsaLettersLegitSchema";
import { canLandlordContactTherapistSchema } from "./schemas/canLandlordContactTherapistSchema";
import { howToGetAnEsaLetterOnlineSchema } from "./schemas/howToGetAnEsaLetterOnlineSchema";
import { esaLetterScamsSchema } from "./schemas/esaLetterScamsSchema";
import { howToSocializeYourEsaSchema } from "./schemas/howToSocializeYourEsaSchema";
import { catAndWorthPosts } from "./blogPostsCatAndWorth";
import { evaluationPrivacyPosts } from "./blogPostsEvaluationPrivacy";
import { instantVeteransAutismPosts } from "./blogPostsInstantVeteransAutism";
import { movingExpireOcdPosts } from "./blogPostsMovingExpireOcd";
import { publicAndTherapistPosts } from "./blogPostsPublicAndTherapist";
import { thirtyDayEsaRuleSchema } from "./schemas/thirtyDayEsaRuleSchema";
import { trainEsaAroundGuestsSchema } from "./schemas/trainEsaAroundGuestsSchema";
import { moreThanOneEsaSchema } from "./schemas/moreThanOneEsaSchema";
import { whatIsAnEsaLetterSchema } from "./schemas/whatIsAnEsaLetterSchema";

const EVALUATION_HREF = "https://myesatherapist.videovisitmd.com/f/vshop-signIN?straitTo=schedule";

const allyson = {
  name: "Allyson Valley",
  title: "Mental Health Writer & Research Contributor",
  credentials: "Ph.D., LPC",
  image: "/blogs/blogs-trustbar-author.webp",
  bio: "I’m a Licensed Professional Counselor (LPC-MHSP), Ph.D. in Counselor Education & Supervision, with over six years of experience leading and delivering care across crisis services, behavioral health programs, and healthcare systems.",
  role: "Written by",
};

const maxPhillips = {
  name: "Max Phillips",
  credentials: "MSW, LCSW",
  image: "/blogs/blogs-medical-reviewer.webp",
  linkedin: "https://www.linkedin.com/in/max-phillips-883485a5/",
};

const heroes = {
  heroImageMobile: "/hero-image-for-mobile-all.webp",
  heroImageTablet: "/blogs/blog-hero-section-tablet.webp",
  heroImageDesktop: "/blogs/blog-hero-section.webp",
};

const bottomCta = {
  title: "Ready to Explore ESA Evaluation?",
  description:
    "Connect with licensed mental health professionals who can evaluate your needs and provide a legitimate ESA letter if you qualify.",
  buttonText: "Start Your ESA Evaluation Now",
  buttonHref: EVALUATION_HREF,
};

const published = "November 27, 2026";
const publishedDec = "December 7, 2026";
const publishedDec16 = "December 16, 2026";
const publishedDec18 = "December 18, 2026";
const publishedDec22 = "December 22, 2026";
const publishedDec28 = "December 28, 2026";

export const DOC_BLOG_POSTS: BlogArticle[] = [
  {
    id: "are-online-esa-letters-legit",
    slug: "are-online-esa-letters-legit",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/are-online-esa-letters-legit/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/are-online-esa-letters-legit/",
    schema: areOnlineEsaLettersLegitSchema,
    title: "Are Online ESA Letters Legit? How to Spot a Legitimate Provider",
    cardTitle: "Are Online ESA Letters Legit? How to Spot a Legitimate Provider",
    metaTitle: "Are Online ESA Letters Legit? How to Spot a Provider - My ESA Therapist",
    metaDescription:
      "Not sure if an online ESA letter is real? See the 6 signs of a legitimate provider, common red flags, and how telehealth evaluations work.",
    ogTitle: "Are Online ESA Letters Legit? How to Spot a Real Provider",
    ogDescription:
      "Not sure if an online ESA letter is real? See the 6 signs of a legitimate provider, common red flags, and how telehealth evaluations work.",
    shortDescription:
      "Online ESA letters can be legitimate when issued by qualified healthcare professionals after an individualized evaluation of a person's disability-related needs. Choosing a trustworthy provider involves checking professional credentials, assessment procedures, pricing, privacy practices, and licensing requirements. It is also important to recognize fake ESA websites, understand telehealth rules, and know what a valid ESA letter should include.",
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: published },
    publishDate: published,
    lastUpdated: published,
    cardImage: "/blog-images/are-online-esa-letters-legit/telehealth-esa-evaluation-at-home.webp",
    ...heroes,
    keyHighlights: [
      "You can trust online ESA letter companies that conduct genuine evaluations with qualified healthcare professionals licensed in your state.",
      "Verify credentials, the evaluation process, privacy practices, and pricing before you book.",
      "Avoid companies that promise guaranteed approval or sell instant certificates without an assessment.",
      "A telehealth visit can count when the professional is licensed where you live and follows applicable rules.",
      "There is no official federal ESA registration database or government-issued ESA ID card required for housing.",
    ],
    questionCallout: {
      question: "Can I trust online ESA letter companies?",
      answer:
        "Yes, you can trust online ESA letter companies that conduct genuine ESA letter evaluations with qualified healthcare professionals licensed in your state. Before choosing a provider, verify their credentials, evaluation process, privacy practices, and pricing. Avoid companies that promise guaranteed approval or sell instant certificates without an assessment.",
    },
    introParagraphs: [
      "Getting an emotional support animal (ESA) letter online can be convenient, especially if visiting a healthcare professional in person isn't easy. But with so many websites offering instant approvals, certificates, and ESA registrations, it's natural to wonder which services you can trust.",
      "So, are online ESA letters legit? Yes, they can be. An [ESA letter online](/esa-letter-online/) may be legitimate when an appropriately licensed and qualified healthcare professional evaluates your individual circumstances and determines that an emotional support animal may help with your disability-related needs.",
      "However, not every website follows this evaluation process and standard. Some focus more on selling certificates than providing proper healthcare evaluations. Before choosing an online ESA service, it's worth knowing what separates a legitimate provider from a questionable one.",
    ],
    introImage: {
      src: "/blog-images/are-online-esa-letters-legit/telehealth-esa-evaluation-at-home.webp",
      alt: "Woman on a laptop at a kitchen table while a dog sleeps beside her",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "areonlineesaletterslegitimate", label: "Are Online ESA Letters Legitimate?" },
      { id: "sixsigns", label: "6 Signs of a Legitimate Online ESA Provider" },
      { id: "redflags", label: "Red Flags: How to Spot Fake ESA Letter Websites" },
      { id: "telehealthesaevaluation", label: "Does a Telehealth ESA Evaluation Count?" },
      { id: "legitimateesaletter", label: "What Should a Legitimate ESA Letter Include?" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "areonlineesaletterslegitimate",
        title: "Are Online ESA Letters Legitimate?",
        paragraphs: [
          "An ESA letter isn't automatically fake just because you received it online. Licensed healthcare professionals can conduct telehealth consultations and provide documentation when appropriate, provided they follow the state licensing and professional requirements that apply to their practice.",
          "What matters is how the letter is issued. During a genuine evaluation, a professional should take time to understand your mental health disability needs, discuss how they affect your daily life, and consider whether an emotional support animal could provide meaningful support in managing your symptoms.",
          "This is different from websites that promise instant approval after a short questionnaire and payment. Oftentimes, these services provide a letter without specific details about you or your animal. Housing providers can often identify these non-specific letters, which can lead to an ESA accommodation denial.",
          "For housing requests, an ESA letter may support a reasonable accommodation request under the Fair Housing Act (FHA). However, receiving a letter doesn't guarantee approval in all housing situations. Housing providers may assess whether the documentation reliably establishes a disability-related need when that need isn't already apparent or known.",
        ],
      },
      {
        id: "sixsigns",
        title: "6 Signs of a Legitimate Online ESA Provider",
        paragraphs: [
          "Before booking an ESA evaluation, take a closer look at the service you're considering. These six signs can help you make a more informed decision before you spend money on an evaluation.",
        ],
        subsections: [
          {
            title: "Qualified Healthcare Professionals",
            paragraphs: [
              "Check the credentials of who will conduct your evaluation. A legitimate provider should involve an appropriately qualified healthcare professional, such as a licensed mental health professional or another healthcare provider working within their professional scope.",
              "Look for their name, qualifications, and license details. You can also verify their credentials through the relevant state licensing board, as well as through the National Provider Identifier (NPI) registry. All licensed healthcare providers have and maintain an NPI, and the lookup is free to use.",
            ],
          },
          {
            title: "An Individualized Evaluation",
            paragraphs: [
              "A genuine ESA letter or recommendation should never be guaranteed before an evaluation.",
              "The healthcare professional should understand your mental health concerns, how they affect your everyday activities, and whether an emotional support animal may help with your disability-related needs.",
              "The process may include a video consultation, phone appointment, or review of relevant health information. A basic online quiz followed by instant approval isn't a substitute for professional assessment.",
            ],
          },
          {
            title: "A Clearly Explained Assessment Process",
            paragraphs: [
              "You should know what happens before paying for an evaluation. A reliable provider explains how their evaluations work, who conducts them, what information you may need prior to the appointment, and when documentation might be available.",
              "The service should also explain what happens if the professional determines that you don't qualify. Avoid websites that make approval sound automatic or guaranteed.",
            ],
          },
          {
            title: "Transparent Pricing",
            paragraphs: [
              "Check the complete [cost of esa letter](/pricing/) before booking. Find out whether the advertised price includes the consultation, any additional follow-up appointments, and written documentation, if recommended.",
              "Cancellation and refund policies should also be easy to find. Be cautious of services that advertise unusually low prices but reveal additional charges later. Some ESA letter providers are able to bill the evaluation through health insurance; your healthcare provider should be able to provide clarity on billing processes.",
            ],
          },
          {
            title: "Proper Privacy Practices",
            paragraphs: [
              "An ESA evaluation may involve sensitive information about your mental health and personal experiences. Before submitting any details, read the provider's privacy policy. If meeting virtually, the evaluation should take place over HIPAA-compliant software. If the provider is using an AI note-taker or recorder, this should also be disclosed and consented to. Meeting recording must be explicitly disclosed at the start of the visit, and consent for recording can be withdrawn at any time.",
              "You should understand how your information is collected, stored, used, and shared by the provider as well as the organization they work for. Avoid services that request personal health information without explaining how they handle it.",
            ],
          },
          {
            title: "No Guaranteed Approval",
            paragraphs: [
              "A responsible healthcare professional considers your individual situation and disability needs before making an ESA recommendation.",
              "If an evaluation doesn't support an ESA accommodation, the professional should explain their determination and the accommodation outcome rather than issue an approval letter simply because you've paid.",
              "A website promising approval to every applicant is a warning sign that it is not a legitimate service with true ESA protections.",
            ],
          },
        ],
      },
      {
        id: "redflags",
        title: "Red Flags: How to Spot Fake ESA Letter Websites",
        paragraphs: [
          "Some websites make getting an ESA letter sound incredibly easy. While online consultations can be convenient, certain promises deserve extra attention.",
          "Watch out for:",
        ],
        listItems: [
          "**Guaranteed Approval:** Promises that everyone will receive an ESA letter.",
          "**Instant Certificates:** Offers documentation you can purchase without a meaningful evaluation.",
          "**Missing Credentials:** Doesn't identify the healthcare professionals involved in the assessment process.",
          "**No Consultation:** Collects payment without an appropriate professional assessment prior to granting an ESA letter.",
          "**Fake Registration Claims:** Suggests that buying an ESA certification or registration number creates legal rights; there is no state or national ESA registry.",
          "**Hidden Charges:** Adds unexpected fees after initial payment.",
        ],
        afterListParagraphs: [
          "Remember, there is [no official federal ESA registration](/blog/esa-guide/is-esa-registration-legit/) database or government-issued ESA ID card required for housing accommodation purposes. Buying a registration package doesn't independently establish a disability-related need.",
        ],
      },
      {
        id: "telehealthesaevaluation",
        title: "Does a Telehealth ESA Evaluation Count?",
        paragraphs: [
          "Yes. A telehealth consultation can be a legitimate way to discuss your need for an emotional support animal. Typically, the evaluator needs to be licensed in the state in which you reside. Sometimes healthcare providers are licensed in multiple states, which can help when it comes to moving with an ESA across state lines.",
          "The fact that an appointment happens online rather than in an office doesn't automatically make the resulting ESA documentation invalid. What matters is whether the professional is qualified, follows applicable licensing requirements, and has enough information to make an informed assessment.",
          "Some states have additional rules concerning telehealth services and ESA documentation. For example, the state of California requires the individual pursuing ESA accommodations to have a 30-day clinical relationship with their evaluator. Check the requirements that apply where you live before choosing a provider.",
        ],
      },
      {
        id: "legitimateesaletter",
        title: "What Should a Legitimate ESA Letter Include?",
        paragraphs: [
          "If a healthcare professional determines that an ESA is appropriate, they may provide documentation supporting your need for a housing accommodation.",
          "Many people wonder [what a legitimate ESA letter looks like](/blog/esa-guide/esa-letter-sample/). Depending on the circumstances, the ESA letter may include:",
        ],
        listItems: [
          "Your name.",
          "The professional's name and credentials.",
          "Professional letterhead.",
          "Relevant contact and license information.",
          "Confirmation of a disability-related need for an assistance animal.",
          "The professional's signature and date, as well as the date of the assessment, if different.",
        ],
        afterListParagraphs: [
          "A housing provider generally doesn't need your complete medical history or specific diagnosis simply to assess an ESA accommodation request.",
          "Under the Fair Housing Act, qualifying individuals may request reasonable accommodation to keep an assistance animal in housing, including properties with no-pets policies. Certain exceptions apply, and a letter doesn't guarantee approval by a housing provider.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can landlords reject online ESA letters?",
        a: "A landlord shouldn't reject documentation simply because it was obtained online. However, they may assess whether it reliably establishes a disability-related need when that need isn't apparent or already known. Remember, an ESA letter that is not specific to you and your ESA may not provide any legal housing protections.",
      },
      {
        q: "Are ESA registration certificates legally required?",
        a: "No. Federal law doesn't require an emotional support animal to have a registration certificate, ID card, or registration number. Purchasing these items doesn't automatically establish housing rights and provides no additional legal protections.",
      },
      {
        q: "Can I get a legitimate ESA letter through a video consultation?",
        a: "Yes. A video consultation can be part of a legitimate evaluation when an appropriately qualified professional assesses your individual circumstances and follows applicable licensing requirements. The evaluation must take place on HIPAA-compliant telehealth software.",
      },
      {
        q: "How can I verify an ESA provider's state license?",
        a: "Ask for the professional's full name, license type, and license number. You can check these details through the official licensing board for the relevant state. You can also check their information through the National Provider Identifier (NPI) registry.",
      },
      {
        q: "Does a legitimate ESA letter guarantee housing accommodation approval?",
        a: "No. A letter may support a reasonable accommodation request, but the housing provider can assess it under applicable fair housing laws and recognized exceptions.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle: "Find quick answers to common questions about online ESA letters, legitimate providers, and how to verify an ESA letter.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "how-to-get-an-esa-letter-online",
    slug: "how-to-get-an-esa-letter-online",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/how-to-get-an-esa-letter-online/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/how-to-get-an-esa-letter-online/",
    schema: howToGetAnEsaLetterOnlineSchema,
    title: "How to Get an ESA Letter Online: Step-by-Step Guide",
    cardTitle: "How to Get an ESA Letter Online: Step-by-Step Guide",
    metaTitle: "How to Get an ESA Letter Online: Step-by-Step Guide | My ESA Therapist",
    metaDescription:
      "Not sure where to start with an ESA letter? This guide walks you through eligibility, choosing a provider, your evaluation, and next steps.",
    ogTitle: "How to Get an ESA Letter Online: Step-by-Step Guide | My ESA Therapist",
    ogDescription:
      "Not sure where to start with an ESA letter? This guide walks you through eligibility, choosing a provider, your evaluation, and next steps.",
    shortDescription:
      "Requesting an ESA letter online involves checking your eligibility, choosing a legitimate provider, attending an evaluation with a qualified healthcare professional, and receiving documentation if you qualify. The process also includes reviewing your letter for accuracy and submitting it to your housing provider to request an accommodation under the Fair Housing Act (FHA).",
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: published },
    publishDate: published,
    lastUpdated: published,
    cardImage: "/blog-images/how-to-get-an-esa-letter-online/reviewing-esa-housing-letter.webp",
    ...heroes,
    keyHighlights: [
      "You may receive an ESA letter online the same day if an appointment is available and the professional determines that you qualify.",
      "Some states require an established clinical relationship before issuing an ESA letter, so same-day approval isn't always possible.",
      "A real evaluation is a consultation with a licensed provider, not a form or instant approval after payment.",
      "Review the letter for your name, the professional's license number, and a disability-related need before you submit it.",
      "An ESA letter supports a housing request. It does not guarantee approval.",
    ],
    questionCallout: {
      question: "Can I get an ESA letter online on the same day?",
      answer:
        "Yes, you may receive an ESA letter online on the same day if an appointment is available and the healthcare professional determines that you qualify. However, some states require an established clinical relationship before issuing an ESA letter, so same-day approval isn't always possible or guaranteed.",
    },
    introParagraphs: [
      "Emotional support animals (ESAs) can make a real difference for people dealing with certain mental health conditions or disabilities. Their companionship may offer comfort, emotional reassurance, and support with everyday challenges. However, simply having a pet doesn't make it an emotional support animal. A person must first be evaluated to determine whether they meet the requirements for an eligible disability and that the animal provides support in managing the disability.",
      "If you're wondering how to get an ESA letter for housing, you may be able to complete the evaluation online through a qualified healthcare professional. Knowing who to contact, what information you may need, and how the process works can help you get started without confusion.",
    ],
    introImage: {
      src: "/blog-images/how-to-get-an-esa-letter-online/reviewing-esa-housing-letter.webp",
      alt: "Man reviewing housing papers at a desk with an orange cat nearby",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "whatisanesaletter", label: "What Is an ESA Letter?" },
      { id: "howdoget", label: "How Do I Get an ESA Letter Online?" },
      { id: "identifylegitimate", label: "How to Identify a Legitimate ESA Letter Online" },
      { id: "howlong", label: "How Long Does It Take to Get an ESA Letter?" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "whatisanesaletter",
        title: "What Is an ESA Letter?",
        paragraphs: [
          "An ESA letter is a signed healthcare document from a qualified healthcare professional explaining why someone needs an emotional support animal in managing their disability. Unlike service animals, ESAs don't need specialized training or the ability to complete specific tasks in order to provide emotional support.",
          "These letters are most commonly used when requesting housing accommodations under the Fair Housing Act (FHA). For example, if your rental property has a no-pets policy, an ESA letter may help support your request to live with your animal. ESAs are not considered pets and therefore landlord pet policies and property pet fees typically do not apply.",
          "It's important to remember that an ESA letter doesn't give your animal access to every public place. Emotional support animals also aren't considered service animals under the Americans with Disabilities Act (ADA), so they don't have the same public-access rights.",
        ],
      },
      {
        id: "howdoget",
        title: "How Do I Get an ESA Letter Online?",
        paragraphs: [
          "Getting an ESA letter online can be convenient for people who prefer remote consultations, have difficulty leaving their home, or do not have access to an in-person provider. Here is how the process generally works.",
        ],
        subsections: [
          {
            title: "Step 1: Find Out If You May Qualify for an ESA",
            paragraphs: [
              "Before starting the process, take some time to understand whether an emotional support animal could help with your disability-related needs.",
              "People living with certain mental health conditions may benefit from an ESA. These may include:",
            ],
            listItems: [
              "Anxiety disorders",
              "Depression",
              "Post-traumatic stress disorder (PTSD)",
              "Certain mood disorders",
              "Other qualifying mental or emotional conditions",
            ],
            afterListParagraphs: [
              "However, having a diagnosis doesn't automatically make you eligible for an ESA accommodation. What matters is whether your condition substantially affects one or more major daily living activities and whether an emotional support animal could provide support related to your disability. Evaluations also consider your ability to effectively care for the ESA.",
            ],
          },
          {
            title: "Step 2: Choose a Trusted Online ESA Service",
            paragraphs: [
              "If you'd rather complete the process online, take time to find a service that connects you with a qualified healthcare professional for an audio-visual telehealth evaluation. A genuine ESA evaluation should involve a real consultation with a live provider, not just a form or instant approval upon payment.",
              "Before choosing a provider, check a few things:",
            ],
            listItems: [
              "Does the service work with qualified, licensed healthcare professionals?",
              "Is the professional licensed to provide services in your state?",
              "Do they have an active license to practice?",
              "Does the process include an actual audio-visual consultation?",
              "How does the provider protect your personal and medical information?",
              "Are the fees and evaluation process clearly explained?",
            ],
            afterListParagraphs: [
              "Be careful with websites promising guaranteed ESA letter approval or selling certificates and registration numbers without a proper evaluation. There is no state, national, or federal registry for ESAs.",
            ],
          },
          {
            title: "Step 3: Attend Your ESA Evaluation",
            paragraphs: [
              "Once you've chosen a provider, the next step is to speak with a licensed healthcare professional. They'll want to understand your mental health symptoms, what struggles you experience in your daily life, and how an emotional support animal might help in managing them.",
              "Be open about your experiences and answer questions honestly. The more clearly you explain your situation, the better the professional can understand your needs.",
              "Depending on the provider and your circumstances, the appointment may take place through a HIPAA-compliant video consultation or another appropriate telehealth method.",
            ],
          },
          {
            title: "Step 4: Find Out If You Qualify",
            paragraphs: [
              "After your evaluation, the healthcare professional will review your circumstances and decide whether an ESA recommendation is appropriate for your situation.",
              "If they determine that you meet the relevant requirements, they may issue an ESA letter explaining your disability-related needs for an emotional support animal. If you don't meet the criteria, they should not issue a letter simply because you've requested one.",
              "Keep in mind that an online quiz, payment, or self-reported diagnosis cannot replace an individual evaluation by a qualified professional. Furthermore, a generic letter that does not discuss your disability symptoms and your potential ESA often will not meet legal requirements for the accommodation.",
            ],
          },
          {
            title: "Step 5: Receive and Review Your ESA Letter",
            paragraphs: [
              "If you qualify, your healthcare professional may issue an ESA letter based on your evaluation. Before submitting the letter to a housing provider, check that all the details are correct.",
              "For housing requests, the letter must include:",
            ],
            listItems: [
              "Your name and relevant disability details, such as symptoms.",
              "The professional's name and credentials, including their license number.",
              "Confirmation of your disability-related need for an ESA.",
              "The professional's contact information, where appropriate.",
            ],
            afterListParagraphs: [
              "Your letter should reflect your actual evaluation. You generally don't need to share your complete medical history or disclose your specific diagnosis to request an ESA housing accommodation.",
            ],
          },
          {
            title: "Step 6: Submit Your Letter for Housing Accommodation",
            paragraphs: [
              "Once you have your ESA letter, contact your landlord or housing provider to request an ESA accommodation.",
              "Under the Fair Housing Act, eligible individuals may request permission to live with an assistance animal, even in properties with a no-pets policy. Your housing provider may ask for supporting information if your disability-related need isn't already apparent.",
              "Keep a copy of your letter and all related communication with your landlord regarding the request. Remember, an ESA letter supports your request, but approval depends on the applicable state requirements and an individual review of the request.",
            ],
          },
        ],
      },
      {
        id: "identifylegitimate",
        title: "How to Identify a Legitimate ESA Letter Online",
        paragraphs: [
          "Not every website offering ESA letters is trustworthy. Some sell certificates or ID cards without involving a qualified healthcare professional evaluation. Before choosing a service, watch out for these red flags:",
        ],
        listItems: [
          "Guaranteed approval without an evaluation.",
          "Instant letters issued just after payment.",
          "No details about the evaluating professional.",
          "Claims that ESA registration or ID cards provide legal housing rights.",
          "Hidden charges or unclear fees.",
        ],
        afterListParagraphs: [
          "Remember, there is [no official federal ESA registry](/blog/esa-guide/is-esa-registration-legit/) or government-issued certification required under the Fair Housing Act. Online evaluations can be legitimate, but they must involve a qualified professional who can properly assess your disability needs. Simply buying a letter, certificate, or registration online isn't enough.",
        ],
      },
      {
        id: "howlong",
        title: "How Long Does It Take to Get an ESA Letter?",
        paragraphs: [
          "The time required depends on the provider, appointment availability, and your individual circumstances. Some evaluations may be completed quickly, while others require additional appointments or follow-ups. For example, to get an [ESA letter in California](/esa-letter-california/), it is required for the individual applying for the ESA to maintain a 30-day clinical relationship with their evaluator.",
          "If you need an ESA letter for housing, it's best to start early so there's enough time for your housing provider to review your request.",
          "Don't rush the process just to get a letter quickly. A proper evaluation matters more than a fast approval. By doing the process right, you are best setting yourself up for a smooth transition into ESA accommodation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get an ESA letter online?",
        a: "Yes. You can get an ESA letter through a legitimate online healthcare service if a qualified professional evaluates your circumstances and determines that you have a disability-related need for an emotional support animal.",
      },
      {
        q: "How do I qualify for an ESA letter?",
        a: "You must meet the applicable disability requirements and have a disability-related need for an ESA. A qualified healthcare professional can evaluate your situation and determine whether an ESA recommendation is appropriate.",
      },
      {
        q: "Are online ESA letters legitimate?",
        a: "Yes, they can be. The important thing is that the letter comes from a qualified healthcare professional following a genuine evaluation. Buying an ESA certificate or registration without an assessment doesn't establish eligibility.",
      },
      {
        q: "Does an ESA letter expire?",
        a: "The Fair Housing Act doesn't set a universal expiration date for ESA letters. However, housing providers may ask for updated information when there are reasonable grounds to believe the existing documentation no longer reflects your needs.",
      },
      {
        q: "Does an ESA letter guarantee housing approval?",
        a: "No. An ESA letter supports your accommodation request, but it doesn't guarantee approval. Housing providers can review the request under applicable fair housing laws and consider any legally recognized exceptions, such as undue financial burden or major changes to the property infrastructure.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle: "Get quick answers about how to get an ESA letter online, eligibility requirements, and the evaluation process.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "train-esa-around-guests-and-strangers",
    slug: "train-esa-around-guests-and-strangers",
    categorySlug: "esa-training",
    url: "/blog/esa-training/train-esa-around-guests-and-strangers/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-training/train-esa-around-guests-and-strangers/",
    schema: trainEsaAroundGuestsSchema,
    title: "Teaching Your ESA to Behave Around Guests and Strangers",
    cardTitle: "Teaching Your ESA to Behave Around Guests and Strangers",
    metaTitle: "How to Train Your ESA Around Guests | My ESA Therapist",
    metaDescription:
      "Help your emotional support animal feel comfortable around visitors. Practice 5-10 minutes a day with doorbell drills, calm greetings, and rewards.",
    ogTitle: "Teaching Your ESA to Stay Calm Around Guests and Strangers",
    ogDescription:
      "Doorbell barking, jumping, or hiding? Here's how to help your ESA feel comfortable around visitors with patient, positive training.",
    shortDescription:
      "Teaching your ESA to behave around guests and strangers involves building confidence in the animal, encouraging calm greetings between parties, and reducing unwanted behaviors in the animal like barking and jumping. With patience, consistent training, and positive reinforcement, you can help your animal feel more comfortable around unfamiliar people while respecting its own boundaries.",
    category: "ESA Training",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: published },
    publishDate: published,
    lastUpdated: published,
    cardImage: "/blog-images/train-esa-around-guests-and-strangers/esa-sitting-for-guest-at-door.webp",
    ...heroes,
    keyHighlights: [
      "Practice with your ESA for 5–10 minutes daily, starting with doorbell sounds and sitting when someone approaches.",
      "Reward calm behavior at the door and polite greetings with all four paws on the floor.",
      "Let your ESA approach new people at its own pace, and keep a quiet place where it can retreat.",
      "Ask every guest to follow the same rules. Mixed signals make the training harder.",
      "If your ESA lunges, shows extreme fear, or tries to bite, consult a veterinarian or qualified animal behaviorist.",
    ],
    questionCallout: {
      question: "How often should I practice guest training with my ESA?",
      answer:
        "Practice with your ESA for 5–10 minutes daily. Start with simple exercises, such as responding calmly to doorbell sounds or sitting when someone approaches. Gradually introduce new situations and people as your animal becomes more comfortable. Short, consistent sessions can help reinforce good behavior without overwhelming your ESA. Consistent exposure to the same stimuli will reduce the stress and excitement associated with the triggers.",
    },
    introParagraphs: [
      "Having guests over should feel enjoyable, not like something you worry about because of how your emotional support animal (ESA) will react. Afterall, your ESA is there to help alleviate mental health distress and disability, not contribute to it. Maybe your ESA dog starts barking as soon as the doorbell rings, jumps on visitors, or gets too excited when someone walks in. Your ESA cat might do the opposite and hide under the bed until everyone leaves. These little moments can make having people over harder than it needs to be, creating stress for the animal as well as the ESA owner.",
      "Your ESA might be perfectly relaxed around people they know but act differently around strangers. New voices, unfamiliar smells, sudden movements, and changes in their usual surroundings can make them nervous or overly excited.",
      "With a little patience and regular practice, you can help your ESA feel more at ease when visitors come over, whether they are friends or strangers. You don't have to make your animal friendly with everyone or expect them to greet every guest. What matters is helping them feel comfortable and regulated, giving them space when needed, and teaching them to stay calm around new people so they can continue to help, providing emotional support rather than stress.",
    ],
    introImage: {
      src: "/blog-images/train-esa-around-guests-and-strangers/esa-sitting-for-guest-at-door.webp",
      alt: "Woman asking a dog to sit on a mat while a guest waits at the door",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "whytrain", label: "Why It's Important to Train Your ESA Around Guests" },
      { id: "howtotrain", label: "How to Train Your ESA to Behave Around Guests and Strangers" },
      { id: "commonmistakes", label: "Common Mistakes to Avoid" },
      { id: "howlong", label: "How Long Does It Take?" },
      { id: "finalthoughts", label: "Final Thoughts" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "whytrain",
        title: "Why It's Important to Train Your ESA Around Guests",
        paragraphs: [
          "Your emotional support animal provides comfort and companionship. But when your animal barks at every visitor, jumps on people, or gets worked up whenever someone enters your home, it can make social situations stressful for everyone, including you. Understanding [common ESA training myths](/blog/esa-training/esa-training-myths/) can also help you set realistic expectations about your animal's behavior.",
          "A little training can make a big difference. Helping your ESA learn how to behave around guests can make visits easier and help your animal:",
        ],
        listItems: [
          "Feel less nervous around unfamiliar people.",
          "Stay calmer when the doorbell rings, or someone knocks.",
          "Avoid jumping on visitors or barking excessively.",
          "Get used to meeting new people without feeling overwhelmed, aggressive, or skittish.",
          "Settle back into their normal routine faster and easier when guests are around.",
        ],
        afterListParagraphs: [
          "Keep in mind that your ESA does not have to greet everyone who walks through the door. Some animals need more time to warm up to strangers, while others prefer to keep their distance. Respecting that space is just as important as teaching good behavior.",
        ],
      },
      {
        id: "howtotrain",
        title: "How to Train Your ESA to Behave Around Guests and Strangers?",
        paragraphs: [
          "Helping your ESA feel comfortable around unfamiliar people takes time, patience, and consistent practice. Teaching your ESA [basic commands](/blog/esa-training/8-basic-obedience-commands-every-esa-should-know/) can be quite helpful when they are around unknown people and new faces. The following training tips can help you encourage polite greetings, reduce unwanted overwhelmed reactions, and make visitors feel more comfortable around your animal.",
        ],
        subsections: [
          {
            title: "Teach Your ESA to Stay Calm When Someone Knocks",
            paragraphs: [
              "Some animals start barking or rushing to the door the moment they hear a knock or doorbell. To help your ESA stay calm, practice these sounds with someone your animal knows, or even just with yourself and your ESA.",
              "Ask them to knock gently while you reward your ESA for staying on their bed or mat. Repeat this exercise and slowly introduce louder knocks and doorbell sounds. Consistency is key. The more exposure to the sound, the faster the ESA will become desensitized and accustomed to it.",
              "If your ESA gets too excited, don't rush to open the door. Use a leash or baby gate to keep things under control until your animal settles down. Notice your own stress reactions, and focus on keeping a steady and firm tone of voice and a normal speaking volume.",
            ],
          },
          {
            title: "Encourage Polite Greetings Instead of Jumping",
            paragraphs: [
              "Jumping is one of the most common ways animals show excitement when someone arrives, but it can make guests uncomfortable and may even knock someone over. Sometimes animals that are startled by sudden movement, such as someone pulling away from them, may snap or bite.",
              "A simple way to manage this is to teach your ESA to sit before getting attention.",
              "Try these steps:",
            ],
            listItems: [
              "1. Command your ESA to sit when someone approaches.",
              "2. Reward them for keeping all four paws on the floor.",
              "3. Ask guests not to pet or greet your animal while they are jumping.",
              "4. Give them attention once they settle down using treats or pets.",
              "5. Practice the same routine whenever visitors come over.",
            ],
            afterListParagraphs: [
              "Make sure everyone follows the same approach. If some guests allow jumping while others discourage it, your ESA may get confused about what you expect. Again, consistency is key.",
            ],
          },
          {
            title: "Let Your ESA Approach New People at Its Own Pace",
            paragraphs: [
              "Some animals take time to warm up to strangers. Your ESA may prefer watching guests from a distance rather than going up to greet them right away. That's absolutely normal.",
              "Don't force your animal to interact if they seem skittish or wary. Ask guests to give them space and avoid sudden movements or reaching out to pet them. This is especially important for children. Let your ESA approach the guests when they feel ready.",
              "It's also a good idea to set up a quiet spot where your animal can rest or hide away when things get overwhelming. This way, they can feel safe without being expected to socialize with everyone. Many animal owners will utilize a covered kennel or a quiet room for this purpose.",
              "Research supports this approach. The ASPCA recommends letting dogs interact with unfamiliar people at their own pace and avoiding forced interactions when they show fear or discomfort. It also advises providing pets with a quiet, safe space where they can retreat when visitors become overwhelming.",
            ],
          },
          {
            title: "Use Positive Reinforcement to Encourage Calm Behavior",
            paragraphs: [
              "One of the easiest ways to teach your ESA good manners around guests is to reward them when they behave well. Instead of scolding your animal for barking or jumping, focus on the behavior you want to see. Positive reinforcement for behavior you want to see more of, such as good behavior, is far more effective than punishment for behavior you’re trying to reduce or eliminate.",
              "For example:",
            ],
            listItems: [
              "Give a treat and praise when your ESA stays calm after hearing the doorbell or a knock.",
              "Praise them for sitting instead of jumping on guests.",
              "Reward them for staying quiet when someone enters the residence.",
              "Offer a treat when they settle in their resting spot.",
            ],
            afterListParagraphs: [
              "You can use treats, praise, or any reward your animal enjoys. Try to reward them right away so they understand what they did right. Avoid shouting or physical punishment, as these behaviors can make your ESA more nervous around visitors and make the situation harder to manage.",
            ],
          },
        ],
      },
      {
        id: "commonmistakes",
        title: "Common Mistakes to Avoid When Introducing Your ESA to Guests",
        paragraphs: [
          "Getting your ESA comfortable around visitors takes time. A few common mistakes can make the process harder, especially when [ESA training for rental housing](/blog/esa-training/prepare-esa-for-rental-housing/) also involves helping your animal adjust to shared living spaces and unfamiliar people. Keep these points in mind:",
        ],
        listItems: [
          "**Forcing Interactions:** Don't make your ESA approach strangers or accept petting. This can increase the likelihood of stress responses, including aggressive behaviors.",
          "**Scolding Fearful Behavior:** Shouting can make an already nervous animal more anxious and does not provide adequate support in increasing desired behaviors.",
          "**Mixed Signals:** Ask all guests to follow the same rules about petting and jumping, including children.",
          "**Missing Signs of Stress:** Hiding, trembling, growling, or moving away may mean your ESA needs space. Make sure you have a safe, quiet area for your ESA to retreat to.",
          "**Too Many Visitors:** Start with one or two people instead of a large gathering.",
          "**Expecting Quick Results:** Give your ESA time to adjust. Every animal learns at its own pace.",
        ],
      },
      {
        id: "howlong",
        title: "How Long Does It Take for an ESA to Become Comfortable Around Strangers?",
        paragraphs: [
          "Every animal is different. Some ESAs get used to visitors within a few weeks, while others need several months. Their age, personality, and past experiences can all affect how quickly they adjust. For example, if an animal has been previously hurt or yelled at, they may take longer to warm up and adjust, even to safe people.",
          "Don't expect perfect behavior right away. Even small changes, like barking less or settling down faster when guests arrive, are signs of progress. It is important to still provide positive reinforcement through treats and pets when your ESA’s behavior is moving in the right direction.",
          "If your ESA continues to show extreme fear, lunges at visitors, or tries to bite, consult a veterinarian or qualified animal behaviorist for help. You do not have to train your ESA alone, and recognizing when you need more support is important, as it will set you and your ESA up for success.",
        ],
      },
    ],
    finalThoughts: {
      id: "finalthoughts",
      title: "Final Thoughts",
      paragraphs: [
        "Getting your ESA comfortable around guests won't happen overnight. Some animals take longer to warm up to new people, and that's okay. Be patient, keep practicing, and reward good behavior along the way.",
        "Most importantly, don't force your ESA to greet everyone. Give them space when they need it and let them approach visitors in their own time. The goal is simple: Make sure both your animal and your guests feel comfortable when people come over.",
      ],
    },
    faqs: [
      {
        q: "Should I tell my guests how to interact with my ESA?",
        a: "Yes. Let visitors know whether your ESA prefers space, gentle interaction, or limited physical contact. Ask them to avoid sudden movements, loud noises, or approaching your animal without giving it time to adjust. Children may need repeated reminders of these expectations.",
      },
      {
        q: "Can my ESA become protective when someone visits my home?",
        a: "Yes. Some animals may become territorial or protective when unfamiliar people enter their living space, particularly if they are behaving loudly or moving quickly. Watch for signs such as blocking entrances, growling, or guarding furniture, and seek professional guidance if these behaviors become difficult to manage. Attempts at biting should be taken seriously and discussed with a trusted veterinarian or animal behavior expert.",
      },
      {
        q: "Should I keep my ESA on a leash when visitors arrive?",
        a: "A leash can help you manage your ESA safely, especially if your animal tends to rush toward the entrance or becomes difficult to redirect. Use it calmly without pulling or forcing interactions. A leash should not be used as a punishment.",
      },
      {
        q: "How can I prepare my ESA for guests staying overnight?",
        a: "Keep your animal's feeding, walking, and sleeping routines as consistent as possible. Introduce guests to your ESA gradually and make sure your animal has access to its usual resting area throughout the stay. It is important that this area is not intruded upon by the visitors.",
      },
      {
        q: "What should I do if my ESA does not like a particular visitor?",
        a: "Do not force your ESA to interact with that person. Maintain a comfortable distance, provide a separate resting space, and observe what triggers the reaction. If the behavior involves aggression or persistent fear, consult a qualified animal behavior professional.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions About Training Your ESA to Behave Around Guests and Strangers",
    faqSectionSubtitle: "Find quick answers about training your ESA to interact calmly with guests and strangers, socialization tips, and behavior management.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "how-to-socialize-your-esa",
    slug: "how-to-socialize-your-esa",
    categorySlug: "esa-training",
    url: "/blog/esa-training/how-to-socialize-your-esa/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/",
    schema: howToSocializeYourEsaSchema,
    title: "How to Socialize Your ESA: Dogs, Cats, and Small Animals",
    cardTitle: "How to Socialize Your ESA: Dogs, Cats, and Small Animals",
    metaTitle: "How to Socialize Your ESA: Dogs, Cats & Small Animals | My ESA Therapist",
    metaDescription:
      "Learn how to socialize your ESA dog, cat, or small animal: go at their pace, reward calm behavior, spot stress signs, and know when to get help.",
    ogTitle: "How to Socialize Your ESA: Tips for Dogs, Cats, and Small Animals",
    ogDescription:
      "Help your ESA feel safe around new people, places, and animals, without forcing interactions. Practical tips for every type of ESA.",
    ogImageAlt: "Woman sitting on the floor with a dog, a cat and a rabbit relaxing around her",
    shortDescription:
      "Socializing your ESA helps it feel safe and comfortable around new people, animals, sounds, and surroundings. Whether you have a dog, cat, rabbit, or another small animal, the socializing approach should suit its personality and comfort level. Learn practical ways to socialize your ESA, manage fear or anxiety, and help it adjust to everyday situations without forcing interactions.",
    keyHighlights: [
      "Socializing an ESA means helping it feel safe around people, sounds, and places, not forcing it to interact with everyone.",
      "For a dog, start with short walks, let it meet people slowly, and practice basic commands with praise and treats.",
      "Cats and small animals need time, a quiet place to hide, and the chance to approach people when they are ready.",
      "Trembling, hiding, panting, or trying to get away are signs to stop and give the animal space.",
      "Socializing an ESA does not give it the same public access rights as a trained service animal.",
    ],
    category: "ESA Training",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: publishedDec },
    publishDate: publishedDec,
    lastUpdated: publishedDec,
    cardImage: "/blog-images/how-to-socialize-your-esa/woman-on-floor-with-dog-cat-and-rabbit.webp",
    ...heroes,
    questionCallout: {
      question: "How often should I socialize my ESA?",
      answer:
        "Try to socialize your ESA daily through short, positive interactions. Gradually introduce them to new people, sounds, and surroundings without forcing interactions. Watch for signs of distress, such as pulling away, hissing, or raised fur. Respecting your animal's comfort level helps prevent stress and unwanted reactions.",
    },
    introParagraphs: [
      "Having an [emotional support animal (ESA)](/blog/esa-guide/emotional-support-animal/) can bring emotional comfort and companionship to everyday life. It could be a dog that stays by your side when things get difficult, a cat that curls up next to you at the end of a long day, or a small pet whose company makes you feel less alone. Every animal has its own way of offering companionship.",
      "But having an ESA also means looking after its physical and emotional needs. Your pet should feel at ease around other people, appropriately adjust to different surroundings, and behave comfortably in everyday situations. This is why consistent socialization practice matters.",
      "Learning how to socialize an ESA is not about making your pet interact with everyone it meets; it is about helping your animal feel safe and comfortable in different situations. The process may look different for each pet, too. Socializing a dog, cat, rabbit, or other small animal requires an approach that suits its nature and personality.",
    ],
    introImage: {
      src: "/blog-images/how-to-socialize-your-esa/woman-on-floor-with-dog-cat-and-rabbit.webp",
      alt: "Woman sitting on the floor with a dog, a cat and a rabbit relaxing around her",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "whatitmeans", label: "What Does It Mean to Socialize an ESA?" },
      { id: "socializedog", label: "How to Socialize an ESA Dog?" },
      { id: "socializecat", label: "How to Socialize an ESA Cat?" },
      { id: "smallanimals", label: "How to Socialize Small Animals Like Rabbits and Guinea Pigs?" },
      { id: "calminpublic", label: "How Can You Keep Your ESA Calm in Public?" },
      { id: "afraid", label: "What If Your ESA Is Afraid of People or Other Animals?" },
      { id: "finalthoughts", label: "Final Thoughts" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "whatitmeans",
        title: "What Does It Mean to Socialize an ESA?",
        paragraphs: [
          "ESA socialization means getting your animal used to different people, sounds, places, and everyday situations. Over time, this can help your pet feel less nervous in unfamiliar surroundings and become more comfortable with daily interactions with other people or animals.",
          "For example, a dog may need to get used to apartment noises, visitors, or walks around the neighborhood. A cat might take time to feel comfortable around new people or changes at home. Smaller animals may need gentle handling and a quiet space to feel safe.",
          "The idea is not to make your ESA friendly with everyone it meets; some animals are naturally shy and prefer staying close to their owners. That is completely fine. What matters is that your pet feels safe and can handle everyday situations without unnecessary stress. Being able to interact safely with other animals, people, and property is crucial.",
        ],
      },
      {
        id: "socializedog",
        title: "How to Socialize an ESA Dog?",
        paragraphs: [
          "Dogs regularly come across new people, animals, and surroundings, particularly when out on walks or going potty. Start with short walks in familiar places and gradually introduce new experiences.",
        ],
        listItems: [
          "**Meet New People Slowly:** Let your dog approach visitors when comfortable. Do not force interactions. It may take more time and practice to become accustomed to people who move suddenly or talk loudly, such as children.",
          "**Practice Basic Commands:** Teach these [8 basic obedience commands](/blog/esa-training/8-basic-obedience-commands-every-esa-should-know/) like sit, stay, and come to encourage good behavior. Consistent practice every day with positive reinforcement such as praise and treats will go a long way in teaching safe behavior.",
          "**Reward Calm Behavior:** Use treats and praise when your dog stays relaxed around unfamiliar people or sounds. Positive reinforcement such as this is the most effective way to change behavior.",
        ],
        afterListParagraphs: [
          "Apartment living can expose dogs to unfamiliar noises, neighbors, elevators, and visitors. Help your dog get used to these experiences gradually. Start with quieter shared spaces, maintain regular walks, and reward them for staying calm when they hear noises outside your door. You may practice exposing your dog to certain noises, such as the sound of knocking, the doorbell, etc. in order to help train them to stay calm even when the noise occurs.",
          "Check our guide on [how to prepare your ESA for rental housing](/blog/esa-training/prepare-esa-for-rental-housing/).",
        ],
      },
      {
        id: "socializecat",
        title: "How to Socialize an ESA Cat?",
        paragraphs: [
          "Cats usually take their time getting comfortable around new people and unfamiliar surroundings. Rather than pushing them to interact, let them adjust at their own pace.",
          "Here are a few ways to help your cat feel more comfortable:",
        ],
        listItems: [
          "Let your cat approach visitors when it feels ready. Don't force it to be around strangers. It may take multiple visits for a cat to become familiar with someone who doesn't live in the home. Check our guide to [train your ESA to behave around guests](/blog/esa-training/train-esa-around-guests-and-strangers/).",
          "Introduce new sounds slowly so your cat has time to get used to them. This may include medical devices, alarms, etc.",
          "Offer treats and play with toys to help create positive experiences, particularly if they seem energetic and playful.",
          "Keep a quiet hiding spot where your cat can retreat whenever it feels overwhelmed. The cat should have access to this spot anytime they need it.",
        ],
        afterListParagraphs: [
          "Some cats may take weeks or even longer to warm up to new people. Be patient and respect their boundaries. The more comfortable they feel, the easier it becomes for them to adjust to new situations.",
        ],
      },
      {
        id: "smallanimals",
        title: "How to Socialize Small Animals Like Rabbits and Guinea Pigs?",
        paragraphs: [
          "Rabbits and guinea pigs can get scared easily, especially around loud noises, sudden movements, or unfamiliar people. They need a little extra patience and a calm environment to feel safe.",
          "Start by spending time near their enclosure so they can get used to your presence. You can also offer suitable treats to help them associate you with positive experiences. Avoid picking them up suddenly, and let them come closer when they feel comfortable. It can be helpful to do activities you normally do, such as reading a book, scrolling on your phone, or watching television.",
          "Always give them a quiet place to hide when they feel scared or need some time alone. With gentle handling and regular interaction, they can gradually become more comfortable around you. Providing supervised exposure with small children and other pets can also help build familiarity and a sense of safety for all involved.",
        ],
      },
      {
        id: "calminpublic",
        title: "How Can You Keep Your ESA Calm in Public?",
        paragraphs: [
          "Some ESAs feel uneasy in crowded or noisy places. If you take your pet outside, start with quieter surroundings. Once it gets comfortable, you can slowly introduce it to busier places. It may be helpful to simply start by stepping outside with your pet and letting them familiarize themselves with the outside world close to home.",
          "Pay attention to how your animal reacts. Trembling, hiding, excessive panting, hair standing on end, or trying to get away can be signs that it feels stressed. Give your pet some space and don't continue the outing if it seems overwhelmed. It's okay to go home or go back inside at any time.",
          "One thing to remember is that ESAs do not automatically have public access rights under the Americans with Disabilities Act (ADA). Socializing your animal does not give it the same legal access rights as a trained service animal. In other words, public places such as restaurants and stores may not allow you to enter with your ESA.",
        ],
      },
      {
        id: "afraid",
        title: "What If Your ESA Is Afraid of People or Other Animals?",
        paragraphs: [
          "Not every animal feels comfortable around strangers or other pets. Your ESA might bark, hide, growl, or try to move away when it feels threatened. Avoid scolding or forcing it to interact, as this can make the situation more stressful and potentially cause harm.",
          "Try to understand what is making your pet uncomfortable. It could be loud noises, unfamiliar animals, or being approached too quickly. Animals can be particularly sensitive to scent, sound, and lighting. Once you know the trigger, introduce similar situations slowly and give your pet time to adjust.",
          "If the fear or unwanted behavior continues, talk to a veterinarian or a qualified animal behavior professional. They can help you understand your pet's behavior and find a suitable way to manage it. When in doubt, consult with an expert.",
        ],
      },
    ],
    finalThoughts: {
      id: "finalthoughts",
      title: "Final Thoughts",
      paragraphs: [
        "Socializing an ESA takes time, patience, and regular effort. Every animal is different, so what works for a dog may not work for a cat or a small pet. Give your animal enough time to get used to new situations without rushing the process. Practice recognizing the signs of distress in your animal so you can remove them from stressful situations when possible and help keep everyone safe.",
        "You don't have to make your ESA friendly with everyone. The important thing is to help your pet feel safe and comfortable in its surroundings while respecting its natural behavior and boundaries.",
      ],
    },
    faqs: [
      {
        q: "At What Age Should You Start Socializing an ESA?",
        a: "It is usually easier to start socializing an animal when it is young, as long as it is ready for safe interactions. But that doesn't mean older pets cannot learn. They can also get used to new people and surroundings with time and patience. Just make sure the process suits your pet's age, health, and comfort level.",
      },
      {
        q: "How Long Does It Take to Socialize an ESA?",
        a: "Every animal is different, so there is no set time for socialization. Some pets get comfortable with new situations within a few days, while others take weeks or even months. Give your ESA time to adjust and keep positively introducing new experiences. Remember to positively reinforce behavior you want to see more of with treats and praise.",
      },
      {
        q: "Can Two ESAs Be Socialized to Live Together?",
        a: "Yes, two ESAs can learn to live under the same roof. However, don't rush their first meeting. Let them get familiar with each other slowly and make sure both have separate food and water bowls, resting spots, and enough personal space. A veterinarian or animal behavior expert can give specific advice on socializing two animals, particularly if they have not been around other animals before.",
      },
      {
        q: "Should You Take Your ESA to Dog Parks or Pet-Friendly Events?",
        a: "That depends on how comfortable your pet feels around other animals and people. Dog parks and crowded pet-friendly events can be stressful for some animals. If your ESA gets nervous in busy places, there is no need to take it there. Start with quieter surroundings and see how it responds.",
      },
      {
        q: "Does an ESA Need Professional Behavior Training?",
        a: "No. Federal law does not require ESAs to have professional behavior training or a special training certificate. However, basic obedience training can be helpful for dogs. If your pet shows signs of fear, aggression, or other difficult behaviors, a veterinarian or animal behavior professional can help.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle: "Explore common questions about ESA socialization, introducing pets to new environments, managing fear, and helping animals feel comfortable around people and other pets.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "can-landlord-contact-therapist-verify-esa-letter",
    slug: "can-landlord-contact-therapist-verify-esa-letter",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/",
    schema: canLandlordContactTherapistSchema,
    title: "Can a Landlord Contact Your Therapist to Verify an ESA Letter?",
    cardTitle: "Can a Landlord Contact Your Therapist to Verify an ESA Letter?",
    metaTitle: "Can a Landlord Contact Your ESA Therapist? | My ESA Therapist",
    metaDescription:
      "Can your landlord contact your therapist to verify an ESA letter? Learn about HIPAA, patient privacy, consent, and verification rights.",
    ogTitle: "Can Your Landlord Call Your Therapist About Your ESA Letter?",
    ogDescription:
      "A landlord can verify your ESA letter, but not your diagnosis or records. See what's allowed, what HIPAA protects, and how to respond.",
    ogImageAlt: "",
    shortDescription:
      "A landlord can contact the healthcare professional named on an ESA letter to verify its authenticity and the provider's credentials. However, this does not give them access to your private medical information, including your diagnosis and treatment history. Learn what landlords can legally verify, how HIPAA protects your privacy, and how to handle ESA verification requests without disclosing unnecessary personal details.",
    keyHighlights: [
      "A landlord can contact the professional named on an ESA letter to confirm they issued it and that their credentials are valid.",
      "That contact does not give the landlord your diagnosis, treatment history, or medical records.",
      "Under HIPAA, a therapist generally cannot share medical information without your permission.",
      "A landlord may check the provider's credentials, the letter's authenticity, the professional relationship, the need for the ESA, and the type of animal.",
      "You can answer a reasonable verification request and still keep your personal health information private.",
    ],
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: publishedDec },
    publishDate: publishedDec,
    lastUpdated: publishedDec,
    cardImage: "/blog-images/can-landlord-contact-therapist-verify-esa-letter/tenant-on-phone-with-esa-letter.webp",
    ...heroes,
    questionCallout: {
      question: "Can a landlord verify an ESA letter without my consent?",
      answer:
        "Yes. A landlord may check an ESA letter's authenticity and verify the healthcare professional's publicly available license information without your consent. However, they cannot access your diagnosis, medical records, or treatment history without proper written authorization. Your therapist must follow applicable confidentiality rules per the Health Insurance Portability and Accountability Act (HIPAA) when responding to verification requests.",
    },
    introParagraphs: [
      "Getting an emotional support animal (ESA) letter can help tenants obtain housing accommodation. But when a landlord wants to check the legitimacy of an [ESA letter for housing](/esa-letter-for-housing/), it can raise a few concerns. Can they call your therapist? Can they ask about your diagnosis, mental health history, or request medical records?",
      "People usually have this question in mind: Can my landlord call my therapist to verify a letter? Yes, a landlord can try to contact the healthcare professional to check the document. However, that does not mean the therapist can share your private medical information. There is a very limited amount of information the therapist can release to the landlord without further written authorization from you, the client.",
      "Landlords can ask for supporting documentation when the disability or need for an ESA is not obvious, but they cannot use this process to dig into a tenant's medical history. Knowing what they can and cannot ask for can help tenants protect their privacy during the accommodation process.",
    ],
    introImage: {
      src: "/blog-images/can-landlord-contact-therapist-verify-esa-letter/tenant-on-phone-with-esa-letter.webp",
      alt: "A tenant on the phone beside his dog, with an ESA letter on the table",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "canlandlordcall", label: "Can a Landlord Call Your Therapist to Verify an ESA Letter?" },
      { id: "whatcanverify", label: "What Can a Landlord Legally Verify on an ESA Letter?" },
      { id: "limits", label: "What Are the Limits on Landlord ESA Verification?" },
      { id: "whattodo", label: "What Should You Do If Your Landlord Wants to Contact Your Therapist?" },
      { id: "finalthoughts", label: "In Conclusion" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "canlandlordcall",
        title: "Can a Landlord Call Your Therapist to Verify an ESA Letter?",
        paragraphs: [
          "A landlord may contact the therapist named on an ESA letter to confirm they issued it and that their credentials are valid, but that does not mean the therapist can share private details about the tenant.",
          "Under HIPAA, covered healthcare providers generally cannot share a patient's medical information without their permission, unless a legal exception applies. So, a therapist may refuse to discuss the letter or even confirm the treatment relationship without the tenant's consent.",
          "A landlord also cannot use this as a reason to ask about the tenant's diagnosis, treatment, or medical history. If verification is needed, the tenant can ask their therapist for limited written or verbal permission to confirm the legitimacy of the document.",
        ],
        calloutBox: {
          text: "Note: A landlord may check an ESA letter, but that does not give them access to the tenant's private medical information.",
        },
      },
      {
        id: "whatcanverify",
        title: "What Can a Landlord Legally Verify on an ESA Letter?",
        paragraphs: [
          "When a tenant requests an ESA accommodation, a landlord can check whether the supporting letter is genuine and provides enough information to explain the need for the animal.",
          "Under the Fair Housing Act (FHA), landlords can ask for reliable disability-related information when the disability or need for an assistance animal is not obvious.",
          "They may check:",
        ],
        listItems: [
          "**Provider's Credentials:** Check that the documentation was issued by a licensed mental health professional [who can write an ESA letter](/blog/esa-guide/who-can-write-an-esa-letter/).",
          "**Letter Authenticity:** Whether the document was actually issued by the professional named on it.",
          "**Professional Relationship:** Whether the provider has enough personal knowledge of the tenant to support the request.",
          "**Need for the ESA:** Whether the letter explains how the animal provides support related to the tenant's disability.",
          "**Animal Details:** What type of animal the tenant is requesting to keep as an ESA.",
        ],
        afterListParagraphs: [
          "These checks help landlords review an ESA request. They do not give them the right to demand a tenant's complete medical records or personal health history.",
        ],
        calloutBox: {
          prefix: "**Note:**",
          text: "Both landlords and tenants need to know how to verify an ESA letter. To understand the verification process and what to look for, read our complete guide on [How to Verify an ESA Letter](/blog/esa-guide/how-to-verify-an-esa-letter/).",
        },
      },
      {
        id: "limits",
        title: "What Are the Limits on Landlord ESA Verification?",
        paragraphs: [
          "Landlords can ask for information to review an ESA request, but their questions should stay focused on the need for the animal. They cannot use the process to dig into a tenant's private life.",
          "Generally, landlords cannot:",
        ],
        listItems: [
          "**Demand a Diagnosis:** Require tenants to disclose whether they have anxiety, depression, PTSD, or another condition. If your landlord is asking you directly for this information, you do not have a legal obligation to disclose it. Consult with a local disability rights organization for further support if needed.",
          "**Ask for Complete Medical Records:** Demand therapy notes, prescriptions, or hospital records including diagnoses and treatment plans.",
          "**Question Treatment Details:** Ask about medications, therapy sessions, or past treatments when they are not needed to review the request for an ESA.",
          "**Request Unrelated Personal Details:** Use the ESA process to investigate matters unrelated to the accommodation.",
          "**Share Private Information:** Disclose a tenant's disability-related information unnecessarily, including to other tenants and on social media.",
        ],
        afterListParagraphs: [
          "Tenants can provide the information needed for an ESA request without handing over their entire medical history.",
        ],
      },
      {
        id: "whattodo",
        title: "What Should You Do If Your Landlord Wants to Contact Your Therapist?",
        paragraphs: [
          "If your landlord wants to speak with your therapist, first find out what they need to confirm. You can cooperate with reasonable requests without sharing your entire medical history.",
        ],
        subsections: [
          {
            title: "Ask What They Need to Verify",
            paragraphs: [
              "Find out whether they want to check the letter's authenticity, the provider's credentials, or something else.",
            ],
          },
          {
            title: "Check Your ESA Letter",
            paragraphs: [
              "Make sure the letter has accurate provider details, credentials, a signature, and contact information supporting your housing request. If you don't know what a legitimate ESA letter looks like, check our [ESA letter sample](/blog/esa-guide/esa-letter-sample/).",
            ],
          },
          {
            title: "Speak with Your Therapist",
            paragraphs: [
              "If further confirmation is needed, ask whether your therapist can verify the letter with your limited written permission.",
            ],
          },
          {
            title: "Keep Everything in Writing",
            paragraphs: [
              "Save emails and messages about the request. This gives you a record if any questions or disagreements come up later.",
            ],
          },
          {
            title: "Get Legal Advice If Needed",
            paragraphs: [
              "If your landlord demands full medical records or denies a qualifying accommodation without a valid reason, contact a fair housing organization, disability rights organization, or housing attorney.",
            ],
          },
        ],
        afterSubsectionsParagraphs: [
          "You can respond to reasonable verification requests while still keeping your personal health information private.",
        ],
      },
    ],
    finalThoughts: {
      id: "finalthoughts",
      title: "In Conclusion",
      paragraphs: [
        "Having an emotional support animal means dealing with both housing rules and personal privacy. A landlord can check your ESA letter and the healthcare professional's credentials, but that doesn't mean they can access your private medical information.",
        "If your landlord wants to contact your therapist, ask what they need to confirm. You can work with your therapist to provide the required details without sharing your diagnosis, treatment history, or other personal health information.",
        "Knowing how the Fair Housing Act and HIPAA protect you can help you handle these requests with more confidence and keep your medical information private.",
      ],
    },
    faqs: [
      {
        q: "Can a Landlord Reject an ESA Letter Without Calling the Therapist?",
        a: "Yes. A landlord does not have to contact a therapist to evaluate an ESA request. They can review the documentation provided and determine whether it contains reliable information supporting the accommodation. They may request additional relevant information if necessary.",
      },
      {
        q: "Can a Landlord Require an ESA Letter From a Therapist in the Same State?",
        a: "Not automatically. The Fair Housing Act does not establish a universal rule requiring every ESA letter to come from a healthcare professional located in the tenant's state. However, the professional must have appropriate qualifications and comply with applicable state licensing requirements.",
      },
      {
        q: "Can a Landlord Charge a Pet Deposit While Checking an ESA Letter?",
        a: "Generally, no. A qualifying assistance animal is not treated as an ordinary pet under the FHA. Housing providers generally cannot charge pet deposits, pet fees, or additional pet rent for an assistance animal, including while evaluating a reasonable accommodation request.",
      },
      {
        q: "Does an ESA Letter Expire After 12 Months?",
        a: "There is no universal federal FHA rule requiring every ESA letter to be renewed annually. However, a housing provider may request updated information in certain circumstances when reasonably necessary to evaluate an accommodation request. State and local requirements may also differ.",
      },
      {
        q: "Can a Landlord Ask for a Copy of My ESA Letter Again?",
        a: "A landlord may ask for relevant documentation if they reasonably need it to evaluate an accommodation request. However, they should not repeatedly demand unnecessary information or use documentation requests to delay or discourage a qualifying accommodation.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle: "Find answers about landlord ESA verification, therapist contact, HIPAA privacy protections, and your rights when submitting an ESA letter for housing.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "30-day-esa-letter-rule",
    slug: "30-day-esa-letter-rule",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/30-day-esa-letter-rule/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/",
    schema: thirtyDayEsaRuleSchema,
    title: "The 30-Day ESA Letter Rule: Which States Require a 30-Day Provider Relationship?",
    cardTitle: "The 30-Day ESA Letter Rule: Which States Require a 30-Day Provider Relationship?",
    metaTitle: "30-Day ESA Letter Rule by State | My ESA Therapist",
    metaDescription:
      "Do you have to wait 30 days for an ESA letter? See which states require a 30-day provider relationship and what each state's law says.",
    ogTitle: "The 30-Day ESA Rule: Which States Require It?",
    ogDescription:
      "Five states have rules on how long a provider must know you before writing an ESA letter. See what applies where you live.",
    shortDescription:
      "California, Arkansas, Iowa, Louisiana, and Montana have specific time-based requirements for getting an ESA letter. The 30-day ESA rule requires a licensed mental health professional to establish a clinical relationship with an individual for 30 days before issuing ESA documentation. The rules vary by state, with some requiring additional consultations and clinical evaluations. Understanding these laws can help you prepare for the ESA evaluation process, particularly in these states.",
    keyHighlights: [
      "California, Arkansas, Iowa, Louisiana, and Montana have time-based rules for ESA letters.",
      "The 30-day rule means a licensed professional must have a relationship with you for at least 30 days before issuing a letter.",
      "Meeting that timeline does not by itself make someone eligible. A clinical evaluation is still required.",
      "The details differ by state. California does not set a minimum number of visits, while Louisiana requires at least two sessions.",
      "Not everyone who applies will qualify. The decision depends on the evaluation and that state's rules.",
    ],
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: publishedDec },
    publishDate: publishedDec,
    lastUpdated: publishedDec,
    cardImage: "/blog-images/30-day-esa-letter-rule/calendar-and-telehealth-esa-visit.webp",
    ...heroes,
    questionCallout: {
      question: "Can I switch therapists during the 30-day ESA waiting period?",
      answer:
        "Yes, you can switch therapists during the 30-day ESA waiting period. However, the new therapist may need to establish a separate professional relationship with you, which could restart the 30-day period. Speak with both providers before switching, as the rules vary by state and depend on the existing clinical relationship.",
    },
    introParagraphs: [
      "Getting an Emotional Support Animal (ESA) letter involves more than simply asking a healthcare provider to sign and issue one. A few states require individuals to have an ongoing relationship with a licensed mental health professional. This relationship must be in place before they can receive an ESA letter.",
      "This is often called the 30-day ESA rule. The purpose is to prevent misleading documentation and make sure a thorough clinical evaluation has happened and that the letter writer adequately understands the individual's disability symptoms and needs. However, the 30-day requirements are not exactly the same in every state.",
      "Currently, 5 states have specific laws covering the provider relationship or waiting period for ESA letters. These are California, Arkansas, Iowa, Louisiana, and Montana. If you are planning to get an ESA letter for residence in these states, knowing these [state ESA laws](/esa-laws/) can help you understand the process and what requirements may apply to you.",
    ],
    introImage: {
      src: "/blog-images/30-day-esa-letter-rule/calendar-and-telehealth-esa-visit.webp",
      alt: "The 30-Day ESA Letter Rule: Which States Require a 30-Day Provider Relationship?",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "whatitmeans", label: "What Does the 30-Day ESA Rule Mean?" },
      { id: "whichstates", label: "Which States Require a 30-Day ESA Relationship Requirement?" },
      { id: "waitingperiod", label: "What Should You Expect During the ESA Letter Waiting Period?" },
      { id: "finalthoughts", label: "Final Thoughts" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "whatitmeans",
        title: "What Does the 30-Day ESA Rule Mean?",
        paragraphs: [
          "The 30-day ESA rule requires a licensed mental health professional (LMHP) to establish a relationship with a client prior to recommending an ESA. This relationship must last at least 30 days before an ESA letter can be issued. This gives the provider time to understand the person's mental health needs. It also helps the LMHP to decide whether an emotional support animal may be helpful for the individual's specific situation.",
          "However, just adhering to the 30-day relationship does not automatically make someone eligible for an ESA. The person must still go through a clinical evaluation exploring their disability symptoms. Only after that can a provider determine whether they have a disability-related need for an ESA.",
          "The requirements also vary across the five states. Some specify a minimum number of sessions, while others focus on the length of time of the provider-client relationship",
        ],
      },
      {
        id: "whichstates",
        title: "Which States Require a 30-Day ESA Relationship Requirement?",
        paragraphs: [
          "In the following five states, providers must have a 30-day relationship with clients before issuing an ESA letter.",
        ],
        subsections: [
          {
            title: "California",
            paragraphs: [
              "California introduced its ESA documentation rules through Assembly Bill 468 (AB 468). California AB 468 took effect on January 1, 2022.",
              "Under [California Health and Safety Code Section 122318](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=122318.&lawCode=HSC), healthcare practitioners must have an established therapeutic relationship with a client for at least 30 days. They must meet this requirement before providing an [ESA letter in California](/esa-letter-california/).",
              "The law also sets a few requirements for healthcare professionals:",
            ],
            listItems: [
              "They must hold a valid and active professional license.",
              "They must be licensed to provide services where the client is located and have valid training and expertise to provide ESA evaluations.",
              "They must conduct a clinical evaluation to assess the need for an ESA wherein they meet in-person or over a HIPAA-compliant audio-video communication software.",
              "They must include their professional license details in the documentation, including the state they are licensed in as well as their license number.",
            ],
            afterListParagraphs: [
              "California does not set a minimum number of appointments during these 30 days. The law there instead focuses on the length of the professional relationship rather than the number of visits.",
            ],
          },
          {
            title: "Arkansas",
            paragraphs: [
              "Arkansas introduced its ESA documentation requirements through Act 268 of 2023. These rules are covered under [Arkansas Code Section 20-14-1003](https://arkleg.state.ar.us/Home/FTPDocument?path=%2FACTS%2F2023R%2FPublic%2FACT268.pdf).",
              "Under this law, healthcare providers must have an established relationship with a client for at least 30 days. They must meet this requirement before issuing an [ESA letter in Arkansas](/esa-letter-arkansas/).",
              "The law also requires providers to:",
            ],
            listItems: [
              "Hold an active professional license in the state the individual applying resides in.",
              "Be authorized to provide services in the relevant jurisdiction.",
              "Conduct a clinical evaluation at least once a year to update documentation.",
              "Reassess the client's need for an emotional support dog when renewing documentation yearly.",
              "Explain the penalties for falsely presenting an animal as a service animal to the individual applying for the ESA.",
            ],
            afterListParagraphs: [
              "Arkansas also makes an exception to the 30-day requirement for individuals with verified homelessness.",
              "For anyone seeking an ESA letter in Arkansas, a single online consultation may not be enough. The provider and individual client must meet the state's relationship requirement and complete an appropriate clinical evaluation.",
            ],
          },
          {
            title: "Iowa",
            paragraphs: [
              "Iowa also has a 30-day provider relationship requirement for ESA housing documentation.",
              "Under [Iowa Code Section 216.8C](https://www.legis.iowa.gov/docs/code/216.8C.pdf), licensed healthcare professionals must include information about the length of their relationship with a client when preparing written findings for an [ESA letter in Iowa](/esa-letter-iowa/).",
              "The provider must also:",
            ],
            listItems: [
              "Confirm whether the individual has a disability.",
              "Determine whether the individual has a disability-related need for an emotional support animal.",
              "Describe the assistance the emotional support animal provides, if applicable.",
              "Confirm whether the provider-client relationship has lasted at least 30 days.",
              "Confirm whether they were familiar with the individual and their disability before preparing the findings.",
            ],
          },
          {
            title: "Louisiana",
            paragraphs: [
              "Louisiana introduced its ESA documentation rules through [Act 558 of 2024](https://www.legis.la.gov/legis/ViewDocument.aspx?d=1382297), also known as the Louisiana Support and Service Animal Integrity Act (House Bill 407).",
              "Under Louisiana Revised Statutes Section 46:1974, healthcare providers must have an established therapeutic relationship with an individual for at least 30 days before issuing an [ESA letter in Louisiana](/esa-letter-louisiana/).",
              "The law also requires providers to:",
            ],
            listItems: [
              "Be qualified to assess and diagnose disabilities.",
              "Complete a disability assessment pursuant to an emotional support animal accommodation.",
              "Conduct at least two sessions with the individual, either in person or remotely via HIPAA-compliant audio-video software.",
              "Complete a clinical evaluation at least 30 days before issuing the ESA documentation.",
              "Hold an active license and include their license number and professional license type in the documentation, including their state of licensure and license number.",
            ],
            afterListParagraphs: [
              "Louisiana requires both a 30-day therapeutic relationship and at least two sessions. A single evaluation followed by a 30-day wait may not meet these requirements.",
            ],
          },
          {
            title: "Montana",
            paragraphs: [
              "Montana covers ESA documentation under [Montana Code Annotated Section 70-24-114](https://mca.legmt.gov/bills/mca/title_0700/chapter_0240/part_0010/section_0140/0700-0240-0010-0140.html).",
              "The law sets certain requirements for healthcare practitioners who provide documentation for tenants seeking emotional support animal accommodations.",
              "Under this provision, a qualified healthcare practitioner must adhere to the following before issuing an [ESA letter in Montana](/esa-letter-montana/):",
            ],
            listItems: [
              "Have a professional relationship with the tenant for at least 30 days.",
              "Complete a clinical evaluation to assess the individual's need for an emotional support animal.",
              "Provide services within the scope of their professional license or certificate.",
            ],
            afterListParagraphs: [
              "The law also explains who qualifies as a healthcare practitioner. This includes mental health professionals who meet the stated requirements.",
              "Landlords in Montana can also ask for supporting documentation when a tenant's disability-related need for an ESA is not obvious. However, they cannot require the tenant to disclose their diagnosis or provide medical records, such as progress notes or treatment plans.",
            ],
          },
        ],
      },
      {
        id: "waitingperiod",
        title: "What Should You Expect During the ESA Letter Waiting Period?",
        paragraphs: [
          "The 30-day waiting period gives a healthcare professional time to understand the individual's disability needs. It is also an opportunity to assess whether an emotional support animal may be appropriate as part of that person's disability treatment plan.",
          "During this time, the process may include:",
        ],
        listItems: [
          "Discussing the individual's mental health concerns and how they affect daily life.",
          "Reviewing relevant health and personal history, such as symptoms and limitations.",
          "Assessing whether an emotional support animal may help with disability-related needs.",
          "Attending follow-up sessions, if required.",
          "Building an ongoing therapeutic relationship with the provider.",
        ],
        afterListParagraphs: [
          "Not everyone who applies for an ESA letter will qualify. The decision depends on the provider's clinical evaluation and the applicable state requirements.",
        ],
      },
    ],
    finalThoughts: {
      id: "finalthoughts",
      title: "Final Thoughts",
      paragraphs: [
        "Understanding the 30-day ESA rule can help individuals avoid confusion when seeking emotional support animal documentation. California, Arkansas, Louisiana, and Montana have specific requirements for a 30-day provider relationship. Iowa takes a different approach by requiring professionals to document whether that relationship has existed for at least 30 days.",
        "Before starting an ESA evaluation, check the requirements that apply in your state. Most importantly, choose a properly licensed mental health professional who can conduct a genuine assessment rather than relying on [online registrations or instant ESA letters and certificates](/blog/esa-guide/are-online-esa-letters-legit/). Ensure your provider is actively licensed in your state of residence.",
      ],
    },
    faqs: [
      {
        q: "Does the 30-day rule mean you need 30 therapy sessions?",
        a: "No. The requirement generally concerns the length of the provider relationship, not 30 separate appointments. Louisiana is an exception in that it specifically requires at least two sessions.",
      },
      {
        q: "Can You Get an ESA Letter Without Waiting 30 Days?",
        a: "Not in specific states. In California, Arkansas, Iowa, Louisiana, and Montana, providers must meet the applicable 30-day relationship requirements before issuing ESA documentation. The exact requirements vary by state, so check your state's rules before starting the process.",
      },
      {
        q: "Does the 30-day ESA rule apply to online evaluations?",
        a: "Online evaluations can be used where permitted by state law and professional licensing requirements. Louisiana expressly allows remote sessions. The provider must still meet the applicable relationship, evaluation, and documentation requirements. For an online evaluation, the software must have audio-video capabilities and be HIPAA-compliant to ensure privacy and confidentiality.",
      },
      {
        q: "Does an ESA letter automatically qualify someone for housing protection?",
        a: "No. An ESA letter does not automatically guarantee approval of a housing accommodation. The individual must have a qualifying disability-related need, and the request is subject to applicable fair housing requirements. The Fair Housing Act provides the federal framework for reasonable accommodation requests involving assistance animals.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle: "Explore common questions about 30-day ESA requirements, state-specific laws, provider relationships, waiting periods, and online evaluations.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "esa-letter-scams",
    slug: "esa-letter-scams",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/esa-letter-scams/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/",
    schema: esaLetterScamsSchema,
    title: "ESA Letter Scams: 10 Red Flags to Watch For",
    cardTitle: "ESA Letter Scams: 10 Red Flags to Watch For",
    metaTitle: "ESA Letter Scams: 10 Red Flags to Watch For | My ESA Therapist",
    metaDescription:
      "Not sure if an ESA website is legit? Check these 10 red flags, learn how to verify a provider's license, and see how to get a real ESA letter.",
    ogTitle: "ESA Letter Scams: 10 Red Flags to Check Before You Pay",
    ogDescription:
      "Instant approvals, fake registries, and unlicensed providers can sink your housing request. Learn the warning signs of an ESA scam.",
    shortDescription:
      "An ESA letter scam can cost you money and time and put your housing accommodation request at risk. Before choosing an ESA service, look out for red flags such as instant approvals, guaranteed letters, fake registrations, unlicensed providers, and hidden fees. Always verify the professional's license, understand the evaluation process, and check the service's credibility before paying anything.",
    keyHighlights: [
      "A legitimate ESA letter comes from a licensed professional who has evaluated your situation.",
      "Instant letters, guaranteed approval, and a short quiz with no live assessment are warning signs.",
      "There is no official national ESA registry. Certificates, vests, and registrations do not create housing rights.",
      "The letter should show the provider's name, license type, license number, state, signature, and date.",
      "An ESA letter supports a housing request. It does not give access to stores, restaurants, or airlines.",
    ],
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: publishedDec },
    publishDate: publishedDec,
    lastUpdated: publishedDec,
    cardImage: "/blog-images/esa-letter-scams/reviewing-an-esa-letter.webp",
    ...heroes,
    questionCallout: {
      question: "What happens if my ESA letter has incorrect information?",
      answer:
        "If your ESA letter contains incorrect information, contact the healthcare professional who issued it and request a corrected version. Errors in your name, the provider's credentials, license number, or accommodation request details could raise questions during landlord verification. Absolutely avoid editing the letter yourself. If you have already submitted it, inform your landlord that you are obtaining a correction and provide the updated document once available.",
    },
    introParagraphs: [
      "Search online for an emotional support animal letter, and you'll find hundreds of websites promising approval in minutes. Many are real. Many are not. An ESA letter scam can cost you money, get your housing request denied, and even leave you with legal trouble. It is important to do your research and choose a legitimate, reputable ESA provider.",
      "Even in the advanced digital world of today, people usually fall for these traps. Both tenants with ESAs and landlords leasing out their houses can fall for ESA scams. These scams are not limited to fake documentation. They can also involve misleading claims, financial losses, or fraudulent services. This guide breaks down the 10 biggest red flags of illegitimate ESA providers so you can better protect yourself and obtain a legitimate assessment.",
    ],
    introImage: {
      src: "/blog-images/esa-letter-scams/reviewing-an-esa-letter.webp",
      alt: "ESA Letter Scams: 10 Red Flags to Watch For",
      width: 1600,
      height: 900,
      fullWidth: true,
    },
    tocItems: [
      { id: "legitimate", label: "What is a Legitimate ESA Letter?" },
      { id: "redflags", label: "10 Red Flags of an ESA Letter Scam" },
      { id: "trouble", label: "Why a Fake ESA Letter Can Get You Into Trouble" },
      { id: "howto", label: "How to Get a Legitimate ESA Letter?" },
      { id: "finalthoughts", label: "Final Thoughts" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "legitimate",
        title: "What is a Legitimate ESA Letter?",
        paragraphs: [
          "An ESA letter is provided by a state-licensed healthcare professional, such as a therapist, psychologist, social worker, or physician. It confirms that you have a mental or emotional health condition and that an emotional support animal helps with your disability symptoms. Under the Fair Housing Act (FHA), landlords can ask for reliable documentation showing the need for an assistance animal. An ESA letter issued by a state-licensed professional is commonly used for this purpose.",
          "What matters most is [who can write an ESA letter](/blog/esa-guide/who-can-write-an-esa-letter/). The professional must be actively licensed and should have evaluated your disability and living situation before making a recommendation.",
          "In some U.S. states, like California, for example, a minimum 30-day therapeutic relationship is mandatory between the provider and the individual requesting an ESA. So, if an ESA letter comes from someone who hasn't properly assessed you or met the state-specific requirements, it may not be legitimate. If you are applying for an ESA letter for the first time, then examining a legitimate [ESA letter sample](/blog/esa-guide/esa-letter-sample/) could possibly be of help.",
        ],
      },
      {
        id: "redflags",
        title: "10 Red Flags of an ESA Letter Scam",
        paragraphs: [
          "Now that we know what a legitimate ESA letter looks like, let us move forward with the top 10 red flags to watch out for and avoid when pursuing an ESA letter evaluation.",
        ],
        subsections: [
          {
            title: 'Promises of an "Instant ESA Letter"',
            paragraphs: [
              "Be careful with websites that promise an ESA letter in five minutes without asking much about you. Getting a legitimate letter isn't that simple. A licensed mental health professional needs to understand your situation before deciding whether an ESA is appropriate, and write a letter tailored to you and your situation.",
              "Some legitimate ESA letter websites and platforms may provide a letter within 24 to 48 hours after the assessment, but approval without any proper evaluation is a warning sign.",
            ],
          },
          {
            title: "No Live Assessment With a Licensed Professional",
            paragraphs: [
              "Some websites ask you to complete a short quiz, then offer an ESA letter. But filling out a form isn't the same as speaking with a state-licensed professional. A legitimate evaluation involves a licensed professional reviewing your situation, usually through an in-person or HIPAA-compliant audio-video consultation.",
              "If nobody takes the time to understand your needs, question whether the service is genuine or not. Do more research on the providers who work for the service, and read reviews from other individuals who have used the service.",
            ],
          },
          {
            title: "Guaranteed Approval",
            paragraphs: [
              "Watch out for websites that promise 100% approval or claim that everyone qualifies for an ESA letter. No licensed professional can make that promise, especially before evaluating someone. After reviewing your situation, they may decide that an ESA recommendation isn't appropriate. That's part of a proper evaluation: a determination of whether an ESA would be a beneficial part of your disability treatment plan.",
              "A website that guarantees approval regardless of your circumstances is selling an empty promise, not offering a genuine assessment.",
            ],
          },
          {
            title: 'Selling ESA "Certificates" or "Registrations"',
            paragraphs: [
              "Some websites make it sound like you need to register your pet or buy an ESA certificate to make it an emotional support animal. That's not how it works. There is no official national ESA registry or certificate card recognized under U.S. law.",
              "Paying for an [ESA registration](/blog/esa-guide/is-esa-registration-legit/), certificate, vest, or badge does not give your animal any special housing rights, protections, or exemptions. These websites often use the idea of official registration to make people spend money on things they don't actually need. Again, there is no state, federal, or national registry for ESAs.",
            ],
          },
          {
            title: "No Licensed Provider Information",
            paragraphs: [
              "Before accepting an ESA letter, check the name and signature of the person who issued it. The letter should have the provider's name, license type, license number, state of licensure, and contact information. It should also be dated, signed, and printed on professional letterhead.",
              "If you can't find these details or have no way to verify the provider's license, take that as a warning sign that the letter may not be legitimate.",
            ],
          },
          {
            title: "The Provider Isn't Licensed in Your State",
            paragraphs: [
              "A provider's license is an important part of verifying an ESA letter. The professional evaluating you should generally be licensed to practice in the state where you live. Some states also have a [30-day ESA letter rule](/blog/esa-guide/30-day-esa-letter-rule/), which requires a provider to establish a therapeutic relationship with the client for at least 30 days before issuing an ESA letter.",
              "You can check the provider's license through your state's licensing board website before using the letter, as well as through the [National Provider Identifier (NPI) registry](https://npiregistry.cms.hhs.gov/). This is a registry of all licensed healthcare providers in the United States that is free to use.",
            ],
          },
          {
            title: "Unclear or Hidden Pricing",
            paragraphs: [
              "Some websites show a very low price to get your attention, but the cost goes up once you start the ESA process. These could include additional charges for processing, faster delivery, or registry listing. Before paying, check what the price you're paying actually covers.",
              "A genuine service should be clear about its fees from the beginning. If the website keeps adding charges or won't tell you the total cost, think twice before using it. It is standard for the assessment to cost money; some providers may also charge for the letter writing time or the letter itself. Talk with your service or letter provider before paying to ensure you have a full understanding of all the fees involved and what exactly you are paying for.",
            ],
          },
          {
            title: "Fake Reviews and Fake Credentials",
            paragraphs: [
              "Not every five-star review tells the full story. Some websites display generic testimonials, repeated reviews, or professional credentials that are difficult to verify. Take a little time to look into the company before trusting it. You may look on multiple websites, or even social media, to read legitimate testimony from other individuals who have used the service.",
              'Search its name along with terms like "scam," "complaints," or "BBB" (Better Business Bureau). You can also check independent review platforms instead of relying only on testimonials published directly on the company\'s website.',
            ],
          },
          {
            title: "Claims That the Letter Works Everywhere",
            paragraphs: [
              "Be careful with websites that claim an ESA letter will get your animal access to every place, including airlines, restaurants, and other public spaces. That's not how ESA laws work. Under the ADA, emotional support animals are not considered service animals and do not have the same public access rights as service animals. Legitimate ESA letters only support requests for housing accommodation.",
              "Airlines are also no longer required to treat ESAs as service animals. Any website promising access everywhere is giving you the wrong impression; ESAs have no public access rights.",
            ],
          },
          {
            title: "No Refund Policy or Customer Support",
            paragraphs: [
              "Before paying for an ESA evaluation, check whether the website has a clear refund policy and a way to contact its support team. What happens if the professional decides you don't qualify for an ESA? Can you reach someone if there's a problem with your payment or evaluation?",
              "If the website has no proper contact information, avoids explaining its refund terms, or makes it difficult to get help, it's better to look elsewhere.",
            ],
          },
        ],
      },
      {
        id: "trouble",
        title: "Why a Fake ESA Letter Can Get You Into Trouble",
        paragraphs: [
          "Getting a fake ESA letter may seem like an easy way to avoid the effort of going through a proper evaluation process, but it can cause problems later. For example:",
        ],
        listItems: [
          "**Your Housing Request May Be Denied:** Landlords can question or verify the documents you submit. If the letter isn't legitimate, they may reject your request.",
          "**You Could Lose Money:** Many scam websites don't offer refunds, even when their documents turn out to be useless.",
          "**You May Face Legal Consequences:** Some states, including Florida, have laws against ESA misrepresentation. Under [Florida Statutes § 817.265](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0800-0899%2F0817%2FSections%2F0817.265.html), knowingly providing fraudulent ESA documentation or falsely claiming a disability-related need for an emotional support animal is a second-degree misdemeanor. These violations can lead to legal penalties.",
          "**It Makes Things Harder for Others:** Fake letters can make landlords more suspicious of ESA requests overall, including those from people who genuinely need an assistance animal.",
        ],
        afterListParagraphs: [
          "There are also state-specific rules about how ESA letters can be issued. For example, Louisiana has requirements (a 30-day therapeutic relationship with at least 2 sessions) around the professional relationship between the provider and the client before an ESA letter can be issued. So, it's worth checking your state's laws before getting a letter online.",
        ],
      },
      {
        id: "howto",
        title: "How to Get a Legitimate ESA Letter?",
        paragraphs: ["Follow these steps to stay safe:"],
        listItems: [
          "**Talk to Your Existing Healthcare Provider:** If you already see a therapist or doctor, ask whether an ESA letter is appropriate for your situation. See if they are able to provide an evaluation and letter (if applicable) or if they have trusted referral sources for this service.",
          "**If Using an Online Service, Verify It:** Confirm it connects you with licensed professionals in your state and includes a real evaluation.",
          "**Check the License:** Look up the provider on your state licensing board's website, ensuring they are licensed in the state you reside in and that their license is active.",
          "**Read the Letter Carefully:** It should include the provider's license details, a signature, the date, and a statement that you have a qualifying condition and would benefit from the animal.",
          "**Understand Your Rights:** Know what housing laws cover and what they don't, so you can respond confidently if a landlord asks questions or seeks further information.",
        ],
      },
    ],
    finalThoughts: {
      id: "finalthoughts",
      title: "Final Thoughts",
      paragraphs: [
        "An emotional support animal can make a real difference in the life of someone dealing with anxiety, depression, PTSD, or other mental health conditions. Unfortunately, some websites need to make money through fake letters and misleading promises. It can be incredibly difficult to get your money back from services like this, and the time and energy you put into the process are wasted.",
        "Before choosing an ESA service, take a closer look at what it offers. Be careful with instant approvals, fake registrations, missing provider details, and promises of guaranteed results. Always choose a licensed professional who talks with you directly and takes the time to understand your situation.",
      ],
    },
    faqs: [
      {
        q: "How can I tell if an ESA letter is real or fake?",
        a: "A real letter comes from a licensed professional and includes their license number, state of licensure, signature, and date. A fake ESA letter has no verifiable license or real evaluation information included. Check the license on your state board's website.",
      },
      {
        q: "Is an instant ESA letter legit?",
        a: "Usually not. An instant ESA letter with no evaluation by a licensed professional is a major ESA letter scam red flag. Legitimate services can typically deliver a signed letter within 24 to 48 hours after a real evaluation.",
      },
      {
        q: "Do I need to register my emotional support animal?",
        a: "No. There is no official national ESA registry, so any site selling registrations, certificates, or ID cards is running an ESA registry scam or ESA certificate scam. Landlords don't require them. Some landlords may require you to register your pet or ESA in an online portal for renters; this is different.",
      },
      {
        q: "What should I do if I already paid for a fake ESA letter?",
        a: "Ask for a refund in writing, then dispute the charge with your bank or card company. Report the site to the FTC (ReportFraud.ftc.gov) and your state attorney general, and get a valid letter from a licensed provider. You can also leave a review on Google or social media warning others of the scam.",
      },
      {
        q: "Can my landlord check if my ESA letter is fake?",
        a: "Yes. Landlords can verify the provider's license, and a fake letter can get your request denied. In some states, misrepresenting a pet as an assistance animal can also lead to legal penalties and fees.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle: "Get quick answers about identifying fake ESA letters, checking provider licenses, and spotting scam websites",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "esa-letter-for-multiple-pets",
    slug: "esa-letter-for-multiple-pets",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/esa-letter-for-multiple-pets/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/",
    schema: moreThanOneEsaSchema,
    title: "Can You Have More Than One ESA? Multiple Emotional Support Animals and Documentation",
    cardTitle: "Can You Have More Than One ESA? Multiple Emotional Support Animals and Documentation",
    metaTitle: "ESA Letter for Multiple Pets: Can You Have 2 ESAs? - My ESA Therapist",
    metaDescription:
      "Can you have more than one ESA? See how housing law treats multiple emotional support animals and what documentation each animal needs.",
    ogTitle: "ESA Letter for Multiple Pets: Can You Have 2 ESAs? - My ESA Therapist",
    ogDescription:
      "Can you have more than one ESA? See how housing law treats multiple emotional support animals and what documentation each animal needs.",
    shortDescription:
      "You can request more than one ESA for housing, but approval depends on whether each animal has a disability-related purpose and if the accommodation is considered reasonable under applicable fair housing rules.",
    keyHighlights: [
      "You can request more than one ESA for housing. The Fair Housing Act does not set a fixed numerical limit.",
      "Approval depends on a disability-related need for each animal and whether the accommodation is reasonable.",
      "Two people in the same household can each request a separate ESA if each person has a disability-related need.",
      "One letter can cover more than one animal if it identifies each animal and explains the need for each.",
      "A housing provider can deny a specific animal in limited situations, and that decision does not automatically apply to the other animals.",
    ],
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: publishedDec16 },
    publishDate: publishedDec16,
    lastUpdated: publishedDec16,
    cardImage: "/blog-images/more-than-one-esa/two-esas-at-home.webp",
    ogImageAlt: "Woman at home with a dog and a cat beside a folder for a housing request",
    ...heroes,
    questionCallout: {
      question: "Can two people in the same household have separate ESAs?",
      answer:
        "Yes. Two people in the same household can each request a separate ESA as a housing accommodation if each person has a disability-related need for their animal. Each request is evaluated based on the individual's circumstances and applicable fair housing requirements.",
    },
    introParagraphs: [
      "You can request more than one emotional support animal (ESA) as a housing accommodation. The Fair Housing Act (FHA) does not specify a fixed numerical limit on emotional support animals. However, requesting multiple animals as ESAs does not automatically mean a housing provider must approve all of them. The disability-related need for each animal and the circumstances of the request matter.",
      "Recent changes to the Department of Housing and Urban Development (HUD)'s enforcement policy have also affected how requests involving untrained ESAs are handled. This guide explains the rules, documentation considerations, and situations in which a housing provider may challenge an ESA accommodation request.",
    ],
    introImage: {
      src: "/blog-images/more-than-one-esa/two-esas-at-home.webp",
      alt: "Woman sitting at home between a dog and a cat, with a folder on the coffee table",
      width: 1280,
      height: 720,
      fullWidth: true,
    },
    tocItems: [
      { id: "istheresaesalimit", label: "Is There an ESA Limit?" },
      { id: "fairhousing", label: "How the Fair Housing Act Treats Multiple Emotional Support Animals" },
      { id: "multiplepetsletter", label: "ESA Letter for Multiple Pets: What It Should Include" },
      { id: "howmanyesas", label: "How Many ESAs Can You Have? What Your Provider Will Consider" },
      { id: "practicaltips", label: "Practical Tips Before Requesting Two or More Emotional Support Animals" },
      { id: "travelandpublicplaces", label: "What About Travel and Public Places?" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "istheresaesalimit",
        title: "Is There an ESA Limit?",
        paragraphs: [
          "The Fair Housing Act does not establish a specific numerical limit on assistance animals. Instead, its reasonable accommodation provision focuses on whether an accommodation is necessary to give a person with a disability an equal opportunity to use and enjoy their home.",
          "This means there is no automatic federal rule limiting every person to one ESA. However, requesting two or more ESAs does not guarantee approval. The disability-related need for each animal and the reasonableness of the requested accommodation are important considerations.",
          "For example, a person may explain that two animals provide different forms of disability-related support. However, simply wanting another animal or having a strong bond with an animal does not establish a disability-related need for that animal as an ESA.",
          "The legal treatment of untrained emotional support animals has also become more complicated following HUD's 2025 withdrawal of its previous assistance animal guidance and its May 2026 enforcement update.",
          "If you are new to the topic, our overview of [what an emotional support animal is and how ESAs are protected](/blog/esa-guide/emotional-support-animal/) is a good place to start.",
        ],
      },
      {
        id: "fairhousing",
        title: "How the Fair Housing Act Treats Multiple Emotional Support Animals",
        paragraphs: [
          "The Fair Housing Act requires housing providers to consider reasonable accommodation requests from people with disabilities. Under [24 CFR § 100.204](https://www.ecfr.gov/current/title-24/subtitle-B/chapter-I/part-100/subpart-D/section-100.204), refusing a necessary and reasonable accommodation to housing rules or policies may violate the FHA.",
          "However, HUD's approach to animal-related accommodation requests has changed.",
        ],
        subsections: [
          {
            title: "Recent HUD Updates on Emotional Support Animals",
            paragraphs: [
              "HUD withdrew its January 2020 assistance animal guidance (FHEO-2020-01), effective as of September 17, 2025. This guidance previously explained how housing providers should evaluate requests involving emotional support animals, including requests for multiple animals.",
              "On May 22, 2026, HUD's Office of Fair Housing and Equal Opportunity (FHEO) issued a new enforcement memorandum. It directed the agency to prioritize complaints involving animals individually trained to perform disability-related tasks. Under this policy, requests involving untrained ESAs are no longer treated as presumptively reasonable in HUD's enforcement process. In other words, HUD no longer provides enforcement and guidance related to ESAs. The FHA and individual states are now fully responsible for setting and enforcing ESA guidance.",
              "However, while the memorandum changes HUD's enforcement approach, it does not amend the Fair Housing Act. It also does not eliminate the right to bring a private legal action related to ESAs under the FHA.",
              "As a result, the legal treatment of untrained ESAs requires careful consideration of the applicable laws and individual circumstances. People requesting accommodation for multiple ESAs should understand that approval is not automatic.",
            ],
          },
          {
            title: "What a Landlord Can Ask",
            paragraphs: [
              "When your disability or need is not obvious, a housing provider can ask for reliable documentation affirming that you have an eligible disability. For a request involving multiple animals, the individual may need to explain how each animal relates to the requested accommodations. The information required will depend on the individual’s circumstances and applicable laws.",
              "In practice, they may want to see:",
            ],
            listItems: [
              "That you have a disability, as defined under fair housing law",
              "That each animal provides support related to that disability",
              "Basic details about each animal, such as the type of animal",
            ],
            afterListParagraphs: [
              "A landlord generally cannot ask for your diagnosis, your medical records, or details about your mental health or disability treatment. They also cannot require a specific form or a certification from an ESA registry, as there are no official state, national, or federal ESA registries. Certificates, vests, patches, or other identifying documents purchased online also do not provide proof of need for an ESA.",
            ],
          },
          {
            title: "When a Landlord Can Say No to a Specific Animal",
            paragraphs: [
              "A housing provider can deny a request for a particular ESA in limited situations. Under the FHA's guidance, these include when the specific animal:",
            ],
            listItems: [
              "Poses a direct threat to the health or safety of others that cannot be reduced by another accommodation",
              "Would cause substantial physical damage to others' property that cannot be reduced by another accommodation",
              "Would create an undue financial and administrative burden to the landlord, or fundamentally change the housing provider's operations",
            ],
            afterListParagraphs: [
              "These decisions should be based on the individual animal's actual behavior, not fears about a breed or species. Space can come into play too. Several large dogs in a small studio apartment may raise questions that two cats would not. If one animal is denied, that decision does not automatically apply to the other. Rather, each individual animal will receive their own approval or denial by the landlord.",
            ],
          },
        ],
      },
      {
        id: "multiplepetsletter",
        title: "ESA Letter for Multiple Pets: What It Should Include",
        paragraphs: [
          "An ESA letter for multiple pets works best when it clearly addresses each animal and how they individually support specific disability needs. You can usually have one letter that lists all of your animals or separate ESA letters for each. Either way, the letter should leave no doubt that every animal is part of your accommodation request and disability treatment plan.",
          "A strong letter typically includes:",
        ],
        listItems: [
          "The provider's information: Name, license type, license number, state of licensure, and contact details.",
          "A statement of disability: Affirmation that you have a condition that substantially limits one or more major life activities, without needing to name the diagnosis.",
          "Each animal identified: The species and, where helpful, the name of each animal.",
          "The need for each animal: A short explanation of how each animal helps with your disability symptoms and daily functioning.",
          "A date and signature: Landlords often prefer recent letters, so check whether yours is current/issued within the past year.",
        ],
        afterListParagraphs: [
          "Want to see how this looks on paper? Review our [ESA letter sample and breakdown](/blog/esa-guide/esa-letter-sample/) to understand the format before you request your own.",
          "The letter must come from a licensed healthcare professional who has evaluated you. That can include psychologists, licensed clinical social workers, licensed counselors, psychiatrists, and other qualified clinicians. Learn more about [who can write an ESA letter](/blog/esa-guide/who-can-write-an-esa-letter/) and what qualifications to look for.",
        ],
        bannerImage: {
          src: "/blog-images/more-than-one-esa/letter-for-two-animals.webp",
          alt: "A letter on a desk next to small photos of a dog and a cat",
          width: 1280,
          height: 720,
          fullWidth: true,
        },
        bannerPosition: "bottom",
      },
      {
        id: "howmanyesas",
        title: "How Many ESAs Can You Have? What Your Provider Will Consider",
        paragraphs: [
          "There is no set answer to how many ESAs you can have. A licensed provider will use clinical judgment to decide whether each animal is part of your disability treatment plan. They may ask questions like:",
        ],
        listItems: [
          "How does each animal help with your symptoms?",
          "Do the animals help in different ways, or at different times of day?",
          "How long have you had each animal, and what changes have you noticed related to your disability and daily living activities?",
          "Can you care for all of the animals in your current living situation?",
        ],
        afterListParagraphs: [
          "Some people find that one animal helps calm anxiety at night while another encourages daily routine, like walks or a regular feeding schedule. Others find that simply one animal meets their needs well. A provider will not recommend more animals than your disability situation supports, and an honest conversation leads to more useful supporting documentation.",
          "Some states have their own rules about ESA documentation. California has additional requirements for healthcare practitioners issuing an [ESA letter in California](/esa-letter-california/), including conditions involving the provider-client relationship. However, [AB 468](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220AB468) did not change existing fair housing protections or the right to request an ESA as a housing accommodation in California.",
        ],
      },
      {
        id: "practicaltips",
        title: "Practical Tips Before Requesting Two or More Emotional Support Animals",
        paragraphs: [
          "Planning can make a request for two or more emotional support animals smoother for you and your landlord. This can make getting an [ESA letter for dog](/esa-letter-for-dog/) and cat easier.",
        ],
        listItems: [
          "Submit your request in writing. Include your letter and a brief note listing each animal. Keep copies of the letter as well as communications with your housing provider.",
          "Be upfront. Request all animals at the same time when possible, rather than adding one later without notice or planning.",
          "Show responsible ownership. Vaccination records, licensing where required, and proof of good behavior can help address safety concerns. Many landlords will require vaccination records to show your ESA is safe to be around other animals.",
          "Know the fee rules. Requests to waive pet fees or deposits for assistance animals must be considered in light of the applicable fair housing law and the circumstances of the request. Although HUD's former 2020 guidance generally opposed these charges, that guidance has been withdrawn. A 2025 federal court decision also illustrates that an ESA-related fee waiver is not automatically guaranteed in every situation. Consult your local disability rights agency for further guidance.",
          "Respect community rules. Leash rules, waste cleanup, and noise policies still apply to ESAs. Your animal must demonstrate it is safe to be around people, property, and other animals.",
        ],
        afterListParagraphs: [
          "If you are ready to talk with a licensed professional about your needs, you can [start an ESA letter evaluation online](/esa-letter-online/). A provider will decide whether an ESA letter is appropriate for you and, if so, how many animals are appropriate.",
        ],
      },
      {
        id: "travelandpublicplaces",
        title: "What About Travel and Public Places?",
        paragraphs: [
          "ESA housing protections do not carry over to air travel or public places. In December 2020, the U.S. Department of Transportation revised its rules so that airlines are no longer required to accept emotional support animals as a reasonable accommodation. Most airlines now treat ESAs as pets, which means pet fees and size limits apply to each animal you travel with.",
          "ESAs also do not have the same public access rights as service animals under the Americans with Disabilities Act (ADA). Stores, restaurants and hotels can apply their usual pet policies to your animals. It is best practice to contact the business or organization to ask about their animal policies prior to attempting to bring your ESA.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I have two emotional support animals in one apartment?",
        a: "Yes, if a licensed provider documents a disability-related need for each animal and the landlord has no valid reason to deny a specific animal. The landlord can review each animal individually.",
      },
      {
        q: "Do I need a separate ESA letter for each animal?",
        a: "Not necessarily. One letter can cover more than one animal, as long as it clearly identifies each animal and explains the disability-related need for each. Some landlords may prefer separate letters, so ask what they expect.",
      },
      {
        q: "Can a landlord limit me to one ESA because of a pet policy?",
        a: "A general pet limit does not automatically apply to a reasonable accommodation request under the Fair Housing Act. However, a housing provider may evaluate whether the requested accommodation is necessary and reasonable based on the individual circumstances and applicable law.",
      },
      {
        q: "Can I add a second ESA later?",
        a: "Yes. If your needs change, talk with your provider about whether updated documentation makes sense for you and your situation. Then submit a new accommodation request to your housing provider before the animal moves into the property with you.",
      },
      {
        q: "Does an ESA registry help with multiple animals?",
        a: "No. An online registration or certificate does not independently establish a disability-related need for multiple animals. Documentation should come from an appropriate healthcare provider and provide sufficient information to support the accommodation request.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionSubtitle:
      "Find quick answers about having multiple ESAs, documenting the need for each animal, landlord approval, separate ESA letters, and housing accommodation rules.",
    faqSectionId: "faqs",
    bottomCta,
  },
  {
    id: "what-is-an-esa-letter",
    slug: "what-is-an-esa-letter",
    categorySlug: "esa-guide",
    url: "/blog/esa-guide/what-is-an-esa-letter/",
    canonicalUrl: "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/",
    schema: whatIsAnEsaLetterSchema,
    title: "ESA Letter Explained: What It Is, Who Needs One, and What It Covers",
    cardTitle: "ESA Letter Explained: What It Is, Who Needs One, and What It Covers",
    metaTitle: "What Is an ESA Letter? Who Needs One & What It Covers",
    metaDescription:
      "ESA letter explained: what it is, what it includes, who may need one, and how it differs from an ESA registration or service dog documentation.",
    ogTitle: "What Is an ESA Letter and What Does It Include?",
    ogDescription:
      "ESA letter explained: what it is, what it includes, who may need one, and how it differs from an ESA registration or service dog documentation.",
    shortDescription:
      "An ESA letter is a document issued by a state-licensed mental health professional after an evaluation. It confirms a person's disability-related need for an emotional support animal and can support housing accommodation requests under the Fair Housing Act (FHA).",
    keyHighlights: [
      "An ESA letter is issued by a state-licensed mental health professional after an evaluation.",
      "It confirms a disability-related need for an emotional support animal and can support a housing request under the Fair Housing Act.",
      "It is not a pet registration, certificate, or license, and it does not give the same public access rights as a trained service animal.",
      "It does not serve as a medical certificate, formal diagnosis, or proof of disability for every legal purpose.",
      "The letter generally includes the professional's details, the disability-related need, how the animal helps, the date, and a signature. It should not disclose medical history.",
    ],
    category: "ESA Guide",
    author: allyson,
    reviewedBy: { ...maxPhillips, date: publishedDec16 },
    publishDate: publishedDec16,
    lastUpdated: publishedDec16,
    cardImage: "/blog-images/what-is-an-esa-letter/letter-by-the-window.webp",
    ogImageAlt: "Man sitting by a window with a dog, holding a closed envelope",
    ...heroes,
    questionCallout: {
      question: "Can an ESA letter be used as proof of a disability?",
      answer:
        "No. An ESA letter confirms a person's disability-related need for an emotional support animal, but it does not serve as a medical certificate, formal diagnosis, or proof of disability for every legal purpose. It provides housing providers with documentation to consider an ESA accommodation request under the Fair Housing Act (FHA).",
    },
    introParagraphs: [
      "What makes an animal an Emotional Support Animal (ESA)? Is it the support they provide, the bond they have with their owners, or the documentation? The answer goes beyond simple companionship. Pets can offer comfort and emotional support, but an animal is not an ESA just because it is a pet. What matters is the owner's disability-related need for the animal, which is explored through a disability evaluation by a licensed healthcare professional.",
      "This is where an [ESA letter evaluation](/) becomes important. So, what is an ESA letter? It confirms an individual’s disability-related need for an ESA. However, an ESA letter is not a pet registration, certificate, or license. It also does not give an emotional support animal the same public access rights as a [trained service animal](https://www.ada.gov/topics/service-animals/) under the Americans with Disabilities Act (ADA).",
      "Knowing who needs an ESA letter and who may qualify is important. It also helps to understand the housing protections an ESA letter may provide.",
    ],
    introImage: {
      src: "/blog-images/what-is-an-esa-letter/letter-by-the-window.webp",
      alt: "Man sitting by a window with a black and white dog, holding a closed envelope",
      width: 1280,
      height: 720,
      fullWidth: true,
    },
    tocItems: [
      { id: "whatisan", label: "What Is an ESA Letter? What You Need to Know" },
      { id: "whocanwrite", label: "Who Can Write an ESA Letter?" },
      { id: "whoneeds", label: "Who Needs an ESA Letter?" },
      { id: "whatcovers", label: "What Does an ESA Letter Cover?" },
      { id: "howtoget", label: "How to Get an ESA Letter Online?" },
      { id: "conclusion", label: "In Conclusion" },
      { id: "faqs", label: "Frequently Asked Questions" },
    ],
    sections: [
      {
        id: "whatisan",
        title: "What Is an ESA Letter? What You Need to Know",
        paragraphs: [
          "An emotional support animal letter confirms an individual’s disability-related need for an ESA. It explains how the animal helps with a disability-related need and is typically issued by a licensed healthcare or mental health professional who has completed an evaluation with the individual who applied for the ESA.",
          "Under the Fair Housing Act (FHA), an ESA letter may support a request for housing accommodation to live with an ESA where pets may not otherwise be allowed. However, owning a pet or having a strong bond with it does not automatically qualify someone for an ESA.",
          "**Note:** The cost of an ESA letter depends on the provider and their evaluation services. Before starting with the evaluation, check the [ESA letter cost](/pricing/) and what is included in the fees. Beware of ESA scams, instant ESA letters, and fake sites selling certifications or registries. There is no official government registry or certification for ESAs in the United States, so any site selling one is not offering a recognized document or any legal protections.",
        ],
      },
      {
        id: "whocanwrite",
        title: "Who Can Write an ESA Letter?",
        paragraphs: [
          "A licensed mental health professional (LMHP) issues an ESA letter after an individual evaluation. The professional must be licensed in the state where the client lives and qualified to assess their mental health needs. LMHPs [who can write an ESA letter](/blog/esa-guide/who-can-write-an-esa-letter/) may include licensed psychologists, psychiatrists, clinical social workers, counselors, and other qualified mental health practitioners.",
          "During the ESA evaluation, the professional will discuss your disability and mental health concerns. They will also consider how these concerns affect your daily life and whether an ESA could help improve quality of life. The decision to issue an ESA letter rests with the professional and their clinical judgment.",
          "An ESA letter cannot be issued simply by purchasing a certificate, registering a pet online, or completing an automated questionnaire. A valid letter requires a proper evaluation. The professional must also confirm a disability-related need for the animal. In other words, the only way to obtain legitimate ESA accommodations is through a valid mental health evaluation and subsequent ESA approval letter.",
        ],
      },
      {
        id: "whoneeds",
        title: "Who Needs an ESA Letter?",
        paragraphs: [
          "An ESA letter may help people with mental or emotional disabilities. Some may find that an ESA helps them manage everyday challenges. People dealing with conditions such as anxiety, depression, or post-traumatic stress disorder (PTSD) may consider an ESA evaluation. These conditions and other [disorders listed in the DSM-5](/blog/qualifying-conditions/conditions-that-may-qualify-for-an-esa/) can affect daily life. Emotional support from an animal may help some individuals manage these challenges.",
          "However, having a mental health condition alone does not automatically make someone eligible for an ESA letter. The person must have a qualifying disability. They must also show a disability-related need for the animal. A state-licensed mental health professional evaluates these factors to see whether an ESA is appropriate for the person’s individual circumstances.",
          "People who require an ESA letter for housing accommodation may use it to support a request under the Fair Housing Act (FHA). For example, someone living in an apartment with a no-pets policy may request to keep their ESA as part of reasonable accommodation under the FHA. The decision, however, depends on the individual’s circumstances and applicable housing laws. [ESA laws](/esa-laws/) can vary by state. Simply owning a pet or having a disability diagnosis will not automatically give you the right to keep your animal with you in rental housing.",
        ],
      },
      {
        id: "whatcovers",
        title: "What Does an ESA Letter Cover?",
        paragraphs: [
          "An ESA letter contains information that confirms the individual’s disability-related need for an emotional support animal. It is written by a state-licensed mental health professional after an appropriate ESA evaluation. The document generally includes the following details:",
        ],
        listItems: [
          "**Mental Health Professional’s Details:** The professional’s name, license type, license number, and contact details.",
          "**Disability-Related Need:** A statement confirming that the individual has a mental or emotional disability and needs an ESA.",
          "**ESA Recommendation:** A statement explaining how the animal supports the individual’s mental or emotional health symptoms and needs.",
          "**Date of Issue:** The date the ESA letter was issued as well as the date of the evaluation.",
          "**Professional’s Signature:** The signature of the licensed professional who issued the letter.",
        ],
        afterListParagraphs: [
          "Remember what an ESA letter should not include. It should not disclose your medical history or past diagnoses. Housing providers generally need to see only the information required to verify the disability and need for an ESA. Anything beyond that is not legally required and should not be disclosed without the individual’s consent. You can also refer to an [ESA letter sample](/blog/esa-guide/esa-letter-sample/) to understand what information is actually included in the document, as well as what isn’t included.",
        ],
        bannerImage: {
          src: "/blog-images/what-is-an-esa-letter/reviewing-the-letter.webp",
          alt: "A clinician reading a letter at a desk while a small dog sits beside her",
          width: 1280,
          height: 720,
          fullWidth: true,
        },
        bannerPosition: "bottom",
      },
      {
        id: "howtoget",
        title: "How to Get an ESA Letter Online?",
        paragraphs: [
          "Getting an [ESA letter online](/esa-letter-online/) starts with an evaluation conducted by a licensed mental health professional. In this, the professional determines whether an ESA would be right for you. Here’s how the process of getting an ESA letter usually works:",
        ],
        subsections: [
          {
            title: "Step 1: Find a State-Licensed Mental Health Professional",
            paragraphs: [
              "Look for an LMHP who is licensed and authorized to practice in your state. This could be a psychologist, licensed clinical social worker, or other qualified practitioner.",
            ],
          },
          {
            title: "Step 2: Complete an ESA Evaluation",
            paragraphs: [
              "During the evaluation, the professional will ask you about a few things. These include your mental health, symptoms, and how they affect your daily life. They will also ask questions about your animal and your ability to care for it.",
            ],
          },
          {
            title: "Step 3: Explain Your Need for an ESA",
            paragraphs: [
              "Talk about how your animal provides comfort and support to you in your daily life. Explain how having the animal helps manage your daily challenges related to your mental health struggles, such as anxiety and depression.",
            ],
          },
          {
            title: "Step 4: Clinical Decision (You May Receive an ESA Letter)",
            paragraphs: [
              "The LMHP will make a clinical decision based on your evaluation. If the professional finds that an ESA is appropriate for your needs and disability treatment plan, they may issue an ESA letter.",
            ],
          },
        ],
      },
      {
        id: "conclusion",
        title: "In Conclusion",
        paragraphs: [
          "An emotional support animal can be a meaningful part of someone’s life. It offers comfort during difficult moments and support through daily challenges. Deciding whether to get an ESA letter and go through an ESA evaluation is a personal step that should be based on an individual’s circumstances and mental health needs.",
          "Before starting the process, take time to understand the requirements, responsibilities, and how ESA documentation may be used. An ESA letter is not a registration; it supports housing requests only, and it comes from a licensed professional after evaluation.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is an ESA letter valid?",
        a: "There is no fixed expiration date for an ESA letter under the Fair Housing Act (FHA). Landlords may ask for reliable, current documentation, and requirements can vary. Check FHA guidance and your state's rules. Reach out to a local disability rights organization for further guidance and support.",
      },
      {
        q: "Can I move to another state during an ESA evaluation?",
        a: "If you move to any other state during your ESA evaluation, you must inform your evaluating professional. They should be licensed in the state you are moving to for the ESA letter to be issued. Licensing information varies by state, so they will check whether they can continue the ESA evaluation or refer you to a new professional for your ESA evaluation. Some healthcare providers are licensed in multiple states to help alleviate issues such as this.",
      },
      {
        q: "Can I take my ESA to public places if I have an ESA letter?",
        a: "No. An ESA letter does not give public access rights to emotional support animals under the Americans with Disabilities Act (ADA). You generally cannot take your ESA to stores, restaurants, or other public places. Check the rules of each place and your state before taking your ESA out. See the ADA's guidance on service animals.",
      },
      {
        q: "Can a landlord reject an ESA letter?",
        a: "A landlord generally cannot reject an ESA accommodation request simply because of a no-pets policy. However, they may deny it if the request does not meet FHA requirements, the animal poses a direct threat to others, or causes an undue financial burden on the landlord.",
      },
      {
        q: "Can I use the same ESA letter for a new apartment?",
        a: "Possibly. A new housing provider may accept the same letter if it is current and still reflects your need, but they may ask for updated documentation. The new housing provider may review the letter as a part of your reasonable accommodation request.",
      },
      {
        q: "Does an ESA letter apply to all types of housing?",
        a: "No. Under the Fair Housing Act (FHA), an ESA letter may apply to almost all types of housing, but certain exceptions could exist. These include owner-occupied buildings with four or fewer units and certain single-family homes rented directly by the owner without involving a real estate agent.",
      },
    ],
    faqSectionTitle: "Frequently Asked Questions",
    faqSectionId: "faqs",
    nextStepIntro:
      "Now that you know what an ESA letter is, these guides can help you learn more about getting one and what to explore next.",
    bottomCta,
  },
  ...publicAndTherapistPosts({ allyson, maxPhillips, heroes, bottomCta, publishedDec }),
  ...catAndWorthPosts({ allyson, maxPhillips, heroes, bottomCta, publishedDec }),
  ...evaluationPrivacyPosts({ allyson, maxPhillips, heroes, bottomCta, publishedDec18 }),
  ...instantVeteransAutismPosts({ allyson, maxPhillips, heroes, bottomCta, publishedDec22 }),
  ...movingExpireOcdPosts({ allyson, maxPhillips, heroes, bottomCta, publishedDec28 }),
];
