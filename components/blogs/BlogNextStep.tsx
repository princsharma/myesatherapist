import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogsData";

type NextLink = { href: string; label: string };

/** "Your Next Step" cards that come from the article's own source document. */
const FIXED: Record<string, NextLink[]> = {
  "what-is-an-esa-letter": [
    { href: "/blog/esa-guide/how-to-get-an-esa-letter-online/", label: "How to Get an ESA Letter Online" },
    { href: "/esa-letter-for-dog/", label: "How to Get an ESA Letter for Your Dog" },
    { href: "/state/", label: "How to Get an ESA Letter in Your State" },
  ],
};

/** The three most closely related posts for each article. */
const RELATED: Record<string, string[]> = {
  "how-to-verify-an-esa-letter": [
    "can-landlord-contact-therapist-verify-esa-letter",
    "esa-letter-sample",
    "who-can-write-an-esa-letter",
  ],
  "is-esa-registration-legit": [
    "esa-letter-scams",
    "how-to-verify-an-esa-letter",
    "what-is-an-esa-letter",
  ],
  "esa-for-children": [
    "esa-for-autism",
    "esa-for-anxiety",
    "who-can-write-an-esa-letter",
  ],
  "esa-letter-sample": [
    "what-is-an-esa-letter",
    "how-to-verify-an-esa-letter",
    "who-can-write-an-esa-letter",
  ],
  "hud-guidance-for-emotional-support-animals": [
    "can-landlords-deny-emotional-support-animals",
    "esa-pet-rent-and-deposits",
    "esa-letter-for-college-dorms",
  ],
  "can-landlords-deny-emotional-support-animals": [
    "hud-guidance-for-emotional-support-animals",
    "can-landlord-contact-therapist-verify-esa-letter",
    "esa-pet-rent-and-deposits",
  ],
  "emotional-support-animal": [
    "esa-vs-service-animal",
    "what-is-an-esa-letter",
    "conditions-that-may-qualify-for-an-esa",
  ],
  "esa-vs-service-animal": [
    "esa-public-access-rights",
    "emotional-support-animal",
    "esa-training-myths",
  ],
  "esa-pet-rent-and-deposits": [
    "is-esa-letter-worth-it",
    "can-landlords-deny-emotional-support-animals",
    "esa-letter-for-multiple-pets",
  ],
  "esa-letter-for-college-dorms": [
    "hud-guidance-for-emotional-support-animals",
    "moving-with-an-esa",
    "prepare-esa-for-rental-housing",
  ],
  "who-can-write-an-esa-letter": [
    "esa-letter-from-your-therapist",
    "30-day-esa-letter-rule",
    "esa-evaluation-questions",
  ],
  "are-online-esa-letters-legit": [
    "esa-letter-scams",
    "instant-esa-letter",
    "how-to-get-an-esa-letter-online",
  ],
  "how-to-get-an-esa-letter-online": [
    "esa-evaluation-questions",
    "who-can-write-an-esa-letter",
    "are-online-esa-letters-legit",
  ],
  "can-landlord-contact-therapist-verify-esa-letter": [
    "is-esa-evaluation-private",
    "how-to-verify-an-esa-letter",
    "can-landlords-deny-emotional-support-animals",
  ],
  "30-day-esa-letter-rule": [
    "instant-esa-letter",
    "esa-letter-from-your-therapist",
    "do-esa-letters-expire",
  ],
  "esa-letter-scams": [
    "is-esa-registration-legit",
    "instant-esa-letter",
    "are-online-esa-letters-legit",
  ],
  "esa-letter-for-multiple-pets": [
    "esa-pet-rent-and-deposits",
    "esa-evaluation-questions",
    "esa-letter-sample",
  ],
  "esa-public-access-rights": [
    "esa-vs-service-animal",
    "train-esa-around-guests-and-strangers",
    "emotional-support-animal",
  ],
  "esa-letter-from-your-therapist": [
    "who-can-write-an-esa-letter",
    "is-esa-evaluation-private",
    "30-day-esa-letter-rule",
  ],
  "is-esa-letter-worth-it": [
    "esa-pet-rent-and-deposits",
    "how-to-get-an-esa-letter-online",
    "do-esa-letters-expire",
  ],
  "is-esa-evaluation-private": [
    "can-landlord-contact-therapist-verify-esa-letter",
    "esa-evaluation-questions",
    "esa-letter-from-your-therapist",
  ],
  "esa-evaluation-questions": [
    "is-esa-evaluation-private",
    "how-to-get-an-esa-letter-online",
    "conditions-that-may-qualify-for-an-esa",
  ],
  "instant-esa-letter": [
    "30-day-esa-letter-rule",
    "esa-letter-scams",
    "are-online-esa-letters-legit",
  ],
  "esa-for-veterans": [
    "esa-for-ptsd",
    "esa-vs-service-animal",
    "hud-guidance-for-emotional-support-animals",
  ],
  "moving-with-an-esa": [
    "do-esa-letters-expire",
    "30-day-esa-letter-rule",
    "can-landlords-deny-emotional-support-animals",
  ],
  "do-esa-letters-expire": [
    "moving-with-an-esa",
    "esa-letter-sample",
    "hud-guidance-for-emotional-support-animals",
  ],
  "conditions-that-may-qualify-for-an-esa": [
    "who-can-write-an-esa-letter",
    "esa-evaluation-questions",
    "esa-for-anxiety",
  ],
  "esa-for-anxiety": [
    "esa-for-social-anxiety",
    "esa-for-panic-disorder",
    "esa-for-ocd",
  ],
  "esa-for-depression": [
    "esa-for-anxiety",
    "esa-for-bipolar-disorder",
    "esa-for-grief-and-bereavement",
  ],
  "esa-for-ptsd": [
    "esa-for-veterans",
    "esa-for-panic-disorder",
    "esa-vs-service-animal",
  ],
  "esa-for-bipolar-disorder": [
    "esa-for-depression",
    "esa-for-adhd",
    "conditions-that-may-qualify-for-an-esa",
  ],
  "esa-for-adhd": [
    "esa-for-anxiety",
    "esa-for-autism",
    "esa-evaluation-questions",
  ],
  "esa-for-autism": [
    "esa-for-children",
    "esa-for-adhd",
    "esa-for-social-anxiety",
  ],
  "esa-for-ocd": [
    "esa-for-anxiety",
    "esa-for-panic-disorder",
    "who-can-write-an-esa-letter",
  ],
  "esa-for-social-anxiety": [
    "esa-for-anxiety",
    "esa-for-panic-disorder",
    "esa-public-access-rights",
  ],
  "esa-for-panic-disorder": [
    "esa-for-anxiety",
    "esa-for-ptsd",
    "esa-for-social-anxiety",
  ],
  "esa-for-grief-and-bereavement": [
    "esa-for-depression",
    "esa-for-ptsd",
    "esa-letter-from-your-therapist",
  ],
  "8-basic-obedience-commands-every-esa-should-know": [
    "esa-training-myths",
    "how-to-socialize-your-esa",
    "train-esa-around-guests-and-strangers",
  ],
  "prepare-esa-for-rental-housing": [
    "can-landlords-deny-emotional-support-animals",
    "train-esa-around-guests-and-strangers",
    "esa-pet-rent-and-deposits",
  ],
  "esa-training-myths": [
    "8-basic-obedience-commands-every-esa-should-know",
    "esa-vs-service-animal",
    "is-esa-registration-legit",
  ],
  "train-esa-around-guests-and-strangers": [
    "how-to-socialize-your-esa",
    "esa-public-access-rights",
    "prepare-esa-for-rental-housing",
  ],
  "how-to-socialize-your-esa": [
    "train-esa-around-guests-and-strangers",
    "emotional-support-cat-training",
    "8-basic-obedience-commands-every-esa-should-know",
  ],
  "emotional-support-cat-training": [
    "how-to-socialize-your-esa",
    "emotional-support-animal",
    "prepare-esa-for-rental-housing",
  ],
};

export function nextStepLinks(slug: string, categorySlug: string): NextLink[] {
  if (FIXED[slug]) return FIXED[slug];

  const picked = (RELATED[slug] ?? []).flatMap((s) => BLOG_POSTS.find((p) => p.slug === s) ?? []);
  // Posts not listed above get the ones that follow them in their category, so cards still vary.
  const silo = BLOG_POSTS.filter((p) => p.categorySlug === categorySlug);
  const at = silo.findIndex((p) => p.slug === slug);
  const following = [...silo.slice(at + 1), ...silo.slice(0, Math.max(at, 0))];

  return [...picked, ...following.filter((p) => !picked.includes(p))]
    .slice(0, 3)
    .map((p) => ({ href: p.url, label: p.cardTitle || p.title }));
}

export function BlogNextStep({ slug, categorySlug }: { slug: string; categorySlug: string }) {
  const links = nextStepLinks(slug, categorySlug);
  return (
    <section aria-labelledby="blog-next-step" className="w-full bg-background pt-12 sm:pt-16">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="rounded-[20px] border border-[#EAE5DC] bg-white p-6 sm:p-8">
          <h2 id="blog-next-step" className="heading-h2 text-primary">
            Your Next Step
          </h2>
          <p className="mt-2 body-text text-body-text">
            ESA documentation is issued only after an evaluation by a licensed professional. These pages explain the process and requirements.
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  prefetch={false}
                  className="body-text font-semibold text-primary underline underline-offset-4 hover:text-[#1D6E72]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
