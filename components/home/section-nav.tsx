"use client";

import { useEffect, useState } from "react";

export type SectionNavItem = {
  id: string;
  label: string;
};

/**
 * Desktop scroll-spy navigation for the sidebar. The active section is the
 * last one whose top has crossed a reading line in the upper third of the
 * viewport; reaching the bottom of the page always selects the last section
 * so short final sections stay reachable.
 */
export default function SectionNav({ sections }: { sections: readonly SectionNavItem[] }) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0) return;
    const update = () => {
      const threshold = Math.min(window.innerHeight * 0.35, 360);
      let current: string = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= threshold) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = sections[sections.length - 1].id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [sections]);

  return (
    <nav aria-label="In-page sections" className="mt-16 hidden lg:block">
      <ul className="w-max">
        {sections.map((section, index) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active ? "location" : undefined}
                onClick={() => setActiveId(section.id)}
                className={`group flex items-center py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                  active ? "text-slate-200" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mr-4 h-px transition-all duration-200 ${
                    active
                      ? "w-16 bg-teal"
                      : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-300"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="mr-2 font-mono text-[11px] font-normal tracking-[0.1em] text-teal"
                >
                  0{index + 1}.
                </span>
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
