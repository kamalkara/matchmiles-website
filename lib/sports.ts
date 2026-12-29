export type Sport = {
  slug: string;
  name: string;
  description: string;
  introduction: string;
  image: string;
  imageAlt: string;
  audiences: string[];
  destinations: string[];
};

export const sports: Sport[] = [
  {
    slug: "cricket",
    name: "Cricket",
    description: "Explore cricket travel, learning experiences and international club connections.",
    introduction: "Discover cricket-inspired journeys that bring players, families and clubs closer to the game and to new destinations. Programme ideas can be explored around your group's level, interests and travel plans.",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cricket ground prepared for a match",
    audiences: ["Junior and adult players", "Cricket clubs and community groups", "Families and sports organisations"],
    destinations: ["South Africa", "India", "United Kingdom", "Australia", "New Zealand"],
  },
  {
    slug: "football",
    name: "Football",
    description: "Plan football-focused journeys for players, families, clubs and supporters.",
    introduction: "Connect a love of football with travel through proposed camp, club-exchange and event-focused experiences. Each idea can be shaped around your group's ages, goals, dates and destination preferences.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Football match on a green pitch",
    audiences: ["Junior and adult players", "Football clubs and academies", "Families, teams and supporters"],
    destinations: ["South Africa", "United Kingdom", "Spain", "Germany", "United States"],
  },
  {
    slug: "tennis",
    name: "Tennis",
    description: "Discover tennis travel ideas for junior players, families and academies.",
    introduction: "Explore tennis journeys that may combine training enquiries, international exchange ideas and time to discover a destination. Programme details depend on local arrangements, availability and each traveller's needs.",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Tennis court ready for play",
    audiences: ["Junior and adult players", "Tennis academies and clubs", "Families and sports organisations"],
    destinations: ["South Africa", "United Kingdom", "Australia", "United States", "Spain"],
  },
  {
    slug: "badminton",
    name: "Badminton",
    description: "Bring players and badminton communities together through travel.",
    introduction: "Explore international badminton travel possibilities, from group visits to learning and exchange concepts. We can discuss the right format for junior or adult players and their accompanying travellers.",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Badminton racquets and shuttlecock",
    audiences: ["Junior and adult players", "Badminton clubs and associations", "Families and community groups"],
    destinations: ["South Africa", "India", "Malaysia", "United Kingdom", "Australia"],
  },
  {
    slug: "chess",
    name: "Chess",
    description: "Connect chess communities through learning, culture and international travel.",
    introduction: "Chess travel can bring players together for shared learning and cultural discovery. Discuss a proposed group itinerary around your community's interests, ages and preferred pace.",
    image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Chess pieces set on a board",
    audiences: ["Junior and adult players", "Chess clubs and community groups", "Families and educational organisations"],
    destinations: ["South Africa", "India", "United Kingdom", "United States", "United Arab Emirates"],
  },
  {
    slug: "rugby",
    name: "Rugby",
    description: "Explore rugby group travel and exchange ideas across international communities.",
    introduction: "Build a trip around rugby, team connection and destination discovery. Proposed experiences can be discussed for youth and adult groups, without assuming confirmed fixtures, clubs or coaching providers.",
    image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Rugby players competing on the field",
    audiences: ["Junior and adult players", "Rugby clubs and associations", "Families and supporter groups"],
    destinations: ["South Africa", "United Kingdom", "Australia", "New Zealand", "France"],
  },
  {
    slug: "basketball",
    name: "Basketball",
    description: "Plan basketball-inspired travel for teams, players and supporters.",
    introduction: "Bring a basketball group together for a journey that may include training enquiries, exchange ideas and destination experiences. We can discuss an itinerary to suit your group and travel brief.",
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Basketball resting on an indoor court",
    audiences: ["Junior and adult players", "Basketball teams and associations", "Families and supporter groups"],
    destinations: ["South Africa", "United States", "United Kingdom", "Australia", "Canada"],
  },
  {
    slug: "athletics",
    name: "Athletics",
    description: "Combine athletics interests with international training and travel ideas.",
    introduction: "Explore athletics-focused journeys for individuals and groups. Potential itineraries can be discussed around training interests, event calendars and destination discovery, subject to local arrangements.",
    image: "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Athlete running on an outdoor track",
    audiences: ["Junior and adult athletes", "Athletics clubs and associations", "Families and community groups"],
    destinations: ["South Africa", "United Kingdom", "Australia", "Kenya", "United States"],
  },
  {
    slug: "swimming",
    name: "Swimming",
    description: "Explore swimming travel for swimmers, families and aquatic communities.",
    introduction: "Swimming groups can discuss travel ideas that fit their training goals, age groups and destination interests. Any programme or facility arrangements would be confirmed separately before travel.",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Swimmer training in a pool",
    audiences: ["Junior and adult swimmers", "Swimming clubs and associations", "Families and community groups"],
    destinations: ["South Africa", "Australia", "United Kingdom", "United States", "New Zealand"],
  },
  {
    slug: "golf",
    name: "Golf",
    description: "Discover golf-focused travel and group experiences around the world.",
    introduction: "Plan a golf-inspired journey for a private group, club or family. Possible itineraries can be discussed around preferred destinations and interests; course access and availability are not guaranteed.",
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Golf course overlooking a green landscape",
    audiences: ["Junior and adult golfers", "Golf clubs and associations", "Families and private groups"],
    destinations: ["South Africa", "Scotland", "Ireland", "United States", "Australia"],
  },
  {
    slug: "motorsport",
    name: "Motorsport",
    description: "Build a motorsport-themed trip around events, destinations and group interests.",
    introduction: "For motorsport fans and communities, travel can be part of the experience. Discuss a proposed itinerary around your preferred discipline and event dates; admission and event access remain subject to authorised channels and availability.",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Motorsport car racing on a circuit",
    audiences: ["Junior and adult enthusiasts", "Motorsport clubs and associations", "Families and private groups"],
    destinations: ["South Africa", "United Kingdom", "Italy", "Australia", "United States"],
  },
  {
    slug: "other-sports",
    name: "Other Sports",
    description: "Tell us what you play or follow and explore a journey shaped around it.",
    introduction: "Have a sport in mind that is not listed? Share your idea and we can discuss whether a suitable travel or exchange concept can be explored for your group.",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Athlete cycling outdoors",
    audiences: ["Junior and adult participants", "Clubs, academies and associations", "Families and private groups"],
    destinations: ["South Africa", "United Kingdom", "India", "Australia", "United States"],
  },
];

export function getSport(slug: string) {
  return sports.find((sport) => sport.slug === slug);
}
