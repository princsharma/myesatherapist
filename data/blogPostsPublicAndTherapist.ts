import type { BlogArticle } from "./blogsData";
import { esaLetterFromTherapistSchema } from "./schemas/esaLetterFromTherapistSchema";
import { esaPublicAccessSchema } from "./schemas/esaPublicAccessSchema";

type Shared = {
  allyson: BlogArticle["author"];
  maxPhillips: Omit<BlogArticle["reviewedBy"], "date">;
  heroes: Pick<BlogArticle, "heroImageMobile" | "heroImageTablet" | "heroImageDesktop">;
  bottomCta: NonNullable<BlogArticle["bottomCta"]>;
  publishedDec: string;
};

export function publicAndTherapistPosts({
  allyson,
  maxPhillips,
  heroes,
  bottomCta,
  publishedDec,
}: Shared): BlogArticle[] {
  return [
    {
      id: "esa-public-access-rights",
      slug: "esa-public-access-rights",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/esa-public-access-rights/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/",
      schema: esaPublicAccessSchema,
      title: "Can ESAs Go Everywhere? Stores, Restaurants, and Public Access",
      cardTitle: "Can ESAs Go Everywhere? Stores, Restaurants, and Public Access",
      metaTitle: "Can ESAs Go Everywhere? Stores, Restaurants & Public Access - My ESA Therapist",
      metaDescription:
        "Taking your ESA out? See what the law says about ESAs in stores, restaurants, and public places, and why an ESA letter doesn't guarantee entry.",
      ogTitle: "Can ESAs Go Everywhere? What the Law Says About Public Access",
      ogDescription:
        "An ESA letter doesn't guarantee entry to stores or restaurants. See how ESAs differ from service animals and what to do if you're turned away.",
      shortDescription:
        "Emotional support animals are not allowed in every public place. Unlike service dogs, ESAs do not have public access rights under the ADA. However, businesses may welcome them under their own specific policies. It is important to check with your local businesses before taking your ESA outside for errands.",
      keyHighlights: [
        "ESAs are not service animals under the ADA, so public places are generally not required to allow them inside.",
        "Fair Housing Act protections cover housing. They do not require restaurants, stores, or other public places to allow an ESA.",
        "A business can allow or refuse an ESA under its own policy and applicable state or local law.",
        "An ESA letter does not create a guaranteed right to enter a public place.",
        "Do not present an ESA as a service animal. A vest, certificate, or registration does not add legal rights.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec },
      publishDate: publishedDec,
      lastUpdated: publishedDec,
      cardImage: "/blog-images/esa-public-access-rights/person-and-dog-outside-a-shop.webp",
      ...heroes,
      questionCallout: {
        question: "Can I take my ESA on public transportation?",
        answer:
          "It depends on the transportation provider and the applicable laws. ESAs do not have the same federal access rights as service animals, so check the provider's animal policies before traveling.",
      },
      introParagraphs: [
        "No. ESAs cannot go everywhere in public. We know that going out with your [emotional support animal (ESA)](/blog/esa-guide/emotional-support-animal/) is always fun. You tend to get a breath of fresh air, meet new people, and experience new things. Whether heading for dinner or going to the grocery store, having your animal by your side can make everyday moments feel extra special.",
        "But things do not always go as smoothly as imagined. Imagine this example. The restaurant owner says that pets are allowed; the grocery store owner says ESAs are permitted; However, another place may say that entry of an ESA in public places is restricted. It is confusing, especially when you have an ESA letter and assume that ESAs are allowed outside so they can support you.",
        "The truth is that an ESA letter does not guarantee access for your support animal everywhere that you go. Restaurants, retail stores, shopping malls, and other public places have their own set of rules and policies regarding ESAs. Understanding these can help you avoid awkward situations when you are out with your animal.",
      ],
      introImage: {
        src: "/blog-images/esa-public-access-rights/person-and-dog-outside-a-shop.webp",
        alt: "Can ESAs Go Everywhere? Stores, Restaurants, and Public Access",
        width: 1600,
        height: 900,
        fullWidth: true,
      },
      tocItems: [
        { id: "rights", label: "What Are the Rights of an ESA in Public Places?" },
        { id: "allowed", label: "So, Are ESAs Allowed in Public Places?" },
        { id: "refused", label: "What Should You Do if a Public Place Refuses Your ESA?" },
        { id: "finalthoughts", label: "In Conclusion" },
        { id: "faqs", label: "Frequently Asked Questions" },
      ],
      sections: [
        {
          id: "rights",
          title: "What Are the Rights of an ESA in Public Places?",
          paragraphs: [
            "The public access rights depend on the specific place you are taking your ESA to. Service dogs, including psychiatric service dogs trained to perform specific tasks, are generally allowed wherever the public may go under the ADA, with limited exceptions such as when the animal is out of control or not housebroken. Since [ESAs are not service animals](/blog/esa-guide/esa-vs-service-animal/) under the ADA, this means public establishments are generally not legally required to allow an ESA inside. However, some pet-friendly places have their own rules and policies related to ESAs.",
            "The following laws look after the rights and protections that apply to emotional support animals in public places:",
          ],
          subsections: [
            {
              title: "The Fair Housing Act (FHA)",
              paragraphs: [
                "The [Fair Housing Act (FHA)](https://www.justice.gov/crt/fair-housing-act-1) prohibits housing discrimination, including on the basis of disability, and requires reasonable accommodations such as assistance animals. It allows people with genuine disability needs to request ESA housing accommodations if the animal provides support related to a disability. Requests can be made even in no-pet policy properties. Landlords may not charge pet fees or pet deposits for an approved emotional support animal, but tenants can still be held responsible for damage the animal causes. Tenants also have a responsibility to ensure the animal is safe to be around other residents.",
                "However, these FHA protections are limited only to housing accommodations. They do not require public places like restaurants, grocery stores, or other public establishments to allow ESAs. In other words, the FHA provides no public access protections for ESAs.",
              ],
            },
            {
              title: "State and Local Laws",
              paragraphs: [
                "Some local and [state ESA laws](/esa-laws/) also play a role in how emotional support animals are treated in public. Depending on the jurisdiction, public access for ESAs can vary.",
                "People have one common question: Can ESAs go in stores? Here, state and local laws and business policies matter more than the FHA, which covers only housing. ESA owners should check their specific state policies before taking their support animals out in public. It is also recommended to call specific stores to see what their policies are before simply showing up with your ESA.",
              ],
            },
          ],
        },
        {
          id: "allowed",
          title: "So, Are ESAs Allowed in Public Places?",
          paragraphs: [
            "It depends on the place. Emotional support animals can be allowed in some public places, but their entry is not guaranteed or legally protected. There is no federal law that guarantees public access for ESAs. Restaurants, public parks, grocery stores, and other businesses have the right to allow or disallow entry to ESAs within their premises; it is entirely up to state law and the business' policies.",
            "Remember, having an ESA letter does not mean that you have a 100% guaranteed ESA public access right. If you refuse to leave a public place after being asked, you may be treated as trespassing under state or local law, which can bring financial and legal consequences. Therefore, it is important to check the state and local laws and call the venue's administrative office in advance to confirm whether they allow ESAs.",
            "It is also essential to teach your ESA how to behave in public places. Teaching your [ESA basic obedience commands](/blog/esa-training/8-basic-obedience-commands-every-esa-should-know/) can help avoid any trouble out there in public. Even though support animals do not have to be individually trained, they are still expected to behave safely and have basic command training. Housing providers can deny animals that pose a direct threat to other people or animals or cause substantial property damage.",
          ],
        },
        {
          id: "refused",
          title: "What Should You Do if a Public Place Refuses Your ESA?",
          paragraphs: [
            "An ESA is not guaranteed public access, even if an ESA letter is issued. Of course, for people who consider their ESAs not just animals, but a part of their family, this can be hard to digest. Some may find their ESA brings support in managing their disability even in public places; however, even when an ESA helps in public settings, it still does not have public access rights under federal law.",
            "So, even if a public place refuses entry to your ESA, don't be discouraged. Try to follow these steps instead:",
          ],
          listItems: [
            "**Stay Calm & Polite:** Don't try to argue with the staff. Anger can lead to unwanted trouble. Instead, try to stay calm and do not lose patience.",
            "**Ask About the Animal Policies:** Politely ask whether the establishment allows pets or ESAs. Ask politely about the policy and respect the answer. Do not imply the animal is a service animal, as this can bring financial and legal consequences.",
            "**Understand Your Rights:** You may ask whether the business will make an exception for your ESA, but the business owner, manager, or staff can say no, and you should accept that. Remember, having an ESA letter does not create automatic public access rights. Purchasing a [vest, certificate, or registration number](/blog/esa-guide/is-esa-registration-legit/) does not grant you or your ESA additional legal rights.",
            "**Check State & Local Laws:** If you believe that entry refusal violates your rights, it is important to check your applicable state and local laws. Reach out to a local disability rights organization or disability attorney with questions.",
            "**Look for Pet-Friendly Alternatives:** If the establishment does not allow pets, do not get agitated. Instead, look for other pet-friendly establishments that are open to welcoming your ESA.",
          ],
          afterListParagraphs: [
            "Misrepresentation Warning: Do not present an ESA as a service animal. Vests or ID cards implying the same can lead to penalties. Presenting an ESA as a service animal can carry penalties in some states, with repercussions such as fines, social service involvement, or even jail time.",
          ],
        },
      ],
      finalThoughts: {
        id: "finalthoughts",
        title: "In Conclusion",
        paragraphs: [
          "An emotional support animal is an integral part of life for individuals with mental health disabilities. Taking an ESA out to different places can make outings more enjoyable and even provide emotional support to the disabled individual. However, it is essential to remember that merely having an ESA letter does not guarantee public access rights for that animal. An ESA letter can support a request for reasonable accommodation in housing under the FHA, but it does not guarantee approval of that request. Purchasing a vest, certificate, or [ESA registration](/blog/esa-guide/is-esa-registration-legit/) number does not grant your ESA any additional legal protections or rights.",
          "Before taking your ESA in public places, it is important to check with that establishment. Some establishments, like a restaurant, may allow pets and ESAs, while, at the same time, a park might not. Check the animal policy and state and local laws before taking ESAs outside to public venues. Knowing these rules can help you avoid unexpected entry restrictions and plan outings where both you and your ESA can feel welcomed.",
        ],
      },
      faqs: [
        {
          q: "Can I take my ESA to Walmart?",
          a: "No. Walmart does not generally allow ESAs in its stores. According to Walmart's animal policy, it allows service animals that are recognized under the [Americans with Disabilities Act (ADA)](/blog/esa-guide/esa-vs-service-animal/), but does not allow pets or ESAs. Check Walmart's current policy or ask your local store before you go.",
        },
        {
          q: "Can I be fined for taking my ESA into a place that does not allow pets?",
          a: "It depends. You are not automatically subject to a fine simply because you entered a business with an ESA. However, the establishment can ask you to leave if that place does not allow ESAs or pets on its premises. If you refuse to leave, you could face consequences for trespassing under the applicable state or local laws.",
        },
        {
          q: "Can a public establishment ask for my ESA letter?",
          a: "Yes. A public establishment may ask for your ESA letter. However, an ESA letter does not guarantee access to public places. For [trained service animals](/blog/esa-guide/esa-vs-service-animal/), businesses cannot generally require a letter or other documentation as a condition of entry. But for emotional support animals, which are not treated the same as a service animal, it is up to the establishment whether to allow or disallow entry. Remember, it is best to call the business beforehand and ask about their animal policies.",
        },
        {
          q: "Can I file a complaint if a business does not allow my ESA on its premises?",
          a: "Yes. You can contact the business or relevant state or local agency if you think the refusal violates the applicable law. However, denying entry to an ESA is usually not a violation under federal law, because ESAs do not have federal public access rights. Some state or local rules may differ. Contact a local disability rights organization or a disability attorney if you have questions.",
        },
        {
          q: "Are ESAs allowed at workspaces?",
          a: "ESAs may be allowed in workplaces as reasonable accommodation for employees with disabilities. Under the ADA, employers must consider accommodation requests individually but may deny them if they cause undue hardship on the business itself. An ESA letter can, of course, support the work accommodation request, but approval is not guaranteed.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "",
      faqSectionId: "faqs",
      bottomCta,
    },
    {
      id: "esa-letter-from-your-therapist",
      slug: "esa-letter-from-your-therapist",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/esa-letter-from-your-therapist/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/",
      schema: esaLetterFromTherapistSchema,
      title: "Already Have a Therapist? How an ESA Evaluation Works Alongside Your Care",
      cardTitle: "Already Have a Therapist? How an ESA Evaluation Works Alongside Your Care",
      metaTitle: "Can You Get an ESA Letter From Your Own Therapist? - My ESA Therapist",
      metaDescription:
        "Already in therapy? See how your therapist can evaluate you for an ESA without changing your treatment, and what happens if they can't write the letter.",
      ogTitle: "Can You Get an ESA Letter From Your Own Therapist?",
      ogDescription:
        "Already in therapy? See how an ESA evaluation can work alongside your current care, and what to do if your therapist can't write the letter.",
      shortDescription:
        "Yes, you can get an ESA letter from your current therapist without changing your existing care, provided they meet the required licensing and evaluation standards. An ESA evaluation can work alongside your regular therapy and treatment plan.",
      keyHighlights: [
        "Your current therapist may write an ESA letter if they are licensed in your state and offer ESA evaluations.",
        "A diagnosis or being in therapy does not by itself make someone eligible. The therapist still has to assess the need.",
        "An ESA evaluation can sit alongside your current care. It does not require you to stop therapy or change your treatment plan.",
        "If your therapist cannot provide a letter, another licensed professional who meets your state's rules can.",
        "A letter supports a housing request under the Fair Housing Act. It does not guarantee the request will be approved.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec },
      publishDate: publishedDec,
      lastUpdated: publishedDec,
      cardImage: "/blog-images/esa-letter-from-your-therapist/therapy-session-with-a-dog.webp",
      ...heroes,
      questionCallout: {
        question: "Can my regular therapist and ESA evaluator work together?",
        answer:
          "Yes. With your written consent, your regular therapist and ESA evaluator may communicate to understand your treatment history and current support needs.",
      },
      introParagraphs: [
        "Consider Kasey, who has been living with depression for five years and has been seeing a therapist for the past three. During this time, she adopted a dog named Bella, whose companionship has helped her feel calmer, less alone, and better equipped to manage daily challenges.",
        "After learning about emotional support animals (ESAs), Kasey wondered if Bella could qualify. She had one concern: \"Can I get an ESA letter from my own therapist?\" She valued the trust and progress built through years of therapy and did not want to start over with someone new just to obtain an ESA letter.",
        "The good news is that Kasey may not need to look for another therapist in order to obtain an [ESA letter for housing](/esa-letter-for-housing/). If her current therapist meets the applicable state licensing and professional requirements, they can evaluate her need for an ESA and provide an ESA letter if her pet, Bella, qualifies. The therapist decides independently and may decline to issue a letter if the conditions are not met. This means she can continue her therapy with the same therapist without starting over with someone new.",
      ],
      introImage: {
        src: "/blog-images/esa-letter-from-your-therapist/therapy-session-with-a-dog.webp",
        alt: "Already Have a Therapist? How an ESA Evaluation Works Alongside Your Care",
        width: 1600,
        height: 900,
        fullWidth: true,
      },
      tocItems: [
        { id: "owntherapist", label: "Can You Get an ESA Letter From Your Own Therapist?" },
        { id: "howitworks", label: "How Does an ESA Evaluation Work with Your Existing Therapist?" },
        { id: "treatmentplan", label: "Do You Need to Change the Current Treatment Plan for an ESA Letter?" },
        { id: "cannotprovide", label: "What if Your Current Therapist Cannot Provide an ESA Letter?" },
        { id: "after", label: "What Happens After Your Therapist's ESA Evaluation?" },
        { id: "faqs", label: "Frequently Asked Questions" },
      ],
      sections: [
        {
          id: "owntherapist",
          title: "Can You Get an ESA Letter From Your Own Therapist?",
          paragraphs: [
            "Yes, depending on the training and policies of the therapist. Your current therapist may be able to write an ESA letter if they are licensed in your state, offer ESA evaluations, and meet your state's licensure requirements. For Kasey, this means that she does not have to find a new therapist to get her ESA letter. Her existing therapist is already familiar with her health history, disability symptoms, and treatment progress. These details can help in assessing whether she qualifies for an [ESA for depression](/blog/qualifying-conditions/esa-for-depression/) (her mental health disorder).",
            "However, having a disability diagnosis, mental health symptoms, or simply consulting a therapist does not make somebody eligible for an ESA. The therapist must conduct an appropriate ESA assessment and determine whether an ESA is appropriate or not for that person's specific situation.",
          ],
          calloutBox: {
            text: "Note: There is [no official ESA registry](/blog/esa-guide/is-esa-registration-legit/) or certificate in the United States. An ESA letter supports a housing request under the [Fair Housing Act (FHA)](/blog/esa-guide/hud-guidance-for-emotional-support-animals/) but does not guarantee approval for the accommodation request.",
          },
        },
        {
          id: "howitworks",
          title: "How Does an ESA Evaluation Work with Your Existing Therapist?",
          paragraphs: [
            "An ESA evaluation can be conducted alongside regular mental healthcare. Your therapist can consider your existing treatment history while assessing your need for an ESA. During the evaluation, a therapist may consider the following things:",
          ],
          subsections: [
            {
              title: "Your Mental Health History",
              paragraphs: [
                "Your therapist may review your disability diagnosis, mental health symptoms, treatment history, and how the condition affects your daily life. Since they already know your background due to an already established therapeutic relationship, you may not need to explain everything from the beginning, which can save time and prevent undue stress.",
              ],
            },
            {
              title: "How Your Pet Supports You",
              paragraphs: [
                "Your therapist may ask about your relationship with your pet and the emotional support it provides.",
                "For instance, consider Kasey and Bella. Her therapist may focus on how Bella helps Kasey with her symptoms of depression. These benefits may include how Bella helps her feel less alone, manage stressful moments, and handle everyday challenges.",
              ],
            },
            {
              title: "Your Need for an Emotional Support Animal",
              paragraphs: [
                "Your therapist will consider whether the emotional support provided by your pet helps manage your disability and whether it supports your disability-related needs.",
                "If the therapist determines you have a disability-related need and your pet helps with it, they may issue an ESA letter. Returning to the example: If the professional determines that Kasey has a disability and that Bella provides support related to that disability or offers companionship and emotional support, her therapist may issue an ESA letter. The decision, however, depends on the professional's assessment, and not simply on how much you love your pet.",
              ],
            },
          ],
        },
        {
          id: "treatmentplan",
          title: "Do You Need to Change the Current Treatment Plan for an ESA Letter?",
          paragraphs: [
            "No. Getting an ESA evaluation does not mean that you have to stop your existing therapy or change your treatment plan; rather, the evaluation will determine whether the ESA should be added as a component of your current treatment plan.",
            "For instance, Kasey can continue attending her regular therapy sessions, following her therapist's recommendations, and taking medication, if prescribed. An ESA evaluation is an additional assessment of her need for an ESA, not a replacement for her ongoing mental health care. An ESA may help make a current treatment plan more effective in managing disability symptoms.",
          ],
        },
        {
          id: "cannotprovide",
          title: "What if Your Current Therapist Cannot Provide an ESA Letter?",
          paragraphs: [
            "Not every therapist offers ESA evaluation or provides ESA documentation. Some may not meet the professional licensing requirements applicable in the client's state. For an ESA letter to be issued, your therapist has to be licensed in the state where you currently reside. Some therapists may meet licensure requirements but feel they do not meet the training requirements to effectively assess the need for an ESA.",
            "If your therapist cannot provide an ESA letter because they are not licensed in your state of residence or do not have the training to offer ESA evaluations, you can consult online through [My ESA Therapist](/).",
            "For individuals applying for an ESA letter for the first time, see our guide on [who can write an ESA letter](/blog/esa-guide/who-can-write-an-esa-letter/) to understand the professional qualifications and licensing information for issuing one.",
          ],
          calloutBox: {
            text: "Note: Some states have their own rules. For example, [California under AB468](https://www.bbs.ca.gov/pdf/law_changes_2022/ab_468_faq.pdf) requires a licensed health practitioner to have an established client relationship of at least 30 days before issuing an ESA letter. Some states set a minimum client-provider relationship period before a letter can be issued. Check your [state ESA laws](/esa-laws/) before moving ahead.",
          },
        },
        {
          id: "after",
          title: "What Happens After Your Therapist's ESA Evaluation?",
          paragraphs: [
            "Once the ESA evaluation is complete, your therapist will make an independent decision based on your mental health needs and applicable state ESA requirements.",
          ],
          subsections: [
            {
              title: "If Your Therapist Determines You Qualify for an ESA",
              paragraphs: [
                "If your therapist determines that you have a disability-related need for an emotional support animal, and your current pet fulfills that need, they may issue an ESA letter. You can look at an [ESA letter sample](/blog/esa-guide/esa-letter-sample/) to see what the documentation looks like and what details it may include.",
                "Individuals can then use the letter to support a reasonable accommodation request for their ESAs, subject to [Fair Housing Act](/blog/esa-guide/hud-guidance-for-emotional-support-animals/) requirements. However, remember that housing providers can evaluate each request and an ESA letter does not guarantee approval for the request.",
              ],
            },
            {
              title: "If Your Therapist Determines You Do Not Qualify for an ESA",
              paragraphs: [
                "An ESA letter is not guaranteed simply because someone has a disability or feels better around their pet.",
                "If the therapist determines that an ESA is not appropriate based on the ESA evaluation, they may decline to provide the letter. The person can continue their regular mental health treatment as recommended, including therapy and medications.",
              ],
            },
          ],
          afterSubsectionsParagraphs: [
            "Content Disclaimer: An ESA can provide comfort as a part of daily life. It does not treat, replace, or cancel out professional treatment, medication, or other professional mental health support. This content is for general information purposes. It is not legal or medical advice.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does my therapist need to specialize in emotional support animals to write an ESA letter?",
          a: "No. Your therapist does not need a specific specialization in ESAs. However, they must have the appropriate professional license, meet applicable state requirements, and be qualified to assess your mental health needs. Therapists may refuse to write an ESA letter if they do not have training to conduct ESA evaluations or write the subsequent approval letter.",
        },
        {
          q: "Will my therapist need to contact my landlord before issuing an ESA letter?",
          a: "No. Your therapist does not need to contact your landlord before issuing your ESA letter. You are responsible for submitting the letter to your landlord when requesting reasonable accommodation. Your therapist should reach out to you first if your [landlord contacts them](/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/) for further information.",
        },
        {
          q: "Does an ESA letter expire if I continue seeing the same therapist?",
          a: "Not necessarily. There is no federal expiration date for ESA letters, but landlords may ask for current documentation issued within the [past 12 months](/esa-letter-renewal/) and some state rules apply. Check your state's rules and ask your housing provider.",
        },
        {
          q: "Can I get an ESA letter for more than one emotional support animal?",
          a: "It may be possible, but each animal must be individually assessed, and a housing provider can still evaluate each request. State laws may apply, and each animal should be considered as part of your individual assessment.",
        },
        {
          q: "Is it mandatory to get an ESA letter from the therapist I am currently seeing?",
          a: "No. You can consult another qualified, state-licensed mental health professional who meets your state's requirements. You are not required to obtain an ESA letter from your existing therapist. Depending on the state and the ESA assessor's policies, your ESA provider may reach out to your regular therapy provider for consultation. This needs your written consent.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "",
      faqSectionId: "faqs",
      bottomCta,
    },
  ];
}
