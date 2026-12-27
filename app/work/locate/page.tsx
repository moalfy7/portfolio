import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, Play } from "lucide-react";
import LocateCaseStudy from "@/content/work/locate.mdx";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import Spotlight from "@/components/home/spotlight";
import SectionNav from "@/components/home/section-nav";
import SectionHeading from "@/components/section-heading";
import { ogImage, siteConfig } from "@/lib/site";

const description =
  "A quick visual tour of LOCATE, a multi-brand marketplace with customer, brand and admin portals: screenshots, how it works and the technologies used.";
const ogTitle = "LOCATE — multi-brand marketplace case study";

export const metadata: Metadata = {
  title: "LOCATE — multi-brand marketplace case study",
  description,
  alternates: { canonical: "/work/locate" },
  openGraph: {
    title: ogTitle,
    description,
    url: "/work/locate",
    type: "article",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description,
    images: [ogImage],
  },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "tour", label: "Product tour" },
  { id: "how-it-works", label: "How it works" },
  { id: "stack", label: "Technologies" },
] as const;

const meta = [
  { label: "Role", value: "Solo — frontend, API, database" },
  { label: "Timeline", value: "Sep 2026 – present" },
  { label: "Frontend", value: "Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Clerk · Recharts" },
  { label: "Backend", value: "FastAPI · SQLAlchemy 2.0 · PostgreSQL · Pydantic" },
];

const inlineLinkClass =
  "group inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 underline decoration-teal/50 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal";
const arrowClass =
  "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none";

export default function LocatePage() {
  return (
    <div data-dark-page data-dark-surface className="relative min-h-screen bg-navy text-slate-400">
      <Spotlight />

      <div className="mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* ------------------------------ Sidebar ------------------------------ */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <Link
                href="/"
                className="group mb-8 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-teal"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                Back to homepage
              </Link>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal">
                Case study · Flagship project
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                LOCATE
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                Multi-brand fashion marketplace
              </h2>
              <p className="mt-4 max-w-sm leading-normal">
                A marketplace where customer, brand and admin portals share one catalogue.
              </p>
              <SectionNav sections={sections} />
            </div>

            <ul aria-label="Social media" className="-ml-2.5 mt-8 flex items-center gap-1 lg:mt-0">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-teal"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-teal"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email Mohanad Alfy"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-teal"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
              <li className="ml-2">
                <Link
                  href="/resume"
                  className="btn btn-teal-outline h-8 px-4 font-mono text-[11px] uppercase tracking-[0.15em]"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </header>

          {/* ------------------------------ Content ------------------------------ */}
          <div className="pt-24 lg:w-1/2 lg:py-24">
            {/* 01 — Overview */}
            <section
              id="overview"
              aria-label="Overview"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading index="01" title="Overview" />
              <div className="space-y-4 text-pretty leading-relaxed">
                <p>
                  A multi-brand fashion marketplace for the Egyptian market: a bilingual customer
                  storefront, a brand console for products, orders and sales, and an admin console
                  for moderation. Here is how it looks and how it works.
                </p>
              </div>

              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-slate-800 pt-7 sm:grid-cols-2">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-snug text-slate-300">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                <a href="#tour" className={inlineLinkClass}>
                  <Play className="h-3 w-3" fill="currentColor" aria-hidden="true" />
                  See the product
                </a>
                <a href="#stack" className={inlineLinkClass}>
                  Tech stack
                  <ArrowRight className={arrowClass} aria-hidden="true" />
                </a>
              </div>
            </section>

            <article className="min-w-0">
              <LocateCaseStudy />
            </article>

            {/* Footer nav */}
            <div className="mt-16 flex justify-start">
              <Link href="/" className="btn btn-teal">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
