import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Globe2, ShieldAlert } from "lucide-react";
import PackageCard from "@/components/PackageCard";
import TravelMarketSelector from "@/components/TravelMarketSelector";
import { worldCupPackages } from "@/lib/travel";

export const metadata: Metadata = {
  title: "ICC Men's Cricket World Cup 2027 Travel",
  description: "Explore preliminary Southern Africa cricket travel ideas for the ICC Men's Cricket World Cup 2027.",
  alternates: { canonical: "/world-cup-2027" },
  openGraph: {
    title: "ICC Men's Cricket World Cup 2027 | MatchMiles",
    description: "Cricket travel experiences across South Africa, Zimbabwe and Namibia.",
    url: "https://gomatchmiles.com/world-cup-2027",
    type: "website",
  },
};

export default function WorldCupPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ICC Men's Cricket World Cup 2027 travel package concepts",
    itemListElement: worldCupPackages.map((travelPackage, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: travelPackage.title,
      description: `${travelPackage.duration} travel concept from ${travelPackage.price} ZAR per person sharing, subject to confirmation.`,
      url: `https://gomatchmiles.com/world-cup-2027#${travelPackage.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="relative overflow-hidden bg-[#102A43] pt-20 text-white">
        <Image
          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=2000&q=88"
          alt="Cricket stadium representing World Cup travel"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,42,67,.97)_0%,rgba(16,42,67,.82)_55%,rgba(16,42,67,.28)_100%)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-12 lg:px-8 lg:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-white">World Cup 2027</li>
            </ol>
          </nav>
          <div className="mt-12 max-w-4xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">ICC Men&apos;s Cricket World Cup 2027</p>
            <h1 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Experience cricket in Southern Africa.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/82">
              Explore proposed travel experiences across South Africa, Zimbabwe and Namibia. Build your journey around cricket, destination discovery and your preferred group.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full border border-white/20 bg-[#102A43]/60 px-4 py-2 text-sm font-bold">
                <CalendarDays size={17} className="text-[#18A6A6]" /> Planning window: 2 October-21 November 2027
              </span>
              <span className="flex items-center gap-2 rounded-full border border-white/20 bg-[#102A43]/60 px-4 py-2 text-sm font-bold">
                <Globe2 size={17} className="text-[#18A6A6]" /> South Africa · Zimbabwe · Namibia
              </span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#packages" className="rounded-full bg-[#FF8A32] px-7 py-4 text-center font-extrabold text-[#102A43] transition hover:bg-white">
                Explore Package Concepts
              </a>
              <Link href="/contact?category=world-cup-2027" className="rounded-full border border-white/40 px-7 py-4 text-center font-extrabold transition hover:border-[#18A6A6] hover:text-[#18A6A6]">
                Enquire for 2027
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-10">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Suspense fallback={<div className="h-24 animate-pulse rounded-2xl bg-white" />}>
            <TravelMarketSelector />
          </Suspense>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Plan with clarity</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">Cricket, destinations and thoughtful travel</h2>
          </div>
          <p className="leading-7 text-[#526579]">
            These package concepts are planning examples for international visitors. The final schedule, match programme, accommodation, transport and inclusions must be confirmed before booking. ZAR is the internal base currency.
          </p>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Preliminary Package Concepts</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-[#102A43] md:text-5xl">Three ways to explore Southern Africa</h2>
          </div>
          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {worldCupPackages.map((travelPackage) => (
              <div id={travelPackage.slug} key={travelPackage.slug} className="scroll-mt-24">
                <PackageCard travelPackage={travelPackage} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-8 rounded-3xl border border-[#102A43]/10 bg-[#F4F7FA] p-6 md:grid-cols-[.7fr_1.3fr] md:p-8">
            <div className="flex items-start gap-4">
              <ShieldAlert className="shrink-0 text-[#FF8A32]" size={30} />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#526579]">Important ticket information</p>
                <h2 className="mt-2 text-2xl font-black text-[#102A43]">Tickets are not included or guaranteed</h2>
              </div>
            </div>
            <div>
              <p className="leading-7 text-[#526579]">
                MatchMiles is not an official ICC partner or ticket provider unless formally appointed. Ticket status must be distinguished as <strong>confirmed</strong>, <strong>pending</strong> or <strong>not included</strong>. Tickets are available only through authorised sales channels and subject to availability.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href="https://www.icc-cricket.com/" target="_blank" rel="noreferrer" className="font-bold text-[#102A43] underline decoration-[#18A6A6] decoration-2 underline-offset-4">
                  Official ICC information
                </a>
                <a href="https://www.icc-cricket.com/tickets" target="_blank" rel="noreferrer" className="font-bold text-[#102A43] underline decoration-[#18A6A6] decoration-2 underline-offset-4">
                  Authorised ticket channels
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#18A6A6] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#102A43]/70">2027 Cricket Travel Enquiry</p>
            <h2 className="mt-2 text-3xl font-black text-[#102A43]">Start planning without a payment or commitment</h2>
          </div>
          <Link href="/contact?category=world-cup-2027" className="flex shrink-0 items-center gap-2 rounded-full bg-[#102A43] px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#102A43]">
            Make an Enquiry <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
