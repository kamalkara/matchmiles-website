import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ContactSportSelection from "@/components/ContactSportSelection";

export const metadata: Metadata = {
  title: "Contact MatchMiles",
  description: "Contact MatchMiles Experiences about international sports and travel ideas.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="min-h-[70vh] bg-[#F4F7FA] pt-20">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:py-20">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-[#526579]">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-[#18A6A6]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#102A43]">Contact</li>
            </ol>
          </nav>
          <p className="mt-10 text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Get in touch</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-[#102A43] sm:text-5xl">Let&apos;s plan around what moves you.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#526579]">
            Share your sports and travel interests with MatchMiles. Programme details and arrangements depend on your enquiry and availability.
          </p>
          <a href="mailto:info@gomatchmiles.com" className="mt-6 inline-block font-bold text-[#102A43] underline decoration-[#FF8A32] decoration-2 underline-offset-4">
            info@gomatchmiles.com
          </a>
        </div>
        <Suspense fallback={<div className="min-h-72 animate-pulse rounded-3xl bg-white" aria-label="Loading selected enquiry" />}>
          <ContactSportSelection />
        </Suspense>
      </div>
    </section>
  );
}
