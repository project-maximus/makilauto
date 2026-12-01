import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { shopPhotos } from "@/content/proof";

export function ShopGrid() {
  return (
    <Section number="05" label="The shop">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[18ch] text-[clamp(2rem,5.2vw,3.5rem)]">
            Twelve places in the building.
          </h2>
          <p className="max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">
            Photographs of this shop, not of a stock one.
            <Fn notes={homeFootnotes} id="photos" />
          </p>
        </div>
      </Reveal>

      <ol className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {shopPhotos.map((photo, i) => (
          <Reveal key={photo.id} as="li" delay={Math.min(i, 7) * 60}>
            <Photo number={photo.id} caption={photo.caption} ratio="1 / 1" />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
