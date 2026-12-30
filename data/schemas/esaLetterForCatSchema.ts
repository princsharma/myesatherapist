import { CAT_FAQS } from "@/data/esaCatPage";

export const esaLetterForCatSchema = {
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
        "caption": "My ESA Therapist Logo",
      },
      "image": {
        "@id": "https://myesatherapist.com/#logo",
      },
      "email": "info@myesatherapist.com",
      "telephone": "+1-888-412-4041",
      "contactPoint": [
        {
          "@id": "https://myesatherapist.com/#contactpoint",
        },
      ],
      "areaServed": {
        "@type": "Country",
        "name": "United States",
      },
      "sameAs": [
        "https://www.facebook.com/myesatherapy",
        "https://www.instagram.com/myesatherapist/",
        "https://x.com/myesatherapist",
        "https://www.youtube.com/@myesatherapist",
        "https://www.linkedin.com/company/myesatherapist/",
        "https://www.trustpilot.com/review/myesatherapist.com",
        "https://www.consumeraffairs.com/pets/my-esa-therapist.html",
        "https://www.yelp.com/biz/my-esa-therapist-jacksonville",
      ],
    },
    {
      "@type": "ContactPoint",
      "@id": "https://myesatherapist.com/#contactpoint",
      "telephone": "+1-888-412-4041",
      "email": "info@myesatherapist.com",
      "contactType": "customer service",
      "areaServed": "US",
      "availableLanguage": ["English"],
    },
    {
      "@type": "WebSite",
      "@id": "https://myesatherapist.com/#website",
      "url": "https://myesatherapist.com/",
      "name": "My ESA Therapist",
      "publisher": {
        "@id": "https://myesatherapist.com/#organization",
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://myesatherapist.com/?s={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/esa-letter-for-cat/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://myesatherapist.com/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "ESA Letter for Cat",
          "item": "https://myesatherapist.com/esa-letter-for-cat/",
        },
      ],
    },
    {
      "@type": "ImageObject",
      "@id": "https://myesatherapist.com/esa-letter-for-cat/#primaryimage",
      "url": "https://myesatherapist.com/esa-cats/hero.webp",
      "contentUrl": "https://myesatherapist.com/esa-cats/hero.webp",
      "width": 1847,
      "height": 852,
      "caption": "Woman hugging her emotional support cat on a couch",
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/esa-letter-for-cat/#webpage",
      "url": "https://myesatherapist.com/esa-letter-for-cat/",
      "name": "ESA Letter for Cat From Licensed Therapists",
      "description":
        "Need an ESA letter for your cat? Connect with a licensed therapist in your state, complete an online evaluation, and explore your housing rights.",
      "isPartOf": {
        "@id": "https://myesatherapist.com/#website",
      },
      "about": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#service",
      },
      "mainEntity": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#service",
      },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#primaryimage",
      },
      "image": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#primaryimage",
      },
      "breadcrumb": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#breadcrumb",
      },
      "publisher": {
        "@id": "https://myesatherapist.com/#organization",
      },
      "inLanguage": "en-US",
    },
    {
      "@type": "Service",
      "@id": "https://myesatherapist.com/esa-letter-for-cat/#service",
      "name": "ESA evaluation and letter for cat owners",
      "description":
        "A HIPAA-compliant online evaluation with a state-licensed mental health professional to determine whether an emotional support cat letter is clinically appropriate.",
      "url": "https://myesatherapist.com/esa-letter-for-cat/",
      "serviceType": "ESA evaluation and letter for cat owners",
      "image": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#primaryimage",
      },
      "provider": {
        "@id": "https://myesatherapist.com/#organization",
      },
      "areaServed": {
        "@type": "Country",
        "name": "United States",
      },
      "offers": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#offer",
      },
      "termsOfService": "https://myesatherapist.com/terms-of-use/",
    },
    {
      "@type": "Offer",
      "@id": "https://myesatherapist.com/esa-letter-for-cat/#offer",
      "price": "99",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "areaServed": {
        "@type": "Country",
        "name": "United States",
      },
      "url": "https://myesatherapist.com/esa-letter-for-cat/",
      "itemOffered": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#service",
      },
      "seller": {
        "@id": "https://myesatherapist.com/#organization",
      },
      "description":
        "Includes an individual professional evaluation by a state-licensed mental health professional and ESA letter documentation if clinically appropriate. 100% refund if you do not qualify.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/esa-letter-for-cat/#faq",
      "isPartOf": {
        "@id": "https://myesatherapist.com/esa-letter-for-cat/#webpage",
      },
      "mainEntity": CAT_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": { "@type": "Answer", "text": a },
      })),
    },
  ],
};
