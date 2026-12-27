/**
 * v4-style numbered monospace section label with a hairline. Sticky on small
 * screens (v5 behaviour) so the reader always knows which section is in view,
 * static on desktop where the sidebar already shows the active section.
 * Shared by the homepage and the LOCATE case study.
 */
export default function SectionHeading({ index, title }: { index: string; title: string }) {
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
