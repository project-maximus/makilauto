"use client";

import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";
import { reviews } from "@/content/proof";

/**
 * Attributed reviews only. The list in content/proof.ts is empty on purpose:
 * no review goes on this site that a visitor cannot find on the Business
 * Profile. Until they are pulled, the section says so plainly.
 */
export function Reviews() {
  const track = useRef<HTMLUListElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <Section number="09" label="Reviews">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[18ch] text-[clamp(2rem,5.2vw,3.5rem)]">
            What customers say.
          </h2>
          {reviews.length > 0 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Previous reviews"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline transition-colors hover:border-ink"
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Next reviews"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline transition-colors hover:border-ink"
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          )}
        </div>
      </Reveal>

      {reviews.length === 0 ? (
        <Reveal>
          <div className="mk-card mt-10 p-8 md:p-12">
            <p className="max-w-[56ch] text-[1rem] leading-relaxed text-muted">
              Reviews will be pulled from the Makil Auto Google Business Profile
              and shown here with the reviewer&apos;s name and the date, exactly
              as they were written. Nothing is published here that you cannot
              check yourself.
              <Fn notes={homeFootnotes} id="rating" />
            </p>
          </div>
        </Reveal>
      ) : (
        <ul
          ref={track}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {reviews.map((review) => (
            <li
              key={review.id}
              className="mk-card w-[86vw] shrink-0 snap-start p-7 md:w-[380px]"
            >
              <blockquote className="text-[1.0625rem] leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <footer className="mt-5 text-[0.8125rem] text-muted">
                <cite className="not-italic font-medium text-ink">{review.author}</cite>
                <span className="tnum">
                  {" "}
                  · {review.source} · {review.date}
                </span>
              </footer>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
