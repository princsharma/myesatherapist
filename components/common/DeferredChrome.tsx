"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const GlobalDesktopScaler = dynamic(
  () => import("@/components/common/GlobalDesktopScaler").then((m) => m.GlobalDesktopScaler),
  { ssr: false }
);
const NavigationProgress = dynamic(
  () => import("@/components/common/NavigationProgress").then((m) => m.NavigationProgress),
  { ssr: false }
);
const RoutePrefetch = dynamic(
  () => import("@/components/common/RoutePrefetch").then((m) => m.RoutePrefetch),
  { ssr: false }
);

/**
 * Loads non-visual root helpers (resize zoom scaler, hover prefetch, nav progress)
 * after first paint/idle so they don't compete with initial hydration or TBT.
 */
export function DeferredChrome() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const activate = () => {
      if (done) return;
      done = true;
      setReady(true);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const timer = window.setTimeout(() => {
      if (w.requestIdleCallback) w.requestIdleCallback(activate, { timeout: 1200 });
      else activate();
    }, 1200);

    window.addEventListener("pointerdown", activate, { once: true, passive: true });
    window.addEventListener("keydown", activate, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("keydown", activate);
    };
  }, []);

  if (!ready) return null;

  return (
    <>
      <GlobalDesktopScaler />
      <NavigationProgress />
      <RoutePrefetch />
    </>
  );
}
