"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Before-and-after comparison. Drag the handle, or use the arrow keys when the
 * handle has focus. Both images sit in the same box so nothing shifts.
 */
export function BeforeAfter({
  beforeAlt,
  afterAlt,
  title,
}: {
  beforeAlt: string;
  afterAlt: string;
  title: string;
}) {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    const pct = ((clientX - box.left) / box.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div>
    <div
      ref={frame}
      className="mk-photo relative select-none overflow-hidden rounded-[var(--radius-inner)]"
      style={{ aspectRatio: "4 / 3", touchAction: "pan-y" }}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* After, full width underneath */}
      <span className="mk-label absolute right-4 top-4 text-[color:var(--mk-placeholder-ink)]">
        After
      </span>
      {/* Before, clipped to the handle position */}
      <div
        className="mk-photo absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <span className="mk-label absolute left-4 top-4 text-[color:var(--mk-placeholder-ink)]">
          Before
        </span>
      </div>

      {/* Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-accent"
        style={{ left: `${position}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-label={`${title}: reveal before and after`}
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${Math.round(position)}% before`}
        className="absolute top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize rounded-full border border-accent bg-surface text-ink"
        style={{ left: `${position}%` }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 4));
          if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 4));
        }}
      >
        <span aria-hidden className="text-sm">
          ↔
        </span>
      </button>
    </div>

      {/* The placeholder descriptions sit under the frame, where the handle
          cannot clip them in half. */}
      <p className="mt-3 text-[0.75rem] leading-snug text-muted">
        {beforeAlt} · {afterAlt}
      </p>
    </div>
  );
}
