export const esaForVeteransSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/esa-for-veterans.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/esa-for-veterans.webp",
      "width": 1200,
      "height": 630
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#webpage",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/",
      "name": "ESA for Veterans: How Emotional Support Animals Help | My ESA Therapist",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website"
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#primaryimage"
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#article"
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#breadcrumb"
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#article",
      "url": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#webpage"
      },
      "headline": "ESA for Veterans: PTSD, Housing and Evaluation Basics",
      "description": "An ESA can offer comfort and routine, but it isn't a treatment. Learn who may qualify, how veterans get evaluated, and what to know before you start",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#primaryimage"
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
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#breadcrumb",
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
          "name": "ESA for Veterans",
          "item": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-guide/esa-for-veterans/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can veterans with PTSD get an emotional support animal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends. A diagnosis alone does not automatically qualify a veteran for an ESA. A licensed mental health professional must determine there is a disability-related need for the animal."
          }
        },
        {
          "@type": "Question",
          "name": "Does the VA provide emotional support animals?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The VA does not provide emotional support animals. Check VA.gov or ask your VA healthcare team about available health services and treatment options."
          }
        },
        {
          "@type": "Question",
          "name": "Can a landlord deny an ESA request from a veteran?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends. A no-pets policy alone is generally not a valid reason to deny a reasonable accommodation request for a qualifying ESA under the FHA. Exceptions apply, such as exempt housing, a direct threat to other people or property, or undue financial burden."
          }
        },
        {
          "@type": "Question",
          "name": "Can veterans take an ESA to a VA hospital?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typically no. VA facilities often allow trained service dogs but not emotional support animals in their facilities. Check the specific facility's policy or ask your VA care team before visiting."
          }
        },
        {
          "@type": "Question",
          "name": "Does an emotional support dog for veterans require training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An ESA does not need special training. A psychiatric service dog (PSD), on the other hand, must be trained to perform tasks related to a person’s disability."
          }
        }
      ]
    }
  ]
};
