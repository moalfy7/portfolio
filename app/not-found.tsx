import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-site flex-col items-start px-5 py-24 sm:px-8 sm:py-32">
      <p className="eyebrow flex items-center gap-2.5">
        <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-cobalt" />
        404 — page not found
      </p>
      <h1 className="display mt-5 max-w-[18ch] text-5xl sm:text-6xl">
        This route never made it past review.
      </h1>
      <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">
        The address may be mistyped, or the page moved while the site was being rebuilt. Here are
        the routes that do exist.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back home
          <ArrowRight className="h-4 w-4" data-arrow aria-hidden="true" />
        </Link>
        <Link href="/work/locate" className="btn btn-secondary">
          LOCATE case study
        </Link>
      </div>
    </section>
  );
}
