const POST = "https://myesatherapist.com/blog/esa-training/emotional-support-cat-training";

export const emotionalSupportCatTrainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://myesatherapist.com/#organization",
      "name": "My ESA Therapist",
      "url": "https://myesatherapist.com/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://myesatherapist.com/#logo",
        "url": "https://myesatherapist.com/images/logo/my-esa-therapist-logo.webp",
        "contentUrl": "https://myesatherapist.com/images/logo/my-esa-therapist-logo.webp",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://myesatherapist.com/#website",
      "url": "https://myesatherapist.com/",
      "name": "My ESA Therapist",
      "publisher": { "@id": "https://myesatherapist.com/#organization" },
      "inLanguage": "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://myesatherapist.com/contributors/allyson-valley/#person",
      "name": "Allyson Valley",
      "url": "https://myesatherapist.com/contributors/allyson-valley/",
      "image": {
        "@type": "ImageObject",
        "url": "https://myesatherapist.com/images/authors/allyson-valley-profile-image.webp",
      },
      "jobTitle": "Mental Health Writer & Research Contributor",
      "worksFor": { "@id": "https://myesatherapist.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://www.linkedin.com/in/max-phillips-883485a5/",
      "name": "Max Phillips",
      "url": "https://www.linkedin.com/in/max-phillips-883485a5/",
      "image": {
        "@type": "ImageObject",
        "url": "https://myesatherapist.com/images/authors/max-phillips-image.webp",
      },
      "honorificSuffix": "MSW, LCSW",
      "jobTitle": "Licensed Clinical Social Worker",
    },
    {
      "@type": "ImageObject",
      "@id": `${POST}/#primaryimage`,
      "url": "https://myesatherapist.com/images/blog/og/emotional-support-cat-training.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/emotional-support-cat-training.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": `${POST}/#webpage`,
      "url": `${POST}/`,
      "name": "Emotional Support Cat Training: Litter, Scratching & Handling - My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": { "@id": `${POST}/#primaryimage` },
      "mainEntity": { "@id": `${POST}/#article` },
      "breadcrumb": { "@id": `${POST}/#breadcrumb` },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": `${POST}/#article`,
      "url": `${POST}/`,
      "mainEntityOfPage": { "@id": `${POST}/#webpage` },
      "headline": "Training an Emotional Support Cat: Litter, Scratching, and Handling",
      "description":
        "Learn how to train an emotional support cat: litter habits, stopping furniture scratching, and gentle handling. Easy positive-reinforcement tips.",
      "image": { "@id": `${POST}/#primaryimage` },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "author": { "@id": "https://myesatherapist.com/contributors/allyson-valley/#person" },
      "reviewedBy": { "@id": "https://www.linkedin.com/in/max-phillips-883485a5/" },
      "publisher": { "@id": "https://myesatherapist.com/#organization" },
      "articleSection": "ESA Training",
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${POST}/#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Training", item: "https://myesatherapist.com/blog/esa-training/" },
        { "@type": "ListItem", position: 4, name: "Training an Emotional Support Cat", item: `${POST}/` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${POST}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can an Older Cat Be Trained as an ESA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Older cats can learn new habits and routines too. They may need more time to adjust, but with patience and positive reinforcement, they can improve their litter habits, scratching behavior, and comfort with handling.",
          },
        },
        {
          "@type": "Question",
          "name": "How Long Does It Take to Train an Emotional Support Cat?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no set timeline. Some cats pick up new habits within days, while others may take several weeks or longer. Age, personality, past experiences, and home environment can all affect how quickly a cat learns.",
          },
        },
        {
          "@type": "Question",
          "name": "Can an ESA Cat Be Left Alone in an Apartment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Cats can stay alone for some time as long as their needs are taken care of. Adult cats can usually manage a working day with food, water, and a clean box, but kittens and seniors need more frequent care. How long they can stay alone depends on their age, health, and individual needs. Check with your vet to learn more about how to leave your ESA cat alone.",
          },
        },
        {
          "@type": "Question",
          "name": "Do ESA Cats Need Special Training or Certification?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. ESA cats do not need special training, registration, or certification under federal housing law. They provide emotional support through companionship. However, a person may need documentation from a healthcare professional to request housing accommodation if their disability-related need is not obvious.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a Landlord Reject a Cat ESA Rental Because It Is Not Fully Trained?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not automatically. Under the Fair Housing Act (FHA), a qualifying ESA is not treated like an ordinary pet. However, a landlord may deny an accommodation in certain situations, such as when there is a genuine safety risk or a history of substantial property damage. A cat does not have to be perfectly trained to qualify as an ESA. However, the animal must be reasonably safe for other people, animals, and property.",
          },
        },
      ],
    },
  ],
};
