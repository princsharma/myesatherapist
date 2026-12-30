"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { CAT_CONDITIONS } from "@/data/esaCatPage";

type Placement = { top: number; left?: number; right?: number; label?: string; photo: string; alt: string };

// Where each label floats around the photo from 1024px up, in % of the stage.
// `label` is a short name for the pill (the popover then spells it out), `photo` is the
// popover cover: real photos of people with cats (Unsplash), no generated images.
const PLACEMENTS: Record<string, Placement> = {
  "Anxiety Disorders": { left: 28, top: 0, photo: "/blog-images/instant-esa-letter/woman-typing-on-laptop-with-kitten.webp", alt: "Woman in a pink shirt typing on a laptop while a kitten sits on the keyboard" },
  "Obsessive-Compulsive Disorder (OCD)": { left: 3, top: 23, label: "OCD", photo: "/blog-images/esa-for-ocd/woman-stroking-tabby-cat-by-window.webp", alt: "Woman stroking a tabby cat beside a sunlit window" },
  "Post-Traumatic Stress Disorder (PTSD)": { left: 22, top: 20, label: "PTSD", photo: "/esa-cats/condition-woman-hugging-kitten.webp", alt: "Woman hugging a tabby cat close to her face" },
  "Attention-Deficit/Hyperactivity Disorder (ADHD)": { left: 0, top: 60, label: "ADHD", photo: "/esa-cats/condition-petting-cat-by-laptop.webp", alt: "Person petting a white and orange cat lying beside a laptop" },
  "Autism Spectrum Disorder (ASD)": { left: 3, top: 41, photo: "/blog-images/esa-for-autism/calico-cat-sleeping-on-a-lap.webp", alt: "Calico cat sleeping on a person's lap" },
  "Cyclothymic Disorder": { left: 6, top: 4, photo: "/esa-cats/condition-cat-on-lap.webp", alt: "White and orange cat sitting on a person's lap" },
  "Hoarding Disorder": { right: 2, top: 80, photo: "/esa-cats/condition-cat-held-in-sweater.webp", alt: "Black and white cat held in the arms of a person in a knit sweater" },
  "Body Dysmorphic Disorder (BDD)": { right: 0, top: 15, photo: "/esa-cats/condition-kitten-in-arms.webp", alt: "Sleepy orange kitten resting in a person's arms" },
  "Acute Stress Disorder": { right: 22, top: 0, photo: "/esa-cats/condition-woman-carrying-tabby.webp", alt: "Person in a purple sweater holding a tabby kitten outdoors" },
  "Dissociative Identity Disorder (DID)": { right: 0, top: 37, photo: "/esa-cats/condition-hand-petting-cat.webp", alt: "Hand stroking the chin of a calico cat with its eyes closed" },
  "Eating Disorders": { left: 3, top: 80, photo: "/esa-cats/condition-orange-cat-on-lap.webp", alt: "Orange and white cat on a person's lap beside a tablet" },
  "Chronic Insomnia Disorder": { right: 1, top: 59, photo: "/esa-cats/condition-kitten-on-knee.webp", alt: "Tabby kitten resting on a person's knee" },
};

export function EsaCatsConditions() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="conditions" className="overflow-x-clip bg-background px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8 xl:pt-20">
      <div className="mx-auto max-w-[1214px]">
        <div className="mx-auto mb-8 max-w-[1062px] space-y-2.5 text-center sm:mb-10 xl:mb-14">
          <h2 className="heading-h2">Mental Health Conditions That May Make You Eligible for an ESA Cat</h2>
          <p className="body-large">
            A cat may support people living with certain mental health conditions. A licensed professional reviews your needs to decide if an ESA cat letter is right for you.
          </p>
        </div>

        <div className="flex flex-col items-center gap-8 lg:relative lg:block lg:aspect-[1214/466]">
          <div className="pointer-events-none relative aspect-[2000/1101] w-full max-w-lg lg:absolute lg:bottom-0 lg:left-[22%] lg:w-[56%] lg:max-w-none">
            <Image
              src="/esa-cats/conditions-woman-tabby-sofa.webp"
              alt="Woman sitting on a sofa with her hand on a tabby cat"
              fill
              quality={90}
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 56vw, (min-width: 640px) 512px, 100vw"
              className="object-contain object-bottom"
            />
          </div>

          {open && (
            <div aria-hidden className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(null)} />
          )}

          <ul className="flex flex-wrap justify-center gap-3 lg:contents">
            {CAT_CONDITIONS.map(({ title, description, icon }, index) => {
              const place = PLACEMENTS[title];
              const isOpen = open === title;
              const tipId = `cat-condition-${index}`;
              const style = {
                "--top": `${place.top}%`,
                "--left": place.left === undefined ? "auto" : `${place.left}%`,
                "--right": place.right === undefined ? "auto" : `${place.right}%`,
              } as CSSProperties;
              return (
                <li
                  key={title}
                  style={style}
                  className={`relative lg:absolute lg:left-[var(--left)] lg:right-[var(--right)] lg:top-[var(--top)] ${isOpen ? "z-40" : "z-20"}`}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(title)}
                  onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(null)}
                >
                  <button
                    type="button"
                    aria-describedby={tipId}
                    onClick={() => setOpen(title)}
                    onFocus={() => setOpen(title)}
                    onBlur={() => setOpen(null)}
                    className="badge-hover flex h-12 cursor-pointer items-center gap-3 whitespace-nowrap rounded-[10px] bg-white pl-2 pr-4 shadow-[0_10px_25px_-10px_rgba(46,90,102,0.35)] lg:h-[38px] lg:gap-2 lg:pr-3 xl:h-12 xl:gap-3 xl:pr-4"
                  >
                    <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E8EEF0] lg:size-[26px] xl:size-[35px]">
                      <Image src={icon} alt={`${title} icon`} width={20} height={20} unoptimized className="size-[18px] object-contain lg:size-4 xl:size-5" />
                    </span>
                    <span
                      className="bg-clip-text font-sans text-base font-medium text-transparent sm:text-[18px] lg:text-[15px] xl:text-[18px]"
                      style={{ backgroundImage: "var(--color-gradient)" }}
                    >
                      {place.label ?? title}
                    </span>
                  </button>
                  <div
                    id={tipId}
                    role="tooltip"
                    className={`absolute w-[270px] rounded-[14px] border border-[#E2E8F0] bg-white p-3 text-left shadow-[0_12px_36px_rgba(0,0,0,0.18)] max-lg:fixed max-lg:inset-x-0 max-lg:top-1/2 max-lg:mx-auto max-lg:-translate-y-1/2 ${
                      place.top > 45 ? "lg:bottom-full lg:mb-2" : "lg:top-full lg:mt-2"
                    } ${place.right === undefined ? "lg:left-0" : "lg:right-0"} ${isOpen ? "" : "hidden"}`}
                  >
                    <span
                      aria-hidden
                      className={`absolute hidden size-3.5 rotate-45 border-[#E2E8F0] bg-white lg:block ${
                        place.top > 45 ? "-bottom-[7px] border-b border-r" : "-top-[7px] border-l border-t"
                      } ${place.right === undefined ? "left-6" : "right-6"}`}
                    />
                    <div className="relative h-[140px] overflow-hidden rounded-[8px] bg-[#E8EEF0]">
                      <Image
                        src={place.photo}
                        alt={place.alt}
                        fill
                        quality={85}
                        sizes="250px"
                        className="object-cover"
                      />
                    </div>
                    {place.label && <p className="body-strong mt-2 text-primary">{title}</p>}
                    <p className={`body text-body-text ${place.label ? "" : "mt-2"}`}>{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mt-8 rounded-[20px] border-l-[5px] border-[#EFBF2F] bg-[#FEF8EC] p-6 shadow-[0px_1px_4px_rgba(0,0,0,0.06)] sm:p-8 lg:mt-0">
          <p className="body text-body-text">
            <strong className="font-bold text-primary">Note:</strong> Having one of these conditions does not guarantee ESA approval. A professional licensed in your state will review your symptoms, daily struggles, and need for an ESA cat. An ESA letter is documentation from a licensed professional. It does not guarantee your housing request will be approved.
          </p>
        </div>
      </div>
    </section>
  );
}
