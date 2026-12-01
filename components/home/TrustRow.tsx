import { site } from "@/lib/site";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { Reveal } from "@/components/ui/Reveal";

export function TrustRow() {
  const items = [
    {
      // No rating is shown until it can be verified on the Business Profile.
      value: "Rating to confirm",
      label: "Google reviews",
      note: "rating" as const,
    },
    { value: `${site.experienceYears} years`, label: "Combined experience", note: "experience" as const },
    { value: "Till 7, and Saturdays", label: "Open late", note: "hours" as const },
    { value: "Gas, hybrid, EV", label: "All makes", note: "makes" as const },
  ];

  return (
    <section
      aria-label="At a glance"
      className="border-y border-hairline bg-surface px-4 py-8 sm:px-6 lg:px-10"
    >
      <Reveal className="mx-auto w-full max-w-[1280px]">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label}>
              <dt className="mk-label mb-2">{item.label}</dt>
              <dd className="font-[family-name:var(--font-display)] text-[1.125rem] font-bold leading-tight md:text-[1.375rem]">
                {item.value}
                <Fn notes={homeFootnotes} id={item.note} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
