import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Hotel, Map, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "International Group Travel",
  description: "Custom sports and cultural group travel itineraries for academies, teams, schools, companies and associations.",
  alternates: { canonical: "/group-travel" },
  openGraph: {
    title: "International Group Travel | MatchMiles",
    description: "Custom group journeys for sports, education and international organisations.",
    url: "https://gomatchmiles.com/group-travel",
    type: "website",
  },
};

const groupTypes = [
  ["Sports academies", "Training and exchange concepts", GraduationCap],
  ["Cricket and tennis teams", "Tour planning and match coordination enquiries", Users],
  ["Schools and universities", "Educational and student group itineraries", GraduationCap],
  ["Corporate groups", "Incentive travel and team programmes", Building2],
  ["Families and friends", "Private multi-generational journeys", Users],
  ["International associations", "Community and association travel", Map],
];

export default function GroupTravelPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#102A43] pt-20 text-white">
        <Image
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=88"
          alt="International group sharing a travel experience"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,42,67,.97)_0%,rgba(16,42,67,.78)_54%,rgba(16,42,67,.20)_100%)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-12 lg:px-8 lg:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-white">Group Travel</li>
            </ol>
          </nav>
          <div className="mt-12 max-w-4xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">International Group Travel</p>
            <h1 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Travel better. Together.</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/82">
              Custom itineraries for sports academies, teams, schools, companies, families and international organisations.
            </p>
            <Link href="/contact?category=group-travel" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF8A32] px-7 py-4 font-extrabold text-[#102A43] transition hover:bg-white">
              Request a Group Proposal <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Who We Support</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#102A43] md:text-5xl">Built around the needs of your group</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groupTypes.map(([name, text, Icon]) => (
              <article key={name as string} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#18A6A6]/10 text-[#18A6A6]">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#102A43]">{name as string}</h3>
                <p className="mt-2 text-sm leading-6 text-[#526579]">{text as string}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">What We Can Coordinate</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">One consideration process for the whole group</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Custom group itineraries", "Proposed routes shaped around dates and priorities", Map],
              ["Team accommodation", "Accommodation concepts for the requested category", Hotel],
              ["Ground transport", "Transfers and movement across destinations", Map],
              ["Training coordination", "Possible training and activity enquiries", ShieldCheck],
            ].map(([title, text, Icon]) => (
              <article key={title as string} className="rounded-2xl bg-[#F4F7FA] p-5">
                <Icon size={22} className="text-[#18A6A6]" />
                <h3 className="mt-4 font-extrabold text-[#102A43]">{title as string}</h3>
                <p className="mt-2 text-sm leading-6 text-[#526579]">{text as string}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102A43] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">India–South Africa Sports Exchanges</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Create a structured exchange programme</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/75">
              Indian clubs, academies and associations can enquire about proposed South African sports exchange journeys. Concepts may combine training enquiries, local cultural experiences, sightseeing and safari opportunities. No academy, match or coaching arrangement is represented as confirmed until separately verified.
            </p>
            <Link href="/contact?category=group-travel&programme=india-south-africa-exchange" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF8A32] px-6 py-3.5 font-extrabold text-[#102A43] transition hover:bg-white">
              Enquire for an Exchange <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl">
            <Image src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85" alt="International group travel and exchange" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#18A6A6] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#102A43]/70">Group Enquiry</p>
            <h2 className="mt-2 text-3xl font-black text-[#102A43]">Tell us the group size and travel brief</h2>
          </div>
          <Link href="/contact?category=group-travel" className="shrink-0 rounded-full bg-[#102A43] px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#102A43]">
            Make a Group Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
