import Image from "next/image";
import Link from "next/link";
import { Compass, Globe2, HeartHandshake, MapPinned, ShieldCheck, Users } from "lucide-react";
import Hero from "@/components/Hero";
import ExperienceCard from "@/components/ExperienceCard";

const experiences = [
  {
    title: "Cricket World Cup 2027",
    description: "A premium Southern Africa journey built around the tournament dates.",
    href: "/world-cup-2027",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Cricket match played in a stadium",
  },
  {
    title: "Cricket Academy Experiences",
    description: "Training visits, coaching camps and international club exchanges.",
    href: "/sports/cricket",
    image: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Cricketer preparing to bat",
  },
  {
    title: "Tennis Academy Experiences",
    description: "Junior camps and academy visits with memorable family travel.",
    href: "/sports/tennis",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Tennis player on an outdoor court",
  },
  {
    title: "Safari & Wildlife",
    description: "Exceptional wildlife experiences across Southern Africa.",
    href: "/safari-holidays",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Elephants in a South African landscape",
  },
  {
    title: "South African Holidays",
    description: "Explore city culture, coastlines and extraordinary landscapes.",
    href: "/safari-holidays",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Cape Town and Table Mountain",
  },
  {
    title: "Group Travel",
    description: "Tailored journeys for clubs, associations, families and companies.",
    href: "/group-travel",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Friends enjoying an international journey",
  },
];

const benefits = [
  { icon: MapPinned, title: "South Africa-based", text: "Ground operations and destination coordination from Johannesburg." },
  { icon: Globe2, title: "International focus", text: "Specialist sports tourism itineraries for overseas visitors." },
  { icon: Compass, title: "Customised journeys", text: "Travel designed around your interests, dates and group needs." },
  { icon: HeartHandshake, title: "Local coordination", text: "On-the-ground planning across South Africa and Southern Africa." },
  { icon: Users, title: "Personal support", text: "International customer support for families and private groups." },
  { icon: ShieldCheck, title: "Flexible planning", text: "Enquiry-led proposals shaped to suit cricket and tennis travel." },
];

const destinations = [
  ["Johannesburg", "Sport, culture and city discovery", "https://images.unsplash.com/photo-1597149317181-0ca5cf86e6df?auto=format&fit=crop&w=700&q=85"],
  ["Cape Town", "Coastal beauty and iconic landscapes", "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=700&q=85"],
  ["Sun City", "Resort experiences and entertainment", "https://images.unsplash.com/photo-1547471080-7cc2caa471b6?auto=format&fit=crop&w=700&q=85"],
  ["Pilanesberg", "Wildlife close to the North West region", "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=700&q=85"],
  ["Kruger National Park", "World-class safari landscapes", "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=700&q=85"],
  ["Zimbabwe", "Southern Africa adventure and heritage", "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=700&q=85"],
  ["Namibia", "Desert scenery and extraordinary horizons", "https://images.unsplash.com/photo-1489493512598-d08130f49bea?auto=format&fit=crop&w=700&q=85"],
] as const;

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-[#F4F7FA] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Featured Experiences</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-[#102A43] md:text-5xl">Choose your next journey</h2>
            </div>
            <Link href="/contact" className="font-bold text-[#102A43] underline decoration-[#FF8A32] decoration-2 underline-offset-8">
              Discuss a custom itinerary
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience) => <ExperienceCard key={experience.title} {...experience} />)}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Why MatchMiles</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-[#102A43] md:text-5xl">Sport, travel and local knowledge</h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-[#102A43]/10 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white p-8">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F4F7FA] text-[#18A6A6]">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#102A43]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#526579]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102A43] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Destinations</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Southern Africa, expertly discovered</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map(([name, text, image], index) => (
              <div key={name} className={`group relative min-h-72 overflow-hidden rounded-2xl ${index === 0 ? "sm:col-span-2" : ""}`}>
                <Image src={image} alt={`${name} destination`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43] via-[#102A43]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-xl font-extrabold">{name}</h3>
                  <p className="mt-1 text-sm text-white/75">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FA] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#18A6A6]">Group Travel</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight text-[#102A43] md:text-5xl">Bring the whole group together</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#526579]">
              From cricket clubs and tennis academies to sports associations, Indian-American associations, corporate groups and international travel agencies.
            </p>
            <Link href="/group-travel" className="mt-8 inline-flex rounded-full bg-[#102A43] px-7 py-4 font-extrabold text-white transition hover:bg-[#18A6A6]">
              Explore Group Travel
            </Link>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-3xl">
            <Image src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85" alt="International group sharing a travel experience" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#18A6A6] py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-7 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#102A43]/70">Start Your Journey</p>
            <h2 className="mt-2 text-3xl font-black text-[#102A43] md:text-4xl">Ready to discover something extraordinary?</h2>
          </div>
          <Link href="/contact" className="shrink-0 rounded-full bg-[#102A43] px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#102A43]">
            Send an Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
