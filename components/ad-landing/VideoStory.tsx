"use client";

import React, { useState } from "react";

// Click-to-play client story. The YouTube player loads only after a tap, so the page stays fast.
export function VideoStory({ id, name, quote }: { id: string; name: string; quote: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="flex flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-line-200">
      <div className="relative aspect-video bg-[#1A3D4F]">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={`${name} talks about My ESA Therapist`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${name}'s story`}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-0 bg-[#1A3D4F]/25 transition-colors group-hover:bg-[#1A3D4F]/10" />
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 size-7 fill-[#1A3D4F]" aria-hidden>
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden>
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          ))}
        </div>
        <blockquote className="mt-3 font-sans text-[16px] leading-[26px] text-[#1A3D4F]">&ldquo;{quote}&rdquo;</blockquote>
        <figcaption className="mt-auto pt-4 font-sans text-[14px] font-bold text-[#1D6E72]">{name}, verified client</figcaption>
      </div>
    </figure>
  );
}
