export const whatIsAnEsaLetterSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/what-is-an-esa-letter.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/what-is-an-esa-letter.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/",
      "name": "What Is an ESA Letter? Who Needs One & What It Covers",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#breadcrumb" },
      "datePublished": "2026-12-16",
      "dateModified": "2026-12-16",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#webpage",
      },
      "headline": "ESA Letter Explained: What It Is, Who Needs One, and What It Covers",
      "description":
        "ESA letter explained: what it is, what it includes, who may need one, and how it differs from an ESA registration or service dog documentation.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#primaryimage",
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
      "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "What Is an ESA Letter?",
          item: "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/what-is-an-esa-letter/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long is an ESA letter valid?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no fixed expiration date for an ESA letter under the Fair Housing Act (FHA). Landlords may ask for reliable, current documentation, and requirements can vary. Check FHA guidance and your state's rules. Reach out to a local disability rights organization for further guidance and support.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I move to another state during an ESA evaluation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If you move to any other state during your ESA evaluation, you must inform your evaluating professional. They should be licensed in the state you are moving to for the ESA letter to be issued. Licensing information varies by state, so they will check whether they can continue the ESA evaluation or refer you to a new professional for your ESA evaluation. Some healthcare providers are licensed in multiple states to help alleviate issues such as this.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I take my ESA to public places if I have an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An ESA letter does not give public access rights to emotional support animals under the Americans with Disabilities Act (ADA). You generally cannot take your ESA to stores, restaurants, or other public places. Check the rules of each place and your state before taking your ESA out. See the ADA's guidance on service animals.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a landlord reject an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A landlord generally cannot reject an ESA accommodation request simply because of a no-pets policy. However, they may deny it if the request does not meet FHA requirements, the animal poses a direct threat to others, or causes an undue financial burden on the landlord.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I use the same ESA letter for a new apartment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly. A new housing provider may accept the same letter if it is current and still reflects your need, but they may ask for updated documentation. The new housing provider may review the letter as a part of your reasonable accommodation request.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA letter apply to all types of housing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Under the Fair Housing Act (FHA), an ESA letter may apply to almost all types of housing, but certain exceptions could exist. These include owner-occupied buildings with four or fewer units and certain single-family homes rented directly by the owner without involving a real estate agent.",
          },
        },
      ],
    },
  ],
};
