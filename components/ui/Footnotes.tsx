import type { Footnote } from "@/content/types";

/**
 * Numbered footnotes, Scout-style: every price and claim on the page carries a
 * reference, and the notes are listed at the bottom. Numbering comes from the
 * order of the footnote list, so it is identical on the server and the client.
 */
export function footnoteNumber(notes: Footnote[], id: string) {
  const index = notes.findIndex((n) => n.id === id);
  return index === -1 ? null : index + 1;
}

export function Fn({ notes, id }: { notes: Footnote[]; id: string }) {
  const n = footnoteNumber(notes, id);
  if (!n) return null;

  // The marker inherits currentColor so it stays legible on light, surface
  // and dark sections alike; 70% of a passing colour still clears 3:1.
  return (
    <a
      href={`#footnote-${id}`}
      id={`ref-${id}`}
      className="tnum ml-0.5 align-super text-[0.68em] opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100"
      aria-label={`Footnote ${n}`}
    >
      {n}
    </a>
  );
}

export function FootnoteList({ notes }: { notes: Footnote[] }) {
  return (
    <section aria-labelledby="footnotes-heading" className="mt-16">
      <h2 id="footnotes-heading" className="mk-label mb-5">
        Notes
      </h2>
      <ol className="space-y-3">
        {notes.map((note, i) => (
          <li
            key={note.id}
            id={`footnote-${note.id}`}
            className="flex gap-3 text-[0.8125rem] leading-relaxed text-muted"
          >
            <span className="tnum shrink-0 tabular-nums">{i + 1}</span>
            <span>
              {note.text}{" "}
              <a
                href={`#ref-${note.id}`}
                className="mk-underline ml-1 inline-flex h-6 w-6 items-center justify-center align-middle text-muted"
                aria-label={`Back to reference ${i + 1}`}
              >
                ↩
              </a>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
