import type { BlogArticle } from "./blogsData";
import { emotionalSupportCatTrainingSchema } from "./schemas/emotionalSupportCatTrainingSchema";
import { isEsaLetterWorthItSchema } from "./schemas/isEsaLetterWorthItSchema";

type Shared = {
  allyson: BlogArticle["author"];
  maxPhillips: Omit<BlogArticle["reviewedBy"], "date">;
  heroes: Pick<BlogArticle, "heroImageMobile" | "heroImageTablet" | "heroImageDesktop">;
  bottomCta: NonNullable<BlogArticle["bottomCta"]>;
  publishedDec: string;
};

export function catAndWorthPosts({
  allyson,
  maxPhillips,
  heroes,
  bottomCta,
  publishedDec,
}: Shared): BlogArticle[] {
  return [
    {
      id: "emotional-support-cat-training",
      slug: "emotional-support-cat-training",
      categorySlug: "esa-training",
      url: "/blog/esa-training/emotional-support-cat-training/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-training/emotional-support-cat-training/",
      schema: emotionalSupportCatTrainingSchema,
      title: "Training an Emotional Support Cat: Litter, Scratching, and Handling",
      cardTitle: "Training an Emotional Support Cat: Litter, Scratching, and Handling",
      metaTitle: "Emotional Support Cat Training: Litter, Scratching & Handling - My ESA Therapist",
      metaDescription:
        "Learn how to train an emotional support cat: litter habits, stopping furniture scratching, and gentle handling. Easy positive-reinforcement tips.",
      ogTitle: "How to Train an Emotional Support Cat: Litter, Scratching & Handling - My ESA Therapist",
      ogDescription:
        "Build calm everyday habits with your ESA cat. Practical tips for litter training, scratching posts, and gentle handling in an apartment.",
      shortDescription:
        "Training an emotional support cat involves building good everyday habits, such as using the litter box, scratching appropriate surfaces, and getting comfortable with gentle handling. With patience and positive reinforcement, you can help your ESA cat adjust to apartment living and feel safe at home.",
      keyHighlights: [
        "Training helps an ESA cat use the litter box, scratch the right surfaces, and get used to gentle handling.",
        "The goal is not to change a cat's independent nature. It is to help the cat feel comfortable at home.",
        "A litter box should be easy to reach, kept clean, and placed away from food, water, and noisy appliances.",
        "Scratching is normal. Give the cat a sturdy post and reward use of it instead of trying to stop scratching.",
        "Stop handling if the cat pulls its ears back, flicks its tail, hisses, or tries to hide, and let it come back when ready.",
      ],
      category: "ESA Training",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec },
      publishDate: publishedDec,
      lastUpdated: publishedDec,
      cardImage: "/blog-images/emotional-support-cat-training/cat-with-a-scratching-post.webp",
      ...heroes,
      questionCallout: {
        question: "What basic commands can an emotional support cat learn?",
        answer:
          'An emotional support cat may learn simple commands such as "come," "sit," "stay," and "respond" (to its name). You can also teach it to use a carrier or follow a daily routine through treats, praise, and consistent practice. Animals and humans both do well with consistency, and helping your cat grow accustomed to your daily routines and schedules will help both the animal and the owner.',
      },
      introParagraphs: [
        "Cats can be lovely companions for people who need emotional support. Having a cat around can bring comfort on difficult days. But sharing your home with an emotional support animal (ESA) also means taking care of its daily needs. This includes providing a safe and comfortable space, maintaining a daily routine, and teaching a few [basic training commands](/blog/esa-training/8-basic-obedience-commands-every-esa-should-know/) and hygiene habits.",
        "Emotional support cat training is not about teaching a cat special tasks or making it behave like a [service animal](/blog/esa-guide/esa-vs-service-animal/), which can perform specific tasks to support someone with a disability. It is about helping your cat feel comfortable at home and develop good everyday habits to alleviate stress for both the animal and the owner. This includes using the litter box, scratching in appropriate places, and getting used to being handled gently by humans.",
        "Whether you have recently brought an ESA cat home or you want to work on your cat's typical habits, small steps can make a difference. With time, patience, and a little consistency, your cat can learn to feel more at ease in your home.",
      ],
      introImage: {
        src: "/blog-images/emotional-support-cat-training/cat-with-a-scratching-post.webp",
        alt: "Training an Emotional Support Cat: Litter, Scratching, and Handling",
        width: 1600,
        height: 900,
        fullWidth: true,
      },
      tocItems: [
        { id: "whytraining", label: "Why Is Training Important for an Emotional Support Cat?" },
        { id: "litter", label: "How to Litter Train an Emotional Support Cat?" },
        { id: "scratching", label: "How to Stop Cat Scratching Apartment Furniture" },
        { id: "handling", label: "How to Get Your ESA Cat Comfortable With Handling" },
        { id: "finalthoughts", label: "Final Thoughts" },
        { id: "faqs", label: "Frequently Asked Questions" },
      ],
      sections: [
        {
          id: "whytraining",
          title: "Why Is Training Important for an Emotional Support Cat?",
          paragraphs: [
            "Cats are independent by nature. Each one has its own habits, preferences, and way of reacting to people. Some cats enjoy constant company, while others prefer to have their own space and approach people on their terms. Learning your cat's personality and preferences will come with time so long as you practice noticing patterns.",
            "Training helps an ESA cat get used to daily household routines and learn a few basic habits. It can also make common issues easier to manage. These include cat scratching apartment furniture, not using the litter box properly, or resisting grooming.",
            "With some [training on how to behave around guests and strangers](/blog/esa-training/train-esa-around-guests-and-strangers/), a cat can learn to:",
          ],
          listItems: [
            "Use the litter box regularly.",
            "Scratch a scratching post instead of furniture.",
            "Stay calm during grooming and gentle handling.",
            "Feel safe and settled in its home.",
            "Get comfortable around people without showing fear or aggression.",
          ],
          afterListParagraphs: [
            "The focus is not to change how a cat behaves or take away its independent nature. It is simply to help the cat feel comfortable at home and make everyday life easier for both the animal and its owner. Having a well-behaved ESA can also help prevent any animal damage to the property, as well as keep other people and animals on the property safe.",
          ],
        },
        {
          id: "litter",
          title: "How to Litter Train an Emotional Support Cat?",
          paragraphs: [
            "Litter training is one of the first things to focus on when bringing a cat home. Most cats naturally prefer to bury their waste, but they still need a suitable litter box and a comfortable place to use it. A little effort in the beginning can help them settle into a regular routine.",
            "Here are a few simple ways to make litter training easier.",
          ],
          subsections: [
            {
              title: "Choose the Right Litter Box",
              paragraphs: [
                "Pick a litter box that gives your cat enough space to move around, dig, and cover its waste without feeling cramped. If you have a kitten or an older cat, a box with lower sides may be easier to get into, especially if movement is an issue. Some litter boxes have an open top, while others have a cover. Notice what feels more approachable for your cat. While a covered top can feel more secure for some cats, it may feel claustrophobic for others.",
                "Where you place the litter box also matters. Choose a quiet spot where your cat can reach it easily. Keep it away from noisy appliances, food and water bowls, and busy areas of the house. Make sure it is in a room or area your cat can always access.",
                "If your home has multiple floors or you have more than one cat, having extra litter boxes can make things easier.",
              ],
            },
            {
              title: "Find a Litter Your Cat Likes",
              paragraphs: [
                "Cats can be picky about the texture and smell of their litter. Some prefer fine, unscented litter, while others are comfortable with different types. Pay attention to behaviors such as sneezing and sniffling, as these can be a sign the litter is irritating your cat's sinuses. Check with your vet if it continues.",
                "If your cat avoids the box, try a different litter and make the change gradually. Also, clean the box daily by removing waste and replacing the litter when needed. Making sure your cat's litter box is clean makes it easier for them to bury their waste, incentivizing using the box where they might not if it's dirty and clumpy.",
              ],
            },
            {
              title: "Establish a Consistent Routine",
              paragraphs: [
                "Try placing your cat near the litter box after meals, naps, and playtime. Kittens may need more frequent reminders, as they are still learning to recognize when they need to go potty and where they should use the litter box. Let your cat use the box without interruption, and never punish it for accidents. Positive reinforcement such as praise for behaviors you want to increase is the most effective behavior change strategy.",
                "If a litter-trained cat suddenly starts avoiding the box, there may be an underlying reason. Stress, urinary infections, or digestive problems can affect its habits. In such cases, check with a veterinarian rather than treating it as a training issue.",
                "Socialization is also an important part of helping your cat become comfortable in different environments. To understand [how to socialize your ESA](/blog/esa-training/how-to-socialize-your-esa/), introduce your cat gradually to new people, sounds, and surroundings. Use short, positive interactions and reward calm behavior with praise or treats. Avoid forcing interactions, and give your cat time to adjust at its own pace.",
              ],
            },
          ],
        },
        {
          id: "scratching",
          title: "How to Stop Cat Scratching Apartment Furniture",
          paragraphs: [
            "Scratching is a natural part of being a cat. They do it to stretch, keep their claws healthy, mark their territory, and burn off energy. Scratching is a healthy and normal behavior, and your cat should have someplace where they can do this when needed.",
            "The problem starts when your cat chooses the sofa, carpet, or door frames instead of a preferred scratching object. Rather than trying to stop scratching altogether, give your cat places where it can scratch freely. Notice what materials, textures, and objects your cat is seeking to scratch, and see if you can mirror similar sensory experiences with purchase of a cat tree, scratcher, etc.",
          ],
          subsections: [
            {
              title: "Provide Suitable Scratching Posts",
              paragraphs: [
                "Some cats prefer tall scratching posts, while others like flat cardboard scratchers. Try a few options to see what your cat likes. Make sure the posts are sturdy and won't tip over.",
                "Place them near furniture your cat usually scratches or close to its sleeping spot. There are also scratching covers and boards that can be used to cover furniture, keeping the furniture item safe while still allowing your cat to meet its scratching needs.",
              ],
            },
            {
              title: "Use Positive Reinforcement",
              paragraphs: [
                "Whenever your cat uses a scratching post, reward it with a treat, praise, or a little playtime. You can also place a favorite toy nearby to make the post more interesting.",
                "If your cat scratches furniture, gently redirect it to the scratching post. Remember, positive reinforcement such as praise will do far more to change than something like yelling.",
              ],
            },
            {
              title: "Protect Your Apartment Furniture",
              paragraphs: [
                "If you're renting, a few extra precautions can help prevent damage. Use removable furniture covers or scratching guards to protect sofas, carpets, and door frames. Also, understanding [ESA pet rent and deposits](/blog/esa-guide/esa-pet-rent-and-deposits/) is important. Under the [Fair Housing Act (FHA)](/blog/esa-guide/hud-guidance-for-emotional-support-animals/), landlords generally cannot charge pet rent, pet fees, or pet deposits for an approved emotional support animal (ESA) as a reasonable accommodation. However, tenants may still be responsible for damage caused by their animal.",
                "Regular nail trimming can also reduce accidental scratches. If you're unsure how to do it, ask a veterinarian or groomer for help. Some cats tolerate having their nails cut at home by their owners, and others do better having it done by a vet or groomer. When in doubt, get advice from your vet.",
              ],
            },
          ],
        },
        {
          id: "handling",
          title: "How to Get Your ESA Cat Comfortable With Handling",
          paragraphs: [
            "Getting your cat used to gentle handling is another important part of emotional support cat training. It makes everyday activities like grooming, nail trimming, and vet visits much easier.",
            "Not every cat enjoys being picked up or touched. Some love sitting on someone's lap, while others are happy just being around people. The important thing is to build trust and let your cat get comfortable at its own pace. Noticing when your cat is relaxed, versus when they are distressed, will be a skill you hone as an ESA owner.",
          ],
          subsections: [
            {
              title: "Start With Gentle Touch",
              paragraphs: [
                "Begin by petting your cat where it enjoys being touched, such as the head, cheeks, or chin. Pay attention to how it reacts and stop if it seems uncomfortable. Some cats do not like certain areas of their body touched, and other cats can be overstimulated by being pet from head to toe.",
                "Some signs that your cat needs space include:",
              ],
              listItems: [
                "Ears pulled back or a stiff body.",
                "Tail flicking repeatedly.",
                "Hissing, growling, or moving away.",
                "Wide pupils or trying to hide.",
                "Hair starting to stand on end.",
              ],
              afterListParagraphs: [
                "Give your cat some space and let it come back when ready. A few short, positive interactions each day are better than forcing your cat to stay when it doesn't want to. If you notice these warning signs and still try to force contact, it could result in injury for you or the animal.",
                "If your animal struggles with being held, practice picking it up and holding it every day. With consistency, you will notice being able to hold your animal for longer periods of time. Being able to hold and carry your animal is an important safety consideration, such as in instances of house fires or storm evacuations.",
              ],
            },
            {
              title: "Introduce Grooming Gradually",
              paragraphs: [
                "If your cat isn't used to brushing, start with a few gentle strokes and slowly increase the time. Choose a brush that suits its coat.",
                "For nail trimming, first get your cat comfortable with having its paws touched. Reward calm behavior with treats or praise. If your cat gets scared, stop and try again another day. It can also be beneficial to pull out the nail cutters, have them visible, and even pet the cat with the nail trimmers. This will get them familiar to the object and help reduce any fear upon seeing the nail cutters.",
              ],
            },
            {
              title: "Get Your Cat Used to Routine Care",
              paragraphs: [
                "Your cat may not enjoy every kind of handling, but it can gradually get used to basic care. Gently touch its paws, ears, and body during short sessions. Always reinforce with praise, pets, treats, or another positive reinforcer.",
                "Never force a frightened cat to stay still. If handling causes too much stress, ask a veterinarian or ESA cat behavior professional for advice. If you notice your cat becoming anxious in specific situations, such as on car rides, talk with your vet.",
              ],
            },
          ],
        },
      ],
      finalThoughts: {
        id: "finalthoughts",
        title: "Final Thoughts",
        paragraphs: [
          "Training an emotional support cat comes down to consistency, building trust between you and the animal, and teaching a few good everyday habits. Keeping the litter box clean, providing scratching posts, and getting your cat comfortable with gentle handling can make life easier for both of you.",
          "Remember that every cat is different. Some pick up new habits quickly, while others need more time. Be patient, use treats and praise to encourage good behavior, and let your cat adjust at its own pace. A little consistency and care can go a long way in helping your ESA cat feel safe and settled at home. It is normal for a newly adopted or purchased animal to need time to adjust to its new environment.",
          "Disclaimer: This is general educational information and not a substitute for veterinary or behavior advice.",
        ],
      },
      faqs: [
        {
          q: "Can an Older Cat Be Trained as an ESA?",
          a: "Yes. Older cats can learn new habits and routines too. They may need more time to adjust, but with patience and positive reinforcement, they can improve their litter habits, scratching behavior, and comfort with handling.",
        },
        {
          q: "How Long Does It Take to Train an Emotional Support Cat?",
          a: "There is no set timeline. Some cats pick up new habits within days, while others may take several weeks or longer. Age, personality, past experiences, and home environment can all affect how quickly a cat learns.",
        },
        {
          q: "Can an ESA Cat Be Left Alone in an Apartment?",
          a: "Yes. Cats can stay alone for some time as long as their needs are taken care of. Adult cats can usually manage a working day with food, water, and a clean box, but kittens and seniors need more frequent care. How long they can stay alone depends on their age, health, and individual needs. Check with your vet to learn more about how to leave your ESA cat alone.",
        },
        {
          q: "Do ESA Cats Need Special Training or Certification?",
          a: "No. ESA cats do not need special training, registration, or certification under federal housing law. They provide emotional support through companionship. However, a person may need documentation from a healthcare professional to request housing accommodation if their disability-related need is not obvious.",
        },
        {
          q: "Can a Landlord Reject a Cat ESA Rental Because It Is Not Fully Trained?",
          a: "Not automatically. Under the [Fair Housing Act (FHA)](/blog/esa-guide/hud-guidance-for-emotional-support-animals/), a qualifying ESA is not treated like an ordinary pet. However, a [landlord may deny an accommodation](/blog/esa-guide/can-landlords-deny-emotional-support-animals/) in certain situations, such as when there is a genuine safety risk or a history of substantial property damage. A cat does not have to be perfectly trained to qualify as an ESA. However, the animal must be reasonably safe for other people, animals, and property.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "",
      faqSectionId: "faqs",
      bottomCta,
    },
    {
      id: "is-esa-letter-worth-it",
      slug: "is-esa-letter-worth-it",
      categorySlug: "esa-guide",
      url: "/blog/esa-guide/is-esa-letter-worth-it/",
      canonicalUrl: "https://myesatherapist.com/blog/esa-guide/is-esa-letter-worth-it/",
      schema: isEsaLetterWorthItSchema,
      title: "Is an ESA Letter Worth It? Cost vs Pet Rent and Deposits",
      cardTitle: "Is an ESA Letter Worth It? Cost vs Pet Rent and Deposits",
      metaTitle: "Is an ESA Letter Worth It? Cost vs. Pet Rent & Deposits - My ESA Therapist",
      metaDescription:
        "Is an ESA letter worth the cost? Compare ESA evaluation costs with pet rent, fees, and deposits, and see what the Fair Housing Act says.",
      ogTitle: "Is an ESA Letter Worth It? Cost vs. Pet Rent and Deposits",
      ogDescription:
        "Compare the cost of an ESA evaluation with pet rent, fees, and deposits over a year, and see what housing law says about ESA charges.",
      shortDescription:
        "An ESA letter can be worth the cost if you qualify for housing accommodation under the Fair Housing Act. It can save you money on monthly pet rent, one-time pet fees, and additional deposits. While an ESA evaluation may cost $100 to $500, the long-term rental savings can make it worthwhile. However, eligibility depends on a genuine disability-related need assessed by a licensed professional.",
      keyHighlights: [
        "Renters with pets often pay one-time pet fees, refundable pet deposits, and monthly pet rent.",
        "Under the Fair Housing Act, a landlord generally cannot charge those pet fees for an approved emotional support animal.",
        "An ESA letter is issued only after a licensed professional determines there is a disability-related need.",
        "An evaluation commonly costs $100 to $500 once, while pet rent is charged every month.",
        "A letter does not guarantee every housing request will be approved, and the tenant is still responsible for damage.",
      ],
      category: "ESA Guide",
      author: allyson,
      reviewedBy: { ...maxPhillips, date: publishedDec },
      publishDate: publishedDec,
      lastUpdated: publishedDec,
      cardImage: "/blog-images/is-esa-letter-worth-it/comparing-rent-and-an-esa-letter.webp",
      ...heroes,
      questionCallout: {
        question: "Do You Need a New ESA Letter to Avoid Pet Fees Every Time You Move to an Apartment?",
        answer:
          "No. You may be able to reuse your existing ESA letter when moving, as long as it still accurately supports your disability-related needs. However, you should submit a new accommodation request to your new landlord, who may review the documentation under applicable federal, state, and local laws. Pet fee protections can vary depending on those laws. Certain states may require a reassessment or an updated letter depending on the amount of time that has passed since the initial assessment.",
      },
      introParagraphs: [
        "Imagine a situation. There are two renters, Gloria and Essie, looking for a rental apartment in [New York](/esa-letter-new-york/). Both have their pets with them. They broke a deal at $1,500 rent per month. Everything seems fine until the lease comes in. Here is where things get interesting. Is an ESA letter worth it when one renter has to pay extra pet deposits while the other doesn't?",
        "Gloria's landlord allows pets, but the lease has additional charges. $300 one-time fee, $250 refundable pet deposit, and $40 monthly pet fee. On the other hand, Essie's landlord charged nothing extra. Same $1500 rent, same type of pet, but no fees, one-time deposits, or monthly rent. The difference? Essie had a mental health condition and a disability-related need for emotional support from her animal. After consulting a licensed mental health professional (LMHP), she learned that she qualified for an ESA, and a valid [ESA letter for housing](/esa-letter-for-housing/) was issued.",
        "Under the federal housing law, that changes how landlords can treat her animal. ESAs are not considered pets and therefore are not eligible for pet restrictions or pet fees. It is important to clarify whether an ESA letter is worth it financially. Let us look at the [ESA letter cost](/pricing/) vs pet rent to find out what is true!",
      ],
      introImage: {
        src: "/blog-images/is-esa-letter-worth-it/comparing-rent-and-an-esa-letter.webp",
        alt: "Is an ESA Letter Worth It? Cost vs Pet Rent and Deposits",
        width: 1600,
        height: 900,
        fullWidth: true,
      },
      tocItems: [
        { id: "petcharges", label: "What Pet Charges Do Renters Face When They Switch Properties with Their Pets?" },
        { id: "difference", label: "ESAs vs. Pets: Is There Any Difference?" },
        { id: "savemoney", label: "Can an ESA Letter Save Money on Rental Accommodation?" },
        { id: "finalthoughts", label: "The Final Verdict: Is an ESA Letter Actually Worth It?" },
        { id: "faqs", label: "Frequently Asked Questions" },
      ],
      sections: [
        {
          id: "petcharges",
          title: "What Pet Charges Do Renters Face When They Switch Properties with Their Pets?",
          paragraphs: [
            "Moving is a task, especially when somebody has a pet by their side. Moving with a pet means rent is not the only thing one has to take care of. Some landlords also charge pet fees, one-time deposits, and monthly rent on top of it. These charges, altogether, can add up a lot. Here is what renters commonly face:",
          ],
          subsections: [
            {
              title: "One-Time Deposits (Non-Refundable)",
              paragraphs: [
                "This is a flat one-time fee for allowing a pet in the unit, usually between $100 and $400. Landlords say it covers cleaning and maintenance. You don't get it back after moving out.",
              ],
            },
            {
              title: "Pet Deposits (Refundable)",
              paragraphs: [
                "This is taken in advance to prepare for any possible damage caused by the pet, like damaged furniture or stained carpets. It typically runs between $200 and $500. Note that it is returned if the unit is left in good condition.",
              ],
            },
            {
              title: "Monthly Pet Rent",
              paragraphs: [
                "This is one cost people often forget. Landlords typically charge $25 to $100 per pet each month. This could add a lot to the overall lease cost each year.",
                "Some landlords also ask for the following:",
              ],
              listItems: [
                "Pet screening fees",
                "Renter's insurance covering pet liability",
                "Proof of vaccination",
                "Payment to register your pet with the city or county",
                "Payment to create an online portal for your pet for the rental property, in case it gets lost",
              ],
              afterListParagraphs: [
                "These things are hidden, but these small costs can increase the overall budget.",
              ],
            },
          ],
        },
        {
          id: "difference",
          title: "ESAs vs. Pets: Is There Any Difference?",
          paragraphs: [
            "Yes. Although an emotional support animal can seem like a pet in everyday life, housing laws treat both differently. An ESA can be granted housing accommodation even in properties with no-pet policies.",
            "A regular pet is subject to the landlord's rules regarding pets. These could include rejections or extra fees, as we discussed earlier. On the other hand, ESAs have rights under the [Fair Housing Act (FHA)](https://www.hud.gov/helping-americans/fair-housing-act-overview). If a tenant has a disability and the animal helps with the challenges that come with that disability, the landlord generally cannot deny it and usually cannot charge any deposits or fees.",
            "But there is a catch. To be eligible for all this, you need an ESA letter. The letter will be issued by a licensed therapist or [other licensed mental health provider](/blog/esa-guide/who-can-write-an-esa-letter/). After a detailed assessment, the professional will determine whether the individual qualifies for an ESA. If it does, then only the letter can be issued, and you can move ahead to raise the accommodation request with your landlord.",
            "However, this does not mean that an ESA is exempt from every housing rule. If the ESA causes any damage to the property or safety concerns in the neighborhood, tenants have to stand up and take responsibility.",
          ],
        },
        {
          id: "savemoney",
          title: "Can an ESA Letter Save Money on Rental Accommodation?",
          paragraphs: [
            "Yes. If you qualify for an emotional support animal accommodation under the Fair Housing Act, you can avoid pet fees, deposits, or any extra costs. For someone who pays monthly fees, a one-time refundable deposit, or screening fees every 6 months, the overall cost can add up and be a heavy amount.",
          ],
          comparisonTable: {
            col1Header: "Expenses",
            col2Header: "Gloria (With a Pet)",
            col3Header: "Essie (With an Emotional Support Animal)",
            rows: [
              { mayDeny: "Monthly Rent", cannotDeny: "$1500", third: "$1500" },
              { mayDeny: "One-time Pet Fees", cannotDeny: "$300", third: "$0" },
              { mayDeny: "Refundable Pet Deposit", cannotDeny: "$250", third: "$0" },
              { mayDeny: "Monthly Pet Fees", cannotDeny: "$40", third: "$0" },
              { mayDeny: "First Month's Total", cannotDeny: "$2090", third: "$1500" },
              { mayDeny: "Total After 12 Months", cannotDeny: "$19030", third: "$18000" },
            ],
          },
          afterSubsectionsParagraphs: [
            "By this comparison, it is clear that the pet fees and deposits add up to a lot. In the long run, it can be a burden. However, there is an [ESA letter price](/pricing/). In the United States, it could cost anywhere between $100 and $500, depending on the provider and their process.",
            "Unlike monthly pet rent, this is generally a one-time expense. Once the evaluation is complete, there is no need to pay the same fees each month. Over the course of one year, this could make a huge difference financially.",
          ],
        },
      ],
      finalThoughts: {
        id: "finalthoughts",
        title: "The Final Verdict: Is an ESA Letter Actually Worth It?",
        paragraphs: [
          "It may be worth pursuing an ESA evaluation to determine if you have a genuine disability-related need for an ESA. While the evaluation comes with a cost, it saves you from recurring monthly fees and one-time deposits.",
          "As the comparison showed above, even a $40 monthly pet fee adds up to $480 over a year. Add a one-time pet fee and pet screening cost, and the expenses can become even higher. An [online ESA letter](/esa-letter-online/) could cost between $100 and $500, but it is a one-time assessment expense rather than a monthly rental charge.",
          "If you are considering an ESA for housing accommodations, start by understanding your eligibility and speaking with a licensed mental health professional (LMHP). However, remember that a mental health diagnosis alone is not enough. An LMHP has to assess you and your disability symptoms and the animal's role in managing your symptoms and confirm it as being a helpful part of your treatment plan. Also, the letter does not guarantee that every housing accommodation request will be approved.",
          "Disclaimer: This content is for informative purposes only and is not legal or financial advice. Laws and fees vary by state and landlord",
        ],
      },
      faqs: [
        {
          q: "Can an ESA letter save money on a short-term rental?",
          a: "Yes, it can. The savings depend on how long you stay, the property's pet charges, and the ESA evaluation cost. For a short lease, the ESA savings may be smaller than they would be over a year. However, remember that you can take your ESA letter with you when you move and apply for housing accommodations with a new landlord.",
        },
        {
          q: "What happens to the existing pet deposit if an ESA accommodation is approved?",
          a: "If you have already paid a pet deposit, ask your landlord to review the charge after approving your accommodation request. Pet deposits cannot be imposed for an ESA generally, but how an existing payment is handled depends on the circumstances and current state law and landlord policies.",
        },
        {
          q: "Does an ESA letter save money on pet screening fees too?",
          a: "Generally, landlords are not allowed to charge a pet screening fee just because the animal is an ESA. However, a housing provider can still request reliable documentation showing the animal is an ESA.",
        },
        {
          q: "Does an ESA letter reduce the security deposit for an apartment?",
          a: "An approved ESA accommodation request generally means the landlord cannot charge an additional deposit for the animal. However, the tenant may still have to pay the ordinary security deposit required of other renters.",
        },
        {
          q: "Is an ESA letter a one-time investment for housing?",
          a: "The ESA evaluation is usually a one-time expense, depending on your state and local laws. But there is no universal guarantee that one letter will fulfill every housing provider's requirements indefinitely. Usually there is no expiration date for an ESA letter, but landlords may ask for [updated documentation](/esa-letter-renewal/) issued within the last 12 months to ensure the letter accurately reflects an individual's disability needs.",
        },
      ],
      faqSectionTitle: "Frequently Asked Questions",
      faqSectionSubtitle: "",
      faqSectionId: "faqs",
      bottomCta,
    },
  ];
}
