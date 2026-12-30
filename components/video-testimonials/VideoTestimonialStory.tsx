import Image from "next/image";
import Link from "next/link";
import {
  getRelatedVideoTestimonials,
  videoEmbedUrl,
  videoWatchUrl,
  type VideoTestimonial,
} from "@/data/videoTestimonials";

const TRUST_POINTS = [
  {
    title: "A real evaluation",
    text: "A mental health professional licensed in your state reviews your situation and talks with you.",
  },
  {
    title: "Private and secure",
    text: "Your information stays on a HIPAA-compliant platform from the first question through your letter.",
  },
  {
    title: "Letter by email",
    text: "Qualified clients typically hear back within 24–72 hours, depending on provider availability in their state.",
  },
];

function givenName(name: string) {
  return name.split(" ")[0].replace(/\.$/, "");
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }, (_, i) => (
        <svg key={i} className="h-5 w-5 fill-current text-accent" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export function VideoTestimonialStory({ story }: { story: VideoTestimonial }) {
  const related = getRelatedVideoTestimonials(story.slug);
  const first = givenName(story.name);

  // Without a quote there is no h2 above these cards, so they step up a level to keep the order.
  const PointHeading = story.quote ? "h3" : "h2";

  return (
    <article>
      <section className="relative overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image src="/hero-image-for-mobile-all.webp" alt="Soft cream background" fill priority className="object-cover" sizes="100vw" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center gap-8 px-4 pb-8 pt-6 text-center sm:px-8 sm:pb-10 sm:pt-8 lg:max-w-[1180px] lg:flex-row lg:items-center lg:gap-12 lg:pb-10 lg:pt-8 lg:text-left">
          <div className="w-full max-w-[560px] lg:min-w-0 lg:max-w-none lg:flex-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-sans text-sm font-semibold text-primary shadow-[0px_1px_4px_rgba(0,0,0,0.08)]">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Customer story
            </div>
            <h1 className="heading-h1 mt-5 text-primary">
              {story.name}&apos;s
              <br />
              ESA Letter Story
            </h1>
            <p className="body-large mt-4 text-body-text">{story.youtubeSummary}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 lg:flex-nowrap lg:justify-start">
              <Stars rating={story.rating} />
              <p className="whitespace-nowrap font-sans text-sm font-semibold text-body-text sm:text-base">Verified My ESA Therapist customer</p>
              <span className="text-[#B9AE9C]" aria-hidden="true">
                ·
              </span>
              <time dateTime={story.isoDate} className="whitespace-nowrap font-sans text-sm text-body-text sm:text-base">
                {story.date}
              </time>
            </div>
          </div>

          <div className="w-full max-w-[250px] shrink-0 lg:max-w-[560px] lg:flex-1">
            <div className="rounded-[28px] bg-white p-2 shadow-[0_28px_60px_-32px_rgba(26,61,79,0.55)]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-[#1c3d4e] lg:aspect-video">
                <Image
                  src={story.thumbnail}
                  alt={`${story.name} video testimonial`}
                  fill
                  className="hidden scale-110 object-cover opacity-70 blur-md lg:block"
                  sizes="560px"
                />
                <iframe
                  src={videoEmbedUrl(story.videoId)}
                  title={story.youtubeTitle}
                  className="absolute inset-0 h-full w-full border-0 lg:inset-y-0 lg:left-1/2 lg:h-full lg:w-auto lg:-translate-x-1/2 lg:[aspect-ratio:9/16]"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="mt-3 text-center">
              <a
                href={videoWatchUrl(story.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Watch on YouTube
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          {story.quote && (
            <div className="rounded-[28px] bg-background p-6 sm:p-8 lg:p-10">
              <h2 className="heading-h3 text-primary">{first}&rsquo;s Reason for Recommending My ESA Therapist</h2>
              <blockquote className="mt-5 whitespace-pre-line border-l-4 border-accent pl-5 font-sans text-lg font-semibold leading-8 text-body-text">
                {story.quote}
              </blockquote>
            </div>
          )}

          <ul className={`${story.quote ? "mt-5 " : ""}grid grid-cols-1 gap-4 md:grid-cols-3`}>
            {TRUST_POINTS.map((point) => (
              <li key={point.title} className="rounded-[24px] bg-background p-5 sm:p-6">
                <PointHeading className="font-sans text-lg font-bold text-primary">{point.title}</PointHeading>
                <p className="mt-2 font-sans text-base leading-6 text-body-text">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="heading-h3 text-primary">More customer stories</h2>
            <Link href="/video-testimonials/" className="shrink-0 font-sans text-base font-semibold text-primary underline-offset-4 hover:underline">
              All video stories
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/video-testimonials/${item.slug}/`}
                  className="hover-card hover-surface flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0px_1px_4px_rgba(0,0,0,0.12)]"
                >
                  <div className="relative h-[220px] bg-slate-900">
                    <Image
                      src={item.thumbnail}
                      alt={`${item.name} video testimonial`}
                      fill
                      quality={90}
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 340px"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                        <svg className="ml-0.5 h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-sans text-xl font-bold text-primary">{item.name}</h3>
                    <p className="mt-2 line-clamp-3 font-sans text-base leading-6 text-body-text">{item.youtubeSummary}</p>
                    <p className="mt-4 font-sans text-base font-semibold text-primary">Watch {givenName(item.name)}&rsquo;s story</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
