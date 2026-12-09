"use client";

import { useEffect } from "react";

type TawkApi = { hideWidget?: () => void; onLoad?: () => void };

/** GTM may inject Tawk after idle. CSS hides the frame; this also calls hideWidget once loaded. */
export function HideLegacyChat() {
  useEffect(() => {
    const w = window as unknown as { Tawk_API?: TawkApi };
    w.Tawk_API = w.Tawk_API || {};
    const previous = w.Tawk_API.onLoad;
    w.Tawk_API.onLoad = () => {
      previous?.();
      w.Tawk_API?.hideWidget?.();
    };
    w.Tawk_API?.hideWidget?.();
  }, []);

  return null;
}
