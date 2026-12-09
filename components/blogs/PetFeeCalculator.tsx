"use client";

import { useState } from "react";
import { CtaButton } from "@/components/common/CtaButton";

const DEPOSIT_MIN = 0;
const DEPOSIT_MAX = 1500;
const DEPOSIT_STEP = 25;
const RENT_MIN = 0;
const RENT_MAX = 150;
const RENT_STEP = 5;

function usd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

function FeeSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (next: number) => void;
}) {
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 font-sans text-base font-bold text-primary">
        <span>{label}</span>
        <output htmlFor={id} className="font-sans text-base font-bold text-[#8A6A12]">
          {usd(value)}
        </output>
      </label>
      <input
        id={id}
        className="pfc-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={usd(value)}
        style={{ background: `linear-gradient(to right, #E8B92C ${pct}%, #EAE5DC ${pct}%)` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export function PetFeeCalculator() {
  const [deposit, setDeposit] = useState(300);
  const [monthlyRent, setMonthlyRent] = useState(30);

  const yearlyRent = monthlyRent * 12;
  const withoutTotal = deposit + yearlyRent;

  return (
    <div className="pfc-wrap my-8">
      <style>{`
        .pfc-wrap { container-type: inline-size; }
        .pfc {
          display: grid;
          grid-template-columns: 1fr;
          overflow: hidden;
          background: #fff;
          border: 1px solid #DECDBB;
          border-radius: 20px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
        }
        .pfc-in {
          display: grid;
          gap: 20px;
          align-content: start;
          padding: 22px 20px;
        }
        .pfc-out {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 22px 20px;
          border-top: 1px solid #DECDBB;
          background: #FAF7F2;
        }
        .pfc-range {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 999px;
          outline: none;
          cursor: pointer;
        }
        .pfc-range:focus-visible {
          outline: 3px solid #1D6E72;
          outline-offset: 4px;
        }
        .pfc-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #1A3D4F;
          border: 3px solid #fff;
          box-shadow: 0 0 0 2px #E8B92C, 0 1px 4px rgba(26, 61, 79, 0.28);
          cursor: pointer;
        }
        .pfc-range::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #1A3D4F;
          border: 3px solid #fff;
          box-shadow: 0 0 0 2px #E8B92C;
          cursor: pointer;
        }
        .pfc-range::-moz-range-track {
          background: transparent;
          border: 0;
        }
        @container (min-width: 920px) {
          .pfc { grid-template-columns: 0.92fr 1.08fr; }
          .pfc-in, .pfc-out { padding: 28px 26px; }
          .pfc-out { border-top: 0; border-left: 1px solid #DECDBB; }
        }
      `}</style>
      <div className="pfc">
        <div className="pfc-in">
          <p className="m-0 font-heading text-[22px] font-bold leading-snug text-primary">What your landlord charges for pets</p>
          <FeeSlider
            id="pet-deposit"
            label="Pet deposit or one-time pet fee"
            value={deposit}
            min={DEPOSIT_MIN}
            max={DEPOSIT_MAX}
            step={DEPOSIT_STEP}
            onChange={setDeposit}
          />
          <FeeSlider
            id="pet-rent"
            label="Monthly pet rent"
            value={monthlyRent}
            min={RENT_MIN}
            max={RENT_MAX}
            step={RENT_STEP}
            onChange={setMonthlyRent}
          />
          <p className="m-0 font-sans text-sm font-medium leading-relaxed text-body-text">
            Use the totals for all your animals. These are your landlord&apos;s charges, not our price.
          </p>
          <p className="m-0 rounded-[16px] border border-[#DECDBB] bg-background px-4 py-3.5 font-sans text-base font-bold leading-snug text-primary shadow-[inset_4px_0_0_#E8B92C]">
            An ESA letter saves you <span className="text-[22px] text-[#1D6E72]">{usd(withoutTotal)}</span>
          </p>
        </div>

        <div className="pfc-out" aria-live="polite">
          <div className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2">
            <div className="rounded-[16px] border border-[#DECDBB] bg-white p-4">
              <p className="m-0 mb-2.5 flex items-center gap-2 font-sans text-sm font-bold text-primary">
                <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#FDECEC]">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-2.5" fill="none" stroke="#CC191D" strokeWidth="4" strokeLinecap="round">
                    <path d="M7 7l10 10M17 7 7 17" />
                  </svg>
                </span>
                Without an ESA letter
              </p>
              <Row label="Pet deposit or fee" amount={usd(deposit)} />
              <Row label="Pet rent" hint={`${usd(monthlyRent)} × 12 months`} amount={usd(yearlyRent)} />
              <Row label="You pay your landlord" amount={usd(withoutTotal)} total tone="cost" />
            </div>

            <div className="rounded-[16px] border border-[#1D6E72]/30 bg-white p-4">
              <p className="m-0 mb-2.5 flex items-center gap-2 font-sans text-sm font-bold text-primary">
                <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#1D6E72]">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-2.5" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                With an ESA letter
              </p>
              <Row label="Pet deposit or fee" amount="$0" tone="save" />
              <Row label="Pet rent" amount="$0" tone="save" />
              <Row label="You pay your landlord" amount="$0" total tone="save" />
            </div>
          </div>

          <div className="rounded-[16px] border border-[#1D6E72]/25 bg-white px-4 py-4 text-center">
            <span className="mx-auto mb-2 block h-[3px] w-9 rounded-[2px] bg-accent" />
            <p className="m-0 font-heading text-[22px] font-bold leading-tight text-primary">
              You save <span className="text-[34px] text-[#1D6E72]">{usd(withoutTotal)}</span>
            </p>
            <p className="m-0 mt-1 font-sans text-sm font-medium leading-relaxed text-body-text">
              in pet charges in your first 12 months, and {usd(monthlyRent)} a month after that.
            </p>
          </div>

          <CtaButton forceStateModal letter="esa" className="w-full">
            See If I Qualify
          </CtaButton>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  hint,
  amount,
  total = false,
  tone = "default",
}: {
  label: string;
  hint?: string;
  amount: string;
  total?: boolean;
  tone?: "default" | "cost" | "save";
}) {
  const amountClass =
    tone === "cost" ? "text-[17px] text-red-600" : tone === "save" ? "text-[#1D6E72]" : "text-primary";
  return (
    <div
      className={`flex items-baseline justify-between gap-2 py-1.5 font-sans text-sm ${
        total ? "mt-1 border-t-[1.5px] border-[#DECDBB] pt-2.5" : "border-t border-line-200"
      }`}
    >
      <span className={total ? "font-bold text-primary" : "font-medium text-body-text"}>
        {label}
        {hint ? <small className="mt-0.5 block text-xs font-medium text-body-text/80">{hint}</small> : null}
      </span>
      <b className={`whitespace-nowrap font-bold ${amountClass} ${total && tone === "save" ? "text-[17px]" : ""}`}>{amount}</b>
    </div>
  );
}
