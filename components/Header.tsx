"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "World Cup 2027", href: "/world-cup-2027", featured: true },
  { name: "Sports", href: "/sports" },
  { name: "Cricket", href: "/sports/cricket" },
  { name: "Tennis", href: "/sports/tennis" },
  { name: "Safari & Holidays", href: "/safari-holidays" },
  { name: "Group Travel", href: "/group-travel" },
  { name: "Partners", href: "/travel-partners" },
  { name: "About", href: "/about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#102A43]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="MatchMiles Experiences home">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-[#18A6A6] text-sm font-black tracking-tight">
            MM
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-[0.08em]">MATCHMILES</span>
            <span className="block text-[10px] font-semibold tracking-[0.28em] text-[#18A6A6]">EXPERIENCES</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.featured
                  ? "rounded-full bg-[#FF8A32] px-4 py-2.5 text-sm font-bold text-[#102A43] transition hover:bg-white"
                  : "text-sm font-semibold text-white/85 transition hover:text-[#18A6A6]"
              }
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full border border-white/30 px-4 py-2 text-sm font-bold transition hover:border-[#18A6A6] hover:text-[#18A6A6] md:inline-flex"
        >
          Contact
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/20 xl:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[#102A43] px-5 py-5 xl:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={
                  item.featured
                    ? "my-2 rounded-lg bg-[#FF8A32] px-4 py-3 font-bold text-[#102A43]"
                    : "rounded-lg px-4 py-3 font-semibold hover:bg-white/5"
                }
              >
                {item.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 font-semibold hover:bg-white/5">
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
