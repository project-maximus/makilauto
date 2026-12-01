/**
 * Neutral placeholder standing in for a real shop photograph.
 * It is labelled with what the photograph should show, so it can never be
 * mistaken for finished artwork. Replace with next/image once photos arrive.
 */
export function Photo({
  caption,
  className = "",
  ratio = "4 / 3",
  number,
}: {
  caption: string;
  className?: string;
  ratio?: string;
  number?: string;
}) {
  return (
    <figure
      className={`mk-photo relative overflow-hidden rounded-[var(--radius-inner)] ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {number && (
        <span className="mk-label tnum absolute left-4 top-4 text-[color:var(--mk-placeholder-ink)]">
          {number}
        </span>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[0.8125rem] leading-snug text-[color:var(--mk-placeholder-ink)]">
        {caption}
      </figcaption>
    </figure>
  );
}
