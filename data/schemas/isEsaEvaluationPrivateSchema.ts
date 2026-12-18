export const isEsaEvaluationPrivateSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/is-esa-evaluation-private.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/is-esa-evaluation-private.webp",
      "width": 1200,
      "height": 630,
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/",
      "name": "Is Your ESA Evaluation Private? What HIPAA Protects - My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#breadcrumb" },
      "datePublished": "2026-12-18",
      "dateModified": "2026-12-18",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#webpage",
      },
      "headline": "Is My ESA Evaluation Private? HIPAA and What Landlords See",
      "description":
        "Worried about privacy in an ESA evaluation? Learn how HIPAA applies, what you can share with a landlord, and what to ask your provider.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#primaryimage",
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
      "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Guide", item: "https://myesatherapist.com/blog/esa-guide/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "Is My ESA Evaluation Private?",
          item: "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/is-esa-evaluation-private/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Are my answers during ESA evaluation recorded?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This depends on your ESA evaluation provider. They may keep written notes or electronic records, but you can ask if audio or video sessions are recorded. You may have to sign a consent form for any recording, including AI notetakers.",
          },
        },
        {
          "@type": "Question",
          "name": "Who can access my ESA evaluation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, only authorized healthcare professionals or staff involved in your care or records can access this information. Other disclosures may require your permission or must fall under a legal limit of confidentiality.",
          },
        },
        {
          "@type": "Question",
          "name": "Can my ESA evaluation answers be shared with the landlord without my consent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A HIPAA-covered provider generally needs your written permission to share your health information with a landlord. Some legal exceptions may apply. A landlord’s request for an ESA letter does not automatically provide access to your evaluation answers.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I withdraw my consent to share my information after the ESA evaluation is completed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can usually withdraw your HIPAA authorization in writing. However, withdrawing consent does not undo disclosures already made with your permission. Typically, written consents to disclose healthcare information expire within one year of signing, unless otherwise specified.",
          },
        },
        {
          "@type": "Question",
          "name": "Can my ESA evaluation provider use my information for marketing purposes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A HIPAA-covered provider generally needs your written permission to use or share your health information for marketing purposes. Check the provider’s privacy policy for details.",
          },
        },
        {
          "@type": "Question",
          "name": "Does deleting my online ESA account delete my evaluation records?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not. State laws set minimum periods for maintaining medical records, so deleting an account will not erase your evaluation records.",
          },
        },
        {
          "@type": "Question",
          "name": "Does my ESA evaluation privacy change if I move to another state?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Moving to another state does not make your ESA evaluation records public automatically. However, state privacy laws and record-keeping rules may affect how your provider handles these records moving forward.",
          },
        },
      ],
    },
  ],
};
