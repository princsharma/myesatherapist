const POST = "https://myesatherapist.com/blog/esa-guide/is-esa-letter-worth-it";

export const isEsaLetterWorthItSchema = {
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
      "url": "https://myesatherapist.com/images/blog/og/is-esa-letter-worth-it.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/is-esa-letter-worth-it.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": `${POST}/#webpage`,
      "url": `${POST}/`,
      "name": "Is an ESA Letter Worth It? Cost vs. Pet Rent & Deposits - My ESA Therapist",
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
      "headline": "Is an ESA Letter Worth It? Cost vs Pet Rent and Deposits",
      "description":
        "Is an ESA letter worth the cost? Compare ESA evaluation costs with pet rent, fees, and deposits, and see what the Fair Housing Act says.",
      "image": { "@id": `${POST}/#primaryimage` },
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
      "@id": `${POST}/#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        { "@type": "ListItem", position: 4, name: "Is an ESA Letter Worth It?", item: `${POST}/` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${POST}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can an ESA letter save money on a short-term rental?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, it can. The savings depend on how long you stay, the property's pet charges, and the ESA evaluation cost. For a short lease, the ESA savings may be smaller than they would be over a year. However, remember that you can take your ESA letter with you when you move and apply for housing accommodations with a new landlord.",
          },
        },
        {
          "@type": "Question",
          "name": "What happens to the existing pet deposit if an ESA accommodation is approved?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If you have already paid a pet deposit, ask your landlord to review the charge after approving your accommodation request. Pet deposits cannot be imposed for an ESA generally, but how an existing payment is handled depends on the circumstances and current state law and landlord policies.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA letter save money on pet screening fees too?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally, landlords are not allowed to charge a pet screening fee just because the animal is an ESA. However, a housing provider can still request reliable documentation showing the animal is an ESA.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA letter reduce the security deposit for an apartment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An approved ESA accommodation request generally means the landlord cannot charge an additional deposit for the animal. However, the tenant may still have to pay the ordinary security deposit required of other renters.",
          },
        },
        {
          "@type": "Question",
          "name": "Is an ESA letter a one-time investment for housing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The ESA evaluation is usually a one-time expense, depending on your state and local laws. But there is no universal guarantee that one letter will fulfill every housing provider's requirements indefinitely. Usually there is no expiration date for an ESA letter, but landlords may ask for updated documentation issued within the last 12 months to ensure the letter accurately reflects an individual's disability needs.",
          },
        },
      ],
    },
  ],
};
