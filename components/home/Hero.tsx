import Link from "next/link";
import { site } from "@/lib/site";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { PhoneIcon } from "@/components/ui/icons";
import { HeroMedia } from "./HeroMedia";

/**
 * Full-bleed hero. The headline sits centred at the foot of the frame, with a
 * measurement rule under it and the small facts along the bottom edge — the
 * two tags on the outside, the footnoted fine print in the middle.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-dark-surface">
      <div className="absolute inset-0 -z-10">
        <HeroMedia />
        {/*
          Bottom-weighted scrim. All the hero text sits in the lower half, so
          the gradient is heaviest there and lets the photograph stay open at
          the top. Measured against the brightest pixel under each text box —
          see the contrast note in the README before changing these stops.
        */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(28,31,34,0.96) 0%, rgba(28,31,34,0.92) 32%, rgba(28,31,34,0.72) 55%, rgba(28,31,34,0.5) 78%, rgba(28,31,34,0.42) 100%)",
          }}
        />
      </div>

      {/* pb clears the sticky Call / Estimate / Directions bar on a phone. */}
      <div className="w-full px-4 pb-24 pt-32 sm:px-6 lg:px-10 lg:pb-7">
        <div className="mx-auto w-full max-w-[1400px]">
          <h1
            className="mx-auto max-w-[18ch] text-center text-[clamp(2.5rem,8vw,6.75rem)] text-white"
            style={{ fontStretch: "112%" }}
          >
            Repaired, aligned and calibrated.
          </h1>

          <p className="mx-auto mt-6 max-w-[52ch] text-center text-[1.0625rem] leading-relaxed text-white/90 md:text-[1.1875rem]">
            Collision work, mechanical repairs and camera calibration in one shop
            at Markham and Finch.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Link
              href="/get-an-estimate"
              className="inline-flex min-h-[52px] items-center rounded-full bg-accent px-7 text-[1rem] font-medium text-on-accent transition-colors hover:bg-accent-hover"
            >
              Get an estimate
            </Link>
            <a
              href={`tel:${site.phone.primaryHref}`}
              aria-label={`Call ${site.phone.primaryDisplay}`}
              className="mk-underline tnum inline-flex min-h-[52px] items-center gap-2.5 text-[1rem] text-white"
            >
              <PhoneIcon />
              {site.phone.primaryDisplay}
            </a>
          </div>

          {/* Measurement rule, with a tick at the centre */}
          <div aria-hidden className="relative mt-10 h-px w-full bg-white/25">
            <span className="absolute left-1/2 top-[-4px] h-[9px] w-px -translate-x-1/2 bg-white/35" />
          </div>

          <div className="mt-4 flex items-center justify-between gap-6">
            <span className="mk-label text-white/75">Markham and Finch</span>
            <span className="mk-label text-white/75">
              {site.experienceYears} years
              <Fn notes={homeFootnotes} id="experience" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
