"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { leaderByName, leaders } from "@/lib/leaders";

const updates = [
  {
    name: "Aarav Sharma",
    place: "New Delhi",
    time: "2h ago",
    text: "Community centre road repairs are underway in Ward 14.",
  },
  {
    name: "Meera Kapoor",
    place: "Mumbai",
    time: "5h ago",
    text: "Pipeline work for Ward 8 will begin on Thursday.",
  },
  {
    name: "Rohan Iyer",
    place: "Bengaluru",
    time: "1d ago",
    text: "Residents can vote on the street lighting plan for Ward 22.",
  },
] as const;

export function HomeSections() {
  return (
    <div className="bg-white">
      <FindNetaSection />
      <UpdatesFeedSection />
      <ComplaintSurveySection />
      <PoliticianDeskSection />
      <PartiesStageSection />
      <HowToStartSection />
    </div>
  );
}

function FindNetaSection() {
  const [query, setQuery] = useState("New Delhi");
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return leaders;
    return leaders.filter((leader) =>
      `${leader.name} ${leader.city} ${leader.ward} ${leader.role}`
        .toLowerCase()
        .includes(needle),
    );
  }, [query]);

  return (
    <section className="border-b border-[#e8edf3]">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-8 py-16 md:py-20 xl:grid-cols-[0.85fr_1.15fr] xl:px-10">
        <div>
          <p className="text-sm font-medium text-[#1f6feb]">Your area</p>
          <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight text-[#142033] md:text-[2.4rem]">
            Find the neta who represents your ward
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[#4d5d6d]">
            Search by city, ward, or name. Open the public profile and follow the work that is already on record.
          </p>
          <label className="mt-8 block text-sm font-semibold text-[#142033]" htmlFor="find-neta">
            City, ward, or politician
          </label>
          <input
            id="find-neta"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="New Delhi, Ward 14, Aarav Sharma"
            className="mt-2 h-12 w-full max-w-md border-0 border-b border-[#c9d4e2] bg-transparent px-0 text-base text-[#142033] outline-none focus:border-[#1f6feb]"
          />
        </div>
        <div>
          {results.length === 0 ? (
            <p className="py-6 text-sm text-[#5b6b7c]">No public profile matched that search.</p>
          ) : (
            results.map((leader) => (
              <article
                key={leader.slug}
                className="flex items-start gap-4 border-b border-[#e8edf3] py-5 first:pt-0"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={leader.photo}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold text-[#142033]">{leader.name}</p>
                  <p className="text-sm text-[#5b6b7c]">
                    {leader.role} · {leader.city} · {leader.ward}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#314155]">{leader.update}</p>
                </div>
                <Link
                  href={`/politicians/${leader.slug}`}
                  className="mt-1 shrink-0 text-sm font-semibold text-[#1f6feb] hover:underline"
                >
                  Open profile
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function UpdatesFeedSection() {
  const [followed, setFollowed] = useState<string[]>([]);
  const featured = updates[0];
  const featuredLeader = leaderByName(featured.name) ?? leaders[0];
  const featuredFollowed = followed.includes(featured.name);

  return (
    <section className="border-b border-[#e8edf3] bg-[#f4f7fb]">
      <div className="mx-auto w-full max-w-6xl px-8 py-16 md:py-20 xl:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#1f6feb]">Public updates</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033] md:text-[2.4rem]">
              Work that is already on the record
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#4d5d6d]">
            Roads, water, and local projects. Follow a politician to keep their updates with you.
          </p>
        </div>

        <article className="mt-10 grid items-center gap-8 md:grid-cols-[11rem_1fr_auto]">
          <div className="relative h-40 w-40 overflow-hidden rounded-full md:h-44 md:w-44">
            <Image
              src={featuredLeader.photo}
              alt=""
              fill
              sizes="176px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="text-sm text-[#5b6b7c]">
              {featured.place} · {featured.time}
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[#142033]">{featured.name}</h3>
            <p className="mt-3 max-w-xl text-base leading-7 text-[#314155]">{featured.text}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setFollowed((current) =>
                current.includes(featured.name)
                  ? current.filter((name) => name !== featured.name)
                  : [...current, featured.name],
              )
            }
            className={`inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold ${
              featuredFollowed ? "bg-[#1f6feb] text-white" : "bg-[#f0c14b] text-[#142033]"
            }`}
          >
            {featuredFollowed ? "Followed" : "Follow"}
          </button>
        </article>

        <div className="mt-8 divide-y divide-[#dbe3ee] border-t border-[#dbe3ee]">
          {updates.slice(1).map((update) => {
            const isFollowed = followed.includes(update.name);
            const leader = leaderByName(update.name) ?? leaders[0];
            return (
              <article key={update.name} className="flex flex-col gap-4 py-5 md:flex-row md:items-center">
                <div className="flex min-w-0 flex-1 items-start gap-4">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={leader.photo}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[#142033]">{update.name}</p>
                    <p className="text-xs text-[#5b6b7c]">
                      {update.place} · {update.time}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#314155]">{update.text}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFollowed((current) =>
                      current.includes(update.name)
                        ? current.filter((name) => name !== update.name)
                        : [...current, update.name],
                    )
                  }
                  className={`inline-flex h-9 items-center self-start rounded-full px-4 text-xs font-semibold md:self-center ${
                    isFollowed ? "bg-[#1f6feb] text-white" : "bg-white text-[#142033] ring-1 ring-[#d5deea]"
                  }`}
                >
                  {isFollowed ? "Followed" : "Follow"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ComplaintSurveySection() {
  const [category, setCategory] = useState("Roads");
  const [submitted, setSubmitted] = useState(false);
  const [vote, setVote] = useState("Better Roads");
  const [showResults, setShowResults] = useState(false);

  return (
    <section className="border-b border-[#e8edf3]">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-8 py-16 md:py-20 lg:grid-cols-2 xl:px-10">
        <div>
          <p className="text-sm font-medium text-[#1f6feb]">Complaints</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033]">
            Raise a civic issue
          </h2>
          <p className="mt-3 max-w-md text-base leading-7 text-[#4d5d6d]">
            Choose the issue, add the ward, and keep the complaint on a public track.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {["Roads", "Water", "Electricity", "Other"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setSubmitted(false);
                }}
                className={`border-b pb-1 text-sm font-semibold ${
                  category === item
                    ? "border-[#1f6feb] text-[#1f6feb]"
                    : "border-transparent text-[#5b6b7c]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#5b6b7c]">Ward 14, New Delhi</p>
          <p className="mt-2 text-base leading-7 text-[#142033]">
            {category === "Roads"
              ? "Street lights near the community centre are not working."
              : category === "Water"
                ? "The Ward 14 pipeline has been leaking since Monday."
                : category === "Electricity"
                  ? "Power cuts are lasting longer than the published schedule."
                  : "The community centre approach road needs a public update."}
          </p>
          {submitted ? (
            <p className="mt-6 text-sm font-semibold text-[#1f6feb]">
              Registered as #NM-24876 · Under Review
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-[#1f6feb] px-5 text-sm font-semibold text-white"
            >
              Submit complaint
            </button>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-[#1f6feb]">Surveys</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033]">
            Vote on what the area needs
          </h2>
          <p className="mt-3 max-w-md text-base leading-7 text-[#4d5d6d]">
            Which project is most important for your area?
          </p>
          <div className="mt-8">
            {[
              ["Better Roads", 52],
              ["More Parks", 32],
              ["Improved Healthcare", 16],
            ].map(([label, value]) => (
              <button
                key={String(label)}
                type="button"
                onClick={() => {
                  setVote(String(label));
                  setShowResults(false);
                }}
                className="flex w-full items-center justify-between border-b border-[#e8edf3] py-3 text-left"
              >
                <span
                  className={`text-sm font-semibold ${
                    vote === label ? "text-[#1f6feb]" : "text-[#142033]"
                  }`}
                >
                  {label}
                </span>
                {showResults ? (
                  <span className="text-sm font-semibold text-[#314155]">{value}%</span>
                ) : vote === label ? (
                  <span className="text-sm text-[#1f6feb]">Selected</span>
                ) : null}
              </button>
            ))}
          </div>
          {showResults ? (
            <p className="mt-6 text-sm text-[#5b6b7c]">
              1,240 residents in Ward 14 voted. Your vote: {vote}.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-[#142033] px-5 text-sm font-semibold text-white"
            >
              See ward result
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function PoliticianDeskSection() {
  const leader = leaders[0];

  return (
    <section className="border-b border-[#e8edf3] bg-[#0f2744] text-white">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-8 py-16 md:grid-cols-[16rem_1fr] md:py-20 xl:px-10">
        <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full md:mx-0">
          <Image
            src={leader.photo}
            alt=""
            fill
            sizes="224px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-[#f0c14b]">For politicians</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-[2.4rem]">
            Keep your public work in front of the people
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/75">
            {leader.name}, {leader.role} from {leader.city}, already has a public profile with updates, followers, and ward work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/politicians/register"
              className="inline-flex h-11 items-center rounded-full bg-[#f0c14b] px-5 text-sm font-semibold text-[#142033]"
            >
              Join as a Politician
            </Link>
            <Link
              href={`/politicians/${leader.slug}`}
              className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white"
            >
              Open public profile
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function PartiesStageSection() {
  return (
    <section className="border-b border-[#e8edf3]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-8 py-16 md:grid-cols-[1fr_1fr] md:py-20 xl:px-10">
        <div>
          <p className="text-sm font-medium text-[#1f6feb]">Political parties</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033] md:text-[2.4rem]">
            One public stage for every political party
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[#4d5d6d]">
            Announcements, leaders, and supporters stay on the same record. The platform does not favour one party.
          </p>
          <Link
            href="/parties"
            className="mt-8 inline-flex h-11 items-center rounded-full bg-[#f0c14b] px-5 text-sm font-semibold text-[#142033]"
          >
            Register Your Political Party
          </Link>
        </div>
        <dl className="divide-y divide-[#e8edf3] border-y border-[#e8edf3]">
          {[
            ["Announcements", "Publish the public work and notices of a political party."],
            ["Leaders", "Keep party leaders and their public updates together."],
            ["Supporters", "Let people follow a political party on the same public stage."],
          ].map(([title, body]) => (
            <div key={title} className="py-5">
              <dt className="font-semibold text-[#142033]">{title}</dt>
              <dd className="mt-1 text-sm leading-6 text-[#5b6b7c]">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function HowToStartSection() {
  return (
    <section>
      <div className="mx-auto w-full max-w-6xl px-8 py-16 md:py-20 xl:px-10">
        <p className="text-sm font-medium text-[#1f6feb]">Start here</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142033] md:text-[2.4rem]">
          Three steps if you are here as a user
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            ["Create your account", "Sign up and keep your public activity in one place.", "/signup"],
            ["Choose your area", "Find the politician and ward that belong to your city.", "/users"],
            ["Follow and take part", "Follow updates, log complaints, and vote in area surveys.", "/users"],
          ].map(([title, body, href], index) => (
            <li key={title}>
              <p className="text-sm font-semibold text-[#f0c14b]">{`0${index + 1}`}</p>
              <Link href={href} className="mt-3 block text-xl font-semibold text-[#142033] hover:text-[#1f6feb]">
                {title}
              </Link>
              <p className="mt-2 text-sm leading-6 text-[#5b6b7c]">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/signup" className="text-[#1f6feb] hover:underline">
            Create your account
          </Link>
          <Link href="/politicians/register" className="text-[#142033] hover:underline">
            Join as a Politician
          </Link>
          <Link href="/parties" className="text-[#142033] hover:underline">
            Register Your Political Party
          </Link>
        </div>
      </div>
    </section>
  );
}
