import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Globe2, Users } from "lucide-react";
import type { Sport } from "@/lib/sports";

type SportDetailProps = {
  sport: Sport;
};

const faqs = [
  {
    question: "Are the camps and coaching programmes confirmed?",
    answer: "No. Programme descriptions on this page are proposed experience ideas. Providers, dates, inclusions and availability would need to be confirmed before any booking.",
  },
  {
    question: "Can junior and adult groups enquire?",
    answer: "Yes. Enquiries can be made for junior or adult players, families, clubs and other groups. Any age requirements depend on the specific programme being explored.",
  },
  {
    question: "Can travel be arranged around our group?",
    answer: "You can share your preferred dates, group size and travel interests in an enquiry. Itinerary options depend on destination, local arrangements and availability.",
  },
];

export default function SportDetail({ sport }: SportDetailProps) {
  const enquiryUrl = `/contact?category=${encodeURIComponent(sport.slug)}`;

  return (
    <>
      <div className="bg-[#F4F7FA] pt-20">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-[1280px] px-5 pt-5 text-sm text-[#526579] lg:px-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-[#18A6A6]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/sports" className="hover:text-[#18A6A6]">Sports</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[#102A43]">{sport.name}</li>
          </ol>
        </nav>
      </div>

      <section className="relative min-h-[510px] overflow-hidden bg-[#102A43] text-white">
        <Image src={sport.image} alt={sport.imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102A43]/95 via-[#102A43]/70 to-[#102A43]/15" />
        <div className="relative mx-auto flex min-h-[510px] max-w-[1280px] items-center px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Sports & Travel Experiences</p>
            <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">{sport.name} Experiences</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">{sport.introduction}</p>
            <Link href={enquiryUrl} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF8A32] px-7 py-4 font-extrabold text-[#102A43] transition hover:-translate-y-0.5 hover:bg-white">
              Enquire about {sport.name} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Ideas to Explore</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">Build a journey around your sport</h2>
            <p className="mt-5 leading-7 text-[#526579]">
              MatchMiles is an international sports and travel platform connecting players, families, academies and organisations with travel experiences. The following are proposed concepts, not confirmed programmes or partnerships.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Training camps and coaching",
                text: `Discuss possible ${sport.name.toLowerCase()} training camps or coaching programme concepts for junior or adult participants. Providers, delivery, dates and availability require confirmation.`,
              },
              {
                title: "International academy exchanges",
                text: "Explore a proposed academy, club or community exchange. No specific host organisation or partnership is represented as confirmed.",
              },
              {
                title: "Tournaments and competition",
                text: "Discuss travel around relevant competitions or events. Schedules, entry, admission and ticket availability are controlled by event organisers and remain unconfirmed.",
              },
            ].map((idea) => (
              <article key={idea.title} className="rounded-2xl bg-[#F4F7FA] p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#18A6A6]">
                  <Check size={20} />
                </span>
                <h3 className="mt-4 text-lg font-extrabold leading-6 text-[#102A43]">{idea.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#526579]">{idea.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 md:grid-cols-2 lg:px-8">
          <article className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#18A6A6]/10 text-[#18A6A6]"><Users size={24} /></div>
            <h2 className="mt-5 text-2xl font-black text-[#102A43]">Who can enquire?</h2>
            <p className="mt-3 leading-7 text-[#526579]">We welcome enquiries from a range of participants and organisations:</p>
            <ul className="mt-5 space-y-3">
              {sport.audiences.map((audience) => (
                <li key={audience} className="flex items-start gap-3 text-[#526579]">
                  <Check size={18} className="mt-1 shrink-0 text-[#18A6A6]" />{audience}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl bg-[#102A43] p-8 text-white shadow-sm md:p-10">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-[#18A6A6]"><Globe2 size={24} /></div>
            <h2 className="mt-5 text-2xl font-black">Countries and destinations</h2>
            <p className="mt-3 leading-7 text-white/70">Places to discuss for a possible sports and travel itinerary include:</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {sport.destinations.map((destination) => (
                <li key={destination} className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold">{destination}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-white/60">Destinations are illustrative options, not confirmed local arrangements.</p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Group Travel</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">Share the experience with your team</h2>
          </div>
          <div>
            <p className="leading-7 text-[#526579]">
              Clubs, academies, sports associations, families and private groups can enquire about a journey shaped around {sport.name.toLowerCase()}. Travel concepts may combine sport-related interests with destination discovery, subject to each group&apos;s needs and local availability.
            </p>
            <Link href={enquiryUrl} className="mt-5 inline-flex items-center gap-2 font-bold text-[#102A43] underline decoration-[#FF8A32] decoration-2 underline-offset-4">
              Discuss a group idea <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#102A43] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Why MatchMiles</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-tight md:text-4xl">A travel platform built around your sporting interests</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              ["International perspective", "Explore sports and travel ideas across countries, shaped around your group's interests."],
              ["One enquiry, considered planning", "Share dates, group details and priorities so possible itinerary options can be discussed."],
              ["Clear about what is proposed", "Experiences, providers, event access and availability are confirmed only if separately arranged."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <p className="text-center text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Frequently Asked Questions</p>
          <h2 className="mt-3 text-center text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">{sport.name} travel questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-[#102A43]/10 bg-white p-5 open:bg-[#F4F7FA]">
                <summary className="cursor-pointer list-none pr-6 font-bold text-[#102A43] marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18A6A6]">
                  {faq.question}
                </summary>
                <p className="mt-3 leading-7 text-[#526579]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#18A6A6] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#102A43]/70">Start a conversation</p>
            <h2 className="mt-2 text-3xl font-black text-[#102A43]">Explore a {sport.name.toLowerCase()} journey</h2>
            <p className="mt-2 text-[#102A43]/75">Share your interests and group details. Specific options depend on availability.</p>
          </div>
          <Link href={enquiryUrl} className="shrink-0 rounded-full bg-[#102A43] px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#102A43]">
            Make an Enquiry
          </Link>
        </div>
      </section>

      <div className="bg-[#F4F7FA] py-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap gap-x-6 gap-y-2 px-5 text-sm font-semibold text-[#526579] lg:px-8">
          <span>Explore other sports:</span>
          <Link href="/sports" className="text-[#102A43] underline decoration-[#18A6A6] underline-offset-4 hover:text-[#18A6A6]">All sports</Link>
          <Link href="/world-cup-2027" className="text-[#102A43] underline decoration-[#18A6A6] underline-offset-4 hover:text-[#18A6A6]">World Cup 2027</Link>
        </div>
      </div>
    </>
  );
}
