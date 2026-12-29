import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ExperienceCardProps = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export default function ExperienceCard({ title, description, href, image, imageAlt }: ExperienceCardProps) {
  return (
    <Link href={href} className="group overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_rgba(16,42,67,.08)] ring-1 ring-[#102A43]/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(16,42,67,.14)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 400px" className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/40 to-transparent" />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-extrabold text-[#102A43]">{title}</h3>
          <ArrowUpRight className="shrink-0 text-[#18A6A6] transition group-hover:text-[#FF8A32]" size={21} />
        </div>
        <p className="mt-3 text-sm leading-6 text-[#526579]">{description}</p>
      </div>
    </Link>
  );
}
