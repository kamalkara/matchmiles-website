import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#102A43] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#18A6A6] text-sm font-black">MM</span>
            <span>
              <span className="block text-sm font-extrabold tracking-[0.08em]">MATCHMILES</span>
              <span className="block text-[10px] font-semibold tracking-[0.28em] text-[#18A6A6]">EXPERIENCES</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
            Follow the Game. Discover the World.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#18A6A6]">Explore</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
            <Link href="/sports" className="hover:text-white">All Sports</Link>
            <Link href="/world-cup-2027" className="hover:text-white">World Cup 2027</Link>
            <Link href="/sports/cricket" className="hover:text-white">Cricket Experiences</Link>
            <Link href="/sports/tennis" className="hover:text-white">Tennis Experiences</Link>
            <Link href="/safari-holidays" className="hover:text-white">Safari & Holidays</Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#18A6A6]">Company</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
            <Link href="/group-travel" className="hover:text-white">Group Travel</Link>
            <Link href="/travel-partners" className="hover:text-white">Travel Partners</Link>
            <Link href="/about" className="hover:text-white">About MatchMiles</Link>
            <Link href="/contact" className="hover:text-white">Contact Us</Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#18A6A6]">Enquiries</h2>
          <div className="mt-5 space-y-4 text-sm text-white/75">
            <a href="mailto:worldcup2027@gomatchmiles.com" className="flex items-start gap-3 hover:text-white">
              <Mail size={17} className="mt-0.5 shrink-0 text-[#FF8A32]" />
              <span>World Cup<br />worldcup2027@gomatchmiles.com</span>
            </a>
            <a href="mailto:info@gomatchmiles.com" className="flex items-start gap-3 hover:text-white">
              <Mail size={17} className="mt-0.5 shrink-0 text-[#FF8A32]" />
              <span>General<br />info@gomatchmiles.com</span>
            </a>
            <p className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-[#FF8A32]" />
              Johannesburg, South Africa
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 MatchMiles Experiences. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
