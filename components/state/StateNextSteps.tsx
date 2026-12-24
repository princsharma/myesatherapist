import React from "react";
import Link from "next/link";
import type { StateData } from "@/data/statesData";
import { STATE_INDEX_BY_SLUG } from "@/data/stateIndex";

// Internal-linking silo for state (BOFU) pages: sibling money pages,
// neighboring states, and the supporting guides renters actually read.
const NEIGHBORS: Record<string, string[]> = {
  alabama: ["florida", "georgia", "mississippi", "tennessee"],
  alaska: ["washington", "hawaii", "oregon"],
  arizona: ["california", "nevada", "new-mexico", "utah"],
  arkansas: ["louisiana", "missouri", "oklahoma", "texas"],
  california: ["arizona", "nevada", "oregon"],
  colorado: ["kansas", "nebraska", "new-mexico", "utah", "wyoming"],
  connecticut: ["massachusetts", "new-york", "rhode-island"],
  delaware: ["maryland", "new-jersey", "pennsylvania"],
  florida: ["alabama", "georgia", "puerto-rico"],
  georgia: ["alabama", "florida", "north-carolina", "south-carolina", "tennessee"],
  hawaii: ["california", "alaska", "washington"],
  idaho: ["montana", "nevada", "oregon", "utah", "washington"],
  illinois: ["indiana", "iowa", "kentucky", "missouri", "wisconsin"],
  indiana: ["illinois", "kentucky", "michigan", "ohio"],
  iowa: ["illinois", "minnesota", "missouri", "nebraska", "wisconsin"],
  kansas: ["colorado", "missouri", "nebraska", "oklahoma"],
  kentucky: ["indiana", "ohio", "tennessee", "virginia", "west-virginia"],
  louisiana: ["arkansas", "mississippi", "texas"],
  maine: ["new-hampshire", "massachusetts", "vermont"],
  maryland: ["delaware", "pennsylvania", "virginia", "washington-dc", "west-virginia"],
  massachusetts: ["connecticut", "new-hampshire", "new-york", "rhode-island", "vermont"],
  michigan: ["indiana", "ohio", "wisconsin"],
  minnesota: ["iowa", "north-dakota", "south-dakota", "wisconsin"],
  mississippi: ["alabama", "arkansas", "louisiana", "tennessee"],
  missouri: ["arkansas", "illinois", "iowa", "kansas", "kentucky"],
  montana: ["idaho", "north-dakota", "south-dakota", "wyoming"],
  nebraska: ["colorado", "iowa", "kansas", "south-dakota"],
  nevada: ["arizona", "california", "idaho", "utah"],
  "new-hampshire": ["maine", "massachusetts", "vermont"],
  "new-jersey": ["delaware", "new-york", "pennsylvania"],
  "new-mexico": ["arizona", "colorado", "oklahoma", "texas"],
  "new-york": ["connecticut", "new-jersey", "pennsylvania", "vermont"],
  "north-carolina": ["georgia", "south-carolina", "tennessee", "virginia"],
  "north-dakota": ["minnesota", "montana", "south-dakota"],
  ohio: ["indiana", "kentucky", "michigan", "pennsylvania", "west-virginia"],
  oklahoma: ["arkansas", "kansas", "missouri", "texas"],
  oregon: ["california", "idaho", "nevada", "washington"],
  pennsylvania: ["delaware", "maryland", "new-jersey", "new-york", "ohio"],
  "rhode-island": ["connecticut", "massachusetts"],
  "south-carolina": ["georgia", "north-carolina"],
  "south-dakota": ["minnesota", "nebraska", "north-dakota", "wyoming"],
  tennessee: ["alabama", "georgia", "kentucky", "mississippi", "north-carolina"],
  texas: ["arkansas", "louisiana", "new-mexico", "oklahoma"],
  utah: ["arizona", "colorado", "idaho", "nevada"],
  vermont: ["massachusetts", "new-hampshire", "new-york"],
  virginia: ["kentucky", "maryland", "north-carolina", "washington-dc", "west-virginia"],
  washington: ["idaho", "oregon", "alaska"],
  "washington-dc": ["maryland", "virginia"],
  "west-virginia": ["kentucky", "maryland", "ohio", "pennsylvania", "virginia"],
  wisconsin: ["illinois", "iowa", "michigan", "minnesota"],
  wyoming: ["colorado", "idaho", "montana", "nebraska", "utah"],
  "puerto-rico": ["virgin-islands", "florida"],
  "virgin-islands": ["puerto-rico", "florida"],
};

// State-specific ESA law guides that exist today; others use the laws hub.
const STATE_LAW_GUIDES = new Set(["alabama"]);

export function StateNextSteps({ data, tone = "white" }: { data: StateData; tone?: "cream" | "white" }) {
  const cardBg = tone === "white" ? "bg-background" : "bg-white";
  const name = data.name;
  const place = data.slug === "virgin-islands" ? `the ${name}` : name;
  const neighbors = (NEIGHBORS[data.slug] || [])
    .map((slug) => STATE_INDEX_BY_SLUG[slug])
    .filter(Boolean);
  const lawsHref = STATE_LAW_GUIDES.has(data.slug) ? `/esa-laws/${data.slug}/` : "/esa-laws/";
  const lawsLabel = STATE_LAW_GUIDES.has(data.slug) ? `${name} ESA laws explained` : `ESA laws by state, including ${place}`;

  const services = [
    { href: "/esa-letter-online/", label: "How online ESA letter evaluations work" },
    { href: "/psd-letter/", label: `Psychiatric service dog (PSD) letter in ${name}` },
    { href: "/esa-letter-for-housing/", label: "ESA letter for housing" },
    { href: "/esa-letter-renewal/", label: "Renew an existing ESA letter" },
    { href: "/pricing/", label: "ESA letter cost and what is included" },
  ];
  const guides = [
    { href: lawsHref, label: lawsLabel },
    { href: "/blog/esa-guide/can-landlords-deny-emotional-support-animals/", label: `Can a landlord in ${place} deny an ESA?` },
    { href: "/blog/esa-guide/esa-letter-for-multiple-pets/", label: `Can you have more than one ESA in ${place}?` },
    { href: "/blog/esa-guide/hud-guidance-for-emotional-support-animals/", label: `What changed in HUD's 2026 ESA guidance for ${place}?` },
    { href: "/blog/esa-guide/who-can-write-an-esa-letter/", label: `Who can write an ESA letter in ${place}?` },
    { href: "/blog/esa-guide/esa-pet-rent-and-deposits/", label: `Can landlords charge pet rent for an ESA in ${place}?` },
    { href: "/blog/esa-guide/esa-letter-sample/", label: `What does a valid ESA letter look like in ${place}?` },
  ];

  return (
    <section aria-labelledby="esa-resources-heading" className={`w-full ${tone === "white" ? "bg-white" : "bg-background"} py-14 sm:py-16 lg:py-20`}>
      <div className="max-w-[1278px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-0">
        <div className="mx-auto mb-10 max-w-[880px] text-center lg:mb-12">
          <h2 id="esa-resources-heading" className="heading-h2 text-primary">ESA Guides &amp; Helpful Resources</h2>
          <p className="body-large mx-auto mt-3 max-w-[760px] text-body-text">
            Explore our collection of ESA guides and resources designed to answer common questions and help you make informed decisions.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <LinkGroup title="How We Can Help" links={services} cardBg={cardBg} />
          <LinkGroup title={`Guides for ${name} renters`} links={guides} cardBg={cardBg} />
          {neighbors.length > 0 && (
            <LinkGroup
              title="Nearby states"
              links={neighbors.map((s) => ({ href: `/esa-letter-${s.slug}/`, label: `ESA letter in ${s.name}` }))}
              footer={{ href: "/state/", label: "See all states" }}
              cardBg={cardBg}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function LinkGroup({
  title,
  links,
  footer,
  cardBg = "bg-background",
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
  footer?: { href: string; label: string };
  cardBg?: string;
}) {
  return (
    <div className={`rounded-[20px] border border-[#EAE5DC] ${cardBg} p-6`}>
      <h3 className="heading-h3 font-heading font-bold text-primary">{title}</h3>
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
      {footer && (
        <Link
          href={footer.href}
          prefetch={false}
          className="mt-4 inline-block body-small font-semibold text-body-text hover:text-[#1D6E72]"
        >
          {footer.label}
        </Link>
      )}
    </div>
  );
}
