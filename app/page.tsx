import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Play } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import Spotlight from "@/components/home/spotlight";
import SectionNav from "@/components/home/section-nav";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const toolkit = [
  "JavaScript",
  "TypeScript",
  "Python",
  "HTML & CSS",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "TanStack Query",
  "FastAPI",
  "PostgreSQL",
  "SQLAlchemy",
  "Recharts",
];

type Experience = {
  dates: string;
  role: string;
  org: string;
  href?: string;
  description?: string;
  tech?: string[];
};

const experience: Experience[] = [
  {
    dates: "Sep 2026 — Present",
    role: "Independent Software Engineer",
    org: "LOCATE",
    href: "/work/locate",
    description:
      "Designing and building a multi-brand fashion marketplace end to end — customer storefront, brand dashboard and admin console in Next.js 16, backed by a FastAPI + PostgreSQL API. Currently local-first while public deployment is pending.",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Clerk"],
  },
  {
    dates: "Jun 2025 — Feb 2026",
    role: "Front-End Developer",
    org: "INVIA",
    description:
      "INVIA builds an automated ERP and dashboard for small businesses — accounting, invoicing, inventory and financial tracking that let owners run their books without hiring an accountant. Its dashboard tracks equity, stock, cash flow, profit and the other numbers a small business needs to watch. I built pages from scratch, reworked existing dashboard pages and components, and built most of the onboarding flow. I also developed an AI-powered chatbot interface for structured invoice extraction and wired features to the REST API with TanStack Query.",
    tech: ["React", "TypeScript", "Tailwind CSS", "TanStack Query", "REST APIs"],
  },
];

type Project = {
  name: string;
  href: string;
  description: string;
  image: { src: string; alt: string };
  tech: string[];
  status?: string;
  links: { href: string; label: string; icon?: "play" }[];
};

const projects: Project[] = [
  {
    name: "LOCATE — multi-brand fashion marketplace",
    href: "/work/locate",
    description:
      "Customer storefront, brand console and admin console sharing one catalogue and one FastAPI + PostgreSQL backend, in English and Arabic with a real RTL switch. The case study is a quick visual tour: screenshots, how it works and the tech stack.",
    image: {
      src: "/screenshots/locate-storefront.webp",
      alt: "LOCATE storefront home page: announcement bar, category navigation, LOCATE wordmark and a New Arrivals hero with a shopper.",
    },
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "Clerk",
      "Recharts",
    ],
    status: "Live demo pending deployment · source on request",
    links: [
      { href: "/work/locate", label: "Read case study" },
      { href: "/work/locate#tour", label: "85s walkthrough", icon: "play" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

/**
 * v4-style numbered monospace section label with a hairline. Sticky on small
 * screens (v5 behaviour) so the reader always knows which section is in view,
 * static on desktop where the sidebar already shows the active section.
 */
function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-navy/90 px-6 py-5 backdrop-blur-md md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
      <h2 className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-200">
        <span aria-hidden="true" className="text-teal">
          {index}.
        </span>
        <span>{title}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-slate-700/80" />
      </h2>
    </div>
  );
}

const pillClass = "rounded-full bg-teal/10 px-3 py-1 text-xs font-medium leading-5 text-teal";
const inlineLinkClass =
  "font-medium text-slate-200 underline decoration-teal/50 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal";
const arrowClass = "h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none";
const creditLinkClass =
  "text-slate-200 underline decoration-slate-500 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal";

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <div data-home data-dark-surface className="relative min-h-screen bg-navy text-slate-400">
      <Spotlight />

      <div className="mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* ------------------------------ Sidebar ------------------------------ */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                Mohanad Alfy
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                Full-stack engineer focused on frontend
              </h2>
              <p className="mt-4 max-w-sm leading-normal">
                I build fast, accessible interfaces that feel effortless to use.
              </p>
              <SectionNav />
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
            {/* 01 — About */}
            <section
              id="about"
              aria-label="About"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading index="01" title="About" />
              <div className="space-y-4 text-pretty leading-relaxed">
                <p>
                  Hi there! I&rsquo;m Mohanad, and I like building things for the web. I&rsquo;m a
                  frontend-focused full-stack engineer based in Cairo, with a soft spot for
                  accessible, pixel-perfect interfaces. I care about the small details that separate
                  a good product from a great one, and I&rsquo;m happiest at the intersection of
                  design and engineering — where a thoughtful user experience meets clean, scalable
                  code.
                </p>
                <p>
                  Most recently, I worked as a Front-End Developer at INVIA, building ERP
                  modules, financial dashboards and an AI-powered invoice chatbot, and shaping
                  reusable React and TypeScript components the rest of the app could lean on. Lately
                  I&rsquo;ve been building{" "}
                  <Link href="/work/locate" className={inlineLinkClass}>
                    LOCATE
                  </Link>
                  , a multi-brand marketplace with a customer storefront, brand dashboard and admin
                  console — from the Next.js frontend down to a FastAPI and PostgreSQL backend.
                </p>
                <p>
                  In my spare time, I would be gaming, hanging out with friends or playing football.
                </p>
              </div>

              <ul aria-label="Toolkit" className="mt-8 flex flex-wrap gap-2">
                {toolkit.map((item) => (
                  <li key={item} className={`${pillClass} font-mono font-normal`}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* 02 — Experience */}
            <section
              id="experience"
              aria-label="Experience"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading index="02" title="Experience" />
              <ol className="group/list">
                {experience.map((item) => (
                  <li key={`${item.dates}-${item.role}`} className="mb-12 last:mb-0">
                    <div className="group relative grid pb-1 transition-opacity sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-x-6 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:block lg:group-hover:bg-white/[0.04] lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]"
                      />
                      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400 sm:col-span-2">
                        {item.dates}
                      </header>
                      <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          {item.href ? (
                            <Link
                              href={item.href}
                              className="group/link inline-flex items-baseline gap-1 font-medium leading-tight text-slate-200 transition-colors hover:text-teal focus-visible:text-teal"
                            >
                              <span>
                                {item.role} · {item.org}
                              </span>
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            <span>
                              {item.role} · <span className="font-normal text-slate-300">{item.org}</span>
                            </span>
                          )}
                        </h3>
                        {item.description ? (
                          <p className="mt-2 text-sm leading-normal">{item.description}</p>
                        ) : null}
                        {item.tech ? (
                          <ul aria-label="Technologies used" className="mt-3 flex flex-wrap gap-2">
                            {item.tech.map((tech) => (
                              <li key={tech} className={pillClass}>
                                {tech}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <Link
                  href="/resume"
                  className={`group inline-flex items-center gap-1 text-[15px] ${inlineLinkClass}`}
                >
                  View full resume
                  <ArrowRight className={arrowClass} aria-hidden="true" />
                </Link>
              </div>
            </section>

            {/* 03 — Work */}
            <section
              id="work"
              aria-label="Work"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading index="03" title="Work" />
              <ol className="group/list">
                {projects.map((project) => (
                  <li key={project.name} className="mb-12 last:mb-0">
                    <div className="group relative grid gap-4 pb-1 transition-opacity sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-x-6 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:block lg:group-hover:bg-white/[0.04] lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]"
                      />
                      <div className="z-10 sm:order-2 sm:col-span-2">
                        <Image
                          src={project.image.src}
                          alt={project.image.alt}
                          width={1440}
                          height={900}
                          sizes="(min-width: 1024px) 128px, (min-width: 640px) 22vw, 88vw"
                          className="aspect-video w-full rounded border border-slate-200/10 object-cover object-left-top transition duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-teal/40 motion-reduce:transform-none"
                        />
                      </div>
                      <div className="z-10 sm:order-1 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <Link
                            href={project.href}
                            className="group/link inline-flex items-baseline gap-1 font-medium leading-tight text-slate-200 transition-colors hover:text-teal focus-visible:text-teal"
                          >
                            <span>{project.name}</span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
                              aria-hidden="true"
                            />
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-normal">{project.description}</p>
                        <ul aria-label="Technologies used" className="mt-3 flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <li key={tech} className={pillClass}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                        {project.status ? (
                          <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                            <span
                              aria-hidden="true"
                              className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                            />
                            {project.status}
                          </p>
                        ) : null}
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                          {project.links.map((link) => (
                            <Link
                              key={link.href + link.label}
                              href={link.href}
                              className="group/action inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 underline decoration-teal/50 underline-offset-4 transition-colors hover:text-teal hover:decoration-teal"
                            >
                              {link.icon === "play" ? (
                                <Play className="h-3 w-3" fill="currentColor" aria-hidden="true" />
                              ) : null}
                              {link.label}
                              {link.icon === "play" ? null : (
                                <ArrowRight
                                  className="h-3.5 w-3.5 transition-transform group-hover/action:translate-x-0.5 motion-reduce:transform-none"
                                  aria-hidden="true"
                                />
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 04 — Contact */}
            <section
              id="contact"
              aria-label="Contact"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeading index="04" title="Contact" />
              <p className="max-w-lg text-pretty leading-relaxed">
                I&rsquo;m open to frontend and full-stack roles and contract work, remote or in
                Cairo. If you have a product interface that needs to hold up under real data, send
                a note with the problem, the stack and the timeline.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href={`mailto:${siteConfig.email}`} className="btn btn-teal">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Say hello
                </a>
                <Link href="/resume" className="btn btn-teal-outline">
                  View resume
                  <ArrowRight className="h-4 w-4" data-arrow aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-4 text-sm">
                Or email directly at{" "}
                <a href={`mailto:${siteConfig.email}`} className={`break-all ${inlineLinkClass}`}>
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>

            <footer className="max-w-md pb-16 text-sm leading-relaxed text-slate-400 sm:pb-0">
              <p>
                Built with{" "}
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={creditLinkClass}
                >
                  Next.js 16
                </a>{" "}
                and{" "}
                <a
                  href="https://tailwindcss.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={creditLinkClass}
                >
                  Tailwind CSS v4
                </a>
                , set in{" "}
                <a
                  href="https://vercel.com/font"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={creditLinkClass}
                >
                  Geist
                </a>
                . Layout direction loosely borrowed from{" "}
                <a
                  href="https://brittanychiang.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={creditLinkClass}
                >
                  Brittany Chiang&rsquo;s v5
                </a>{" "}
                and{" "}
                <a
                  href="https://v4.brittanychiang.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={creditLinkClass}
                >
                  v4
                </a>{" "}
                portfolios; all content, code and copy are mine.
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
