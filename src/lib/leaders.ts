export type Leader = {
  slug: string;
  name: string;
  role: string;
  city: string;
  state: string;
  ward: string;
  party: string;
  followers: string;
  followerCount: number;
  following: string;
  posts: string;
  photo: string;
  cover: string;
  bio: string;
  update: string;
  manifesto: string;
};

export const leaders: Leader[] = [
  {
    slug: "aarav-sharma",
    name: "Aarav Sharma",
    role: "Councillor",
    city: "New Delhi",
    state: "Delhi",
    ward: "Ward 14",
    party: "Independent",
    followers: "12.4K",
    followerCount: 12480,
    following: "186",
    posts: "42",
    photo: "/portraits/aarav.jpg",
    cover: "/hero-users-city-meeting.jpg",
    bio: "Public updates on roads, water, and ward work in New Delhi.",
    update: "Community centre road repairs are underway.",
    manifesto: "Finish the community centre road, restore street lights, and publish every ward work update.",
  },
  {
    slug: "meera-kapoor",
    name: "Meera Kapoor",
    role: "MLA",
    city: "Mumbai",
    state: "Maharashtra",
    ward: "Ward 8",
    party: "Independent",
    followers: "28.1K",
    followerCount: 28100,
    following: "214",
    posts: "67",
    photo: "/portraits/meera.jpg",
    cover: "/hero-users-city-meeting.jpg",
    bio: "Ward water, school repairs, and a public record of assembly work.",
    update: "Ward water pipeline work starts this week.",
    manifesto: "Replace the Ward 8 pipeline, keep school repairs on a public timeline, and answer local questions every week.",
  },
  {
    slug: "rohan-iyer",
    name: "Rohan Iyer",
    role: "Councillor",
    city: "Bengaluru",
    state: "Karnataka",
    ward: "Ward 22",
    party: "Independent",
    followers: "9.6K",
    followerCount: 9600,
    following: "132",
    posts: "31",
    photo: "/portraits/rohan.jpg",
    cover: "/hero-users-citizens.jpg",
    bio: "Street lighting, park work, and resident surveys for Ward 22.",
    update: "Street lighting survey is open for residents.",
    manifesto: "Light every dark stretch in Ward 22, keep parks usable, and let residents vote on the next local project.",
  },
];

export function leaderBySlug(slug: string) {
  return leaders.find((leader) => leader.slug === slug);
}

export function leaderByName(name: string) {
  return leaders.find((leader) => leader.name === name);
}
