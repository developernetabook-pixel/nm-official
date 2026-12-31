export type LeaderPost = {
  id: string;
  text: string;
  time: string;
  likes: number;
  comments: number;
  shares: number;
  location: string;
};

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
  feed: LeaderPost[];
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
    feed: [
      {
        id: "aarav-1",
        text: "Community centre road repairs are underway. Ward 14 residents can follow this work and ask for the next update.",
        time: "2h ago",
        likes: 128,
        comments: 24,
        shares: 9,
        location: "Ward 14, New Delhi",
      },
      {
        id: "aarav-2",
        text: "Street lights near the community centre will be inspected this week. Share the stretch if a light is still out.",
        time: "1d ago",
        likes: 86,
        comments: 17,
        shares: 4,
        location: "Ward 14, New Delhi",
      },
    ],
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
    feed: [
      {
        id: "meera-1",
        text: "Ward water pipeline work starts this week. I will post the street-wise schedule here.",
        time: "5h ago",
        likes: 214,
        comments: 41,
        shares: 18,
        location: "Ward 8, Mumbai",
      },
      {
        id: "meera-2",
        text: "School repair work in Ward 8 is on a public timeline. The next classroom block opens after the pipeline stretch is closed.",
        time: "2d ago",
        likes: 163,
        comments: 29,
        shares: 11,
        location: "Ward 8, Mumbai",
      },
    ],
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
    feed: [
      {
        id: "rohan-1",
        text: "Street lighting survey is open for residents. Vote on the next dark stretch that should be lit first.",
        time: "1d ago",
        likes: 97,
        comments: 33,
        shares: 12,
        location: "Ward 22, Bengaluru",
      },
      {
        id: "rohan-2",
        text: "Park work in Ward 22 continues this week. Share a photo if a path or light is still broken.",
        time: "3d ago",
        likes: 74,
        comments: 15,
        shares: 6,
        location: "Ward 22, Bengaluru",
      },
    ],
  },
];

export function leaderBySlug(slug: string) {
  return leaders.find((leader) => leader.slug === slug);
}

export function leaderByName(name: string) {
  return leaders.find((leader) => leader.name === name);
}
