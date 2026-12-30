import { BreakpointImage } from "@/components/common/BreakpointImage";
import { HeroPhoneBackground, HeroPhoneTrust } from "@/components/common/HeroPhone";
import { HeroStatePicker } from "@/components/common/HeroStatePicker";
import { CAT_HERO_POINTS } from "@/data/esaCatPage";

const ALT = "Woman in a green sweater hugging a Ragdoll cat on a couch";

export function EsaCatsHero() {
  return (
    <section className="relative z-30 bg-background sm:bg-[#EFF6F1] lg:bg-background">
      <HeroPhoneBackground />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <BreakpointImage
          media="(min-width: 640px) and (max-width: 1023px)"
          src="/esa-cats/hero-mobile.webp"
          alt={ALT}
          width={1024}
          height={1536}
          sizes="100vw"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,#000_30%)] sm:block lg:hidden"
        />
        <BreakpointImage
          media="(min-width: 1024px)"
          src="/esa-cats/hero.webp"
          alt={ALT}
          width={1847}
          height={852}
          sizes="100vw"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-[72%_10%] lg:block"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 py-12 sm:px-8 sm:pb-[66vw] lg:min-h-[664px] lg:items-start lg:justify-center lg:py-16 lg:pl-[80px] lg:pr-20">
        <div className="flex w-full max-w-[560px] flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="heading-h1 text-primary">ESA Letter for Cat From State-Licensed Therapists</h1>
          <p className="body-large mt-5 max-w-[486px] text-body-text">
            Connect with a licensed therapist in your state for an emotional support cat letter evaluation. Complete your ESA cat evaluation online from the comfort of your home without visiting a clinic or waiting for in-person appointments.
          </p>
          <ul className="body mt-5 max-w-[520px] list-disc space-y-1 pl-5 text-left text-body-text">
            {CAT_HERO_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <HeroStatePicker />
          <HeroPhoneTrust />
        </div>
      </div>
    </section>
  );
}
