export const esaLetterScamsSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-letter-scams.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-letter-scams.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/",
      "name": "ESA Letter Scams: 10 Red Flags to Watch For | My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#breadcrumb" },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#webpage",
      },
      "headline": "ESA Letter Scams: 10 Red Flags to Watch For",
      "description":
        "Not sure if an ESA website is legit? Check these 10 red flags, learn how to verify a provider's license, and see how to get a real ESA letter.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#primaryimage",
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "ESA Letter Scams: 10 Red Flags to Watch For",
          item: "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-letter-scams/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can I tell if an ESA letter is real or fake?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A real letter comes from a licensed professional and includes their license number, state of licensure, signature, and date. A fake ESA letter has no verifiable license or real evaluation information included. Check the license on your state board's website.",
          },
        },
        {
          "@type": "Question",
          "name": "Is an instant ESA letter legit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not. An instant ESA letter with no evaluation by a licensed professional is a major ESA letter scam red flag. Legitimate services can typically deliver a signed letter within 24 to 48 hours after a real evaluation.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need to register my emotional support animal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. There is no official national ESA registry, so any site selling registrations, certificates, or ID cards is running an ESA registry scam or ESA certificate scam. Landlords don't require them. Some landlords may require you to register your pet or ESA in an online portal for renters; this is different.",
          },
        },
        {
          "@type": "Question",
          "name": "What should I do if I already paid for a fake ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ask for a refund in writing, then dispute the charge with your bank or card company. Report the site to the FTC (ReportFraud.ftc.gov) and your state attorney general, and get a valid letter from a licensed provider. You can also leave a review on Google or social media warning others of the scam.",
          },
        },
        {
          "@type": "Question",
          "name": "Can my landlord check if my ESA letter is fake?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Landlords can verify the provider's license, and a fake letter can get your request denied. In some states, misrepresenting a pet as an assistance animal can also lead to legal penalties and fees.",
          },
        },
      ],
    },
  ],
};
