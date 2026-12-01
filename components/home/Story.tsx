import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { site } from "@/lib/site";

export function Story() {
  return (
    <Section number="08" label="Who runs the shop" tone="surface">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Reveal>
          <Photo
            caption="Photo: the owner, in the shop, looking at the camera"
            ratio="4 / 5"
          />
        </Reveal>

        <Reveal delay={90}>
          <h2 className="text-[clamp(2rem,5.2vw,3.5rem)]">
            A shop with a name on it.
          </h2>
          <div className="mt-6 max-w-[48ch] space-y-5 text-[1rem] leading-relaxed text-muted">
            <p>
              Makil Auto has been fixing cars on Markham Road for years, and the
              people who did the work then are the people who do it now. Between
              them they have {site.experienceYears} years in body shops and
              workshops.
              <Fn notes={homeFootnotes} id="experience" />
            </p>
            <p>
              The shop added the alignment rack and the calibration targets
              because the work was going out of the building and coming back
              wrong. It is cheaper for the customer and better for the car to do
              all of it in one place.
            </p>
            <p className="text-caution">
              [TBC: the owner&apos;s name, their role, and a signed line in their
              own words. Nothing here is attributed until the client confirms
              it.]
            </p>
          </div>
          <Link
            href="/about"
            className="mk-underline mt-8 inline-flex min-h-[44px] items-center font-medium text-accent"
          >
            About Makil Auto
            <span aria-hidden className="ml-2">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
