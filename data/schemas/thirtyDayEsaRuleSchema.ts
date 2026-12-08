export const thirtyDayEsaRuleSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/30-day-esa-letter-rule.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/30-day-esa-letter-rule.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/",
      "name": "30-Day ESA Letter Rule: Which States Require It? (2026 Guide) - My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#breadcrumb" },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#webpage",
      },
      "headline": "The 30-Day ESA Letter Rule: Which States Require a 30-Day Provider Relationship?",
      "description":
        "Do you have to wait 30 days for an ESA letter? See which states require a 30-day provider relationship and what each state's law says.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#primaryimage",
      },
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
      "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "The 30-Day ESA Letter Rule",
          item: "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/30-day-esa-letter-rule/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does the 30-day rule mean you need 30 therapy sessions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The requirement generally concerns the length of the provider relationship, not 30 separate appointments. Louisiana is an exception in that it specifically requires at least two sessions.",
          },
        },
        {
          "@type": "Question",
          "name": "Can You Get an ESA Letter Without Waiting 30 Days?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not in specific states. In California, Arkansas, Iowa, Louisiana, and Montana, providers must meet the applicable 30-day relationship requirements before issuing ESA documentation. The exact requirements vary by state, so check your state's rules before starting the process.",
          },
        },
        {
          "@type": "Question",
          "name": "Does the 30-day ESA rule apply to online evaluations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Online evaluations can be used where permitted by state law and professional licensing requirements. Louisiana expressly allows remote sessions. The provider must still meet the applicable relationship, evaluation, and documentation requirements. For an online evaluation, the software must have audio-video capabilities and be HIPAA-compliant to ensure privacy and confidentiality.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA letter automatically qualify someone for housing protection?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An ESA letter does not automatically guarantee approval of a housing accommodation. The individual must have a qualifying disability-related need, and the request is subject to applicable fair housing requirements. The Fair Housing Act provides the federal framework for reasonable accommodation requests involving assistance animals.",
          },
        },
      ],
    },
  ],
};
