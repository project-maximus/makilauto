import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { workPairs } from "@/content/proof";

export function OurWork() {
  return (
    <Section number="06" label="Our work" tone="surface">
      <Reveal>
        <h2 className="max-w-[20ch] text-[clamp(2rem,5.2vw,3.5rem)]">
          The same angle, before and after.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {workPairs.map((pair, i) => (
          <Reveal key={pair.id} delay={i * 90}>
            <article>
              <BeforeAfter
                title={pair.title}
                beforeAlt={pair.beforeAlt}
                afterAlt={pair.afterAlt}
              />
              <h3 className="mt-5 text-[1.25rem]">{pair.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{pair.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <Link
          href="/our-work"
          className="mk-underline mt-10 inline-flex min-h-[44px] items-center font-medium text-accent"
        >
          See more of our work
          <span aria-hidden className="ml-2">
            →
          </span>
        </Link>
      </Reveal>
    </Section>
  );
}
