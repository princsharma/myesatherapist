export const esaForAutismSchema = {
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
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-for-autism.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-for-autism.webp",
      "width": 1200,
      "height": 630
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#webpage",
      "url": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/",
      "name": "Emotional Support Animals for Autism: What to Know | My ESA Therapist",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website"
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#primaryimage"
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#article"
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#breadcrumb"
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
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#article",
      "url": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#webpage"
      },
      "headline": "ESA for Autism: Eligibility, Benefits, and Housing Rights",
      "description": "An ESA may offer comfort for anxiety and sensory stress in autism. Learn who may qualify, how a licensed professional decides, and what housing law covers.",
      "image": {
        "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#primaryimage"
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
      "articleSection": "Qualifying Conditions",
      "inLanguage": "en-US"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#breadcrumb",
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
          "name": "ESA for Autism",
          "item": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/qualifying-conditions/esa-for-autism/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What animals can qualify as an ESA for autism?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dogs and cats for autism are common, but other domesticated animals may also provide emotional support. The suitability of an animal depends on the individual’s needs and circumstances. However, the animal must be reasonable for the housing situation, and unusual species may face more scrutiny."
          }
        },
        {
          "@type": "Question",
          "name": "Can an ESA help with sensory overload in autism?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An ESA may provide comfort during stressful moments for some autistic individuals. However, some animals or physical contact may cause discomfort. It depends on the individual, their sensory difficulties, and their animal."
          }
        },
        {
          "@type": "Question",
          "name": "Can an ESA help autistic children?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly. An autism diagnosis alone doesn't qualify someone, but a licensed mental health professional may recommend an ESA if the person has a disability-related need for the animal."
          }
        },
        {
          "@type": "Question",
          "name": "Can I take my ESA to school or public places?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generally, no. ESAs do not have public access rights under the ADA. Schools and public places do not have to allow them entry like they allow service animals. ESAs generally have no right of access; policies vary, and families should ask the school."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if my autism symptoms improve after getting an ESA letter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If your autism symptoms improve after getting an ESA letter, you may still qualify for the ESA if you continue to have a disability-related need for an animal’s support. Improved symptoms alone do not end your eligibility for an ESA. Consult your mental health provider if your needs change."
          }
        }
      ]
    }
  ]
};
