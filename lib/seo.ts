import type { Metadata } from "next";
import { SEO_SETTINGS, sheetRobots } from "@/data/seoSettings";

export const SITE_NAME = "My ESA Therapist";
export const TWITTER_HANDLE = "@MyESATherapist";

const SHEET_PATH_ALIASES: Record<string, string> = {
  "/telehealth-consent/": "/consent-for-telehealth/",
  "/esa-doctors/dr-robert-staaf/": "/esa-doctors/dr-robert-staaf/",
  "/contributors/allyson-valley/": "/author/allyson-valley/",
  "/contributors/mohammed-ziauddin/": "/author/mohammed-ziauddin/",
  "/contributors/kiera-conrad/": "/author/kiera-conrad/",
};

export function applySheetSeo(metadata: Metadata): Metadata {
  const canonical = metadata.alternates?.canonical;
  if (typeof canonical !== "string" || !canonical) return metadata;

  let pathname = "";
  try {
    pathname = new URL(canonical).pathname;
  } catch {
    return metadata;
  }

  const row = SEO_SETTINGS[pathname] ?? SEO_SETTINGS[SHEET_PATH_ALIASES[pathname] ?? ""];
  if (!row) return metadata;

  const description = row.description.trim() ? row.description : undefined;
  const openGraph = metadata.openGraph ?? {};
  const twitter = metadata.twitter ?? {};

  return {
    ...metadata,
    title: row.title,
    description: description ?? metadata.description,
    robots: sheetRobots(row.robots),
    openGraph: {
      ...openGraph,
      title: row.title,
      ...(description ? { description } : {}),
      url: typeof openGraph.url === "string" ? openGraph.url : canonical,
      siteName: SITE_NAME,
      locale: "en_US",
      type: row.ogType,
    },
    twitter: {
      ...twitter,
      card: "summary_large_image",
      title: row.title,
      ...(description ? { description } : {}),
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
    },
  };
}

export const CHARGE_AND_REFUND =
  "Your card is authorized at booking to hold your appointment slot, but the actual charge only occurs after your telehealth evaluation is completed and you are approved by the licensed professional. If you are not approved, no charge is made.";

export const REFUND_NOTE =
  "100% Refund If No ESA Letter Is Issued";

export function statePageTitle(name: string, slug: string) {
  if (slug === "california") return "California ESA Letter | AB 468 | My ESA Therapist";
  const withOnline = `${name} ESA Letter Online | My ESA Therapist`;
  if (withOnline.length <= 60) return withOnline;
  const shorter = `${name} ESA Letter | My ESA Therapist`;
  return shorter.length <= 60 ? shorter : shorter.slice(0, 60).trim();
}

export function fitMetaTitle(title: string, max = 60) {
  if (title.length <= max) return title;
  const brand = " | My ESA Therapist";
  if (!title.endsWith(brand)) return title.slice(0, max).trim();
  const room = max - brand.length;
  let base = title.slice(0, -brand.length).trim();
  if (base.length > room) {
    base = base.slice(0, room);
    const cut = base.lastIndexOf(" ");
    if (cut > 24) base = base.slice(0, cut);
  }
  return `${base}${brand}`;
}

const CONTRIBUTOR_PROFILES: Record<string, string> = {
  "Allyson Valley": "https://myesatherapist.com/contributors/allyson-valley/",
  "Max Phillips": "https://myesatherapist.com/contributors/max-phillips/",
  "Awais Arshad": "https://myesatherapist.com/contributors/awais-arshad/",
};

export function contributorProfileUrl(name?: string) {
  if (!name) return undefined;
  return CONTRIBUTOR_PROFILES[name];
}

function toUtcMidnight(value?: string) {
  if (!value) return undefined;
  const parsed = Date.parse(`${value} 00:00:00 UTC`);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().replace(".000Z", "+00:00");
}

export function articleTimeFields(publishDate?: string, lastUpdated?: string) {
  const publishedTime = toUtcMidnight(publishDate);
  const modifiedTime = toUtcMidnight(lastUpdated || publishDate);
  return {
    ...(publishedTime ? { publishedTime } : {}),
    ...(modifiedTime ? { modifiedTime } : {}),
  };
}

export function fitDescription(description: string, max = 155) {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > 80 ? cut.slice(0, space) : cut).trim()}.`;
}

export function pageSocial(options: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  images?: {
    openGraph: NonNullable<Metadata["openGraph"]>["images"];
    twitter: NonNullable<Metadata["twitter"]>["images"];
  };
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title: options.title,
      description: options.description,
      url: options.url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: options.type ?? "website",
      ...(options.images ? { images: options.images.openGraph } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      ...(options.images ? { images: options.images.twitter } : {}),
    },
  };
}
