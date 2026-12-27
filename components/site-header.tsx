"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { primaryNav, siteConfig } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";

function isActive(pathname: string, href: string) {
  if (href === "/#work") {
    return pathname.startsWith("/work");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes, without an extra effect pass.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const firstLink = panelRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      data-dark-surface
      className={`no-print sticky top-0 z-50 border-b bg-navy/90 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-slate-800 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]"
          : "border-slate-800/60"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-site items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md py-1"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal/60 bg-teal/10 font-mono text-[13px] font-medium text-teal transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-navy"
          >
            M
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-slate-100">
              Mohanad Alfy
            </span>
            <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:block">
              Frontend-focused full-stack
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {primaryNav.map((item, index) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 font-mono text-[13px] transition-colors ${
                  active ? "text-teal" : "text-slate-300 hover:text-teal"
                }`}
              >
                <span aria-hidden="true" className="mr-1 text-[11px] text-teal">
                  0{index + 1}.
                </span>
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[13px] h-px bg-teal"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1 md:flex">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-teal"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-teal"
          >
            <LinkedInIcon className="h-[17px] w-[17px]" />
          </a>
          <a href={`mailto:${siteConfig.email}`} className="btn btn-teal-outline ml-2 h-9 px-4 text-[13px]">
            Let&apos;s talk
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-navy/60 text-slate-200 transition-colors hover:border-teal hover:text-teal md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* CSS-only entrance so the header does not ship an animation runtime on every page. */}
      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="mobile-menu-panel overflow-hidden border-t border-slate-800 bg-navy md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-site flex-col px-5 py-4 sm:px-8">
            {primaryNav.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-slate-800 py-4 text-lg font-medium tracking-[-0.01em] ${
                    active ? "text-teal" : "text-slate-200"
                  }`}
                >
                  <span>
                    <span aria-hidden="true" className="mr-2 font-mono text-[12px] text-teal">
                      0{index + 1}.
                    </span>
                    {item.label}
                  </span>
                </Link>
              );
            })}
            <div className="mt-5 flex flex-wrap items-center gap-2 pb-3">
              <a href={`mailto:${siteConfig.email}`} className="btn btn-teal flex-1">
                Let&apos;s talk
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="btn btn-teal-outline w-12 px-0"
              >
                <GitHubIcon className="h-[17px] w-[17px]" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="btn btn-teal-outline w-12 px-0"
              >
                <LinkedInIcon className="h-[16px] w-[16px]" />
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
