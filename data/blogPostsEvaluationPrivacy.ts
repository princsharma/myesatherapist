import type { BlogArticle } from "./blogsData";
import { esaEvaluationQuestionsSchema } from "./schemas/esaEvaluationQuestionsSchema";
import { isEsaEvaluationPrivateSchema } from "./schemas/isEsaEvaluationPrivateSchema";

type Shared = {
  allyson: BlogArticle["author"];
  maxPhillips: Omit<BlogArticle["reviewedBy"], "date">;
  heroes: Pick<BlogArticle, "heroImageMobile" | "heroImageTablet" | "heroImageDesktop">;
  bottomCta: NonNullable<BlogArticle["bottomCta"]>;
  publishedDec18: string;
};

export function evaluationPrivacyPosts({
  allyson,
  maxPhillips,
  heroes,
  bottomCta,
  publishedDec18,
}: Shared): BlogArticle[] {
  return [
    {
      id: "is-esa-evaluation-private",
      slug: "is-esa-evaluation-private",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/is-esa-evaluation-private/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/",
      schema: isEsaEvaluationPrivateSchema,
      title: "Is My ESA Evaluation Private? HIPAA and What Landlords See",
      cardTitle: "Is My ESA Evaluation Private? HIPAA and What Landlords See",
      metaTitle: "Is Your ESA Evaluation Private? What HIPAA Protects - My ESA Therapist",
      metaDescription:
        "Worried about privacy in an ESA evaluation? Learn how HIPAA applies, what you can share with a landlord, and what to ask your provider.",
      ogTitle: "Is Your ESA Evaluation Private? What HIPAA Protects",
      ogDescription:
        "Landlords can ask for an ESA letter, not your medical records. See how HIPAA applies and where confidentiality has limits.",
      shortDescription:
        "An ESA evaluation is generally confidential, and your personal health information is protected under HIPAA when your provider is covered by the law. Landlords can request an ESA letter to verify your accommodation needs, but they generally cannot access your private medical records or diagnosis.",
      keyHighlights: [
        "A landlord cannot require you to sign a HIPAA release to access your private medical records or evaluation details.",
        "HIPAA applies only if your provider is a covered entity, such as a healthcare provider that bills electronically for health services.",
        "Landlords do not have legal rights to your diagnoses, treatment plans, progress notes, or other specific treatment details.",
        "A HIPAA-covered provider generally needs your written permission to share your health information with a landlord. Some legal exceptions may apply.",
        "Share only the letter itself, not clinical notes, treatment plans, or invoices.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec18 },
      publishDate: publishedDec18,
      lastUpdated: publishedDec18,
      cardImage: "/blog-images/is-esa-evaluation-private/reviewing-a-private-esa-letter.webp",
      ogImageAlt: "Woman at a kitchen table reading a plain envelope while a cat sleeps on a nearby chair",
      ...heroes,
      questionCallout: {
        question: "Can a landlord ask me to sign a HIPAA release for my ESA letter?",
        answer:
          "Generally, no. A landlord cannot require you to sign a HIPAA release to access your private medical records or evaluation details. You can provide your ESA letter as supporting documentation without giving them access to your complete health history.",
      },
      introParagraphs: [
        "There is a long history illustrating how animals help people deal with stress and emotional disturbances. The [American Psychiatric Association (APA) survey](https://www.psychiatry.org/news-room/news-releases/pets-offer-mental-health-support-to-their-owners/) found that 18% of pet owners reported that one or more than one of their pets was an emotional support animal (ESA) in 2024. The survey also found that 88% of owners reported a positive impact of their pets on their mental health.",
        "To be recognized as an ESA for housing purposes, a pet owner will need proper documentation, such as an ESA letter. This is where ESA letter privacy matters. A landlord may ask for reliable documentation from a licensed health care or mental health professional who knows your disability and living situation.",
        "But is everything you discuss with an LMHP kept private? What happens to the details you share during an ESA evaluation? Understanding HIPAA, the limits of confidentiality, privacy rules, and fair housing laws can help you know what information stays private and what may be shared with other parties.",
      ],
      introImage: {
        src: "/blog-images/is-esa-evaluation-private/reviewing-a-private-esa-letter.webp",
        alt: "Woman at a kitchen table reading a plain envelope while a cat sleeps on a nearby chair",
        width: 1280,
        height: 720,
        fullWidth: true,
      },
      tocItems: [
        { id: "whatishipaa", label: "What Is HIPAA?" },
        { id: "esaletterprivacy", label: "ESA Letter Privacy: Does HIPAA Apply to ESA Letters?" },
        { id: "confidential", label: "Is My ESA Evaluation Confidential?" },
        { id: "limitsofconfidentiality", label: "What Does the ‘Limits of Confidentiality’ Mean?" },
        { id: "landlordask", label: "What Can a Landlord Ask for an ESA Evaluation?" },
        { id: "landlordcontact", label: "Can a Landlord Contact My ESA Therapist?" },
        { id: "beforesharing", label: "What Should I Know Before Sharing My ESA Letter?" },
        { id: "faqs", label: "Frequently Asked Questions" },
      ],
      sections: [
        {
          id: "whatishipaa",
          title: "What Is HIPAA?",
          paragraphs: [
            "The [Health Insurance Portability and Accountability Act (HIPAA)](https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html) became a law in 1996. It protects the privacy and security of people’s health information. It tells healthcare providers and health plans how to handle private health information, also called Protected Health Information (PHI). PHI includes medical records, diagnoses, treatment details, and personal information linked to a person’s health.",
            "[HIPAA compliance](/hipaa-compliance/) also gives people the right to see their health records and ask for corrections if needed. Depending on the state, healthcare agencies must maintain patient records for a certain number of years after treatment is completed. These lengths of time can be even longer if the healthcare was accessed while a minor.",
          ],
        },
        {
          id: "esaletterprivacy",
          title: "ESA Letter Privacy: Does HIPAA Apply to ESA Letters?",
          paragraphs: [
            "HIPAA applies only if your provider is a covered entity, such as a healthcare provider that bills electronically for health services. Ask your provider whether they are covered under HIPAA. The details you share in an ESA evaluation are personal and sensitive. If your provider is covered by HIPAA, that law protects your health information, meaning your provider cannot share it unless covered by applicable laws. A HIPAA provider will usually need your written permission before sharing any specific details with a landlord. The law allows a few exceptions.",
            "A landlord may ask for an ESA letter or other documents to review a housing request. However, this does not give landlords access to your full medical records or private evaluation discussions. Landlords do not have legal rights to your diagnoses, treatment plans, progress notes, or other specific treatment details.",
          ],
        },
        {
          id: "confidential",
          title: "Is My ESA Evaluation Confidential?",
          paragraphs: [
            "Many people ask: “Is an ESA letter confidential?” It depends on your provider. Ask whether they are a HIPAA-covered provider and read their privacy notice, which should need your signature. During the evaluation, you may discuss your mental health and personal disability needs. Your provider usually cannot share these details with your landlord without your written permission.",
            "HIPAA and ESA letters work together. HIPAA helps protect a person’s private health information during an ESA evaluation. You can still share your ESA letter when asking for housing accommodation. Oftentimes, the licensed professional writing your ESA letter will give you a copy of your letter, putting you in charge of who receives it.",
            "**Note:** HIPAA protects health information held by covered providers and their business associates. However, not every ESA provider or evaluation is covered by HIPAA. The law may also allow or require sharing certain information.",
          ],
        },
        {
          id: "limitsofconfidentiality",
          title: "What Does the ‘Limits of Confidentiality’ Mean?",
          paragraphs: [
            "Typically, any information you share with a HIPAA-compliant healthcare provider as part of patient evaluation or treatment will be protected health information (PHI). This means that the provider cannot share this information with any other parties without your express permission. However, there are a handful of exceptions. The following situations are examples of the limits of confidentiality, meaning that they are situations in which other laws outside of HIPAA may require the healthcare provider to ‘break’ your confidentiality by informing other parties of your healthcare information.",
          ],
          listItems: [
            "1. **If You Are A Threat To Yourself:** If your ESA evaluator is concerned that you are an imminent threat to yourself, such as thinking about suicide, they may be legally required to inform someone such as your emergency contact, doctor, therapist, a social worker, or local police department.",
            "2. **If You Are A Threat To Other People:** If your evaluator is concerned that you are planning to cause harm to others, such as thinking about homicide, they may be legally required to inform someone such as law enforcement.",
            "3. **If You Are The Victim Of Child Abuse, Elder Abuse, Or Developmental Disability Abuse:** If you are in one of these protected classes and are experiencing abuse or neglect, your evaluator may be required to inform someone such as local social services.",
            "4. **If You Are The Perpetrator Of Child Abuse, Elder Abuse, Or Developmental Disability Abuse:** If you disclose harming or neglecting someone who belongs to one of these protected classes, your healthcare professional may be required to inform someone such as law enforcement and social services.",
          ],
          afterListParagraphs: [
            "Situations like these warrant a ‘mandated report’ to the appropriate authorities, as there is a legal obligation for healthcare providers to strive to keep everyone safe. Typically, these situations are life-and-death, involving imminent harm to a human being. Healthcare or childcare providers who are covered by mandated reporting laws are often referred to as ‘mandated reporters.’",
            "In some states, certain situations, such as domestic violence, may warrant a mandated report. If you have concerns about mandated reporting, talk with your healthcare professional at the start of your assessment, asking how they are legally required to handle the situation you are concerned about.",
          ],
        },
        {
          id: "landlordask",
          title: "What Can a Landlord Ask for an ESA Evaluation?",
          paragraphs: [
            "A landlord may ask for reliable proof of the need for an ESA if that need is not obvious. An [ESA letter from a licensed therapist](/) can support the request.",
            "However, landlords cannot demand your full medical records, diagnosis, treatment plan, progress notes, or health history. They may request information about your disability-related needs for an ESA. This does not give them access to your private medical records.",
            "You may wonder, ‘Can a landlord see my medical records for an ESA?’ or ‘Can landlords ask about my ESA diagnosis?’ The answer is generally no. A landlord can ask for relevant details, such as confirmation that you have an eligible disability and that the ESA helps manage that disability. But they cannot demand private medical information just to verify an ESA request.",
            "**Important:** Under the Fair Housing Act, an animal that provides disability-related support can qualify as an assistance animal. Eligibility depends on having a disability and a disability-related need for the animal; a letter is only supporting documentation. Under FHA guidance, housing providers generally may not charge pet fees or deposits for assistance animals, as they are not considered pets; however, tenants can be charged for damage the animal causes. Tenants may still be responsible for any damage to the property.",
          ],
        },
        {
          id: "landlordcontact",
          title: "Can a Landlord Contact My ESA Therapist?",
          paragraphs: [
            "A landlord may ask to verify the ESA letter with the provider. The provider can usually confirm only what you have authorized and cannot share your diagnosis or records without your written permission. For instance, if the letter was issued online, the landlord can ask for the details of the provider who issued your [online emotional support animal letter](/esa-letter-online/). Generally, there is much less legal weight to letters issued by sites selling instant certifications without a clinical assessment. Your ESA letter should have information specific to you and your animal. The provider issuing the letter should be licensed in the state where you live.",
            "The landlord cannot demand your personal medical history or diagnosis records. This helps protect your privacy even when sharing an ESA letter. If HIPAA applies to your ESA evaluator, the provider generally needs your permission before sharing your health information. Unless a legal exception allows it, such as with the limits of confidentiality outlined above, medical records cannot be disclosed.",
          ],
          bannerImage: {
            src: "/blog-images/is-esa-evaluation-private/sharing-only-the-esa-letter.webp",
            alt: "Tenant handing a plain envelope to a landlord while a dog sits beside him",
            width: 1280,
            height: 720,
            fullWidth: true,
          },
          bannerPosition: "bottom",
        },
        {
          id: "beforesharing",
          title: "What Should I Know Before Sharing My ESA Letter?",
          paragraphs: [
            "Before sending your ESA letter to your housing provider, check that it has the details needed for your housing request. Share only the letter itself, not clinical notes, treatment plans, or invoices. Use an encrypted email or portal, and keep a copy of what you sent to the landlord.",
            "An ESA letter may support your accommodation request if it comes from a licensed professional who has assessed your disability needs. It does not guarantee approval for the accommodation. The landlord will review your request under the federal and state fair housing laws.",
            "Disclaimer: This content is for informational purposes only and is not legal or medical advice. HIPAA protections may vary. Consult a legal advisor or LMHP for guidance on your situation.",
          ],
        },
      ],
      faqs: [
        {
          q: "Are my answers during ESA evaluation recorded?",
          a: "This depends on your ESA evaluation provider. They may keep written notes or electronic records, but you can ask if audio or video sessions are recorded. You may have to sign a consent form for any recording, including AI notetakers.",
        },
        {
          q: "Who can access my ESA evaluation?",
          a: "Usually, only authorized healthcare professionals or staff involved in your care or records can access this information. Other disclosures may require your permission or must fall under a legal limit of confidentiality.",
        },
        {
          q: "Can my ESA evaluation answers be shared with the landlord without my consent?",
          a: "A HIPAA-covered provider generally needs your written permission to share your health information with a landlord. Some legal exceptions may apply. A landlord’s request for an ESA letter does not automatically provide access to your evaluation answers.",
        },
        {
          q: "Can I withdraw my consent to share my information after the ESA evaluation is completed?",
          a: "Yes. You can usually withdraw your HIPAA authorization in writing. However, withdrawing consent does not undo disclosures already made with your permission. Typically, written consents to disclose healthcare information expire within one year of signing, unless otherwise specified.",
        },
        {
          q: "Can my ESA evaluation provider use my information for marketing purposes?",
          a: "A HIPAA-covered provider generally needs your written permission to use or share your health information for marketing purposes. Check the provider’s privacy policy for details.",
        },
        {
          q: "Does deleting my online ESA account delete my evaluation records?",
          a: "Usually not. State laws set minimum periods for maintaining medical records, so deleting an account will not erase your evaluation records.",
        },
        {
          q: "Does my ESA evaluation privacy change if I move to another state?",
          a: "Moving to another state does not make your ESA evaluation records public automatically. However, state privacy laws and record-keeping rules may affect how your provider handles these records moving forward.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionId: "faqs",
      bottomCta,
    },
    {
      id: "esa-evaluation-questions",
      slug: "esa-evaluation-questions",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/esa-evaluation-questions/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/",
      schema: esaEvaluationQuestionsSchema,
      title: "What to Expect in an ESA Evaluation: Questions Clinicians Ask",
      cardTitle: "What to Expect in an ESA Evaluation: Questions Clinicians Ask",
      metaTitle: "ESA Evaluation Questions: What Clinicians May Ask You | My ESA Therapist",
      metaDescription:
        "Nervous about your ESA evaluation? Learn what clinicians may ask, how long it takes, and how to prepare for an online appointment.",
      ogTitle: "What Questions Are Asked in an ESA Evaluation?",
      ogDescription:
        "See what clinicians may ask about your mental health, daily life, and animal, and what to expect from a telehealth ESA appointment.",
      shortDescription:
        "An ESA evaluation involves discussing your mental health, daily challenges, and the emotional support you receive from your animal. A licensed mental health professional may ask about your symptoms, treatment history, daily struggles, and how your pet helps you manage them to determine whether an ESA is appropriate for your needs.",
      keyHighlights: [
        "You do not need to bring your pet to an in-person evaluation or show them during an online ESA appointment.",
        "There is no particular set of questions that every clinician has to follow. The questions can vary depending on your experiences, symptoms, and personal circumstances.",
        "A standard evaluation may last anywhere from 30-90 minutes, depending on your disability and life circumstances.",
        "In certain states, like Iowa, Arkansas, California, Louisiana, and Montana, a 30-day established client-provider relationship is mandatory.",
        "You don’t have to use medical terms to describe what you feel. Just explain what you experience and how it impacts you; your letter writer will take care of the language within the letter itself.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec18 },
      publishDate: publishedDec18,
      lastUpdated: publishedDec18,
      cardImage: "/blog-images/esa-evaluation-questions/telehealth-esa-evaluation.webp",
      ogImageAlt: "Man on a sofa during a laptop consultation with a black dog resting nearby",
      ...heroes,
      questionCallout: {
        question: "Do you need to bring your pet to an ESA evaluation?",
        answer:
          "No. You do not need to bring your pet to an in-person evaluation or show them during an online ESA appointment. The clinician may ask about your animal and the emotional support it provides.",
      },
      introParagraphs: [
        "Imagine this. You are sitting in front of a mental health professional for your ESA evaluation. You know why you want an emotional support animal, but you are a little unsure about what to say or what the clinician might ask. You may also feel a little nervous about sharing personal mental health details.",
        "This is completely normal, especially if it is your first disability evaluation. The ESA evaluation questions help the clinician understand your mental health needs and daily disability struggles. The questions also help the letter writer learn how your pet supports you emotionally in your daily life. There are no perfect answers; what matters is being open and honest about your daily struggles and experiences.",
        "Knowing what to expect during an ESA assessment can help you feel more comfortable before it actually begins. Let's look at the questions clinicians may ask and how the evaluation process works.",
      ],
      introImage: {
        src: "/blog-images/esa-evaluation-questions/telehealth-esa-evaluation.webp",
        alt: "Man on a sofa during a laptop consultation with a black dog resting nearby",
        width: 1280,
        height: 720,
        fullWidth: true,
      },
      tocItems: [
        { id: "purpose", label: "What is the purpose of an ESA assessment?" },
        { id: "topquestions", label: "What Are the Top ESA Evaluation Questions Clinicians Could Ask?" },
        { id: "telehealth", label: "ESA Evaluation: What to Expect During a Telehealth Appointment" },
        { id: "conclusion", label: "In Conclusion" },
        { id: "faqs", label: "Frequently Asked Questions" },
      ],
      sections: [
        {
          id: "purpose",
          title: "What is the purpose of an ESA assessment?",
          paragraphs: [
            "An ESA evaluation is not simply a conversation about how much you love your pet; it is a professional assessment of your mental health and the possible benefits of having an emotional support animal. The clinician will try to determine if an ESA would be a helpful part of your disability treatment plan.",
            "The clinician wants to understand whether you have a mental or emotional health condition that affects an important area of your life. They also look at whether an animal’s presence could help manage the effects of that condition, such as symptoms and distress.",
            "During an in-person or [online ESA letter evaluation process](/esa-letter-online/), a licensed healthcare professional may discuss the following things:",
          ],
          listItems: [
            "Your current emotional and mental health, including previous diagnoses and treatment goals",
            "Symptoms you experience daily, including the level of intensity and what they get in the way of doing",
            "Challenges at home, at work, at school, or in public",
            "Your history of mental health care (if any), such as therapy or psychiatry",
            "The comfort and support you receive from your animal, as well as your ability to care for the animal",
            "How an ESA could help with your disability needs in daily life",
          ],
          afterListParagraphs: [
            "There is no particular set of questions that every clinician has to follow. The questions can vary depending on your experiences, symptoms, and personal circumstances. The questions may evolve depending on you and your specific situation.",
            "The purpose of the evaluation is to understand what you need, not to find a particular answer to a magic question. You should feel comfortable describing your situation in your own words.",
          ],
        },
        {
          id: "topquestions",
          title: "What Are the Top ESA Evaluation Questions Clinicians Could Ask?",
          paragraphs: [
            "Most ESA evaluation questions focus on your mental health and the relationship you have with your animal. Below are some examples of topics a clinician may explore during the evaluation. Remember that you may not be asked every question listed.",
          ],
          subsections: [
            {
              title: "Questions About Your Mental Health",
              paragraphs: [
                "The clinician could start by asking about your emotional well-being and any difficulties you have been experiencing.",
                "Some examples could include:",
              ],
              listItems: [
                "How have you been feeling lately?",
                "Have you experienced any difficulties with your mental health?",
                "Do you have a diagnosed mental health condition?",
                "How long have you been feeling this way?",
                "Have these experiences affected your routine?",
                "What parts of your mental health are difficult to manage?",
              ],
              afterListParagraphs: [
                "You don’t have to use medical terms to describe what you feel. Just explain what you experience and how it impacts you; your letter writer will take care of the language within the letter itself.",
              ],
            },
            {
              title: "Questions About Your Daily Life",
              paragraphs: [
                "Mental health challenges can impact different parts of everyday life. The clinician may ask how your symptoms influence your routine and your ability to do daily tasks.",
                "For example, they may ask:",
              ],
              listItems: [
                "Do you find it difficult to manage everyday responsibilities?",
                "Does your mental health impact your sleep?",
                "Do you struggle with social interactions?",
                "Do you sometimes find it difficult to leave home?",
                "Have your symptoms influenced your work or personal relationships?",
                "Have you missed work or school because of your mental health symptoms?",
                "What parts of your life would be improved by having an ESA?",
              ],
              afterListParagraphs: [
                "These questions help the professional understand how your condition impacts your daily functioning.",
              ],
            },
            {
              title: "Questions About Your Animal",
              paragraphs: [
                "The relationship with your animal is another important section of your evaluation. The clinician may want to understand how your pet provides emotional support.",
                "You may be asked the following questions:",
              ],
              listItems: [
                "Do you currently have an animal?",
                "How does your animal help when you feel nervous?",
                "Do you feel calmer when your animal is nearby?",
                "Has having your animal changed your daily routine?",
                "What emotional support do you get from your pet?",
                "Are you able to take care of your animal in the long term?",
                "Does the animal pose a threat to people, property, or other animals?",
              ],
              afterListParagraphs: [
                "There is no need to exaggerate your animal’s role. Just share what you feel and explain why their company matters to you.",
              ],
            },
            {
              title: "Questions About Your Mental Health History",
              paragraphs: [
                "The clinician may also ask about your past mental health care, if you have received any. These ESA interview questions could include:",
              ],
              listItems: [
                "Have you spoken to a therapist or counselor in the past?",
                "Did you receive any mental health treatment?",
                "Are you taking any medication for your symptoms?",
                "Have you tried any other ways to manage your emotions?",
                "Are you currently in individual therapy or group therapy?",
              ],
              afterListParagraphs: [
                "Previous treatment is not mandatory for everybody. The clinician will consider your current needs and circumstances during the assessment.",
              ],
            },
          ],
        },
        {
          id: "telehealth",
          title: "ESA Evaluation: What to Expect During a Telehealth Appointment",
          paragraphs: [
            "Many people complete their ESA evaluation through an online appointment. Telehealth can mean you don't have to travel to an in-person office. A licensed healthcare professional can assess your needs over a HIPAA-compliant audio or video call and decide whether an ESA letter is appropriate.",
            "The process is similar to an in-person consultation. You discuss your disability experiences, answer mental health-related questions, and allow the professional to understand your needs based on the responses you give. Here is what the appointment may involve:",
          ],
          subsections: [
            {
              title: "Before the Appointment",
              paragraphs: [
                "You may need to complete an intake form with basic personal and mental health details. The provider could also ask about your concerns before scheduling your consultation. There will also be paperwork that requires your signature, such as consents for treatment, private notices, billing agreements, etc. Some providers may require that this paperwork be complete prior to your evaluation date.",
              ],
            },
            {
              title: "During the Appointment",
              paragraphs: [
                "The clinician will assess your needs, symptoms, challenges, and relationship with your animal. Answer honestly and ask for any clarification if needed. A standard evaluation may last anywhere from 30-90 minutes, depending on your disability and life circumstances.",
              ],
            },
            {
              title: "After the Appointment",
              paragraphs: [
                "The clinician reviews your situation and decides whether an ESA is clinically appropriate. If the clinician determines that an ESA is clinically appropriate, they will explain the next steps and how the letter is issued to you. If not, they should explain their reasoning as to why you are not eligible for an ESA.",
              ],
            },
            {
              title: "",
              paragraphs: ["For a smooth online appointment:"],
              listItems: [
                "Choose a quiet, private place with a secure internet connection.",
                "Ensure you are located in your state of residence for the appointment.",
                "Check your internet connection prior to the appointment.",
                "Keep your device charged or connected to a charger.",
                "Have your mental health information ready.",
                "Have any insurance information ready, if applicable.",
                "Many healthcare providers will not conduct a telehealth evaluation if you are driving or in a moving vehicle.",
              ],
              afterListParagraphs: [
                "The [U.S. Department of Health and Human Services’](https://telehealth.hhs.gov/patients/what-should-i-know-before-my-telehealth-visit) telehealth guidance also recommends checking your device, preparing questions in advance, and selecting a suitable private location before a virtual appointment.",
              ],
            },
          ],
          bannerImage: {
            src: "/blog-images/esa-evaluation-questions/answering-evaluation-questions.webp",
            alt: "Woman at a desk during a video appointment with a white rabbit in a pet bed beside her",
            width: 1280,
            height: 720,
            fullWidth: true,
          },
          bannerPosition: "bottom",
        },
        {
          id: "conclusion",
          title: "In Conclusion",
          paragraphs: [
            "An [ESA letter supports a housing accommodation](/esa-letter-for-housing/) request under the Fair Housing Act. It does not give public-access rights like a service animal has under the ADA, and ESAs are no longer guaranteed free airline travel. The ESA letter-writing clinician may ask about your disability symptoms and daily experiences with mental illness. Past treatment (if any) and the comfort your animal gives you could also be discussed.",
            "The best way to approach the appointment is to be honest and open about your symptoms and your history. You do not need perfect answers or a script. Simply explain what you feel and experience daily. The professional will understand and guide the conversation.",
            "Being honest and taking the time to discuss your experiences can help the clinician decide whether an ESA could be right for you.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you require a mental health diagnosis for an ESA letter?",
          a: "A formal diagnosis may help the clinician to understand your condition, but having a diagnosis alone does not guarantee ESA eligibility. The professional must assess whether you have a qualifying disability and a disability-related need for an emotional support animal.",
        },
        {
          q: "How long does an ESA evaluation take?",
          a: "The duration can vary depending on your circumstances and the information required by the clinician. Some evaluations may take around 30 to 90 minutes while others may require more time.",
        },
        {
          q: "Can you get an ESA letter after one appointment?",
          a: "It depends on your state and the clinician. In certain states, like Iowa, Arkansas, California, Louisiana, and Montana, a 30-day established client-provider relationship is mandatory. Some states also require a minimum number of appointments. Check the state laws and your provider for more detailed information.",
        },
        {
          q: "What happens if the clinician does not approve your ESA request?",
          a: "If the clinician determines that an ESA letter is not appropriate for your situation, they should explain the reason for their decision. You can also ask about other support options that could help with your mental health needs.",
        },
        {
          q: "Can you choose which pet to include in your ESA evaluation?",
          a: "Yes. You can discuss the animal you feel provides you with emotional support. The clinician will assess your needs and determine whether recommending that particular animal is appropriate for your disability treatment plan.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionId: "faqs",
      bottomCta,
    },
  ];
}
