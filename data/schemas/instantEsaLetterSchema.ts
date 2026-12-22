export const instantEsaLetterSchema = {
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
        "contentUrl": "https://myesatherapist.com/images/logo/my-esa-therapist-logo.webp"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://myesatherapist.com/#website",
      "url": "https://myesatherapist.com/",
      "name": "My ESA Therapist",
      "publisher": {
        "@id": "https://myesatherapist.com/#organization"
      },
      "inLanguage": "en-US"
    },
    {
      "@type": "Person",
      "@id": "https://myesatherapist.com/contributors/allyson-valley/#person",
      "name": "Allyson Valley",
      "url": "https://myesatherapist.com/contributors/allyson-valley/",
      "image": {
        "@type": "ImageObject",
        "url": "https://myesatherapist.com/images/authors/allyson-valley-profile-image.webp"
      },
      "jobTitle": "Mental Health Writer & Research Contributor",
      "worksFor": {
        "@id": "https://myesatherapist.com/#organization"
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.linkedin.com/in/max-phillips-883485a5/",
      "name": "Max Phillips",
      "url": "https://www.linkedin.com/in/max-phillips-883485a5/",
      "image": {
        "@type": "ImageObject",
        "url": "https://myesatherapist.com/images/authors/max-phillips-image.webp"
      },
      "honorificSuffix": "MSW, LCSW",
      "jobTitle": "Licensed Clinical Social Worker"
    },
    {
      "@type": "ImageObject",
      "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/instant-esa-letter.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/instant-esa-letter.webp",
      "width": 1200,
      "height": 630
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/",
      "name": "Instant ESA Letter: Is Same-Day Approval Legit? - My ESA Therapist",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website"
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#primaryimage"
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#article"
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#breadcrumb"
      },
      "datePublished": "2026-12-22",
      "dateModified": "2026-12-22",
      "inLanguage": "en-US"
    },
    {
      "@type": [
        "Article",
        "BlogPosting"
      ],
      "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#webpage"
      },
      "headline": "Instant ESA Letters: Why Same-Day Approval Is a Red Flag",
      "description": "Are instant ESA letters legit? Learn why guaranteed same-day approval is a red flag, how real evaluations work, and what to check before you pay.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#primaryimage"
      },
      "datePublished": "2026-12-22",
      "dateModified": "2026-12-22",
      "author": {
        "@id": "https://myesatherapist.com/contributors/allyson-valley/#person"
      },
      "reviewedBy": {
        "@id": "https://www.linkedin.com/in/max-phillips-883485a5/"
      },
      "publisher": {
        "@id": "https://myesatherapist.com/#organization"
      },
      "articleSection": "ESA Guide",
      "inLanguage": "en-US"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://myesatherapist.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://myesatherapist.com/blog/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "ESA Guide",
          "item": "https://myesatherapist.com/blog/esa-guide/"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Instant ESA Letters",
          "item": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/instant-esa-letter/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I get the same-day ESA letter legally?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. It may be possible to receive an ESA letter on the same day if a licensed mental health professional has completed an evaluation and determines that the individual qualifies for an ESA. Same-day delivery alone does not establish legitimacy; rather, receiving an ESA letter without any formal evaluation is where you may run into trouble."
          }
        },
        {
          "@type": "Question",
          "name": "Is an online questionnaire enough to get ESA letter approval?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An ESA questionnaire alone just collects information to start an assessment process. A licensed mental health professional must review the individual’s circumstances and make an independent decision about eligibility. This often includes meeting for a formal evaluation with an evaluating clinician."
          }
        },
        {
          "@type": "Question",
          "name": "Is an in-person appointment necessary to get an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not always. An in-person appointment is not always necessary. However, the evaluating professional must have sufficient information and personal knowledge of the individual’s circumstances to make a clinical decision. State-specific requirements may also apply."
          }
        },
        {
          "@type": "Question",
          "name": "Are instant ESA letter websites legitimate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends. Not all instant ESA letter websites are legitimate. Be cautious of services that guarantee approval, issue documentation automatically after payment, or do not have any professional evaluation as part of the approval process."
          }
        }
      ]
    }
  ]
};
