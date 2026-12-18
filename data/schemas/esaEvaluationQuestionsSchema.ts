export const esaEvaluationQuestionsSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-evaluation-questions.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-evaluation-questions.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/",
      "name": "ESA Evaluation Questions: What Clinicians May Ask You | My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#breadcrumb" },
      "datePublished": "2026-12-18",
      "dateModified": "2026-12-18",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#webpage",
      },
      "headline": "What to Expect in an ESA Evaluation: Questions Clinicians Ask",
      "description":
        "Nervous about your ESA evaluation? Learn what clinicians may ask, how long it takes, and how to prepare for an online appointment.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#primaryimage",
      },
      "datePublished": "2026-12-18",
      "dateModified": "2026-12-18",
      "author": { "@id": "https://myesatherapist.com/contributors/allyson-valley/#person" },
      "reviewedBy": { "@id": "https://www.linkedin.com/in/max-phillips-883485a5/" },
      "publisher": { "@id": "https://myesatherapist.com/#organization" },
      "articleSection": "ESA Guide",
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "What to Expect in an ESA Evaluation",
          item: "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-evaluation-questions/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you require a mental health diagnosis for an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A formal diagnosis may help the clinician to understand your condition, but having a diagnosis alone does not guarantee ESA eligibility. The professional must assess whether you have a qualifying disability and a disability-related need for an emotional support animal.",
          },
        },
        {
          "@type": "Question",
          "name": "How long does an ESA evaluation take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The duration can vary depending on your circumstances and the information required by the clinician. Some evaluations may take around 30 to 90 minutes while others may require more time.",
          },
        },
        {
          "@type": "Question",
          "name": "Can you get an ESA letter after one appointment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your state and the clinician. In certain states, like Iowa, Arkansas, California, Louisiana, and Montana, a 30-day established client-provider relationship is mandatory. Some states also require a minimum number of appointments. Check the state laws and your provider for more detailed information.",
          },
        },
        {
          "@type": "Question",
          "name": "What happens if the clinician does not approve your ESA request?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If the clinician determines that an ESA letter is not appropriate for your situation, they should explain the reason for their decision. You can also ask about other support options that could help with your mental health needs.",
          },
        },
        {
          "@type": "Question",
          "name": "Can you choose which pet to include in your ESA evaluation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can discuss the animal you feel provides you with emotional support. The clinician will assess your needs and determine whether recommending that particular animal is appropriate for your disability treatment plan.",
          },
        },
      ],
    },
  ],
};
