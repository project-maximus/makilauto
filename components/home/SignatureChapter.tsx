"use client";

import { useEffect, useRef } from "react";
import { Section } from "@/components/ui/Section";
import { SensorDiagram, sensorLegend } from "./SensorDiagram";

/**
 * The signature chapter, and the page's one orchestrated moment.
 * The vehicle straightens onto its centreline, then the sensors lock on —
 * which is the order the work actually happens in.
 * With reduced motion the finished state is rendered and no timeline runs.
 */
export function SignatureChapter() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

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
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.5,
          },
        });

        // Step one: the vehicle comes square to its centreline.
        tl.fromTo(
          "[data-car]",
          { rotate: -2.6, transformOrigin: "160px 270px" },
          { rotate: 0, ease: "power2.out", duration: 1 },
          0,
        )
          .fromTo("[data-centreline]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.1)
          // Step two: only then do the sensors lock on.
          .fromTo(
            "[data-callout]",
            { opacity: 0 },
            { opacity: 1, duration: 0.5, stagger: 0.12 },
            0.75,
          )
          .fromTo("[data-cone]", { opacity: 0 }, { opacity: 0.1, duration: 0.5 }, 1.1);
      }, el);

      cleanup = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <Section number="04" label="Aligned, then calibrated" tone="surface">
      <div ref={root} className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2rem,5.2vw,3.5rem)]">Aligned, then calibrated.</h2>
          <div className="mt-6 max-w-[46ch] space-y-5 text-[1rem] leading-relaxed text-muted">
            <p>
              A driver assistance camera is not aimed at the road. It is aimed
              relative to the direction the vehicle actually travels. If the
              wheels are out, that direction is out, and a camera taught against
              it is taught wrong.
            </p>
            <p>
              So the wheels go on the rack first and the angles are brought back
              to the manufacturer&apos;s figures. Only then do the targets go up
              and the cameras get taught. Both happen in this building, on the
              same visit, and you leave with both sheets.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {sensorLegend.map((s) => (
              <li key={s.n} className="flex gap-3 text-[0.875rem] leading-snug">
                <span className="mk-label tnum shrink-0 pt-0.5 text-accent">{s.n}</span>
                <span className="text-muted">{s.name}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-start justify-center lg:justify-end">
          <SensorDiagram />
        </div>
      </div>
    </Section>
  );
}
