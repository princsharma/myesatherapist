export const howToSocializeYourEsaSchema = {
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
      "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#primaryimage",
      "url": "https://myesatherapist.com/images/blog/og/how-to-socialize-your-esa.webp",
      "contentUrl": "https://myesatherapist.com/images/blog/og/how-to-socialize-your-esa.webp",
      "width": 1200,
      "height": 630,
      "caption": "Woman sitting on the floor with a dog, a cat and a rabbit relaxing around her",
    },
    {
      "@type": "WebPage",
      "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#webpage",
      "url": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/",
      "name": "How to Socialize Your ESA: Dogs, Cats & Small Animals | My ESA Therapist",
      "isPartOf": { "@id": "https://myesatherapist.com/#website" },
      "primaryImageOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#primaryimage",
      },
      "mainEntity": { "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#article" },
      "breadcrumb": { "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#breadcrumb" },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "inLanguage": "en-US",
    },
    {
      "@type": ["Article", "BlogPosting"],
      "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#article",
      "url": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/",
      "mainEntityOfPage": {
        "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#webpage",
      },
      "headline": "How to Socialize Your ESA: Dogs, Cats, and Small Animals",
      "description":
        "Learn how to socialize your ESA dog, cat, or small animal: go at their pace, reward calm behavior, spot stress signs, and know when to get help.",
      "image": {
        "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#primaryimage",
      },
      "datePublished": "2026-12-07",
      "dateModified": "2026-12-07",
      "author": { "@id": "https://myesatherapist.com/contributors/allyson-valley/#person" },
      "reviewedBy": { "@id": "https://www.linkedin.com/in/max-phillips-883485a5/" },
      "publisher": { "@id": "https://myesatherapist.com/#organization" },
      "articleSection": "ESA Training",
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myesatherapist.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://myesatherapist.com/blog/" },
        { "@type": "ListItem", position: 3, name: "ESA Training", item: "https://myesatherapist.com/blog/esa-training/" },
        {
          "@type": "ListItem",
          position: 4,
          name: "How to Socialize Your ESA",
          item: "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://myesatherapist.com/blog/esa-training/how-to-socialize-your-esa/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "At What Age Should You Start Socializing an ESA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is usually easier to start socializing an animal when it is young, as long as it is ready for safe interactions. But that doesn't mean older pets cannot learn. They can also get used to new people and surroundings with time and patience. Just make sure the process suits your pet's age, health, and comfort level. Sometimes an older or adopted animal may have had previous bad experiences with certain people or objects. Recognizing when your animal is having a stress reaction can help you take steps to minimize their distress.",
          },
        },
        {
          "@type": "Question",
          "name": "How Long Does It Take to Socialize an ESA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every animal is different, so there is no set time for socialization. Some pets get comfortable with new situations within a few days, while others take weeks or even months. Give your ESA time to adjust and keep positively introducing new experiences. Remember to positively reinforce behavior you want to see more of with treats and praise.",
          },
        },
        {
          "@type": "Question",
          "name": "Can Two ESAs Be Socialized to Live Together?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, two ESAs can learn to live under the same roof. However, don't rush their first meeting. Let them get familiar with each other slowly and make sure both have separate food and water bowls, resting spots, and enough personal space. A veterinarian or animal behavior expert can give specific advice on socializing two animals, particularly if they have not been around other animals before.",
          },
        },
        {
          "@type": "Question",
          "name": "Should You Take Your ESA to Dog Parks or Pet-Friendly Events?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "That depends on how comfortable your pet feels around other animals and people. Dog parks and crowded pet-friendly events can be stressful for some animals. If your ESA gets nervous in busy places, there is no need to take it there. Start with quieter surroundings and see how it responds.",
          },
        },
        {
          "@type": "Question",
          "name": "Does an ESA Need Professional Behavior Training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Federal law does not require ESAs to have professional behavior training or a special training certificate. However, basic obedience training can be helpful for dogs. If your pet shows signs of fear, aggression, or other difficult behaviors, a veterinarian or animal behavior professional can help.",
          },
        },
      ],
    },
  ],
};
