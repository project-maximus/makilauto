import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { PhoneIcon } from "@/components/ui/icons";

export function ClosingAction() {
  const paths = [
    {
      label: "Call the shop",
      body: "Fastest if the vehicle is undriveable or you need an answer now.",
      href: `tel:${site.phone.primaryHref}`,
      action: site.phone.primaryDisplay,
      primary: true,
      external: true,
    },
    {
      label: "Get an estimate",
      body: "Send photos and a few details. We come back with a figure.",
      href: "/get-an-estimate",
      action: "Start the form",
      primary: false,
      external: false,
    },
    {
      label: "Get directions",
      body: "2305 Markham Rd, at Markham and Finch.",
      href: site.mapsUrl,
      action: "Open in Maps",
      primary: false,
      external: true,
    },
  ];

  return (
    <Section number="11" label="Next step">
      <Reveal>
        <h2 className="max-w-[18ch] text-[clamp(2rem,5.2vw,3.5rem)]">
          Three ways to start.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {paths.map((path, i) => (
          <Reveal key={path.label} delay={i * 90}>
            <article className="mk-card flex h-full flex-col p-7">
              <span className="mk-label tnum">0{i + 1}</span>
              <h3 className="mt-5 text-[1.375rem]">{path.label}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">
                {path.body}
                {path.label === "Get directions" && (
                  <Fn notes={homeFootnotes} id="address" />
                )}
              </p>
              {path.external ? (
                <a
                  href={path.href}
                  target={path.href.startsWith("http") ? "_blank" : undefined}
                  rel={path.href.startsWith("http") ? "noreferrer" : undefined}
                  className={`tnum mt-7 inline-flex min-h-[48px] items-center justify-center gap-2.5 self-start rounded-full px-6 text-[0.9375rem] font-medium transition-colors ${
                    path.primary
                      ? "bg-accent text-on-accent hover:bg-accent-hover"
                      : "border border-ink/30 text-ink hover:border-ink"
                  }`}
                >
                  {path.label === "Call the shop" && <PhoneIcon />}
                  {path.action}
                </a>
              ) : (
                <Link
                  href={path.href}
                  className="mt-7 inline-flex min-h-[48px] items-center justify-center self-start rounded-full border border-ink/30 px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:border-ink"
                >
                  {path.action}
                </Link>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
