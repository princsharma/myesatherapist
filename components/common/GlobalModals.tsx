"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  OPEN_ESA_CHECKER_EVENT,
  OPEN_STATE_MODAL_EVENT,
  type StateModalLetter,
} from "@/components/common/evaluationCta";

const StateSelectModal = dynamic(
  () => import("@/components/common/StateSelectModal").then((m) => m.StateSelectModal),
  { ssr: false },
);
const EsaEligibilityModal = dynamic(
  () => import("@/components/common/EsaEligibilityModal").then((m) => m.EsaEligibilityModal),
  { ssr: false },
);
const ExitIntentPopup = dynamic(
  () => import("@/components/common/ExitIntentPopup").then((m) => m.ExitIntentPopup),
  { ssr: false },
);

export function GlobalModals() {
  const [stateModal, setStateModal] = useState<{ mounted: boolean; letter?: StateModalLetter }>({ mounted: false });
  const [checkerMounted, setCheckerMounted] = useState(false);
  const [exitMounted, setExitMounted] = useState(false);

  useEffect(() => {
    const onState = (event: Event) => {
      const requested = (event as CustomEvent<{ letter?: StateModalLetter }>).detail?.letter;
      setStateModal((prev) => (prev.mounted ? prev : { mounted: true, letter: requested }));
    };
    const onChecker = () => setCheckerMounted(true);

    window.addEventListener(OPEN_STATE_MODAL_EVENT, onState);
    window.addEventListener(OPEN_ESA_CHECKER_EVENT, onChecker);

    const delay = window.location.hash === "#exit-preview" ? 200 : 9500;
    // Ad landing pages (/get/...) keep one job: start the evaluation. No exit popup there.
    const adPage = window.location.pathname.startsWith("/get/");
    const timer = window.setTimeout(() => {
      if (!adPage) setExitMounted(true);
    }, delay);

    return () => {
      window.removeEventListener(OPEN_STATE_MODAL_EVENT, onState);
      window.removeEventListener(OPEN_ESA_CHECKER_EVENT, onChecker);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {stateModal.mounted && <StateSelectModal defaultOpen initialLetter={stateModal.letter} />}
      {checkerMounted && <EsaEligibilityModal defaultOpen />}
      {exitMounted && <ExitIntentPopup armDelay={500} />}
    </>
  );
}
