"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCarouselNav } from "@/components/carousel-nav-context";
import { PoliticiansHeroCard } from "@/components/hero-cards";
import { HeroSignupForm } from "@/components/hero-signup-form";
import {
  UsersFeatureStage,
  UsersFeatureSteps,
  useUsersFeatureCycle,
} from "@/components/users-feature-showcase";
import { UsersHeroScene } from "@/components/users-hero-scene";

const slides = [
  {
    image: null,
    category: "users",
    badge: "netamanch for users",
    title: "Follow updates. Raise issues.",
    accent: "Shape your area.",
    body: "See your politician's updates, log complaints, and take part in surveys for your area's development.",
    Card: null,
    showSignup: true,
    showCard: false,
    showShowcase: true,
  },
  {
    image: "/hero-politicians.jpg",
    category: "politicians",
    badge: "netamanch for politicians",
    title: "Your public profile.",
    accent: "In front of the people.",
    body: "Post updates, grow your following, and keep constituents close to the work you do every day.",
    cta: { href: "/politicians/register", label: "Join as a Politician" },
    Card: PoliticiansHeroCard,
    showSignup: false,
    showCard: true,
    showShowcase: false,
  },
  {
    image: "/hero-parties-hq.jpg",
    category: "parties",
    badge: "netamanch for political parties",
    title: "Your political party, on record.",
    accent: "One stage for every political party.",
    body: "Publish announcements, grow supporters, and keep your political party's public work in one place.",
    cta: { href: "/parties", label: "Register Your Political Party" },
    Card: null,
    showSignup: false,
    showCard: false,
    showShowcase: false,
  },
] as const;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { setCategory } = useCarouselNav();
  const slide = slides[index];
  const Card = slide.Card;
  const showcase = useUsersFeatureCycle(slide.showShowcase);

  useEffect(() => {
    setCategory(slide.category);
  }, [setCategory, slide.category]);

  useEffect(() => {
    return () => setCategory(null);
  }, [setCategory]);

  const goTo = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goTo(index + 1);
      if (event.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  useEffect(() => {
    if (paused || slide.showSignup) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slide.showSignup]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Neta Manch highlights"
      className={`relative overflow-hidden ${
        slide.showShowcase ? "min-h-[46rem] md:min-h-[82dvh]" : "min-h-[42rem] md:h-[82dvh]"
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) {
          setPaused(false);
        }
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      {slides.map((item, slideIndex) => (
        <div
          key={item.category}
          className={`absolute inset-0 transition-opacity duration-700 ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={slideIndex !== index}
        >
          {item.category === "users" ? (
            <UsersHeroScene />
          ) : item.image ? (
            <Image
              src={item.image}
              alt=""
              fill
              loading={slideIndex === 0 ? "eager" : "lazy"}
              fetchPriority={slideIndex === 0 ? "high" : "auto"}
              sizes="100vw"
              className="object-cover"
            />
          ) : null}
        </div>
      ))}

      <div
        className={`absolute inset-0 ${
          slide.showSignup
            ? "bg-gradient-to-r from-[#04101f]/42 via-[#04101f]/18 to-[#04101f]/34"
            : "bg-gradient-to-r from-[#04101f]/86 via-[#04101f]/55 to-[#04101f]/28"
        }`}
      />

      {slide.showShowcase ? (
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-8 pt-24 pb-16 md:grid-cols-[minmax(18rem,1.2fr)_minmax(18rem,22rem)] md:px-12 lg:grid-cols-[minmax(20rem,1.25fr)_minmax(18rem,22rem)_minmax(20rem,22rem)] lg:px-14 xl:px-16">
          <div>
            <p className="inline-flex w-fit items-center rounded-full bg-[#1f6feb]/85 px-3 py-1 text-[12px] font-semibold tracking-wide text-white">
              {slide.badge}
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-white md:text-[2.7rem] lg:text-[3.05rem]">
              {slide.title}
              <span
                className="mt-1 block text-[1.15em] font-semibold tracking-normal text-[#f0c14b]"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                {slide.accent}
              </span>
            </h1>
            <span
              aria-hidden="true"
              className="mt-3 block h-[3px] w-40 rounded-full bg-[#f0c14b]"
            />
            <p className="mt-4 max-w-md text-sm leading-6 text-white/90 md:text-base md:leading-7">
              {slide.body}
            </p>
            <div className="mt-5">
              <UsersFeatureSteps
                activeFeature={showcase.featureId}
                onSelect={showcase.goToFeature}
              />
            </div>
          </div>

          <UsersFeatureStage active screenIndex={showcase.screenIndex} />

          <div className="md:col-span-2 lg:col-span-1">
            <HeroSignupForm />
          </div>
        </div>
      ) : (
        <div className="relative z-10 mx-auto grid h-full min-h-[42rem] w-full max-w-6xl items-center gap-8 px-16 pt-24 pb-16 md:min-h-0 md:grid-cols-[1.05fr_0.95fr] md:px-20 xl:px-24">
          <div>
            <p className="inline-flex w-fit items-center rounded-full bg-[#1f6feb]/85 px-3 py-1 text-[12px] font-semibold tracking-wide text-white">
              {slide.badge}
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-[3.35rem]">
              {slide.title}
              <span
                className="mt-1 block text-[1.15em] font-semibold tracking-normal text-[#f0c14b]"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                {slide.accent}
              </span>
            </h1>
            <span
              aria-hidden="true"
              className="mt-3 block h-[3px] w-40 rounded-full bg-[#f0c14b]"
            />
            <p className="mt-4 max-w-md text-sm leading-6 text-white/90 md:text-base md:leading-7">
              {slide.body}
            </p>
            <Link
              href={slide.cta.href}
              className="mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#f0c14b] px-5 text-sm font-semibold text-[#142033] transition-colors hover:bg-[#f6d06d]"
            >
              {slide.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={slide.showCard ? "hidden md:block" : "hidden"}>
            {Card ? (
              <div className={slide.category === "politicians" ? "translate-y-24" : ""}>
                <Card />
              </div>
            ) : null}
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => goTo(index - 1)}
        className="absolute top-1/2 left-4 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-lg text-white backdrop-blur-sm transition-colors hover:bg-black/45 md:inline-flex"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => goTo(index + 1)}
        className="absolute top-1/2 right-4 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-lg text-white backdrop-blur-sm transition-colors hover:bg-black/45 md:inline-flex"
      >
        ›
      </button>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, slideIndex) => (
          <button
            key={item.badge}
            type="button"
            aria-label={`Go to slide ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : undefined}
            onClick={() => goTo(slideIndex)}
            className={`h-2.5 rounded-full transition-all ${
              slideIndex === index
                ? "w-2.5 bg-[#f0c14b]"
                : "w-2.5 bg-white/45 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
