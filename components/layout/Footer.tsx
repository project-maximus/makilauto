import Link from "next/link";
import { site } from "@/lib/site";
import { serviceHubs } from "@/content/services";
import { PhoneIcon } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-dark-surface px-4 pb-28 pt-20 text-[#f2f1ee] sm:px-6 lg:px-10 lg:pb-20">
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Large wordmark */}
        <p
          className="font-[family-name:var(--font-display)] text-[clamp(3rem,13vw,10rem)] font-bold leading-[0.88] tracking-[-0.03em]"
          style={{ fontStretch: "112%" }}
        >
          Makil Auto
        </p>

        <div className="mt-14 grid gap-10 border-t border-white/12 pt-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mk-label mb-4 text-white/55">Where we are</h2>
            <address className="not-italic text-[0.95rem] leading-relaxed text-white/80">
              {site.address.street}, {site.address.unit}
              <br />
              {site.address.locality}, {site.address.region} {site.address.postalCode}
              <br />
              <span className="text-white/55">{site.address.crossStreets}</span>
            </address>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mk-underline mt-4 inline-flex min-h-[44px] items-center text-[0.95rem] text-white"
            >
              Open in Google Maps
            </a>
          </div>

          <div>
            <h2 className="mk-label mb-4 text-white/55">Hours</h2>
            <dl className="tnum space-y-1 text-[0.95rem] text-white/80">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6">
                  <dt className="text-white/55">{h.short}</dt>
                  <dd>{h.opens ? `${h.opens} – ${h.closes}` : "Closed"}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="mk-label mb-4 text-white/55">What we do</h2>
            <ul className="text-[0.95rem]">
              {serviceHubs.map((hub) => (
                <li key={hub.slug}>
                  <Link href={`/${hub.slug}`} className="mk-underline inline-flex min-h-[44px] items-center text-white/80">
                    {hub.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/after-an-accident" className="mk-underline inline-flex min-h-[44px] items-center text-white/80">
                  After an accident
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="mk-underline inline-flex min-h-[44px] items-center text-white/80">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/our-work" className="mk-underline inline-flex min-h-[44px] items-center text-white/80">
                  Our work
                </Link>
              </li>
              <li>
                <Link href="/faq" className="mk-underline inline-flex min-h-[44px] items-center text-white/80">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mk-label mb-4 text-white/55">Get in touch</h2>
            <a
              href={`tel:${site.phone.primaryHref}`}
              aria-label={`Call ${site.phone.primaryDisplay}`}
              className="tnum inline-flex min-h-[44px] items-center gap-3 font-[family-name:var(--font-display)] text-[1.5rem] font-bold text-white"
            >
              <PhoneIcon className="h-5 w-5" />
              {site.phone.primaryDisplay}
            </a>
            <p className="mt-2 text-[0.8125rem] text-white/55">
              Email address to be confirmed.
            </p>
            <Link
              href="/get-an-estimate"
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-accent px-5 text-[0.95rem] font-medium text-on-accent transition-colors hover:bg-accent-hover"
            >
              Get an estimate
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-8 text-[0.8125rem] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Also trading as {site.name}.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="mk-underline inline-flex min-h-[44px] items-center">
              Privacy
            </Link>
            <Link href="/terms" className="mk-underline inline-flex min-h-[44px] items-center">
              Terms
            </Link>
            <Link href="/contact" className="mk-underline inline-flex min-h-[44px] items-center">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
