export const canLandlordContactTherapistSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/can-landlord-contact-therapist-verify-esa-letter.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/can-landlord-contact-therapist-verify-esa-letter.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/",
      "name": "ESA Letter Verification: Can a Landlord Call Your Therapist? | My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#primaryimage",
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#article",
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#breadcrumb",
      },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#webpage",
      },
      "headline": "Can a Landlord Contact Your Therapist to Verify an ESA Letter?",
      "description":
        "Can a landlord call your therapist about your ESA letter? Learn what they can verify, what HIPAA protects, and how to handle verification requests.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#primaryimage",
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
      "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "Can a Landlord Contact Your Therapist?",
          item: "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/can-landlord-contact-therapist-verify-esa-letter/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can a Landlord Reject an ESA Letter Without Calling the Therapist?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A landlord does not have to contact a therapist to evaluate an ESA request. They can review the documentation provided and determine whether it contains reliable information supporting the accommodation. They may request additional relevant information if necessary.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a Landlord Require an ESA Letter From a Therapist in the Same State?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not automatically. The Fair Housing Act does not establish a universal rule requiring every ESA letter to come from a healthcare professional located in the tenant's state. However, the professional must have appropriate qualifications and comply with applicable state licensing requirements.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a Landlord Charge a Pet Deposit While Checking an ESA Letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally, no. A qualifying assistance animal is not treated as an ordinary pet under the FHA. Housing providers generally cannot charge pet deposits, pet fees, or additional pet rent for an assistance animal, including while evaluating a reasonable accommodation request.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA Letter Expire After 12 Months?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no universal federal FHA rule requiring every ESA letter to be renewed annually. However, a housing provider may request updated information in certain circumstances when reasonably necessary to evaluate an accommodation request. State and local requirements may also differ.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a Landlord Ask for a Copy of My ESA Letter Again?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A landlord may ask for relevant documentation if they reasonably need it to evaluate an accommodation request. However, they should not repeatedly demand unnecessary information or use documentation requests to delay or discourage a qualifying accommodation.",
          },
        },
      ],
    },
  ],
};
