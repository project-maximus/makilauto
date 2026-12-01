import type { ReactNode } from "react";

/** One idea per full-width section, with a drawing-style number label. */
export function Section({
  id,
  number,
  label,
  children,
  tone = "base",
  className = "",
}: {
  id?: string;
  number?: string;
  label?: string;
  children: ReactNode;
  tone?: "base" | "surface" | "dark";
  className?: string;
}) {
  const tones = {
    base: "bg-bg text-ink",
    surface: "bg-surface text-ink",
    dark: "bg-dark-surface text-[#f2f1ee]",
  } as const;

  return (
    <section
      id={id}
      className={`${tones[tone]} px-4 py-20 sm:px-6 md:py-28 lg:px-10 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {(number || label) && (
          <div className="mb-8 flex items-baseline gap-4 md:mb-12">
            {number && <span className="mk-label tnum">Section / {number}</span>}
            {label && <span className="mk-label">{label}</span>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
