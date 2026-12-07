export const esaPublicAccessSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-public-access-rights.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-public-access-rights.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/",
      "name": "Can ESAs Go Everywhere? Stores, Restaurants & Public Access - My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#breadcrumb" },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#webpage",
      },
      "headline": "Can ESAs Go Everywhere? Stores, Restaurants, and Public Access",
      "description":
        "Taking your ESA out? See what the law says about ESAs in stores, restaurants, and public places, and why an ESA letter doesn't guarantee entry.",
      "image": { "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#primaryimage" },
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "Can ESAs Go Everywhere?",
          item: "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-public-access-rights/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I take my ESA to Walmart?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Walmart does not generally allow ESAs in its stores. According to Walmart's animal policy, it allows service animals that are recognized under the Americans with Disabilities Act (ADA), but does not allow pets or ESAs. Check Walmart's current policy or ask your local store before you go.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I be fined for taking my ESA into a place that does not allow pets?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends. You are not automatically subject to a fine simply because you entered a business with an ESA. However, the establishment can ask you to leave if that place does not allow ESAs or pets on its premises. If you refuse to leave, you could face consequences for trespassing under the applicable state or local laws.",
          },
        },
        {
          "@type": "Question",
          "name": "Can a public establishment ask for my ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A public establishment may ask for your ESA letter. However, an ESA letter does not guarantee access to public places. For trained service animals, businesses cannot generally require a letter or other documentation as a condition of entry. But for emotional support animals, which are not treated the same as a service animal, it is up to the establishment whether to allow or disallow entry. Remember, it is best to call the business beforehand and ask about their animal policies.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I file a complaint if a business does not allow my ESA on its premises?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can contact the business or relevant state or local agency if you think the refusal violates the applicable law. However, denying entry to an ESA is usually not a violation under federal law, because ESAs do not have federal public access rights. Some state or local rules may differ. Contact a local disability rights organization or a disability attorney if you have questions.",
          },
        },
        {
          "@type": "Question",
          "name": "Are ESAs allowed at workspaces?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ESAs may be allowed in workplaces as reasonable accommodation for employees with disabilities. Under the ADA, employers must consider accommodation requests individually but may deny them if they cause undue hardship on the business itself. An ESA letter can, of course, support the work accommodation request, but approval is not guaranteed.",
          },
        },
      ],
    },
  ],
};
