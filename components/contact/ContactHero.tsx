"use client";

import React, { useState } from "react";
import { CtaButton } from "@/components/common/CtaButton";
import { ResponsiveHero, standardHeroBackgrounds } from "@/components/common/ResponsiveHero";

const cardStyle = {
  background: "rgba(245, 166, 54, 0.26)",
  border: "1px solid rgba(245, 166, 54, 0.09)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
};

const fieldClass =
  "w-full h-[40px] px-3 rounded-[5px] border border-body-text/40 body-small text-body-text placeholder:text-body-text/70 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:!border-primary transition-[background-color,border-color,color,box-shadow] duration-150";

function filledFieldClass(value: string, settled: boolean, extra = "") {
  const filled = settled && value.trim().length > 0;
  return `${fieldClass} ${filled ? "!border-primary/30 !bg-background !font-semibold !text-primary" : "bg-background/30"} ${extra}`.trim();
}

export function ContactHero() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [settledFields, setSettledFields] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const fieldEvents = (key: string) => ({
    onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const hasValue = event.currentTarget.value.trim().length > 0;
      setSettledFields((current) => ({ ...current, [key]: hasValue }));
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const hp = String(new FormData(e.currentTarget).get("website") ?? "");
    setStatus("sending");
    const res = await fetch("/api/contact/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, hp }),
    }).catch(() => null);
    // Keep what was typed when delivery fails, so nothing is lost.
    if (!res?.ok) return setStatus("failed");
    setStatus("sent");
    setFormData({ firstName: "", lastName: "", email: "", message: "" });
    setSettledFields({});
  };

  return (
    <ResponsiveHero
      centered={false}
      desktopHeight={814}
      tabletMinHeight="780px"
      contentClassName="items-center lg:items-start"
      backgrounds={standardHeroBackgrounds(
        "/hero-image-for-mobile-all.webp",
        "/contact/contact-us-hero-section-tablet.webp",
        "/contact/contact-hero-section.webp",
        { mobile: "object-top", tablet: "object-top", desktop: "object-center" },
      )}
    >
      <div className="w-full max-w-[340px] space-y-4 rounded-[30px] p-5 shadow-sm sm:max-w-[520px] sm:p-8" style={cardStyle}>
        <div className="space-y-2 text-center">
          <h1 className="heading-h1 text-primary">Request Info</h1>
          <p className="body-text text-body-text">
            Feel Free To Connect With Us!
            <br className="sm:hidden" /> (24×7 Available At Your Service)
          </p>
        </div>

        {status === "sent" ? (
          <div role="status" className="color-gradient space-y-2 rounded-2xl p-6 text-center text-white shadow-xl">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent text-xl font-bold text-[#04161C]">
              ✓
            </div>
            <h2 className="heading-h2 text-white">Thank You!</h2>
            <p className="body-text text-white">Your message has been sent successfully.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-left">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="body-text block text-left text-body-text">First Name</span>
                <input
                  type="text"
                  required
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  {...fieldEvents("firstName")}
                  className={filledFieldClass(formData.firstName, !!settledFields.firstName)}
                />
              </label>
              <label className="block space-y-1">
                <span className="body-text block text-left text-body-text">Last Name</span>
                <input
                  type="text"
                  required
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  {...fieldEvents("lastName")}
                  className={filledFieldClass(formData.lastName, !!settledFields.lastName)}
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="body-text block text-left text-body-text">Email Address</span>
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                {...fieldEvents("email")}
                className={filledFieldClass(formData.email, !!settledFields.email)}
              />
            </label>
            <label className="block space-y-1">
              <span className="body-text block text-left text-body-text">Message</span>
              <textarea
                required
                maxLength={5000}
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                {...fieldEvents("message")}
                className={filledFieldClass(formData.message, !!settledFields.message, "h-[72px] py-2")}
              />
            </label>
            <div className="flex flex-col items-center space-y-1 pt-1">
              {status === "failed" && (
                <p role="alert" className="body-small pb-1 text-center font-semibold !text-[#9B1C1C]">
                  Your message could not be sent. Please call{" "}
                  <a href="tel:+18884124041" className="underline">+1 (888) 412-4041</a> or email{" "}
                  <a href="mailto:info@myesatherapist.com" className="underline">info@myesatherapist.com</a>.
                </p>
              )}
              <CtaButton type="submit" variant="accent" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Get Started"}
              </CtaButton>
              <p className="body-small text-center text-body-text">Your information is 100% secure and private.</p>
            </div>
          </form>
        )}
      </div>
    </ResponsiveHero>
  );
}
