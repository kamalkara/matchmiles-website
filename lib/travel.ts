export type WorldCupPackage = {
  slug: string;
  title: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
  destinations: string[];
  itinerary: string[];
  accommodation: string;
  transport: string;
  inclusions: string[];
  exclusions: string[];
};

export const worldCupPackages: WorldCupPackage[] = [
  {
    slug: "johannesburg-discovery",
    title: "Cricket & Johannesburg Discovery",
    duration: "7 days",
    price: "R29,900",
    image: "https://images.unsplash.com/photo-1597149317181-0ca5cf86e6df?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Johannesburg city skyline",
    destinations: ["Johannesburg", "Soweto"],
    itinerary: [
      "Arrival and welcome orientation in Johannesburg",
      "Cricket and sports-themed city experiences",
      "Johannesburg and Soweto discovery",
      "Selected tournament-day travel",
    ],
    accommodation: "Comfort or equivalent category accommodation",
    transport: "Airport transfers and local ground transport",
    inclusions: ["Accommodation", "Daily breakfast", "Scheduled local transfers", "Selected guided sightseeing"],
    exclusions: ["International flights", "Match tickets", "Personal expenses", "Travel insurance"],
  },
  {
    slug: "sun-city-pilanesberg",
    title: "Cricket, Sun City & Pilanesberg Safari",
    duration: "9 days",
    price: "R44,900",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Wildlife in a Southern African reserve",
    destinations: ["Johannesburg", "Sun City", "Pilanesberg"],
    itinerary: [
      "Arrival and Johannesburg orientation",
      "Cricket-focused travel day",
      "Transfer to Sun City",
      "Pilanesberg safari opportunity",
      "Return and selected tournament travel",
    ],
    accommodation: "Comfort or premium resort accommodation",
    transport: "Airport, intercity and safari transfers",
    inclusions: ["Accommodation", "Daily breakfast", "Scheduled transfers", "Proposed safari activity", "Selected sightseeing"],
    exclusions: ["International flights", "Match tickets", "Optional activities", "Personal expenses"],
  },
  {
    slug: "cape-town-kruger",
    title: "Cricket, Cape Town & Kruger Safari",
    duration: "12 days",
    price: "R69,900",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Safari wildlife in a South African landscape",
    destinations: ["Johannesburg", "Cape Town", "Kruger region"],
    itinerary: [
      "Arrival and Johannesburg orientation",
      "Flights or overland transfer to Cape Town",
      "Cape Town sightseeing and selected cricket travel",
      "Transfer to the Kruger region",
      "Safari and wildlife opportunities",
    ],
    accommodation: "Comfort or premium accommodation",
    transport: "Internal air or coach arrangements and local transfers",
    inclusions: ["Accommodation", "Daily breakfast", "Scheduled domestic travel", "Selected sightseeing", "Proposed safari activities"],
    exclusions: ["International flights", "Match tickets", "Visa costs", "Optional activities"],
  },
];

export type SafariExperience = {
  name: string;
  description: string;
  duration: string;
  destinations: string[];
  activities: string[];
  image: string;
  imageAlt: string;
};

export const safariExperiences: SafariExperience[] = [
  {
    name: "Family Safari",
    description: "A flexible safari and holiday journey designed around age-friendly pacing and shared discovery.",
    duration: "7-10 days",
    destinations: ["Pilanesberg", "Sun City", "Johannesburg"],
    activities: ["Wildlife drives", "Family sightseeing", "Resort experiences"],
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Elephants in a South African landscape",
  },
  {
    name: "Luxury Safari",
    description: "A premium-style Southern Africa concept with comfort-led accommodation and considered pacing.",
    duration: "8-12 days",
    destinations: ["Kruger region", "Cape Town"],
    activities: ["Safari opportunities", "Private touring", "Coastal leisure"],
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa471b6?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Luxury safari landscape",
  },
  {
    name: "Group Safari",
    description: "Travel ideas for clubs, associations, friends and community groups combining wildlife and shared time.",
    duration: "7-12 days",
    destinations: ["Pilanesberg", "Kruger region"],
    activities: ["Group wildlife drives", "Shared meals", "Scenic touring"],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Wildlife reserve in Southern Africa",
  },
  {
    name: "Sports and Safari Combination",
    description: "A sports-first journey with safari time around cricket, tennis or another group programme.",
    duration: "9-14 days",
    destinations: ["Johannesburg", "Pilanesberg", "Kruger region"],
    activities: ["Sports programme", "Safari opportunities", "City discovery"],
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cricket stadium representing a sports and safari journey",
  },
  {
    name: "Short Safari Break",
    description: "A concise introduction to wildlife and resort experiences for travellers with limited time.",
    duration: "3-5 days",
    destinations: ["Pilanesberg", "Sun City"],
    activities: ["Wildlife opportunities", "Resort leisure", "Johannesburg arrival"],
    image: "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "African wildlife on a short safari",
  },
  {
    name: "Custom South African Holiday",
    description: "A flexible itinerary that may combine safari, Cape Town, the Garden Route and cultural discoveries.",
    duration: "Tailored",
    destinations: ["Cape Town", "Garden Route", "Kruger region", "Johannesburg"],
    activities: ["Sightseeing", "Wildlife", "Coastal travel", "Food and culture"],
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cape Town and Table Mountain",
  },
];
