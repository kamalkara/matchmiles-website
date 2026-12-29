import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SportDetail from "@/components/SportDetail";
import { getSport, sports } from "@/lib/sports";

type SportPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return sports.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: SportPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sport = getSport(slug);

  if (!sport) {
    return {
      title: "Sport Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonical = `https://gomatchmiles.com/sports/${sport.slug}`;

  return {
    title: `${sport.name} Travel Experiences`,
    description: sport.description,
    alternates: { canonical },
    openGraph: {
      title: `${sport.name} Travel Experiences | MatchMiles`,
      description: sport.description,
      url: canonical,
      images: [{ url: sport.image, alt: sport.imageAlt }],
      type: "website",
    },
  };
}

export default async function SportPage({ params }: SportPageProps) {
  const { slug } = await params;
  const sport = getSport(slug);

  if (!sport) {
    notFound();
  }

  return <SportDetail sport={sport} />;
}
