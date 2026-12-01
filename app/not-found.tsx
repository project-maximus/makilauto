import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="px-4 py-28 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1280px]">
        <span className="mk-label tnum">Error / 404</span>
        <h1 className="mt-5 max-w-[18ch] text-[clamp(2.25rem,7vw,4.5rem)]">
          That page is not here.
        </h1>
        <p className="mt-5 max-w-[46ch] text-[1rem] leading-relaxed text-muted">
          The link may be from the old site, or the address may have a typo in
          it. These three cover most of what people are looking for.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/get-an-estimate"
            className="inline-flex min-h-[48px] items-center rounded-full bg-accent px-6 font-medium text-on-accent transition-colors hover:bg-accent-hover"
          >
            Get an estimate
          </Link>
          <a
            href={`tel:${site.phone.primaryHref}`}
            className="tnum inline-flex min-h-[48px] items-center rounded-full border border-ink/30 px-6 text-ink transition-colors hover:border-ink"
          >
            Call {site.phone.primaryDisplay}
          </a>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center rounded-full border border-ink/30 px-6 text-ink transition-colors hover:border-ink"
          >
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
