export const moreThanOneEsaSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/more-than-one-esa.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/more-than-one-esa.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/",
      "name": "ESA Letter for Multiple Pets: Can You Have 2 ESAs? - My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#breadcrumb" },
      "datePublished": "2026-12-16",
      "dateModified": "2026-12-16",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#webpage",
      },
      "headline": "Can You Have More Than One ESA? Multiple Emotional Support Animals and Documentation",
      "description":
        "Can you have more than one ESA? See how housing law treats multiple emotional support animals and what documentation each animal needs.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#primaryimage",
      },
      "datePublished": "2026-12-16",
      "dateModified": "2026-12-16",
      "author": { "@id": "https://myesatherapist.com/contributors/allyson-valley/#person" },
      "reviewedBy": { "@id": "https://www.linkedin.com/in/max-phillips-883485a5/" },
      "publisher": { "@id": "https://myesatherapist.com/#organization" },
      "articleSection": "ESA Guide",
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "Can You Have More Than One ESA?",
          item: "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-for-multiple-pets/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I have two emotional support animals in one apartment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if a licensed provider documents a disability-related need for each animal and the landlord has no valid reason to deny a specific animal. The landlord can review each animal individually.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need a separate ESA letter for each animal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. One letter can cover more than one animal, as long as it clearly identifies each animal and explains the disability-related need for each. Some landlords may prefer separate letters, so ask what they expect.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a landlord limit me to one ESA because of a pet policy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A general pet limit does not automatically apply to a reasonable accommodation request under the Fair Housing Act. However, a housing provider may evaluate whether the requested accommodation is necessary and reasonable based on the individual circumstances and applicable law.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I add a second ESA later?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. If your needs change, talk with your provider about whether updated documentation makes sense for you and your situation. Then submit a new accommodation request to your housing provider before the animal moves into the property with you.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA registry help with multiple animals?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An online registration or certificate does not independently establish a disability-related need for multiple animals. Documentation should come from an appropriate healthcare provider and provide sufficient information to support the accommodation request.",
          },
        },
      ],
    },
  ],
};
