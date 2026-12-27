import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import LocateCaseStudy from "@/content/work/locate.mdx";
import { ogImage } from "@/lib/site";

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

const meta = [
  { label: "Role", value: "Solo — frontend, API, database" },
  { label: "Timeline", value: "Sep 2026 – present" },
  { label: "Frontend", value: "Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Clerk · Recharts" },
  { label: "Backend", value: "FastAPI · SQLAlchemy 2.0 · PostgreSQL · Pydantic" },
];

export default function LocatePage() {
  return (
    <div data-dark-page data-dark-surface className="bg-navy text-slate-400">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-slate-800 bg-navy text-slate-200">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-48 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(100,255,218,0.12)_0%,rgba(100,255,218,0)_68%)]"
        />
        <div className="relative mx-auto max-w-site px-5 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-teal">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#work" className="transition-colors hover:text-teal">
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-slate-300" aria-current="page">
                LOCATE
              </li>
            </ol>
          </nav>

          <p className="eyebrow mt-8 flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-teal" />
            Case study · Flagship project
          </p>
          <h1 className="display mt-5 max-w-[22ch] text-balance text-[clamp(2.4rem,5.6vw,4rem)] text-slate-100">
            LOCATE: a marketplace where three portals share one catalogue.
          </h1>
          <p className="mt-6 max-w-[64ch] text-pretty text-[17px] leading-[1.7] text-slate-400">
            A multi-brand fashion marketplace for the Egyptian market: a bilingual customer
            storefront, a brand console for products, orders and sales, and an admin console for
            moderation. Here is how it looks and how it works.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#tour" className="btn btn-teal">
              <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
              See the product
            </a>
            <a href="#stack" className="btn btn-teal-outline">
              Tech stack
              <ArrowRight className="h-4 w-4" data-arrow aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-slate-800 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-1.5 text-[14px] leading-snug text-slate-300">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
        <article className="prose-case min-w-0 max-w-none">
          <LocateCaseStudy />
        </article>

        {/* Footer nav */}
        <div className="mt-16 flex justify-start">
          <Link href="/" className="btn btn-teal">
            Back to homepage
            <ArrowRight className="h-4 w-4" data-arrow aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
