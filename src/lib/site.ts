export const brand = {
  name: "Neta Manch",
  alternateName: "नेता मंच",
  title: "Neta Manch — social-political app for public life",
  description:
    "Neta Manch is a social-political app for leaders, parties, and the public. Follow speeches, posts, and the record of public life.",
  tagline: "A desk for public life.",
} as const;

/** Set NEXT_PUBLIC_SITE_URL to the public origin once the domain is live. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export function siteJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: brand.name,
        alternateName: brand.alternateName,
        url: origin,
        logo: `${origin}/logo.png`,
        description: brand.description,
        slogan: brand.tagline,
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: brand.name,
        alternateName: brand.alternateName,
        url: origin,
        description: brand.description,
        inLanguage: ["en", "hi"],
        publisher: { "@id": `${origin}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${origin}/#app`,
        name: brand.name,
        alternateName: brand.alternateName,
        applicationCategory: "SocialNetworkingApplication",
        operatingSystem: "Web",
        description: brand.description,
        url: origin,
        image: `${origin}/logo.png`,
        publisher: { "@id": `${origin}/#organization` },
      },
    ],
  };
}
