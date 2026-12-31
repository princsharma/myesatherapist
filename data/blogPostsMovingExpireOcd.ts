import type { BlogArticle } from "./blogsData";
import { conditionDisclaimer } from "./medicalDisclaimers";
import { doEsaLettersExpireSchema } from "./schemas/doEsaLettersExpireSchema";
import { esaForOcdSchema } from "./schemas/esaForOcdSchema";
import { movingWithAnEsaSchema } from "./schemas/movingWithAnEsaSchema";

type Shared = {
  allyson: BlogArticle["author"];
  maxPhillips: Omit<BlogArticle["reviewedBy"], "date">;
  heroes: Pick<BlogArticle, "heroImageMobile" | "heroImageTablet" | "heroImageDesktop">;
  bottomCta: NonNullable<BlogArticle["bottomCta"]>;
  publishedDec28: string;
};

export function movingExpireOcdPosts({
  allyson,
  maxPhillips,
  heroes,
  bottomCta,
  publishedDec28,
}: Shared): BlogArticle[] {
  return [
    {
      id: "moving-with-an-esa",
      slug: "moving-with-an-esa",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/moving-with-an-esa/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/",
      schema: movingWithAnEsaSchema,
      title: "Moving With an ESA: Do You Need a New Letter When Moving to a New State?",
      cardTitle: "Moving With an ESA: Do You Need a New Letter When Moving to a New State?",
      metaTitle: "Moving With an ESA: Do You Need a New ESA Letter? - My ESA Therapist",
      metaDescription: "Moving to a new state with your ESA? Learn if your ESA letter stays valid, why your therapist's license matters, and when updated documentation helps.",
      ogTitle: "Moving With an ESA? Do You Need a New Letter in a New State?",
      ogDescription: "Moving doesn't cancel your ESA letter, but licensing and landlord rules may matter. See when updated documentation helps.",
      shortDescription: "Moving to another state does not automatically make your existing ESA letter invalid. However, your new location, your therapist’s licensing authority, and your current housing documentation may affect whether updated documentation is necessary.",
      keyHighlights: [
        "Federal law does not require people to obtain a new ESA letter simply because they are moving with an ESA, even when moving to a new state.",
        "Licensing rules vary by state, but clinicians generally need to be licensed in the state where you are located when they evaluate you.",
        "If you need an updated letter or evaluation, and your previous therapist is not licensed to practice in your new state, you will need a provider who is.",
        "Ask your new landlord for a reasonable accommodation as early as possible, ideally before the animal moves in.",
        "Moving to another state does not require you to change your emotional support animal.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec28 },
      publishDate: publishedDec28,
      lastUpdated: publishedDec28,
      cardImage: "/blog-images/moving-with-an-esa/couple-and-dog-in-empty-new-home.webp",
      ogImageAlt: "Couple sitting with their black dog on the floor of an empty, sunlit room",
      ...heroes,
      questionCallout: {
        question: "Do I need a new ESA letter for a new apartment?",
        answer: "Not always. Your existing letter may still work if it is current and accurately reflects your circumstances, but a new one may be worth getting if your needs have changed or the landlord reasonably questions the request.",
      },
      introParagraphs: [
        "An emotional support animal is an integral part of life for people who rely on them for daily comfort and support. Moving to a new state with an emotional support animal raises a practical question: Does your ESA letter still count? Does it need to be updated? What happens now?",
        "While moving with an ESA, you may have several things to take care of, from finding a new home to arranging safe transportation for your animal. But there is one important question you should not overlook: Do I need a new ESA letter when moving? Knowing the answer to this question, as well as understanding the accommodations processes for your new landlord, will all be necessary in order to make a seamless transition.",
        "The good news is that moving to a new state does not automatically invalidate your existing ESA letter. However, certain things must be considered in deciding whether you need a new ESA letter or another evaluation from a licensed professional in your new state of residence.",
        "Let us understand what happens to your ESA letter when you move and when you may need an [ESA letter for your new state](/state/).",
      ],
      introImage: {
        src: "/blog-images/moving-with-an-esa/couple-and-dog-in-empty-new-home.webp",
        alt: "Couple sitting with their black dog on the floor of an empty, sunlit room",
        width: 1280,
        height: 720,
        fullWidth: true,
      },
      tocItems: [
        {
          id: "does-an-esa-letter-remain-valid-after-moving-with-an-esa-to-a-new-state",
          label: "Does an ESA Letter Remain Valid After Moving with an ESA to a New State?",
        },
        {
          id: "why-does-your-therapists-state-license-matter",
          label: "Why Does Your Therapist’s State License Matter?",
        },
        {
          id: "when-should-you-consider-getting-a-new-esa-letter",
          label: "When Should You Consider Getting a New ESA Letter?",
        },
        {
          id: "how-to-get-an-esa-letter-after-moving-to-a-new-state",
          label: "How to Get an ESA Letter After Moving to a New State?",
        },
        {
          id: "faqs",
          label: "Frequently Asked Questions",
        },
      ],
      sections: [
        {
          id: "does-an-esa-letter-remain-valid-after-moving-with-an-esa-to-a-new-state",
          title: "Does an ESA Letter Remain Valid After Moving with an ESA to a New State?",
          paragraphs: [
            "Yes, if your old ESA letter was issued by a licensed mental health professional after a proper evaluation, relocating does not inherently cancel it. Under the Fair Housing Act (FHA), individuals with qualifying disabilities may request reasonable accommodations for ESAs in housing. Federal law does not require people to obtain a new ESA letter simply because they are moving with an ESA, even when moving to a new state.",
            "However, this does not mean that an already existing ESA letter will automatically meet the documentation requirements of a new housing provider. The professional’s credentials, the circumstances of your evaluation, the date of your last evaluation, and whether updated information is needed matter.",
            "For example, if you move from California to Texas, your [California ESA letter](/esa-letter-california/) does not automatically become invalid. But your therapist’s authority to provide services in Texas becomes important. This is why it is helpful to understand how state licensing requirements can affect your ESA documentation before moving.",
          ],
          bannerImage: {
            src: "/blog-images/moving-with-an-esa/woman-driving-with-dog-beside-her.webp",
            alt: "Woman driving on a country road with a brown dog in the passenger seat",
            width: 1280,
            height: 720,
            fullWidth: true,
          },
          bannerPosition: "bottom",
        },
        {
          id: "why-does-your-therapists-state-license-matter",
          title: "Why Does Your Therapist’s State License Matter?",
          paragraphs: [
            "When you receive an ESA letter, the mental health professional evaluating you must be appropriately licensed to provide services in your state. This is particularly important for online ESA evaluations, where the therapist and client may be in different locations.",
            "Licensing rules vary by state, but clinicians generally need to be licensed in the state where you are located when they evaluate you. Some states also have set rules for temporary practice or interstate telehealth, depending on the type of license your evaluator has. Check your own state rules for telehealth and out-of-state clinicians for the correct type of license. For example, licensed clinical social workers and licensed professional counselors can both write ESA letters, but their licensure criteria and state laws may be different. When in doubt, reach out to your evaluator to ask before your appointment.",
            "For example, suppose you receive your ESA letter from a California-licensed therapist while living in California. Later, you move to Florida. Your original ESA letter does not automatically become invalid because of the move. However, if you need an updated letter, evaluation, or ongoing therapy, your previous therapist may need authorization to provide these services in Florida. In the worst-case scenario, that provider does not meet the legal and licensure requirements in order to evaluate you while you’re in Florida.",
            "This is why your therapist’s state license matters when relocating. If your previous professional cannot legally provide services in your new state, you may need to consult a mental health professional licensed there. This can feel challenging, especially if your prior ESA therapist knew you and your life circumstances well.",
            "Depending on your circumstances, you may not need a new ESA letter immediately when you move. However, certain situations may make updated documentation worth considering.",
          ],
        },
        {
          id: "when-should-you-consider-getting-a-new-esa-letter",
          title: "When Should You Consider Getting a New ESA Letter?",
          paragraphs: [
            "Not every move to a new state requires getting a new ESA letter. Sometimes, it is possible to use the same documentation that is not outdated and reflects your current situation well.",
            "However, [ESA laws by state](/esa-laws/) can impose different requirements on professional licensing, documentation, and client-provider relationships. Nevertheless, there are some circumstances when it is better to update your documents:",
          ],
          subsections: [
            {
              title: "Your Emotional or Mental Health Needs Have Changed",
              paragraphs: [
                "Your mental or emotional condition can change during the time since your ESA letter was issued. In case there are any changes in your condition or need for an ESA, a new evaluation may be conducted to determine whether you still need the support animal.",
              ],
            },
            {
              title: "Your Previous Therapist Is Not Authorized to Provide Services in Another State",
              paragraphs: [
                "If you need an updated letter or evaluation, and your previous therapist is not licensed to practice in your new state, you will need a provider who is. Establishing contact with a new ESA provider and completing a new evaluation may save you trouble in requesting ESA accommodations in your new residence.",
              ],
            },
            {
              title: "Your New Housing Provider Requires Updated Documents",
              paragraphs: [
                "Ask your new landlord for a reasonable accommodation as early as possible, ideally before the animal moves in. If your disability or need for the animal is not obvious, a landlord may ask for reliable documentation of it in the form of an ESA letter. Under FHA guidance, a landlord generally cannot charge a fee or deposit for an assistance animal, or require a specific form or detailed medical records. Whether a newer letter is reasonable depends on the facts, so speak with a housing attorney or fair housing agency if there is a dispute. Your local disability rights organization may also be able to provide insight and support.",
              ],
            },
          ],
        },
        {
          id: "how-to-get-an-esa-letter-after-moving-to-a-new-state",
          title: "How to Get an ESA Letter After Moving to a New State?",
          paragraphs: [
            "After you have moved to a new state and realized that you need to have your ESA letter updated, follow these steps:",
          ],
          subsections: [
            {
              title: "Find a Licensed Mental Health Professional in Your New State",
              paragraphs: [
                "Find a professional who can write an ESA letter in your state. This is particularly important if your ESA evaluation is conducted online. The provider does not have to reside in the state you live in; they only need to be actively licensed there.",
              ],
            },
            {
              title: "Have Your Old ESA Letter Handy",
              paragraphs: [
                "Keep your old ESA letter(s) handy for the professional to look at. They can use this information to see what your history was, but the decision on whether you need an ESA is up to the professional conducting that evaluation. An old letter should only be one component of a new assessment.",
              ],
            },
            {
              title: "Get an Individualized ESA Assessment",
              paragraphs: [
                "The professional will decide if you have a need for an ESA based on your mental health issues and disability involved. They will look at your symptoms, your daily life, and your ability to care for the animal as key factors.",
              ],
            },
            {
              title: "Obtain Updated Documentation, if Required",
              paragraphs: [
                "If the professional determines that you do need an ESA, then they will write and issue an updated ESA letter. You can then use this document to present to your landlord, asking for reasonable accommodation under the Fair Housing Act.",
              ],
            },
          ],
          afterSubsectionsParagraphs: [
            "**Note:** Again, remember that getting a new ESA letter is more than just changing your address. It must reflect where you are now with your disability and symptom management. An ESA letter is issued only if the clinician finds you still qualify for an ESA as part of your disability treatment plan. It does not guarantee housing accommodations approval, and there is no official ESA registration or certification regardless of what state you live in.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do ESA letters transfer to another state?",
          a: "An ESA letter is not automatically invalid when moving with an ESA from one state to another. However, housing providers may review whether the documentation reliably supports your accommodation request. If they suspect the information is out of date, they may ask for an updated evaluation and letter.",
        },
        {
          q: "Can I keep the same ESA after moving to another state?",
          a: "Yes. Moving to another state does not require you to change your emotional support animal. Your ESA’s role should remain the same.",
        },
        {
          q: "Can my previous therapist renew my ESA letter after I move?",
          a: "Yes. If the therapist is authorized to provide mental health services in your new state and determines that the updated documentation is appropriate, meaning that you still qualify for an ESA and it is a helpful part of your treatment plan.",
        },
        {
          q: "Does an ESA letter need to show my new home address?",
          a: "Not necessarily. However, if your letter contains outdated information affecting its reliability, including contact information, updated documentation might be helpful.",
        },
        {
          q: "Can I get an ESA after I move in?",
          a: "Yes. You can get an emotional support animal after moving in and request a reasonable accommodation from your landlord. The Fair Housing Act does not require a letter before you sign a lease. However, you may be liable for pet rent and pet fees for the animal prior to it being deemed an ESA. If your disability or need for the animal is not obvious, a landlord may ask for reliable documentation when you request the accommodation.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "Find answers to common questions about moving with an ESA, including housing rules, landlord requirements, and state-specific considerations.",
      faqSectionId: "faqs",
      bottomCta,
    },
    {
      id: "do-esa-letters-expire",
      slug: "do-esa-letters-expire",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/do-esa-letters-expire/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/",
      schema: doEsaLettersExpireSchema,
      title: "Do ESA Letters Expire? Renewal Rules and Timing",
      cardTitle: "Do ESA Letters Expire? Renewal Rules and Timing",
      metaTitle: "Does an ESA Letter Expire After One Year? What to Know - My ESA Therapist",
      metaDescription: "Do ESA letters expire? Learn why the Fair Housing Act sets no expiration date, when updated documentation may help, and how state rules can matter.",
      ogTitle: "Do ESA Letters Expire? What the Law Says About Renewal",
      ogDescription: "There's no federal expiration date for ESA letters, but your needs and state rules may matter. See when updated documentation helps.",
      shortDescription: "ESA letters do not have a fixed expiration date under the Fair Housing Act, and annual renewal is not federally required. However, a new evaluation may be needed if your disability-related needs or circumstances change, or updated documentation is reasonably requested by your landlord.",
      keyHighlights: [
        "The FHA does not require ESA letters to be renewed every 12 months.",
        "Improved symptoms do not automatically end eligibility, but a licensed professional decides whether you still have a disability-related need.",
        "Some states require you to have a professional relationship with the therapist for at least 30 days before getting an ESA letter.",
        "It is important to remember that your old letter does not guarantee a new one.",
        "Note that no letter can guarantee that a landlord will approve your ESA accommodation request.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec28 },
      publishDate: publishedDec28,
      lastUpdated: publishedDec28,
      cardImage: "/blog-images/do-esa-letters-expire/man-writing-in-notebook-with-white-dog.webp",
      ogImageAlt: "Man writing in a notebook at a desk with a small white dog on his lap",
      ...heroes,
      questionCallout: {
        question: "Can I renew my ESA letter without another evaluation?",
        answer: "It depends on your circumstances. A licensed professional must determine whether updated documentation is appropriate based on your current needs.",
      },
      introParagraphs: [
        "ESA letters do not have a fixed expiration date under federal law, but landlords may ask for updated documentation. Can you use the same letter when moving to a new home? Or do you need an [updated ESA letter](/esa-letter-renewal/)?",
        "These questions often come up when people renew a lease or move to a new home. Sometimes, landlords can also ask for updated documentation. Knowing when ESA letters expire can help you avoid confusion, stress, and delays. It also helps you understand when you may need a new evaluation, which can help you be proactive in pursuing and obtaining it.",
        "Federal housing law does not set an expiration date. However, some situations may call for a new evaluation.",
      ],
      introImage: {
        src: "/blog-images/do-esa-letters-expire/man-writing-in-notebook-with-white-dog.webp",
        alt: "Man writing in a notebook at a desk with a small white dog on his lap",
        width: 1280,
        height: 720,
        fullWidth: true,
      },
      tocItems: [
        {
          id: "do-esa-letters-expire-for-housing",
          label: "Do ESA Letters Expire for Housing?",
        },
        {
          id: "what-are-the-esa-letter-renewal-rules",
          label: "What Are the ESA Letter Renewal Rules?",
        },
        {
          id: "how-to-renew-your-esa-letter",
          label: "How to Renew Your ESA Letter",
        },
        {
          id: "what-is-the-cost-of-an-esa-letter-renewal",
          label: "What Is the Cost of an ESA Letter Renewal?",
        },
        {
          id: "key-takeaways",
          label: "Key Takeaways",
        },
        {
          id: "faqs",
          label: "Frequently Asked Questions",
        },
      ],
      sections: [
        {
          id: "do-esa-letters-expire-for-housing",
          title: "Do ESA Letters Expire for Housing?",
          paragraphs: [
            "No. ESA letters are not automatically considered expired after a particular date. There are no provisions under the [Fair Housing Act (FHA)](https://www.justice.gov/crt/us-department-housing-and-urban-development) that demand annual or periodic renewal of ESA letters within a certain number of months.",
            "Your ESA letter may still support your housing request if you continue to need your animal’s support. However, your needs may change over time. You may start different treatments or notice changes in your daily symptoms. In such cases, a new evaluation can help review your current needs for an ESA. Your ESA may also change, which would require a new evaluation as well.",
            "Some landlords may ask for recent ESA documents if your letter is multiple years old. But they cannot require a blanket yearly renewal in every ESA case. They may ask for proof if your disability related need for an ESA is not clear. They generally cannot ask for your full medical records, diagnosis details, or treatment history. They may only ask for reliable information that supports the disability-related need, all of which is usually presented in an ESA letter.",
          ],
        },
        {
          id: "what-are-the-esa-letter-renewal-rules",
          title: "What Are the ESA Letter Renewal Rules?",
          paragraphs: [
            "There is no fixed federal timeline for ESA letter expiration and renewal. Some states add requirements for how providers issue letters, and your situation can also matter. You may also need updated documents if your disability or daily life circumstances change.",
            "Here are four key points to understand:",
          ],
          subsections: [
            {
              title: "There Is No Annual Renewal Requirement",
              paragraphs: [
                "The FHA does not require ESA letters to be renewed every 12 months. Yearly renewal is not a universal federal requirement.",
              ],
            },
            {
              title: "Your Disability-Related Needs Matter",
              paragraphs: [
                "If you still need your animal’s emotional support, your letter may remain useful. Improved symptoms do not automatically end eligibility, but a licensed professional decides whether you still have a disability-related need. Remember, your ESA should be a component of your treatment plan and thus should hopefully bring some relief and support.",
              ],
            },
            {
              title: "State Laws May Have Additional Requirements",
              paragraphs: [
                "Several states, like California, Arkansas, Iowa, Louisiana, and Montana, have specific requirements for professionals providing ESA documentation. These may affect how an updated evaluation or letter is obtained. Check your state’s current laws for guidance.",
              ],
            },
            {
              title: "Housing Providers Must Follow Fair Housing Requirements",
              paragraphs: [
                "Landlords may ask for supporting documentation when the disability or the need for the animal is not obvious. They may not demand a fixed renewal schedule, diagnoses, or medical records.",
              ],
            },
          ],
        },
        {
          id: "how-to-renew-your-esa-letter",
          title: "How to Renew Your ESA Letter",
          paragraphs: [
            "If your landlord asks for updated documentation or a renewed ESA letter, you should think about booking a new ESA evaluation.",
            "If you want to know how to renew an ESA letter, then you will need to do the following things:",
          ],
          subsections: [
            {
              title: "Step 1: Look at Your Current Letter",
              paragraphs: [
                "Find out when it was issued, who issued your letter, and what information was included. Check if the professional’s license details and contacts are correct. You may reach out to that provider to ask if they are licensed in your new state of residence.",
              ],
            },
            {
              title: "Step 2: Find Your State Requirements",
              paragraphs: [
                "Check your state laws before booking an appointment with a new ESA evaluator. Some states require you to have a professional relationship with the therapist for at least 30 days before getting an ESA letter. In some cases, you may be able to begin the professional relationship before moving, if your new evaluator is licensed in your prior state of residence.",
              ],
            },
            {
              title: "Step 3: Schedule an Appointment with a Licensed Professional",
              paragraphs: [
                "Contact a licensed therapist in your new state. The therapist will ask about your current disability symptoms, daily functioning, and support needs. They will also discuss how your animal helps you manage daily life and assess your ability to sustainably care for the animal.",
              ],
            },
            {
              title: "Step 4: Talk About Your Current Situation",
              paragraphs: [
                "Inform the professional about any changes in your symptoms, medication, housing, and other personal details. It is important that the professional makes their own independent evaluation of your situation, even if you have been granted an ESA letter in the past.",
              ],
            },
            {
              title: "Step 5: Get Updated Documentation, if Needed",
              paragraphs: [
                "If the professional thinks that you would benefit from an ESA, they will give you an updated ESA letter. If they do not, the professional will explain the reason behind their decision.",
              ],
            },
          ],
          afterSubsectionsParagraphs: [
            "**Note:** You can view an [ESA letter sample](/blog/esa-guide/esa-letter-sample/) to know what your new documentation will look like. It is important to remember that your old letter does not guarantee a new one. Every evaluation should be based on your current disability symptoms and level of functioning.",
          ],
          bannerImage: {
            src: "/blog-images/do-esa-letters-expire/woman-on-laptop-petting-small-dog.webp",
            alt: "Woman using a laptop on a bed while petting a small brown and white dog",
            width: 1280,
            height: 720,
            fullWidth: true,
          },
          bannerPosition: "bottom",
        },
        {
          id: "what-is-the-cost-of-an-esa-letter-renewal",
          title: "What Is the Cost of an ESA Letter Renewal?",
          paragraphs: [
            "The ESA letter renewal cost varies by provider. It also depends on the type of evaluation you need. Some providers charge for a new evaluation. Others have separate fees for follow-up visits or updated letters, particularly if they have evaluated you in the past.",
            "Before choosing an ESA assessment service, consider the following:",
          ],
          listItems: [
            "Whether the price includes an assessment with a licensed professional.",
            "Whether the professional is actively licensed in your state.",
            "Whether additional evaluation fees may apply.",
            "Whether the service explains its refund policy effectively.",
            "Whether the documentation is based on an actual clinical assessment and uniquely tailored to you, your life, and your animal.",
          ],
          afterListParagraphs: [
            "Be cautious of websites that promise guaranteed approval, instant letters, or documentation without an evaluation. A legitimate ESA letter must reflect a professional’s independent assessment, including details specific to you, and not simply require you to fulfill a payment requirement. Note that no letter can guarantee that a landlord will approve your ESA accommodation request.",
          ],
        },
        {
          id: "key-takeaways",
          title: "Key Takeaways",
          paragraphs: [
            "ESA letters do not have a universal expiration date under the Fair Housing Act. There is no federal requirement to renew them every year. However, an updated evaluation may be useful when your circumstances change, including when your existing documentation no longer reflects your needs or when additional reliable information is reasonably requested.",
            "If you are unsure whether your current letter is still appropriate, review your documentation and speak with a licensed mental health professional for guidance. The goal is to ensure that your ESA documentation accurately reflects your current disability-related needs.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do ESA letters expire after one year?",
          a: "No. The Fair Housing Act does not establish a one-year expiration date for ESA letters. Whether updated documentation is needed depends on the individual’s circumstances and applicable housing requirements.",
        },
        {
          q: "Can I use an old ESA letter for a new apartment?",
          a: "Possibly. An older letter may support a request, but a new housing provider can ask for reliable, current documentation, so check that it still reflects your needs.",
        },
        {
          q: "Do I need to renew my ESA letter if my symptoms improve?",
          a: "Not necessarily. Improved symptoms do not automatically end your eligibility. What matters is whether you continue to have a disability-related need for an ESA. A licensed professional can help assess and provide guidance for your circumstances.",
        },
        {
          q: "Can my landlord require an annual ESA letter renewal?",
          a: "There is no general FHA requirement for annual ESA letter renewal. A landlord cannot impose a blanket yearly renewal rule as a substitute for considering individual accommodation requests under applicable fair housing laws.",
        },
        {
          q: "Can I renew my ESA letter online?",
          a: "Often, yes, where your state allows it. Some states require an existing relationship with the provider first. The professional must assess your daily functioning and disability symptoms before deciding whether updated ESA documentation is appropriate.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "Find answers about ESA letter expiration, renewal, validity, and when updated documentation may be needed.",
      faqSectionId: "faqs",
      bottomCta,
    },
    {
      id: "esa-for-ocd",
      slug: "esa-for-ocd",
      disclaimer: conditionDisclaimer("An OCD", "OCD", "their OCD"),
      categorySlug: "qualifying-conditions",
      url: "/blog/qualifying-conditions/esa-for-ocd/",
      canonicalUrl: "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/",
      schema: esaForOcdSchema,
      title: "ESA for OCD: Can an Emotional Support Animal Help?",
      cardTitle: "ESA for OCD: Can an Emotional Support Animal Help?",
      metaTitle: "ESA for OCD: Can an Emotional Support Animal Help? - My ESA Therapist",
      metaDescription: "Can an ESA help with OCD? See what an emotional support animal can and can't do, how eligibility works, and why it doesn't replace ERP or medication.",
      ogTitle: "Can an ESA Help With OCD? What to Know",
      ogDescription: "An ESA may offer comfort and routine for people with OCD, but it doesn't replace therapy or medication. See how eligibility works.",
      shortDescription: "An emotional support animal (ESA) may offer companionship and emotional comfort to people living with OCD. However, an ESA does not treat OCD or replace proven treatments such as ERP therapy or medication. A licensed mental health professional must evaluate the individual's disability-related needs to determine ESA eligibility.",
      keyHighlights: [
        "Some people with OCD report that an ESA provides comfort and companionship, though research on ESAs for OCD is limited.",
        "An ESA is not a treatment for the condition and should not be the only component of an OCD treatment plan.",
        "Having OCD or other mental health conditions alone does not guarantee eligibility.",
        "There is no official ESA registry, and instant-approval letter sites are not legitimate.",
        "There is no single best ESA for OCD.",
      ],
      category: "Qualifying Conditions",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec28 },
      publishDate: publishedDec28,
      lastUpdated: publishedDec28,
      cardImage: "/blog-images/esa-for-ocd/woman-petting-brown-dog-in-living-room.webp",
      ogImageAlt: "Woman on a sofa holding the face of a brown dog in a bright living room",
      ...heroes,
      questionCallout: {
        question: "Can children with OCD have an emotional support animal?",
        answer: "Yes. Children may have an ESA if an appropriate licensed professional determines that the animal meets their disability-related needs.",
      },
      introParagraphs: [
        "For individuals living with obsessive-compulsive disorder (OCD), everyday life can feel challenging. Doing a simple activity could involve repeated checking behaviors, combating unwanted intrusive thoughts, or following rigid routines that are difficult to interrupt. These experiences can take an emotional toll, making comfort and reliable support important.",
        "For some people, the bond they share with an animal can become a meaningful part of everyday life and mental health management. An ESA dog for OCD may offer companionship during difficult moments without the fear of being judged for your behavior. But can you get an ESA for OCD, and what kind of support can an animal realistically provide?",
        "Understanding how an ESA may fit into an individual’s OCD mental health care can help determine whether this support is appropriate.",
      ],
      introImage: {
        src: "/blog-images/esa-for-ocd/woman-petting-brown-dog-in-living-room.webp",
        alt: "Woman on a sofa holding the face of a brown dog in a bright living room",
        width: 1280,
        height: 720,
        fullWidth: true,
      },
      tocItems: [
        {
          id: "what-is-ocd-what-is-its-impact-on-daily-life",
          label: "What Is OCD & What Is Its Impact on Daily Life?",
        },
        {
          id: "does-an-esa-help-with-ocd",
          label: "Does an ESA Help with OCD?",
        },
        {
          id: "how-to-get-an-esa-letter-for-ocd",
          label: "How to Get an ESA Letter for OCD?",
        },
        {
          id: "key-takeaways",
          label: "Key Takeaways",
        },
        {
          id: "faqs",
          label: "Frequently Asked Questions",
        },
      ],
      sections: [
        {
          id: "what-is-ocd-what-is-its-impact-on-daily-life",
          title: "What Is OCD & What Is Its Impact on Daily Life?",
          paragraphs: [
            "Obsessive-compulsive disorder is a mental health problem marked by repetitive and involuntary thoughts and compulsions. Obsessions are recurrent and unwanted thoughts, whereas compulsions are behaviors done in reaction to obsessions. The compulsions are typically done in an effort to try to regulate the anxiety caused by the obsessive thoughts.",
            "The symptoms of OCD can vary drastically and depend on the unique situation of the patient. Most common symptoms include:",
          ],
          listItems: [
            "**Contamination Concerns:** Consistent fear about dirt, germs, and sickness, which often results in repetitive cleaning and handwashing behaviors.",
            "**Checking Behaviors:** Consistently checking locks, electrical appliances, windows, or other things due to fear that something terrible will happen if you don’t.",
            "**Intrusive Thoughts:** Unwanted thoughts causing distress even though an individual does not agree with them. These thoughts may include vivid and upsetting imagery of harming themself or others.",
            "**Symmetry of Ordering:** A powerful desire to put objects in a specific order or finish tasks in a certain way, with severe discomfort if not done “right.”",
            "**Mental Rituals:** Repetitively saying some words, counting, or silently doing rituals to deal with anxiety.",
            "**Religious Preoccupation:** Persistent fear of being evil, unsaved, going to hell, or even being superstitious to the point of impacting daily life activities.",
          ],
          afterListParagraphs: [
            "OCD can impact many areas of an individual’s life. In many cases, people may repeat the same rigid behaviors for a long time, which can impact their ability to do work or study properly. Moreover, some people may try to avoid certain places and situations due to their triggering intrusive thoughts or heightened anxiety. In such cases, an [emotional support animal for anxiety](/blog/qualifying-conditions/esa-for-anxiety/) and OCD can offer comfort and companionship, helping individuals cope with some of these symptoms.",
            "As it is [reported by the NIMH](https://www.nimh.nih.gov/health/topics/obsessive-compulsive-disorder-ocd), OCD symptoms lead to distress and difficulties in daily activities. Treatment options may be psychotherapy, medicine, or both of them, which is generally considered the most effective form of mental health support.",
          ],
        },
        {
          id: "does-an-esa-help-with-ocd",
          title: "Does an ESA Help with OCD?",
          paragraphs: [
            "Some people with OCD report that an ESA provides comfort and companionship, though research on ESAs for OCD is limited. An ESA is not a treatment for the condition and should not be the only component of an OCD treatment plan. Everyone has unique experiences and reactions to any given situation. The role of an ESA in cases of OCD is to comfort and support the sufferer, rather than treat the condition.",
            "Here are several ESA benefits for OCD:",
          ],
          subsections: [
            {
              title: "Companionship at Times of Distress",
              paragraphs: [
                "Some people with OCD may experience episodes of isolation and being overwhelmed by their intrusive thoughts or compulsive behavior. The presence of an animal who is ready to stick by your side during tough times can be comforting in such situations, providing non-judgmental companionship even when struggling.",
              ],
            },
            {
              title: "Creating Emotional Connection",
              paragraphs: [
                "Interactions with an animal that one takes care of can serve as an additional way of forming an emotional bond. This can have a positive impact when it seems difficult to connect with other people and help interrupt persistent OCD compulsions.",
              ],
            },
            {
              title: "Establishing a Routine",
              paragraphs: [
                "Taking care of a pet can add a set of daily activities and routines to an otherwise unpredictable schedule. Such activities as feeding or grooming the animal can become a way to create a routine.",
              ],
            },
          ],
          afterSubsectionsParagraphs: [
            "**Note:** It is important to remember that an ESA is not a replacement for OCD treatment. ERP and exposure therapies are gold-standard therapy options. Medications can be prescribed by a physician, with SSRIs being the gold standard. An ESA is not a service animal under the ADA. An ESA letter may support a housing request under the Fair Housing Act. Airlines are no longer required to treat ESAs as service animals. Finally, landlords may still deny ESA accommodation requests in limited cases and situations.",
          ],
          bannerImage: {
            src: "/blog-images/esa-for-ocd/woman-stroking-tabby-cat-by-window.webp",
            alt: "Woman stroking a tabby cat beside a sunlit window",
            width: 1280,
            height: 720,
            fullWidth: true,
          },
          bannerPosition: "bottom",
        },
        {
          id: "how-to-get-an-esa-letter-for-ocd",
          title: "How to Get an ESA Letter for OCD?",
          paragraphs: [
            "A person with OCD may qualify for an ESA if a [licensed mental health professional (LMHP)](/blog/esa-guide/who-can-write-an-esa-letter/) determines their eligibility. Here are the usual steps to get an ESA letter for OCD:",
          ],
          subsections: [
            {
              title: "Learn About the Mental Health Requirements",
              paragraphs: [
                "Think about how OCD influences your daily routine activities, emotional state, and your ability to perform certain tasks. Consider if the presence of animal companionship can be useful for the challenges you face. This may include emotional support as well as structure and routine.",
              ],
            },
            {
              title: "Schedule an Appointment with an LMHP",
              paragraphs: [
                "An ESA evaluation includes a discussion of your mental health needs with a healthcare professional who is licensed in your state of residence. You may be asked to share your symptoms, experience, history of treatment, and your OCD situation.",
              ],
            },
            {
              title: "Explain How an ESA May Help You Cope with the Condition",
              paragraphs: [
                "During the assessment, explain why you think the presence of an ESA is beneficial for you. It may relate to your thoughts, feelings, or any other reason that is connected to the comfort you feel with animals as you navigate life with a disability.",
              ],
            },
            {
              title: "Clinical Decision",
              paragraphs: [
                "After collecting all necessary information in an ESA assessment, the LMHP will make an independent decision regarding your eligibility for an ESA. If the LMHP determines an ESA is appropriate, they may provide a letter supporting this accommodation request. A letter does not guarantee a landlord will approve a request, however.",
              ],
            },
          ],
          afterSubsectionsParagraphs: [
            "**Note:** The decision about the eligibility of an animal to be an ESA depends on your situation. Having OCD or [other mental health conditions](/blog/qualifying-conditions/conditions-that-may-qualify-for-an-esa/) alone does not guarantee eligibility. An ESA letter should be issued by an LMHP licensed in your state. There is no official ESA registry, and instant-approval letter sites are not legitimate. Purchasing certificates, vests, or other physical materials does not grant an animal ESA status or legal protections for accommodations.",
          ],
        },
        {
          id: "key-takeaways",
          title: "Key Takeaways",
          paragraphs: [
            "OCD can cause disturbing thoughts and compulsions, which make it difficult to engage in daily tasks. In some cases, an ESA can serve as a companion and a source of emotional support while living with OCD.",
            "Nevertheless, the ESA will not be able to help you overcome OCD or replace proven treatment methods, such as ERP therapy or SSRI medication. Moreover, the decision about an ESA should be based on one’s life situation and a recommendation by an LMHP. Always see a licensed provider for OCD treatment, and if you or someone you know is in a mental health crisis, call or text 988 in the US.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does OCD medication or therapy affect ESA eligibility?",
          a: "No. Taking medication or attending therapy does not automatically affect ESA eligibility. A licensed mental health professional assesses your symptoms and disability-related need to determine whether you are eligible for an ESA or not. They may ask questions about prior and current treatment as they conceptualize your case.",
        },
        {
          q: "Can you get an ESA for OCD without a diagnosis?",
          a: "No. You need a disability-related need for the animal, which an LMHP assesses. A diagnosis alone does not establish eligibility; a diagnosis is just one required component to be granted an ESA.",
        },
        {
          q: "What questions are asked in an ESA assessment for OCD?",
          a: "A mental health professional may ask about your OCD symptoms, including exploring your intrusive thoughts, identifying your compulsive behaviors, difficulties and daily challenges, current and prior treatment, and how an animal may support your emotional well-being.",
        },
        {
          q: "Which is the best ESA for someone with OCD?",
          a: "There is no single best ESA for OCD. The right animal depends on the person, including your emotional needs, daily lifestyle, preferences, and the type of animal companionship that provides you comfort and support.",
        },
        {
          q: "What if you misrepresent an ESA for OCD?",
          a: "Misrepresenting a disability or an ESA need to obtain housing accommodations may result in legal consequences under applicable state laws. Penalties vary by state and may include fines or legal actions.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "Get quick answers to all your queries about an ESA for OCD, how you can get one, and what the process looks like.",
      faqSectionId: "faqs",
      bottomCta,
    },
  ];
}
