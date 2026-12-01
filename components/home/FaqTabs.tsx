"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { faqCategories, faqsByCategory } from "@/content/faqs";
import type { FaqCategory } from "@/content/types";

export function FaqTabs() {
  const [active, setActive] = useState<FaqCategory>(faqCategories[0]);
  const baseId = useId();
  const items = faqsByCategory(active);

  return (
    <Section number="10" label="Questions" tone="surface">
      <Reveal>
        <h2 className="max-w-[20ch] text-[clamp(2rem,5.2vw,3.5rem)]">
          The questions we get asked.
        </h2>
      </Reveal>

      <Reveal>
        <div
          role="tablist"
          aria-label="Question categories"
          className="mt-10 flex flex-wrap gap-2"
          onKeyDown={(e) => {
            const i = faqCategories.indexOf(active);
            if (e.key === "ArrowRight") {
              setActive(faqCategories[(i + 1) % faqCategories.length]);
            }
            if (e.key === "ArrowLeft") {
              setActive(faqCategories[(i - 1 + faqCategories.length) % faqCategories.length]);
            }
          }}
        >
          {faqCategories.map((category) => {
            const selected = category === active;
            return (
              <button
                key={category}
                role="tab"
                id={`${baseId}-tab-${category}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(category)}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-5 text-[0.9375rem] transition-colors ${
                  selected
                    ? "border-accent bg-accent text-on-accent"
                    : "border-hairline text-ink hover:border-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="mt-10"
      >
        <dl className="border-t border-hairline">
          {items.map((faq) => (
            <div
              key={faq.id}
              className="grid gap-3 border-b border-hairline py-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-12"
            >
              <dt className="text-[1.0625rem] font-medium md:text-[1.1875rem]">
                {faq.question}
              </dt>
              <dd className="max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Reveal>
        <Link
          href="/faq"
          className="mk-underline mt-10 inline-flex min-h-[44px] items-center font-medium text-accent"
        >
          All questions
          <span aria-hidden className="ml-2">
            →
          </span>
        </Link>
      </Reveal>
    </Section>
  );
}
