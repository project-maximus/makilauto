"use client";

import { useEffect, useRef } from "react";
import { Section } from "@/components/ui/Section";
import { Fn } from "@/components/ui/Footnotes";
import { homeFootnotes } from "@/content/footnotes";

const steps = [
  {
    n: "01",
    title: "Estimate",
    body: "We look at the vehicle, or at your photos, and write down what the work is and what it costs. Estimates are free.",
  },
  {
    n: "02",
    title: "Approval",
    body: "You read the estimate and decide. Nothing is touched until you say yes, and if we find more once a panel is off, we stop and call you.",
  },
  {
    n: "03",
    title: "Repair",
    body: "The work is done in the order it needs to happen: structure, panels, paint, mechanics, then alignment and calibration if the vehicle needs them.",
  },
  {
    n: "04",
    title: "Handover",
    body: "We walk you around the vehicle and go through what was done. You leave with the paperwork, including any calibration report.",
  },
];

/**
 * One of the two GSAP ScrollTrigger moments on this page: a line that fills as
 * the four steps pass. With reduced motion the line is drawn in full and no
 * ScrollTrigger is created.
 */
export function RepairStepper() {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current || !fill.current) {
      if (fill.current) fill.current.style.transform = "scaleY(1)";
      return;
    }

    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          fill.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.4,
            },
          },
        );

        // The markers fill as the line reaches them. Text opacity is left
        // alone so that every step stays above 4.5:1 throughout the scroll.
        gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((el) => {
          gsap.fromTo(
            el,
            { backgroundColor: "var(--mk-hairline)", scale: 0.6 },
            {
              backgroundColor: "var(--mk-accent)",
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("[data-step]"),
                start: "top 76%",
                end: "top 56%",
                scrub: 0.4,
              },
            },
          );
        });
      }, root);

      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <Section number="03" label="How a repair runs">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2rem,5.2vw,3.5rem)]">Four steps, in order.</h2>
          <p className="mt-5 max-w-[40ch] text-[1rem] leading-relaxed text-muted">
            Nothing is done to your vehicle without your approval, and nothing
            beyond what you approved happens without a second call.
            <Fn notes={homeFootnotes} id="approval" />
          </p>
        </div>

        <div ref={root} className="relative pl-10 md:pl-14">
          {/* The track and the fill that follows the scroll */}
          <div
            aria-hidden
            className="absolute bottom-0 left-[3px] top-0 w-px bg-hairline md:left-[5px]"
          />
          <div
            ref={fill}
            aria-hidden
            className="absolute bottom-0 left-[3px] top-0 w-px origin-top bg-accent md:left-[5px]"
            style={{ transform: "scaleY(0)" }}
          />

          <ol>
            {steps.map((step) => (
              <li key={step.n} data-step className="relative pb-12 last:pb-0">
                <span
                  data-dot
                  aria-hidden
                  className="absolute -left-10 top-[9px] h-[7px] w-[7px] rounded-full bg-accent md:-left-14 md:h-[11px] md:w-[11px]"
                />
                <span className="mk-label tnum">Step {step.n}</span>
                <h3 className="mt-2 text-[1.375rem] md:text-[1.625rem]">{step.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
