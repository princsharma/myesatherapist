export const esaLetterFromTherapistSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-letter-from-your-therapist.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-letter-from-your-therapist.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/",
      "name": "Can You Get an ESA Letter From Your Own Therapist? - My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#breadcrumb" },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#webpage",
      },
      "headline": "Already Have a Therapist? How an ESA Evaluation Works Alongside Your Care",
      "description":
        "Already in therapy? See how your therapist can evaluate you for an ESA without changing your treatment, and what happens if they can't write the letter.",
      "image": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#primaryimage" },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "author": { "@id": "https://myesatherapist.com/contributors/allyson-valley/#person" },
      "reviewedBy": { "@id": "https://www.linkedin.com/in/max-phillips-883485a5/" },
      "publisher": { "@id": "https://myesatherapist.com/#organization" },
      "articleSection": "ESA Guide",
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "Already Have a Therapist?",
          item: "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-from-your-therapist/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does my therapist need to specialize in emotional support animals to write an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Your therapist does not need a specific specialization in ESAs. However, they must have the appropriate professional license, meet applicable state requirements, and be qualified to assess your mental health needs. Therapists may refuse to write an ESA letter if they do not have training to conduct ESA evaluations or write the subsequent approval letter.",
          },
        },
        {
          "@type": "Question",
          "name": "Will my therapist need to contact my landlord before issuing an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Your therapist does not need to contact your landlord before issuing your ESA letter. You are responsible for submitting the letter to your landlord when requesting reasonable accommodation. Your therapist should reach out to you first if your landlord contacts them for further information.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA letter expire if I continue seeing the same therapist?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. There is no federal expiration date for ESA letters, but landlords may ask for current documentation issued within the past 12 months and some state rules apply. Check your state's rules and ask your housing provider.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I get an ESA letter for more than one emotional support animal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It may be possible, but each animal must be individually assessed, and a housing provider can still evaluate each request. State laws may apply, and each animal should be considered as part of your individual assessment.",
          },
        },
        {
          "@type": "Question",
          "name": "Is it mandatory to get an ESA letter from the therapist I am currently seeing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You can consult another qualified, state-licensed mental health professional who meets your state's requirements. You are not required to obtain an ESA letter from your existing therapist. Depending on the state and the ESA assessor's policies, your ESA provider may reach out to your regular therapy provider for consultation. This needs your written consent.",
          },
        },
      ],
    },
  ],
};
