"use client";

import { track } from "@/lib/track";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { VIDEO_TESTIMONIALS } from "@/data/videoTestimonials";

function givenName(name: string) {
  return name.split(" ")[0].replace(/\.$/, "");
}

export function VideoTestimonialsGridSection() {
  return (
    <section className="relative w-full bg-background pt-[180px] sm:pt-28 lg:pt-32 pb-16 sm:pb-24 lg:pb-32">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-[820px] mx-auto mb-10 sm:mb-14">
          <h2 className="heading-h2 text-primary mb-3 sm:mb-4">
            Client Video Testimonials About Their ESA Evaluation Experience
          </h2>
          <p className="body-large text-body-text">
            Watch our clients share their personal experiences and success stories
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-[1256px] mx-auto">
          {VIDEO_TESTIMONIALS.map((review) => (
            <Link
              key={review.id}
              href={`/video-testimonials/${review.slug}/`}
              onClick={() => track("video_play", { video_title: review.name, location: "video_testimonials" })}
              className="hover-card hover-surface bg-white shadow-[0px_1px_4px_rgba(0,0,0,0.15)] rounded-[20px] overflow-hidden flex flex-col sm:flex-row items-stretch lg:last:odd:col-span-2 lg:last:odd:max-w-[616px] lg:last:odd:w-full lg:last:odd:mx-auto"
            >
              <div className="relative h-[340px] w-full shrink-0 overflow-hidden bg-slate-900 group sm:h-auto sm:min-h-[370px] sm:w-[276px]">
                <Image
                  quality={90}
                  src={review.thumbnail}
                  alt={`${review.name} video testimonial`}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, 276px"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <svg className="w-7 h-7 fill-current ml-1" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between h-full min-h-[290px] w-full p-6 sm:min-h-[350px] sm:py-9 sm:pl-4 sm:pr-4">
                <div className="space-y-2">
                  <h3 className="heading-h3 text-primary">{review.name}</h3>
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-5 sm:w-6 h-5 sm:h-6 text-accent fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <p className="font-sans font-semibold text-base sm:text-[16px] leading-[25px] sm:leading-[26px] text-body-text my-4 whitespace-pre-line">
                  {review.quote ?? review.youtubeSummary}
                </p>

                <div className="flex flex-nowrap items-center justify-between gap-3 border-t border-slate-100 pt-2 sm:border-0">
                  <span className="whitespace-nowrap font-sans text-sm font-semibold text-primary">
                    Watch {givenName(review.name)}&rsquo;s story
                  </span>
                  <time dateTime={review.isoDate} className="whitespace-nowrap font-sans text-sm font-semibold leading-5 text-body-text">
                    {review.date}
                  </time>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
