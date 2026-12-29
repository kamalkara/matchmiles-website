import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { WorldCupPackage } from "@/lib/travel";

type PackageCardProps = {
  travelPackage: WorldCupPackage;
  market?: string;
};

export default function PackageCard({ travelPackage, market }: PackageCardProps) {
  const marketParam = market ? `&market=${encodeURIComponent(market)}` : "";

  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-[0_14px_45px_rgba(16,42,67,.10)] ring-1 ring-[#102A43]/5">
      <div className="relative aspect-[16/10]">
        <Image
          src={travelPackage.image}
          alt={travelPackage.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 390px"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#102A43]/75 to-transparent" />
        <div className="absolute bottom-5 left-5 rounded-full bg-[#FF8A32] px-4 py-2 text-sm font-black text-[#102A43]">
          From {travelPackage.price} PPS
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#18A6A6]">{travelPackage.duration}</p>
        <h3 className="mt-2 text-2xl font-black leading-tight text-[#102A43]">{travelPackage.title}</h3>
        <div className="mt-4 flex items-start gap-2 text-sm text-[#526579]">
          <MapPin size={17} className="mt-0.5 shrink-0 text-[#18A6A6]" />
          <span>{travelPackage.destinations.join(" · ")}</span>
        </div>
        <div className="mt-5 border-t border-[#102A43]/10 pt-5">
          <p className="flex items-center gap-2 text-sm font-black text-[#102A43]">
            <CalendarDays size={17} className="text-[#18A6A6]" /> Suggested itinerary
          </p>
          <ul className="mt-3 space-y-2">
            {travelPackage.itinerary.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-6 text-[#526579]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8A32]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <dl className="mt-5 grid grid-cols-1 gap-3 text-sm">
          <div className="rounded-xl bg-[#F4F7FA] p-4">
            <dt className="font-black text-[#102A43]">Accommodation</dt>
            <dd className="mt-1 text-[#526579]">{travelPackage.accommodation}</dd>
          </div>
          <div className="rounded-xl bg-[#F4F7FA] p-4">
            <dt className="font-black text-[#102A43]">Transport</dt>
            <dd className="mt-1 text-[#526579]">{travelPackage.transport}</dd>
          </div>
        </dl>
        <details className="mt-5 rounded-xl border border-[#102A43]/10 p-4">
          <summary className="cursor-pointer font-bold text-[#102A43]">Inclusions & exclusions</summary>
          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="font-black text-[#102A43]">Included concepts</p>
              <ul className="mt-2 space-y-1 text-[#526579]">
                {travelPackage.inclusions.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div>
              <p className="font-black text-[#102A43]">Not included</p>
              <ul className="mt-2 space-y-1 text-[#526579]">
                {travelPackage.exclusions.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
          </div>
        </details>
        <p className="mt-5 text-xs leading-5 text-[#526579]">
          Preliminary planning estimate only. Subject to supplier confirmation, availability and itinerary changes.
        </p>
        <Link
          href={`/contact?category=world-cup-2027&package=${travelPackage.slug}${marketParam}`}
          className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-[#102A43] px-6 py-3 font-extrabold text-white transition hover:bg-[#18A6A6]"
        >
          Enquire Now
        </Link>
      </div>
    </article>
  );
}

