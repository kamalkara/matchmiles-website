import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[680px] overflow-hidden bg-[#102A43] pt-20 text-white lg:min-h-[760px]">
      <Image
        src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=2000&q=88"
        alt="Cricket stadium representing international sports travel"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,42,67,.96)_0%,rgba(16,42,67,.78)_48%,rgba(16,42,67,.18)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#102A43] to-transparent" />
      <div className="relative mx-auto flex min-h-[600px] max-w-[1280px] items-center px-5 lg:min-h-[680px] lg:px-8">
        <div className="max-w-3xl py-16">
          <p className="mb-6 inline-flex rounded-full border border-[#18A6A6]/50 bg-[#102A43]/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#18A6A6] backdrop-blur">
            Sports & Travel from Southern Africa
          </p>
          <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[78px]">
            Follow the Game.<br />
            <span className="text-[#18A6A6]">Discover the World.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
            Experience international cricket, tennis, unforgettable safaris and extraordinary journeys across Southern Africa.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/world-cup-2027" className="rounded-full bg-[#FF8A32] px-7 py-4 text-center font-extrabold text-[#102A43] shadow-lg transition hover:-translate-y-0.5 hover:bg-white">
              Explore World Cup 2027
            </Link>
            <Link href="/contact" className="rounded-full border border-white/40 bg-[#102A43]/20 px-7 py-4 text-center font-extrabold backdrop-blur transition hover:border-[#18A6A6] hover:text-[#18A6A6]">
              Plan Your Journey
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
