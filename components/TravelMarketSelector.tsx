"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

const markets = [
  ["india", "India"],
  ["usa", "USA"],
  ["uk", "UK"],
  ["australia", "Australia"],
  ["south-africa", "South Africa"],
  ["uae", "UAE"],
  ["canada", "Canada"],
  ["new-zealand", "New Zealand"],
] as const;

export default function TravelMarketSelector() {
  const searchParams = useSearchParams();
  const selected = searchParams.get("market");

  return (
    <div className="rounded-2xl border border-[#102A43]/10 bg-white p-4">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#526579]">View as a visitor from</p>
      <div className="mt-3 flex flex-wrap gap-2" aria-label="International market selector">
        {markets.map(([slug, name]) => (
          <Link
            key={slug}
            href={`/world-cup-2027?market=${slug}`}
            aria-current={selected === slug ? "page" : undefined}
            className={`rounded-full px-3 py-2 text-sm font-bold transition ${
              selected === slug
                ? "bg-[#18A6A6] text-white"
                : "bg-[#F4F7FA] text-[#102A43] hover:bg-[#102A43] hover:text-white"
            }`}
          >
            {name}
          </Link>
        ))}
      </div>
      {selected ? (
        <p className="mt-3 text-xs text-[#526579]">
          Campaign market: {markets.find(([slug]) => slug === selected)?.[1] ?? "Selected market"}. All prices remain displayed in ZAR unless an approved local price mechanism is configured.
        </p>
      ) : (
        <p className="mt-3 text-xs text-[#526579]">Prices are displayed in ZAR. No live currency conversion is applied.</p>
      )}
    </div>
  );
}
