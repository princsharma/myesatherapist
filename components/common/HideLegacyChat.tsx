"use client";

import { useEffect } from "react";

type TawkApi = { hideWidget?: () => void; onLoad?: () => void };

const TAWK_FRAME = 'iframe[title="Chat widget"], iframe[title="Visit tawk.to"]';

/** GTM injects Tawk after the first click. Keep that bubble hidden. */
export function HideLegacyChat() {
  useEffect(() => {
    const w = window as unknown as { Tawk_API?: TawkApi };

    const hide = () => {
      w.Tawk_API?.hideWidget?.();
      document.querySelectorAll(TAWK_FRAME).forEach((node) => {
        const el = node as HTMLElement;
        if (el.style.display === "none" && el.style.visibility === "hidden") return;
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
        el.style.setProperty("pointer-events", "none", "important");
        el.style.setProperty("width", "0", "important");
        el.style.setProperty("height", "0", "important");
      });
    };

    w.Tawk_API = w.Tawk_API || {};
    const previous = w.Tawk_API.onLoad;
    w.Tawk_API.onLoad = () => {
      previous?.();
      hide();
    };

    hide();
    const observer = new MutationObserver(hide);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });
    const timer = window.setInterval(hide, 500);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
