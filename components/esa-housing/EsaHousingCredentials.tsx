import React from "react";
import Image from "next/image";
import Link from "next/link";
import { WaveImage } from "@/components/esa-online/EsaOnlineShared";
import { CheckCircle, NOTE_LINK, SCALED_H2, SCALED_P } from "./EsaHousingShared";

const ITEMS = [
  { title: "Licensed Professional’s Information", description: "Name, credentials, license type, and state of practice." },
  { title: "Professional Letterhead", description: "Official provider or professional letterhead." },
  { title: "Date of Issuance", description: "The date the letter was issued after evaluation." },
  { title: "Clinical Recommendation", description: "Confirmation that the ESA letter is clinically recommended." },
  { title: "Provider Signature and Contact Details", description: "Provider’s signature and relevant contact information for verification purposes." },
  { title: "State Compliance Details", description: "Documentation that meets state requirements and professional guidelines." },
];

export function EsaHousingCredentials() {
  return (
    <section className="w-full bg-white relative overflow-hidden xl:min-h-[min(47.4vw,682px)]">
      <div className="hidden xl:block absolute inset-y-0 right-0 w-[min(50%,720px)]">
        <Image
          quality={90}
          src="/esa-housing/esa-letter-housing-legitimate-letter.webp"
          alt="Licensed professional showing an ESA letter to a woman sitting with her golden retriever"
          fill
          className="object-cover object-left-top"
          sizes="(min-width: 1440px) 720px, 50vw"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 xl:pl-[min(5.56vw,80px)] xl:pr-0 pb-14 sm:pb-20 xl:py-8 xl:max-[1439px]:py-5">
        <WaveImage
          hideClass="xl:hidden"
          alt="Licensed professional showing an ESA letter to a woman sitting with her golden retriever"
          mobile={{ src: "/esa-housing/esa-letter-housing-legitimate-letter-mobile.webp", w: 1276, h: 1060 }}
          tablet={{ src: "/esa-housing/esa-letter-housing-legitimate-letter-mobile.webp", w: 1276, h: 1060 }}
        />
        <div className="mx-auto w-full max-w-[626px] xl:mx-0 xl:max-w-[min(43.5vw,626px)] flex flex-col gap-7 xl:gap-5">
          <div className="flex flex-col gap-4 text-center xl:gap-3 xl:text-left">
            <h2 className={`heading-h2 ${SCALED_H2}`}>What Does a Legitimate ESA Letter for Housing Look Like?</h2>
            <p className={SCALED_P}>
              A legitimate ESA letter is issued by a licensed mental health professional after a clinical evaluation. It is not the same as an ESA registration or certificate.
            </p>
          </div>

          <div className="flex flex-col gap-5 xl:gap-4">
            <h3 className="heading-h3 text-primary text-center xl:text-left">A Valid ESA Letter Includes</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 xl:gap-x-4 xl:gap-y-3">
              {ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle />
                  <div className="flex flex-col">
                    <p className="body-strong text-primary xl:max-[1439px]:text-[15px]! xl:max-[1439px]:leading-5!">{item.title}</p>
                    <p className="body text-body-text xl:max-[1439px]:text-sm! xl:max-[1439px]:leading-5!">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex overflow-hidden rounded-[20px] bg-background shadow-[0px_2px_4px_rgba(0,0,0,0.1)]">
            <div className="w-[10px] sm:w-[13px] shrink-0 bg-[#1D6E72]" />
            <p className="body-small text-body-text px-5 py-4 xl:max-[1439px]:px-3 xl:max-[1439px]:py-3 xl:max-[1439px]:text-[13px]!">
              <strong>Note:</strong> Check out our{" "}
              <Link href="/blog/esa-guide/esa-letter-sample/" className={NOTE_LINK}>ESA letter sample</Link>{" "}
              to know what an ESA letter actually looks like.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
