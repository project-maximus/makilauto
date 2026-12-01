const sensors = [
  { n: "01", name: "Front radar", at: [160, 52], call: [48, 54] },
  { n: "02", name: "Surround camera, front", at: [160, 78], call: [272, 72] },
  { n: "03", name: "Forward camera, on the windshield", at: [160, 148], call: [48, 132] },
  { n: "04", name: "Surround camera, left mirror", at: [86, 172], call: [40, 198] },
  { n: "05", name: "Surround camera, right mirror", at: [234, 172], call: [280, 198] },
  { n: "06", name: "Blind-spot radar, left rear", at: [88, 390], call: [42, 406] },
  { n: "07", name: "Blind-spot radar, right rear", at: [232, 390], call: [278, 406] },
  { n: "08", name: "Rear camera", at: [160, 444], call: [238, 470] },
] as const;

export const sensorLegend = sensors.map((s) => ({ n: s.n, name: s.name }));

/** Top-down silhouette: flat nose and tail, widest across the doors. */
const CAR_BODY =
  "M128 38L192 38C208 38 222 50 226 78L232 150C236 200 236 300 232 352L226 408C222 436 208 448 192 448L128 448C112 448 98 436 94 408L88 352C84 300 84 200 88 150L94 78C98 50 112 38 128 38Z";

const WHEELS = [
  [81, 99],
  [225, 99],
  [81, 339],
  [225, 339],
] as const;

/**
 * Where the cameras and sensors sit, and the line the whole lot is aimed
 * against. Drawn in the site's own tokens — no icons, no render.
 */
export function SensorDiagram() {
  return (
    <svg
      viewBox="0 0 320 492"
      role="img"
      aria-labelledby="diagram-title diagram-desc"
      className="h-auto w-full max-w-[440px]"
    >
      <title id="diagram-title">
        Where the cameras and sensors sit on a vehicle
      </title>
      <desc id="diagram-desc">
        A top-down drawing of a car showing eight numbered positions: front
        radar, front surround camera, the forward camera on the windshield, the
        left and right mirror cameras, the left and right rear blind-spot radars
        and the rear camera. A dashed centreline runs through the vehicle, and
        the forward camera&apos;s field of view is shaded ahead of it.
      </desc>

      {/* What the forward camera sees */}
      <path
        data-cone
        d="M160 148 L104 6 L216 6 Z"
        fill="var(--mk-accent)"
        opacity="0.1"
      />

      {/* The reference every sensor is aimed against */}
      <line
        data-centreline
        x1="160"
        y1="2"
        x2="160"
        y2="488"
        stroke="var(--mk-accent)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      <g data-car>
        {WHEELS.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="14"
            height="42"
            rx="4"
            fill="var(--mk-ink)"
            opacity="0.22"
          />
        ))}

        <path d={CAR_BODY} fill="none" stroke="var(--mk-ink)" strokeWidth="1.5" />

        {/* Windshield, roof, rear window */}
        <path
          d="M110 138 L210 138 L196 178 L124 178 Z"
          fill="none"
          stroke="var(--mk-ink)"
          strokeWidth="1"
          opacity="0.45"
        />
        <path
          d="M124 178 L196 178 L196 325 L124 325 Z"
          fill="none"
          stroke="var(--mk-ink)"
          strokeWidth="1"
          opacity="0.28"
        />
        <path
          d="M124 325 L196 325 L210 365 L110 365 Z"
          fill="none"
          stroke="var(--mk-ink)"
          strokeWidth="1"
          opacity="0.45"
        />
      </g>

      {sensors.map((s) => (
        <g key={s.n} data-callout>
          <line
            x1={s.at[0]}
            y1={s.at[1]}
            x2={s.call[0]}
            y2={s.call[1]}
            stroke="var(--mk-ink)"
            strokeWidth="0.75"
            opacity="0.38"
          />
          <circle cx={s.at[0]} cy={s.at[1]} r="3.5" fill="var(--mk-accent)" />
          <circle
            cx={s.call[0]}
            cy={s.call[1]}
            r="11"
            fill="var(--mk-bg)"
            stroke="var(--mk-accent)"
            strokeWidth="1"
          />
          <text
            x={s.call[0]}
            y={s.call[1]}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--mk-ink)"
            fontSize="11"
            fontWeight="600"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {s.n}
          </text>
        </g>
      ))}
    </svg>
  );
}
