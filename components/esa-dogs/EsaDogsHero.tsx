import { BreakpointImage } from "@/components/common/BreakpointImage";
import { HeroPhoneBackground, HeroPhoneTrust } from "@/components/common/HeroPhone";
import { HeroStatePicker } from "@/components/common/HeroStatePicker";

const POINTS = [
  "HIPAA-compliant online ESA evaluation process",
  "Secure ESA letter delivery via email",
  "100% refund if you do not qualify",
];

export function EsaDogsHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <HeroPhoneBackground />
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <BreakpointImage
          media="(min-width: 1024px)"
          src="/esa-dogs/hero.webp"
          alt="Woman in a green sweater hugging a golden retriever on a couch"
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-5 py-12 sm:px-8 lg:min-h-[664px] lg:justify-center lg:py-16 lg:pl-[80px] lg:pr-20">
        <div className="flex w-full max-w-[560px] flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="heading-h1 text-primary">
            Apply for an ESA Letter for Dog Today
          </h1>
          <p className="body-large mt-5 max-w-[486px] text-body-text">
            Start your emotional support dog letter evaluation online and take the first step toward housing support. A state-licensed professional will review your needs and determine whether an ESA letter for dog is appropriate.
          </p>
          <ul className="body mt-5 max-w-[520px] list-disc space-y-1 pl-5 text-left text-body-text">
            {POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <HeroStatePicker />
          <HeroPhoneTrust />
        </div>

        <div className="relative mt-8 hidden h-[420px] overflow-hidden rounded-[24px] sm:block lg:hidden">
          <BreakpointImage
            media="(min-width: 640px) and (max-width: 1023px)"
            src="/esa-dogs/hero.webp"
            alt="Woman in a green sweater hugging a golden retriever on a couch"
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-[72%_center]"
          />
        </div>
      </div>
    </section>
  );
}
