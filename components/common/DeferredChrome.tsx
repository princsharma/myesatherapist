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
 * strictly during idle so they never compete with initial hydration or first-input INP.
 */
export function DeferredChrome() {
  const [config, setConfig] = useState<{
    ready: boolean;
    needsScaler: boolean;
    hasHover: boolean;
  }>({ ready: false, needsScaler: false, hasHover: false });

  useEffect(() => {
    let cancelled = false;
    const activate = () => {
      if (cancelled) return;
      const w = window.innerWidth;
      const needsScaler = w >= 1024 && w < 1440;
      const hasHover = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
      setConfig({ ready: true, needsScaler, hasHover });
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    const timer = window.setTimeout(() => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(activate, { timeout: 2000 });
      else activate();
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
    };
  }, []);

  if (!config.ready) return null;

  return (
    <>
      {config.needsScaler && <GlobalDesktopScaler />}
      <NavigationProgress />
      {config.hasHover && <RoutePrefetch />}
    </>
  );
}
