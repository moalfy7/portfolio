import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";

const footerNav = [
  { href: "/work/locate", label: "LOCATE case study" },
  { href: "/resume", label: "Resume" },
];

const labelClass = "font-mono text-[11px] uppercase tracking-[0.18em] text-teal";
const linkClass = "text-slate-400 transition-colors hover:text-teal";

export default function SiteFooter() {
  return (
    <footer
      data-dark-surface
      className="no-print relative overflow-hidden border-t border-slate-800 bg-navy text-slate-300"
    >
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-site px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className={labelClass}>Next step</p>
            <h2 className="display mt-4 max-w-[16ch] text-4xl text-slate-100 sm:text-5xl">
              Have a frontend problem worth taking seriously?
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-slate-400">
              I&apos;m open to frontend and full-stack roles and contract work, remote or in Cairo.
              Send a note with the problem, the stack and the timeline.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${siteConfig.email}`} className="btn btn-teal">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-teal-outline"
              >
                <LinkedInIcon className="h-[15px] w-[15px]" />
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className={labelClass}>Explore</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={labelClass}>Elsewhere</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 ${linkClass}`}
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={siteConfig.phoneHref} className={linkClass}>
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="text-slate-400">Cairo, Egypt</li>
              </ul>
              <p className={`${labelClass} mt-8`}>Downloads</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="/resume.pdf" className={linkClass}>
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <a href="/demo/locate-walkthrough.mp4" className={linkClass}>
                    LOCATE walkthrough (85s video)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-slate-800 pt-6 text-[13px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mohanad Alfy. Built and maintained by me.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Next.js 16 · Tailwind CSS v4 · MDX
          </p>
        </div>
      </div>
    </footer>
  );
}
