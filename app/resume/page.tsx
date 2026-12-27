import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Download } from "lucide-react";
import PrintButton from "@/components/print-button";
import { ogImage, siteConfig } from "@/lib/site";

const description =
  "One-page resume for Mohanad Alfy: experience at INVIA, the LOCATE marketplace project, technical skills and education. View online or download the PDF.";
const ogTitle = "Resume — Mohanad Alfy";

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: ogTitle,
    description,
    url: "/resume",
    type: "profile",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description,
    images: [ogImage],
  },
};

const inviaBullets = [
  "Developed ERP modules for accounting, invoicing, stock management, and inventory operations.",
  "Developed financial dashboards featuring interactive charts, financial reports, and data visualizations to help users monitor business performance.",
  "Developed an AI-powered chatbot interface and integrated it with existing backend services to enable structured invoice data extraction.",
  "Built reusable UI components using React, TypeScript, and Tailwind CSS to maintain consistency and improve development efficiency.",
  "Integrated frontend features with REST APIs using TanStack Query for data fetching, caching, and server-state management.",
  "Collaborated with backend developers to integrate application features, troubleshoot issues, and deliver business functionality.",
];

const locateBullets = [
  "Building a multi-brand marketplace featuring a customer storefront, brand dashboard, and admin console, handling both frontend and backend development.",
  "Developed a FastAPI backend and PostgreSQL database supporting product listings, search, shopping carts, checkout, orders, and inventory management.",
  "Implemented role-based permissions for customers, brands, and admins, integrating Clerk authentication with brand onboarding and product moderation features.",
  "Implemented order and inventory workflows, including stock validation during checkout, order status updates, cancellations, and stock restoration.",
  "Built brand dashboards for product management and sales tracking, with Excel and CSV importing to simplify product setup.",
];

const skillGroups = [
  {
    label: "Languages",
    items: "JavaScript, TypeScript, Python, SQL, HTML, CSS",
  },
  {
    label: "Frameworks",
    items: "Next.js, FastAPI, Tailwind CSS",
  },
  {
    label: "Libraries",
    items: "React, TanStack Query, SQLAlchemy, Recharts",
  },
  {
    label: "Developer Tools",
    items: "Git, Docker, PostgreSQL, Clerk",
  },
];

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 border-b border-[#d9d8d5] pb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
      <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-cobalt" />
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <div className="resume-page bg-[#f4f3f1] py-10 sm:py-14 print:bg-white print:py-0">
      {/* Screen-only toolbar */}
      <div className="no-print mx-auto mb-7 flex max-w-[860px] flex-col gap-5 px-5 sm:px-0 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow flex items-center gap-2.5">
            <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-cobalt" />
            Resume
          </p>
          <h1 className="display mt-3 text-balance text-[clamp(2rem,4.4vw,2.9rem)]">
            One page. The same story as the rest of this site.
          </h1>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted">
            This resume is rendered from this page, so the PDF download and the web version stay in
            sync. Print it directly if you prefer.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href="/resume.pdf" download className="btn btn-primary">
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </a>
          <PrintButton />
        </div>
      </div>

      {/* The sheet — this is what gets printed / exported to PDF */}
      <article
        aria-label="Resume of Mohanad Alfy"
        className="resume-sheet mx-auto max-w-[860px] border border-line-strong/70 bg-white px-6 py-8 text-[13.5px] leading-[1.5] text-[#262626] shadow-[0_30px_80px_-55px_rgba(10,10,10,0.5)] sm:px-12 sm:py-11 print:max-w-none print:px-0 print:py-0 print:text-[9.8pt] print:leading-[1.45] print:text-[#1a1a1a]"
      >
        {/* Header */}
        <header className="print-break-avoid">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-[26px] font-semibold leading-none tracking-[-0.035em] text-ink print:text-[23pt]">
              Mohanad Alfy
            </p>
            <address className="not-italic text-[12px] leading-[1.55] text-muted sm:text-right print:text-[8.8pt]">
              <span className="block">
                <a href={siteConfig.phoneHref} className="text-inherit">
                  01004635650
                </a>
                {" | "}
                <a href={`mailto:${siteConfig.email}`} className="text-inherit">
                  {siteConfig.email}
                </a>
              </span>
              <span className="block">
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit"
                >
                  LinkedIn
                </a>
                {" | "}
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit"
                >
                  GitHub
                </a>
              </span>
            </address>
          </div>
        </header>

        {/* Experience */}
        <section className="mt-5 print:mt-4">
          <SectionHeading>Experience</SectionHeading>

          <div className="mt-3 print:mt-2.5">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink print:text-[10.8pt]">
                INVIA
              </h3>
              <p className="shrink-0 font-mono text-[10.5px] tracking-[0.02em] text-muted print:text-[8.8pt]">
                June 2025 – Feb. 2026
              </p>
            </div>
            <div className="mt-0.5 flex flex-col gap-0.5 text-[13px] leading-snug text-[#404040] sm:flex-row sm:items-baseline sm:justify-between print:text-[9.4pt]">
              <p className="font-medium text-cobalt-strong">Front-End Developer Intern</p>
              <p className="text-muted">Cairo, Egypt</p>
            </div>
            <ul className="mt-2 list-disc space-y-[5px] pl-[18px] marker:text-cobalt print:mt-1.5 print:space-y-[3px] print:pl-[15px]">
              {inviaBullets.map((bullet) => (
                <li key={bullet} className="pl-0.5">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-5 print:mt-4">
          <SectionHeading>Projects</SectionHeading>

          <div className="mt-3 print:mt-2.5">
            <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink print:text-[10.8pt]">
              LOCATE <span className="font-normal text-muted">| Multi-Brand E-Commerce Marketplace</span>
            </h3>
            <ul className="mt-2 list-disc space-y-[5px] pl-[18px] marker:text-cobalt print:mt-1.5 print:space-y-[3px] print:pl-[15px]">
              {locateBullets.map((bullet) => (
                <li key={bullet} className="pl-0.5">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-5 print:mt-4">
          <SectionHeading>Technical Skills</SectionHeading>
          <dl className="mt-2.5 space-y-1 print:mt-2 print:space-y-[3px]">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-[116px_1fr] gap-3 print:grid-cols-[110px_1fr]"
              >
                <dt className="font-semibold text-ink">{group.label}:</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Education */}
        <section className="mt-5 print:mt-4">
          <SectionHeading>Education</SectionHeading>
          <div className="mt-2.5 print:mt-2">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink print:text-[10.8pt]">
                Ain Shams University
              </h3>
              <p className="shrink-0 text-[12.5px] text-muted print:text-[9.2pt]">Cairo, Egypt</p>
            </div>
            <div className="mt-0.5 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-[13px] leading-snug text-[#404040] print:text-[9.4pt]">
                Bachelor of Law
              </p>
              <p className="shrink-0 font-mono text-[10.5px] tracking-[0.02em] text-muted print:text-[8.8pt]">
                2025
              </p>
            </div>
          </div>
        </section>
      </article>

      <p className="no-print mx-auto mt-6 max-w-[860px] px-5 text-[13px] leading-relaxed text-muted sm:px-0">
        Want the short version? Read the brief{" "}
        <a
          href="/work/locate"
          className="underline decoration-line-strong underline-offset-4 hover:decoration-ink"
        >
          LOCATE case study
        </a>
        .
      </p>
    </div>
  );
}
