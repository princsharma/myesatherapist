"use client";

import { useEffect, useState } from "react";
import { HideLegacyChat } from "@/components/common/HideLegacyChat";

const GREETING_MS = 5000;

/** Care-team launcher: a small dog, drawn for this brand. */
export function LiveChat() {
  const [greeting, setGreeting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setGreeting(false), GREETING_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <HideLegacyChat />
      <div
        className={`met-live-chat fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[95] print:hidden${greeting ? " is-greeting" : ""}`}
      >
        <span className="met-chat-bubble">Need help? We're here to chat!</span>
        <button type="button" aria-label="Chat with My ESA Therapist" className="met-buddy">
          <svg viewBox="0 0 100 100" className="h-[68px] w-[68px]" aria-hidden="true">
            <g className="met-ear met-ear-left">
              <path d="M34 34c-16-2-26 14-20 32 4 12 18 14 24 2 4-10 2-24-4-34Z" fill="#E8B92C" stroke="#1A3D4F" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M32 40c-9 0-15 10-11 20 2 6 9 7 12 1 2-6 1-16-1-21Z" fill="#F8E3A4" />
            </g>
            <g className="met-ear met-ear-right">
              <path d="M66 34c16-2 26 14 20 32-4 12-18 14-24 2-4-10-2-24 4-34Z" fill="#E8B92C" stroke="#1A3D4F" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M68 40c9 0 15 10 11 20-2 6-9 7-12 1-2-6-1-16 1-21Z" fill="#F8E3A4" />
            </g>
            <circle cx="50" cy="58" r="28" fill="#FFFCF8" stroke="#1A3D4F" strokeWidth="2.4" />
            <g className="met-buddy-eyes" fill="#1A3D4F">
              <ellipse cx="40" cy="54" rx="3.1" ry="4" />
              <ellipse cx="60" cy="54" rx="3.1" ry="4" />
              <circle cx="41.1" cy="52.7" r="1" fill="#fff" />
              <circle cx="61.1" cy="52.7" r="1" fill="#fff" />
            </g>
            <ellipse cx="50" cy="64" rx="4.2" ry="3" fill="#1A3D4F" />
            <path d="M41 70c2.8 4 15.2 4 18 0" fill="none" stroke="#1A3D4F" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </>
  );
}
