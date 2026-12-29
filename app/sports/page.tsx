import type { Metadata } from "next";
import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { sports } from "@/lib/sports";

export const metadata: Metadata = {
  title: "Sports Directory | International Sports & Travel",
  description: "Explore international sports and travel experiences across cricket, football, tennis and more with MatchMiles.",
  alternates: { canonical: "/sports" },
  openGraph: {
    title: "Sports Directory | MatchMiles Experiences",
    description: "Explore sports travel ideas for players, families, academies and organisations.",
    url: "https://gomatchmiles.com/sports",
    type: "website",
  },
};

export default function SportsDirectoryPage() {
  return (
    <>
      <section className="bg-[#102A43] pt-20 text-white">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 lg:px-8 lg:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-white">Sports</li>
            </ol>
          </nav>
          <p className="mt-10 text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Sports & Travel</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl">Find your sport. Discover your next journey.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">
            Explore international sports and travel ideas for players, families, academies, clubs and organisations. Experiences are developed around each enquiry and remain subject to local arrangements and availability.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Explore the directory</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">12 sports, countless ways to travel</h2>
            </div>
            <Link href="/contact?category=other-sports" className="font-bold text-[#102A43] underline decoration-[#FF8A32] decoration-2 underline-offset-8">
              Have another sport in mind?
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sports.map((sport) => (
              <ExperienceCard
                key={sport.slug}
                title={sport.name}
                description={sport.description}
                href={`/sports/${sport.slug}`}
                image={sport.image}
                imageAlt={sport.imageAlt}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-black text-[#102A43]">A different sport or a unique group idea?</h2>
            <p className="mt-2 text-[#526579]">Tell us what you have in mind and we can discuss possible travel concepts.</p>
          </div>
          <Link href="/contact?category=other-sports" className="rounded-full bg-[#102A43] px-6 py-3.5 font-bold text-white transition hover:bg-[#18A6A6]">
            Talk to MatchMiles
          </Link>
        </div>
      </section>
    </>
  );
}
