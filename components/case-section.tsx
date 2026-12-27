import type { ReactNode } from "react";
import SectionHeading from "@/components/section-heading";

type CaseSectionProps = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
};

/**
 * One numbered section of the LOCATE case study, matching the homepage's
 * section rhythm and heading style. Used from the MDX content file.
 */
export default function CaseSection({ id, index, title, children }: CaseSectionProps) {
  return (
    <section
      id={id}
      aria-label={title}
      className="mb-16 scroll-mt-16 last:mb-0 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <SectionHeading index={index} title={title} />
      <div className="case-body text-pretty">{children}</div>
    </section>
  );
}
