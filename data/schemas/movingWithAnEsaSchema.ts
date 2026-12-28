export const movingWithAnEsaSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/moving-with-an-esa.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/moving-with-an-esa.webp",
      "width": 1200,
      "height": 630
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/",
      "name": "Moving With an ESA: Do You Need a New ESA Letter? - My ESA Therapist",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website"
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#primaryimage"
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#article"
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#breadcrumb"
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
      "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#webpage"
      },
      "headline": "Moving With an ESA: Do You Need a New Letter When Moving to a New State?",
      "description": "Moving to a new state with your ESA? Learn if your ESA letter stays valid, why your therapist's license matters, and when updated documentation helps.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#primaryimage"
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
      "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#breadcrumb",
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
          "name": "Moving With an ESA: Do You Need a New Letter When Moving to a New State?",
          "item": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/moving-with-an-esa/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do ESA letters transfer to another state?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An ESA letter is not automatically invalid when moving with an ESA from one state to another. However, housing providers may review whether the documentation reliably supports your accommodation request. If they suspect the information is out of date, they may ask for an updated evaluation and letter."
          }
        },
        {
          "@type": "Question",
          "name": "Can I keep the same ESA after moving to another state?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Moving to another state does not require you to change your emotional support animal. Your ESA’s role should remain the same."
          }
        },
        {
          "@type": "Question",
          "name": "Can my previous therapist renew my ESA letter after I move?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. If the therapist is authorized to provide mental health services in your new state and determines that the updated documentation is appropriate, meaning that you still qualify for an ESA and it is a helpful part of your treatment plan."
          }
        },
        {
          "@type": "Question",
          "name": "Does an ESA letter need to show my new home address?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. However, if your letter contains outdated information affecting its reliability, including contact information, updated documentation might be helpful."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get an ESA after I move in?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can get an emotional support animal after moving in and request a reasonable accommodation from your landlord. The Fair Housing Act does not require a letter before you sign a lease. However, you may be liable for pet rent and pet fees for the animal prior to it being deemed an ESA. If your disability or need for the animal is not obvious, a landlord may ask for reliable documentation when you request the accommodation."
          }
        }
      ]
    }
  ]
};
