"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getSport } from "@/lib/sports";

export default function ContactSportSelection() {
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const requestedPackage = searchParams.get("package");
  const requestedExperience = searchParams.get("experience");
  const requestedProgramme = searchParams.get("programme");
  const sport = requestedCategory ? getSport(requestedCategory) : undefined;
  const categoryLabels: Record<string, string> = {
    "world-cup-2027": "Cricket World Cup 2027",
    "safari-holidays": "Safari & Holidays",
    "group-travel": "Group Travel",
  };
  const categoryLabel = sport?.name ?? (requestedCategory ? categoryLabels[requestedCategory] ?? "Other Sports" : undefined);
  const packageLabels: Record<string, string> = {
    "johannesburg-discovery": "Cricket & Johannesburg Discovery",
    "sun-city-pilanesberg": "Cricket, Sun City & Pilanesberg Safari",
    "cape-town-kruger": "Cricket, Cape Town & Kruger Safari",
  };
  const selectedInterest = requestedPackage
    ? packageLabels[requestedPackage] ?? "World Cup package"
    : requestedExperience
      ? `${categoryLabel ?? "Safari"} — ${requestedExperience.replaceAll("-", " ")}`
      : requestedProgramme === "india-south-africa-exchange"
        ? "India–South Africa Sports Exchange"
        : categoryLabel ?? "Sports & Travel";
  const subject = selectedInterest
    ? `Travel enquiry: ${selectedInterest}`
    : "Sports and travel enquiry";
  const emailHref = `mailto:info@gomatchmiles.com?subject=${encodeURIComponent(subject)}`;

  return (
    <div className="rounded-3xl bg-white p-7 shadow-[0_12px_40px_rgba(16,42,67,.08)] sm:p-10">
      <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Enquiry destination</p>
      <h2 className="mt-3 text-2xl font-black text-[#102A43]">Tell us what you are planning</h2>
      <p className="mt-3 leading-7 text-[#526579]">
        This is a Phase 2 contact placeholder. The full enquiry form will be added in a later phase.
      </p>
      <div className="mt-6 rounded-xl bg-[#F4F7FA] p-5">
        <p className="text-sm font-semibold text-[#526579]">Selected interest</p>
        <p className="mt-1 text-lg font-extrabold text-[#102A43]">{selectedInterest}</p>
      </div>
      <a href={emailHref} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#102A43] px-6 py-3 font-bold text-white transition hover:bg-[#18A6A6]">
        Email MatchMiles
      </a>
      <p className="mt-4 text-sm text-[#526579]">Or browse the <Link href="/sports" className="font-bold text-[#102A43] underline decoration-[#18A6A6] underline-offset-4">sports directory</Link>.</p>
    </div>
  );
}
