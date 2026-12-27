export const siteConfig = {
  name: "Mohanad Alfy",
  role: "Full-stack engineer focused on frontend",
  location: "Cairo, Egypt",
  email: "mohanadelalfy@gmail.com",
  phone: "+20 100 463 5650",
  phoneHref: "tel:+201004635650",
  github: "https://github.com/moalfy7",
  linkedin: "https://www.linkedin.com/in/mohanad-alfy-949157325/",
  /**
   * Set NEXT_PUBLIC_SITE_URL to the production origin before deploying
   * (for example https://your-domain.com). The localhost fallback keeps
   * metadataBase valid in local builds without claiming a domain.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100").replace(/\/$/, ""),
  description:
    "Mohanad Alfy is a full-stack engineer focused on frontend: Next.js, TypeScript and React on the surface, FastAPI and PostgreSQL underneath. Flagship project: LOCATE, a multi-brand marketplace with customer, brand and admin portals.",
} as const;

/**
 * Shared social card, served by app/opengraph-image.tsx and the
 * /opengraph-image metadata route. Pages that define their own openGraph /
 * twitter blocks must include this, because nested metadata replaces the
 * parent block rather than merging into it.
 */
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Mohanad Alfy — full-stack engineer focused on frontend",
} as const;

export const primaryNav = [
  { href: "/#work", label: "Work" },
  { href: "/resume", label: "Resume" },
] as const;
