import { STATES_DATA } from "@/data/statesData";
import { BLOG_POSTS } from "@/data/blogsData";
import { AUTHORS_DATA } from "@/data/authorsData";
import { DOCTORS_DATA } from "@/data/doctorsData";
import { VIDEO_TESTIMONIALS } from "@/data/videoTestimonials";
import { getPolicyBySlug } from "@/data/policiesData";
import { esaLawsAlabamaSchemas } from "@/data/schemas/esaLawsAlabamaSchema";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

interface SitemapEntry {
  path: string;
  changefreq: ChangeFreq;
  priority: number;
  /** Date of the last real content edit. Leave out when unknown: never use today. */
  lastmod?: Date;
}

function parseDate(value?: string): Date | undefined {
  if (!value) return undefined;
  // Dates written in words are read as UTC so the day is the same on every machine.
  const d = new Date(/^\d{4}-/.test(value) ? value : `${value} UTC`);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function startOfDayUtc(d: Date): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

/** The first dateModified a page's structured data declares. */
function schemaDate(node: unknown): Date | undefined {
  if (!node || typeof node !== "object") return undefined;
  const own = (node as { dateModified?: unknown }).dateModified;
  if (typeof own === "string") return parseDate(own);
  for (const child of Object.values(node)) {
    const found = schemaDate(child);
    if (found) return found;
  }
  return undefined;
}

/** The newest post date, for the blog index and category pages. */
function latestPostDate(categorySlug?: string): Date | undefined {
  const times = BLOG_POSTS.filter((p) => !categorySlug || p.categorySlug === categorySlug)
    .map((p) => parseDate(p.lastUpdated)?.getTime())
    .filter((t): t is number => t !== undefined);
  return times.length ? new Date(Math.max(...times)) : undefined;
}

function policyDate(slug: string): Date | undefined {
  return parseDate(getPolicyBySlug(slug)?.updatedDate);
}

function absolute(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http")) {
    return pathOrUrl.replace(/^https?:\/\/myesatherapist\.com/, SITE_URL);
  }
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: 1.0 },

    { path: "/esa-letter-online/", changefreq: "monthly", priority: 0.9 },
    { path: "/esa-letter-for-housing/", changefreq: "monthly", priority: 0.9 },
    { path: "/esa-letter-for-dog/", changefreq: "monthly", priority: 0.8 },
    { path: "/esa-letter-for-cat/", changefreq: "monthly", priority: 0.8 },
    { path: "/psd-letter/", changefreq: "monthly", priority: 0.9 },
    { path: "/pricing/", changefreq: "monthly", priority: 0.9 },
    { path: "/esa-letter-renewal/", changefreq: "monthly", priority: 0.8 },

    { path: "/about-us/", changefreq: "monthly", priority: 0.6 },
    { path: "/contact-us/", changefreq: "monthly", priority: 0.6 },
    { path: "/reviews/", changefreq: "monthly", priority: 0.6 },
    { path: "/video-testimonials/", changefreq: "monthly", priority: 0.6 },
    { path: "/frequently-asked-questions/", changefreq: "monthly", priority: 0.6 },
    { path: "/contributors/", changefreq: "monthly", priority: 0.6 },
    { path: "/contributors/max-phillips/", changefreq: "monthly", priority: 0.5 },
    { path: "/contributors/awais-arshad/", changefreq: "monthly", priority: 0.5 },
    { path: "/esa-doctors/", changefreq: "weekly", priority: 0.7 },

    { path: "/blog/", changefreq: "weekly", priority: 0.7, lastmod: latestPostDate() },
    { path: "/blog/esa-guide/", changefreq: "monthly", priority: 0.6, lastmod: latestPostDate("esa-guide") },
    { path: "/blog/esa-training/", changefreq: "monthly", priority: 0.6, lastmod: latestPostDate("esa-training") },
    { path: "/blog/qualifying-conditions/", changefreq: "monthly", priority: 0.6, lastmod: latestPostDate("qualifying-conditions") },
    { path: "/esa-laws/", changefreq: "weekly", priority: 0.7, lastmod: parseDate("2026-12-31") },
    { path: "/esa-laws/alabama/", changefreq: "monthly", priority: 0.5, lastmod: schemaDate(esaLawsAlabamaSchemas) },
    { path: "/state/", changefreq: "weekly", priority: 0.7 },
    { path: "/disclaimer/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("disclaimer-and-policies") },
    { path: "/editorial-policy/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("editorial-policy") },
    { path: "/accessibility-statement/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("accessibility-statement") },
    { path: "/telehealth-consent/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("consent-for-telehealth") },

    { path: "/privacy-policy/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("privacy-policy") },
    { path: "/terms-of-use/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("terms-of-use") },
    { path: "/refund-policy/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("refund-policy") },
    { path: "/hipaa-compliance/", changefreq: "yearly", priority: 0.3, lastmod: policyDate("hipaa-compliance") },
  ];

  for (const state of Object.values(STATES_DATA)) {
    entries.push({
      path: `/esa-letter-${state.slug}/`,
      changefreq: "monthly",
      priority: 0.8,
      lastmod: schemaDate(state.schema),
    });
  }

  for (const post of BLOG_POSTS) {
    entries.push({
      path: post.canonicalUrl || post.url,
      changefreq: "monthly",
      priority: 0.6,
      lastmod: parseDate(post.lastUpdated),
    });
  }

  for (const author of AUTHORS_DATA) {
    entries.push({ path: `/contributors/${author.slug}/`, changefreq: "monthly", priority: 0.5 });
  }
  for (const doctor of DOCTORS_DATA) {
    entries.push({ path: `/esa-doctors/${doctor.slug}/`, changefreq: "monthly", priority: 0.5 });
  }
  for (const story of VIDEO_TESTIMONIALS) {
    entries.push({
      path: `/video-testimonials/${story.slug}/`,
      changefreq: "monthly",
      priority: 0.5,
      lastmod: parseDate(story.isoDate),
    });
  }

  const seen = new Set<string>();
  return entries.filter((e) => {
    const key = absolute(e.path);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function GET() {
  const urls = buildEntries()
    .map((e) => {
      return [
        "  <url>",
        `    <loc>${escapeXml(absolute(e.path))}</loc>`,
        ...(e.lastmod
          ? [`    <lastmod>${startOfDayUtc(e.lastmod).toISOString().slice(0, 10)}</lastmod>`]
          : []),
        `    <changefreq>${e.changefreq}</changefreq>`,
        `    <priority>${e.priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
