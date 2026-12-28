export const esaForOcdSchema = {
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
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-for-ocd.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-for-ocd.webp",
      "width": 1200,
      "height": 630
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#webpage",
      "url": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/",
      "name": "ESA for OCD: Can an Emotional Support Animal Help? - My ESA Therapist",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website"
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#primaryimage"
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#article"
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#breadcrumb"
      },
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "inLanguage": "en-US"
    },
    {
      "@type": [
        "Article",
        "BlogPosting"
      ],
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#article",
      "url": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#webpage"
      },
      "headline": "ESA for OCD: Can an Emotional Support Animal Help?",
      "description": "Can an ESA help with OCD? See what an emotional support animal can and can't do, how eligibility works, and why it doesn't replace ERP or medication.",
      "image": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#primaryimage"
      },
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "author": {
        "@id": "https://myesatherapist.com/contributors/allyson-valley/#person"
      },
      "reviewedBy": {
        "@id": "https://www.linkedin.com/in/max-phillips-883485a5/"
      },
      "publisher": {
        "@id": "https://myesatherapist.com/#organization"
      },
      "articleSection": "Qualifying Conditions",
      "inLanguage": "en-US"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#breadcrumb",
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
          "name": "Qualifying Conditions",
          "item": "https://myesatherapist.com/blog/qualifying-conditions/"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "ESA for OCD: Can an Emotional Support Animal Help?",
          "item": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-ocd/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does OCD medication or therapy affect ESA eligibility?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Taking medication or attending therapy does not automatically affect ESA eligibility. A licensed mental health professional assesses your symptoms and disability-related need to determine whether you are eligible for an ESA or not. They may ask questions about prior and current treatment as they conceptualize your case."
          }
        },
        {
          "@type": "Question",
          "name": "Can you get an ESA for OCD without a diagnosis?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You need a disability-related need for the animal, which an LMHP assesses. A diagnosis alone does not establish eligibility; a diagnosis is just one required component to be granted an ESA."
          }
        },
        {
          "@type": "Question",
          "name": "What questions are asked in an ESA assessment for OCD?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A mental health professional may ask about your OCD symptoms, including exploring your intrusive thoughts, identifying your compulsive behaviors, difficulties and daily challenges, current and prior treatment, and how an animal may support your emotional well-being."
          }
        },
        {
          "@type": "Question",
          "name": "Which is the best ESA for someone with OCD?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no single best ESA for OCD. The right animal depends on the person, including your emotional needs, daily lifestyle, preferences, and the type of animal companionship that provides you comfort and support."
          }
        },
        {
          "@type": "Question",
          "name": "What if you misrepresent an ESA for OCD?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Misrepresenting a disability or an ESA need to obtain housing accommodations may result in legal consequences under applicable state laws. Penalties vary by state and may include fines or legal actions."
          }
        }
      ]
    }
  ]
};
