import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Chip } from "@/components/ui/Chip";
import { credentials } from "@/content/proof";

export function Credentials() {
  return (
    <Section number="07" label="Credentials">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[20ch] text-[clamp(2rem,5.2vw,3.5rem)]">
            Licences, tickets and equipment.
          </h2>
          <p className="max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">
            Each card names what we hold, who issued it and what it covers.
            Nothing is listed as held until the certificate is in hand.
          </p>
        </div>
      </Reveal>

      <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {credentials.map((item, i) => (
          <Reveal key={item.id} as="li" delay={(i % 3) * 90}>
            <article className="mk-card h-full p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="mk-label tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Chip tone={item.status === "confirmed" ? "positive" : "caution"}>
                  {item.status === "confirmed" ? "Held" : "To confirm"}
                </Chip>
              </div>
              <h3 className="mt-5 text-[1.1875rem]">{item.name}</h3>
              <dl className="mt-4 space-y-2 text-[0.875rem]">
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-muted">Issuer</dt>
                  <dd>{item.issuer}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-16 shrink-0 text-muted">Scope</dt>
                  <dd>{item.scope}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
