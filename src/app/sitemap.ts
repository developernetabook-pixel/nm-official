import type { MetadataRoute } from "next";
import { leaders } from "@/lib/leaders";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const pages = [
    "",
    "/users",
    "/politicians",
    "/politicians/register",
    "/politicians/plans",
    "/parties",
    "/login",
    "/signup",
    ...leaders.map((leader) => `/politicians/${leader.slug}`),
  ];

  return pages.map((path) => ({
    url: `${origin}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
