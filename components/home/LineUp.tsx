import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { serviceHubs } from "@/content/services";

/** Three cards, one name and one promise each. */
export function LineUp() {
  return (
    <Section number="01" label="What we do" id="line-up">
      <Reveal>
        <h2 className="max-w-[20ch] text-[clamp(2rem,5.2vw,3.5rem)]">
          Three kinds of work, one shop.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {serviceHubs.map((hub, i) => (
          <Reveal key={hub.slug} delay={i * 90}>
            <article className="mk-card group flex h-full flex-col overflow-hidden p-5">
              <Photo caption={hub.photoAlt} ratio="16 / 11" />
              <h3 className="mt-6 text-[1.5rem]">{hub.name}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">
                {hub.promise}
              </p>
              <Link
                href={`/${hub.slug}`}
                className="mk-underline mt-6 inline-flex min-h-[44px] items-center self-start text-[0.9375rem] font-medium text-accent"
              >
                {hub.name} work
                <span aria-hidden className="ml-2">
                  →
                </span>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
