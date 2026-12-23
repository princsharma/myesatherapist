import { Snowflake } from "lucide-react";

const FLAKES = [
  "left-[4%] top-3 size-4 opacity-50",
  "left-[10%] bottom-2 size-3 opacity-40",
  "left-[17%] top-3 hidden size-5 opacity-30 lg:block",
  "left-[24%] bottom-2.5 hidden size-4 opacity-50 lg:block",
  "left-[30%] top-3 hidden size-3 opacity-40 xl:block",
  "right-[30%] bottom-3 hidden size-3 opacity-40 xl:block",
  "right-[24%] top-3 hidden size-4 opacity-50 lg:block",
  "right-[17%] bottom-2 hidden size-5 opacity-30 lg:block",
  "right-[14%] top-2 size-3 opacity-40 lg:right-[11%]",
  "right-[7%] bottom-2 size-4 opacity-50",
];

/** Snowflakes behind the Christmas sale banner. */
export function ChristmasDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLAKES.map((position) => (
        <Snowflake key={position} className={`absolute text-white ${position}`} />
      ))}
    </div>
  );
}
