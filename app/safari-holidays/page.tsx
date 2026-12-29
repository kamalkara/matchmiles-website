import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { safariExperiences } from "@/lib/travel";

export const metadata: Metadata = {
  title: "South Africa Safari Holidays",
  description: "Explore South African safari and holiday ideas across Kruger, Pilanesberg, Cape Town and the Garden Route.",
  alternates: { canonical: "/safari-holidays" },
  openGraph: {
    title: "South Africa Safari Holidays | MatchMiles",
    description: "Safari, wildlife and Southern Africa holiday experiences.",
    url: "https://gomatchmiles.com/safari-holidays",
    type: "website",
  },
};

export default function SafariHolidaysPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#102A43] pt-20 text-white">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=88"
          alt="Elephants on a South African safari"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,42,67,.96)_0%,rgba(16,42,67,.74)_52%,rgba(16,42,67,.22)_100%)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-12 lg:px-8 lg:pb-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/65">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-white">Safari & Holidays</li>
            </ol>
          </nav>
          <div className="mt-12 max-w-4xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">South Africa Safari Holidays</p>
            <h1 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Wildlife. Coast. Culture. One unforgettable journey.</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/82">
              Explore proposed safari and holiday combinations across Kruger, Pilanesberg, Sun City, Cape Town and the Garden Route.
            </p>
            <Link href="/contact?category=safari-holidays" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF8A32] px-7 py-4 font-extrabold text-[#102A43] transition hover:bg-white">
              Plan a Safari <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Experience Categories</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-[#102A43] md:text-5xl">Choose your style of journey</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {safariExperiences.map((experience) => (
              <article key={experience.name} className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(16,42,67,.08)] ring-1 ring-[#102A43]/5">
                <div className="relative aspect-[16/10]">
                  <Image src={experience.image} alt={experience.imageAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 390px" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-[#102A43]">{experience.name}</h3>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-[#526579]">{experience.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#102A43]">
                    <Clock3 size={17} className="text-[#18A6A6]" /> {experience.duration}
                  </div>
                  <div className="mt-3 flex items-start gap-2 text-sm text-[#526579]">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-[#18A6A6]" />
                    {experience.destinations.join(" · ")}
                  </div>
                  <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-[#526579]">Activities</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {experience.activities.map((activity) => (
                      <li key={activity} className="rounded-full bg-[#F4F7FA] px-3 py-2 text-xs font-bold text-[#102A43]">{activity}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs leading-5 text-[#526579]">Indicative duration and activities only. Accommodation and safari providers require separate confirmation.</p>
                  <Link href={`/contact?category=safari-holidays&experience=${encodeURIComponent(experience.name.toLowerCase().replaceAll(" ", "-"))}`} className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-[#102A43] px-6 py-3 font-extrabold text-white transition hover:bg-[#18A6A6]">
                    Enquire About This Experience
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Destinations</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102A43] md:text-4xl">Southern Africa at your pace</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Kruger National Park", "Wildlife and expansive safari landscapes"],
              ["Pilanesberg", "Reserve experiences near the North West region"],
              ["Sun City", "Resort leisure and destination activities"],
              ["Cape Town", "Coastlines, culture and iconic scenery"],
              ["Garden Route", "A scenic journey between landscapes and towns"],
            ].map(([name, text]) => (
              <article key={name} className="rounded-2xl bg-[#F4F7FA] p-5">
                <h3 className="font-extrabold text-[#102A43]">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#526579]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#18A6A6] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">
          <h2 className="max-w-3xl text-3xl font-black text-[#102A43]">Design a South African holiday around your interests</h2>
          <Link href="/contact?category=safari-holidays" className="shrink-0 rounded-full bg-[#102A43] px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#102A43]">
            Make an Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
