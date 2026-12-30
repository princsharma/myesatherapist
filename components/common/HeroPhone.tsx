import { BreakpointImage } from "@/components/common/BreakpointImage";
import { HeroStatPills } from "@/components/common/HeroStatPills";
import { ReviewBadges } from "@/components/common/ReviewBadges";

const STATS = [
  { value: "6,500+", label: "Clients Supported" },
  { value: "7+", label: "Years Serving" },
  { value: "100%", label: "Money-Back Guarantee" },
];

/** Cream phone background shared with the other letter-page heroes. */
export function HeroPhoneBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 sm:hidden" aria-hidden="true">
      <BreakpointImage
        media="(max-width: 639px)"
        src="/hero-image-for-mobile-all.webp"
        alt=""
        fill
        className="object-cover object-top"
        sizes="100vw"
      />
    </div>
  );
}

/** Stats card and review badges shown under the hero button on phones. */
export function HeroPhoneTrust() {
  return (
    <div className="mt-6 flex w-full flex-col items-center gap-3 sm:hidden">
      <HeroStatPills stats={STATS} />
      <ReviewBadges />
    </div>
  );
}
