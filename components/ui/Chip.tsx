import type { ReactNode } from "react";

export function Chip({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "positive" | "caution" | "accent";
}) {
  const tones = {
    neutral: "border-hairline text-muted",
    positive: "border-positive/40 text-positive",
    caution: "border-caution/40 text-caution",
    accent: "border-accent/40 text-accent",
  } as const;

  return (
    <span
      className={`inline-flex min-h-[26px] items-center rounded-full border px-3 py-1 text-[0.75rem] font-medium tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
