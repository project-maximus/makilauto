/**
 * Line icons, drawn on a 24 grid in currentColor so they take the colour of
 * whatever they sit in. Stroke only, never filled, never inside a circle.
 */

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function PhoneIcon({ className = "h-[1.05em] w-[1.05em]" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.6 3.5h-.9A2.2 2.2 0 0 0 3.5 5.9c.3 3.7 1.9 7.2 4.5 9.8 2.6 2.6 6.1 4.2 9.8 4.5a2.2 2.2 0 0 0 2.4-2.2v-1.5a1.5 1.5 0 0 0-1.2-1.5l-2.3-.5a1.5 1.5 0 0 0-1.5.6l-.7 1a11.6 11.6 0 0 1-5.1-5.1l1-.7a1.5 1.5 0 0 0 .6-1.5l-.5-2.3a1.5 1.5 0 0 0-1.5-1.2Z" />
    </svg>
  );
}

export function EstimateIcon({ className = "h-[1.05em] w-[1.05em]" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M14.5 3.5H7a1.8 1.8 0 0 0-1.8 1.8v13.4A1.8 1.8 0 0 0 7 20.5h10a1.8 1.8 0 0 0 1.8-1.8V7.8Z" />
      <path d="M14.5 3.5v4.3h4.3" />
      <path d="M8.8 12.6h6.4M8.8 16.1h4.2" />
    </svg>
  );
}

export function DirectionsIcon({ className = "h-[1.05em] w-[1.05em]" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s6.5-5.8 6.5-10.5a6.5 6.5 0 0 0-13 0C5.5 15.2 12 21 12 21Z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </svg>
  );
}
