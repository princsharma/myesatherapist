"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { STATE_INDEX, STATE_INDEX_BY_SLUG } from "@/data/stateIndex";
import { STATE_DROPDOWN_PANEL, STATE_DROPDOWN_ITEM, STATE_DROPDOWN_ABBR } from "@/components/common/stateDropdownClasses";
import { CtaButton } from "@/components/common/CtaButton";
import { promptSelectState } from "@/components/common/promptSelectState";

/** Interactive state selector + Get Started CTA for the homepage hero. */
export function HomeHeroAction() {
  const [selectedState, setSelectedState] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleStateSelect = (slug: string) => {
    setSelectedState(slug);
    setIsDropdownOpen(false);
  };

  const getStartedHref = selectedState ? `/esa-letter-${selectedState}/` : undefined;
  const stateLabel = selectedState
    ? STATE_INDEX_BY_SLUG[selectedState]?.name || "Select Your State"
    : "Select Your State";

  return (
    <div className="relative z-50 mt-6 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
      <div className="relative z-50" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          aria-haspopup="listbox"
          aria-expanded={isDropdownOpen}
          aria-label={selectedState ? `Selected state ${stateLabel}` : "Select Your State"}
          className="flex h-[54px] w-[246px] items-center justify-center gap-2.5 rounded-[30px] border border-primary bg-background px-6 shadow-[0px_2px_4px_rgba(0,0,0,0.15)] transition-colors hover:bg-white sm:w-auto sm:justify-start sm:px-[29px]"
        >
          <Image
            quality={90}
            src="/esa-icons/icon-37.svg"
            alt="Location"
            width={20}
            sizes="20px"
            height={20}
            unoptimized
            className="icon-sm shrink-0 object-contain"
          />
          <span className="truncate font-sans text-primary">{stateLabel}</span>
          <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {isDropdownOpen && (
          <div className={STATE_DROPDOWN_PANEL} style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <div className="py-1">
              {STATE_INDEX.map((state) => (
                <button
                  key={state.slug}
                  type="button"
                  onClick={() => handleStateSelect(state.slug)}
                  className={STATE_DROPDOWN_ITEM}
                >
                  <span>{state.name}</span>
                  <span className={STATE_DROPDOWN_ABBR}>{state.abbreviation}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <CtaButton
        href={getStartedHref}
        onClick={selectedState ? undefined : promptSelectState}
        stateModal={false}
        variant="accent"
        className="w-[246px] sm:w-[192px]"
      >
        Get Started
      </CtaButton>
    </div>
  );
}
