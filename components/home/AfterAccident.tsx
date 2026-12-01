import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Make sure everyone is safe",
    body: "Check for injuries first. If the vehicle can be driven, move it out of traffic. If it cannot, leave it and stand clear of the road.",
  },
  {
    n: "02",
    title: "Photograph everything",
    body: "The damage on both vehicles, the plates, the road and the wider scene. Take more than you think you need. They are the basis of your estimate.",
  },
  {
    n: "03",
    title: "Call before you commit",
    body: "You choose the repair shop, not the tow truck and not the other driver's insurer. Call us and we will tell you what happens next.",
  },
];

export function AfterAccident() {
  return (
    <Section number="02" label="After an accident" tone="surface">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <Reveal>
          <h2 className="text-[clamp(2rem,5.2vw,3.5rem)]">
            The first three things to do.
          </h2>
          <p className="mt-5 max-w-[42ch] text-[1rem] leading-relaxed text-muted">
            Most people call a shop before they have done any of this. Do these
            three first and the rest gets easier.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/after-an-accident"
              className="mk-underline inline-flex min-h-[44px] items-center font-medium text-accent"
            >
              Read the full guide
              <span aria-hidden className="ml-2">
                →
              </span>
            </Link>
            <a
              href={`tel:${site.phone.primaryHref}`}
              className="mk-underline tnum inline-flex min-h-[44px] items-center text-ink"
            >
              Call {site.phone.primaryDisplay}
            </a>
          </div>
        </Reveal>

        <ol className="space-y-0">
          {steps.map((step, i) => (
            <Reveal key={step.n} as="li" delay={i * 90}>
              <div className="border-t border-hairline py-7 first:border-t-0 first:pt-0">
                <div className="flex gap-5">
                  <span className="mk-label tnum shrink-0 pt-1">{step.n}</span>
                  <div>
                    <h3 className="text-[1.25rem]">{step.title}</h3>
                    <p className="mt-2.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
