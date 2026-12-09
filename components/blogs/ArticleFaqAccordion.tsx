"use client";

import React, { useState } from "react";
import { FaqRow } from "@/components/home/FaqRow";

export function ArticleFaqAccordion({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <div className="mt-6 divide-y divide-primary/10 border-y border-primary/10">
      {items.map((f, i) => (
        <FaqRow
          key={i}
          num={String(i + 1).padStart(2, "0")}
          q={f.q}
          a={f.a}
          open={openFaq === i}
          onToggle={() => setOpenFaq(openFaq === i ? null : i)}
        />
      ))}
    </div>
  );
}
