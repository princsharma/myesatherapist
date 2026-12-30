"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { STATE_INDEX, STATE_INDEX_BY_SLUG } from "@/data/stateIndex";
import { STATE_DROPDOWN_ABBR, STATE_DROPDOWN_ITEM, STATE_DROPDOWN_PANEL } from "@/components/common/stateDropdownClasses";
import { CtaButton } from "@/components/common/CtaButton";
import { promptSelectState } from "@/components/common/promptSelectState";

/** State dropdown plus Get Started button used in the dog and cat letter heroes. */
export function HeroStatePicker() {
  const [selectedState, setSelectedState] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    if (isDropdownOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  const stateLabel = selectedState
    ? STATE_INDEX_BY_SLUG[selectedState]?.name || "Select your State"
    : "Select your State";

  return (
    <div className="relative z-50 mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsDropdownOpen((open) => !open)}
          aria-haspopup="listbox"
          aria-expanded={isDropdownOpen}
          aria-label={selectedState ? `Selected state ${stateLabel}` : "Select your State"}
          className="flex h-[52px] w-[259px] items-center gap-3 rounded-full border border-primary bg-background px-6 shadow-[0px_1px_2px_rgba(0,0,0,0.15)]"
        >
          <Image src="/esa-icons/icon-37.svg" alt="Location" width={24} height={24} unoptimized />
          <span className="flex-1 truncate text-left font-sans text-primary">{stateLabel}</span>
          <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
        </button>
        {isDropdownOpen && (
          <div className={STATE_DROPDOWN_PANEL} style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <div className="py-1">
              {STATE_INDEX.map((state) => (
                <button
                  key={state.slug}
                  type="button"
                  onClick={() => {
                    setSelectedState(state.slug);
                    setIsDropdownOpen(false);
                  }}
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
        href={selectedState ? `/esa-letter-${selectedState}/` : undefined}
        onClick={selectedState ? undefined : promptSelectState}
        stateModal={false}
        variant="accent"
        className="w-[174px]"
      >
        Get Started
      </CtaButton>
    </div>
  );
}
