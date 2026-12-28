export const doEsaLettersExpireSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/do-esa-letters-expire.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/do-esa-letters-expire.webp",
      "width": 1200,
      "height": 630
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/",
      "name": "Does an ESA Letter Expire After One Year? What to Know - My ESA Therapist",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website"
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#primaryimage"
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#article"
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#breadcrumb"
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
      "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#webpage"
      },
      "headline": "Do ESA Letters Expire? Renewal Rules and Timing",
      "description": "Do ESA letters expire? Learn why the Fair Housing Act sets no expiration date, when updated documentation may help, and how state rules can matter.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#primaryimage"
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
      "articleSection": "ESA Guide",
      "inLanguage": "en-US"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#breadcrumb",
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
          "name": "Do ESA Letters Expire? Renewal Rules and Timing",
          "item": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/do-esa-letters-expire/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do ESA letters expire after one year?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The Fair Housing Act does not establish a one-year expiration date for ESA letters. Whether updated documentation is needed depends on the individual’s circumstances and applicable housing requirements."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use an old ESA letter for a new apartment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Possibly. An older letter may support a request, but a new housing provider can ask for reliable, current documentation, so check that it still reflects your needs."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to renew my ESA letter if my symptoms improve?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. Improved symptoms do not automatically end your eligibility. What matters is whether you continue to have a disability-related need for an ESA. A licensed professional can help assess and provide guidance for your circumstances."
          }
        },
        {
          "@type": "Question",
          "name": "Can my landlord require an annual ESA letter renewal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no general FHA requirement for annual ESA letter renewal. A landlord cannot impose a blanket yearly renewal rule as a substitute for considering individual accommodation requests under applicable fair housing laws."
          }
        },
        {
          "@type": "Question",
          "name": "Can I renew my ESA letter online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, yes, where your state allows it. Some states require an existing relationship with the provider first. The professional must assess your daily functioning and disability symptoms before deciding whether updated ESA documentation is appropriate."
          }
        }
      ]
    }
  ]
};
