import React from "react";
import { BreakpointImage } from "@/components/common/BreakpointImage";
import { CtaButton } from "./EsaOnlineShared";
import { ReviewBadges } from "@/components/common/ReviewBadges";
import { HeroStatPills } from "@/components/common/HeroStatPills";

const STATS = [
  { value: "6,500+", label: "Clients Supported" },
  { value: "7+", label: "Years Serving" },
  { value: "100%", label: "Money-Back Guarantee" },
];

export function EsaOnlineHero({
  title = "Legitimate ESA Letter Online From a Licensed Therapist",
  description = "Begin with a secure, HIPAA-compliant telehealth evaluation designed to support a legitimate ESA letter when clinically appropriate. Licensed clinicians issue ESA letters based on their professional judgment.",
  buttonText = "Start Your ESA Evaluation",
  image = "/esa-online/esa-letter-online-herosection.webp",
  imageAlt = "Legitimate ESA letter online from a licensed therapist",
  buttonHref = "/pricing/",
  imageMobile,
  imageTablet,
  showStats = false,
  refundText = "Not approved after your ESA evaluation? You get a full refund!",
  desktopHeight = 723,
  desktopImageClassName = "object-cover object-center",
  contentClassName = "max-w-[640px]",
  descriptionClassName = "max-w-[320px] sm:max-w-[626px]",
  layout = "overlay",
}: {
  title?: string;
  description?: React.ReactNode;
  buttonText?: string;
  image?: string;
  imageAlt?: string;
  buttonHref?: string;
  imageMobile?: string;
  imageTablet?: string;
  showStats?: boolean;
  refundText?: string;
  desktopHeight?: number;
  desktopImageClassName?: string;
  contentClassName?: string;
  descriptionClassName?: string;
  layout?: "overlay" | "split";
} = {}) {
  const stacked = Boolean(imageMobile && imageTablet);
  const height = showStats ? 820 : desktopHeight;
  const split = layout === "split";

  const copy = (
    <div className={`flex w-full flex-col gap-5 ${contentClassName} ${showStats ? "items-center sm:items-start" : "mx-auto items-center lg:mx-0 lg:items-start"}`}>
      {showStats && (
        <HeroStatPills stats={STATS} className="hidden sm:grid" />
      )}
      <h1 className="heading-h1 text-primary max-w-[320px] sm:max-w-[620px]">{title}</h1>
      <p className={`body-large text-body-text ${descriptionClassName}`}>{description}</p>
      <CtaButton href={buttonHref} variant={showStats ? "accent" : undefined} className="w-auto min-w-[240px]">
        {buttonText}
      </CtaButton>
      {showStats && <p className="body-small text-body-text max-w-[280px] sm:max-w-none">{refundText}</p>}
      {showStats && <HeroStatPills stats={STATS} className="sm:hidden" />}
      {(showStats || !stacked) && <ReviewBadges />}
    </div>
  );

  if (split) {
    return (
      <section className="w-full bg-background">
        <div className="mx-auto grid w-full max-w-[1440px] lg:min-h-[632px] lg:grid-cols-[minmax(320px,760px)_minmax(0,1fr)] lg:items-center">
          <div className="flex flex-col items-center px-5 py-10 text-center sm:px-8 lg:items-start lg:py-16 lg:pl-[82px] lg:pr-10 lg:text-left">
            {copy}
          </div>
          <div className="relative min-h-[280px] min-w-0 overflow-hidden sm:min-h-[420px] lg:min-h-[632px] lg:self-stretch">
            {stacked ? (
              <>
                <BreakpointImage
                  media="(max-width: 639px)"
                  quality={90}
                  src={imageMobile!}
                  alt={imageMobile?.includes("hero-image-for-mobile-all") ? "Soft cream background" : ""}
                  fill
                  className="object-cover object-top sm:hidden"
                  sizes="100vw"
                />
                <BreakpointImage
                  media="(min-width: 640px) and (max-width: 1023px)"
                  quality={90}
                  src={imageTablet!}
                  alt=""
                  fill
                  className="hidden object-cover object-center sm:block lg:hidden"
                  sizes="100vw"
                />
                <BreakpointImage
                  media="(min-width: 1024px)"
                  quality={90}
                  src={image}
                  alt={imageAlt}
                  fill
                  className={`hidden lg:block ${desktopImageClassName}`}
                  sizes="(min-width: 1024px) 60vw, 1px"
                />
              </>
            ) : (
              <BreakpointImage
                media="(min-width: 0px)"
                quality={90}
                src={image}
                alt={imageAlt}
                fill
                className={desktopImageClassName}
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {stacked ? (
          <>
            <BreakpointImage
              media="(max-width: 639px)"
              quality={90}
              src={imageMobile!}
              alt={imageMobile?.includes("hero-image-for-mobile-all") ? "Soft cream background" : ""}
              fill
              className="object-cover object-top sm:hidden"
              sizes="(max-width: 639px) 100vw, 1px"
            />
            <BreakpointImage
              media="(min-width: 640px) and (max-width: 1023px)"
              quality={90}
              src={imageTablet!}
              alt=""
              fill
              className="hidden object-cover object-bottom sm:block lg:hidden"
              sizes="(min-width: 640px) and (max-width: 1023px) 100vw, 1px"
            />
            <BreakpointImage
              media="(min-width: 1024px)"
              quality={90}
              src={image}
              alt={imageAlt}
              fill
              className={`hidden lg:block ${desktopImageClassName}`}
              sizes="(min-width: 1024px) 100vw, 1px"
            />
          </>
        ) : (
          <>
            <BreakpointImage
              media="(min-width: 0px)"
              quality={90}
              src={image}
              alt={imageAlt}
              fill
              className="object-cover object-[75%_center] sm:object-right lg:object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent lg:hidden" />
          </>
        )}
      </div>

      <div
        className={`responsive-hero-copy relative z-10 flex flex-col px-5 py-10 lg:mx-auto lg:w-full lg:max-w-[1440px] lg:justify-center lg:py-16 lg:pl-[82px] lg:pr-20 ${
          showStats
            ? "items-center text-center sm:items-start sm:px-8 sm:py-14 sm:text-left"
            : "items-center px-5 text-center lg:items-start lg:text-left"
        } ${stacked ? "sm:pb-[80vw] lg:pb-16" : ""}`}
        style={
          {
            "--hero-tablet": stacked ? "auto" : "620px",
            "--hero-desktop": `${height}px`,
          } as React.CSSProperties
        }
      >
        {copy}
      </div>
    </section>
  );
}
