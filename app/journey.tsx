const steps = [
  [
    "Buah kopi",
    <g key="fruit">
      <path d="M14 32Q32 10 64 8M38 14Q33 28 38 41M39 14Q55 21 57 35M34 17Q16 6 6 26Q16 33 34 17Z" />
      <path
        fill="#ea8870"
        d="M36 34C15 30 15 64 32 64S55 38 36 34ZM56 31C39 35 45 60 60 57S73 27 56 31Z"
      />
      <path d="m26 55 4 3m25-9 4 2M10 24l12-5" />
    </g>,
  ],
  [
    "Biji kopi",
    <g key="bean" transform="rotate(28 40 38)">
      <ellipse fill="#c9d598" cx="40" cy="39" rx="22" ry="30" />
      <path d="M41 9C21 31 59 46 39 69M46 16C37 25 51 42 50 47M26 45l4 10" />
    </g>,
  ],
  [
    "Sangrai",
    <g key="roast">
      <path d="M23 22V8h-9v18m26-7V7h22l-8 13M12 64h54M19 53v11m39-12v12" />
      <rect x="10" y="20" width="54" height="37" rx="8" fill="#efa38b" />
      <circle cx="42" cy="38" r="14" fill="var(--cream)" />
      <path className="drum" d="M33 39q13 9 18-4" />
      <path d="M16 29h5m-5 6h5m-5 6h5m35-5h14v-6" />
    </g>,
  ],
  [
    "Giling",
    <g key="mill">
      <path d="M16 25h43v39H16z" fill="#f2c183" />
      <path d="M20 25Q35 4 55 25M24 41h27v17H24zM17 32h41M14 65h48" />
      <g className="crank">
        <path d="M37 16v-6h25" />
        <ellipse cx="64" cy="10" rx="7" ry="5" fill="currentColor" />
      </g>
      <circle cx="38" cy="48" r="2" />
    </g>,
  ],
  [
    "Seduh",
    <g key="brew">
      <path d="M19 12h42L47 36H33ZM18 36h43M30 39 19 60q-2 7 20 7t20-7L48 39M58 18q19-8 7 6l-12 3M34 18l2 11m6-11v10m8-10-4 11" />
      <path d="M25 51q8-3 16 0t13 0l5 10q-16 10-40 1Z" fill="#cd795a" />
      <path className="drip" d="M40 42v3" />
    </g>,
  ],
  [
    "Awalan",
    <g key="cup">
      <path d="M9 61q30 12 61 0M56 33c23-13 21 16 0 16" />
      <path
        className="cup-steam"
        strokeDasharray="1"
        pathLength="1"
        d="M36 21C23 12 42 11 32 4m15 15q-5-4 0-10"
      />
      <path d="M13 28q4 34 24 31t22-31Z" fill="#efa38b" />
      <ellipse cx="36" cy="28" rx="23" ry="5" fill="currentColor" />
      <path d="m31 49 5-10 5 10m-8-3h6" />
    </g>,
  ],
] as const;

export function BeanJourney() {
  return (
    <ol aria-label="Dari buah sampai secangkir kopi" className="bean-journey">
      {steps.map(([name, drawing]) => (
        <li key={name}>
          <svg
            viewBox="0 0 80 74"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.65"
          >
            {drawing}
          </svg>
          {name}
        </li>
      ))}
    </ol>
  );
}

export function Pocket() {
  return (
    <svg
      className="pocket"
      viewBox="0 0 500 155"
      aria-hidden="true"
      strokeLinejoin="round"
    >
      <path fill="#c3634c" d="M0 0L250 100 500 0V155H0Z" />
      <path fill="#ed9a7e" d="M0 0L199 79 0 155ZM500 0 300 79 500 155Z" />
      <path fill="#f5b198" d="M0 155 226 64Q250 54 274 64L500 155Z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeDasharray="4 6"
        d="M13 10v133h474V10M21 141 226 57M479 141 274 57"
      />
      <g transform="translate(250 78) rotate(-9)">
        <circle r="35" fill="currentColor" />
        <circle r="29" fill="none" stroke="var(--cream)" />
        <path
          stroke="var(--cream)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          d="M-16-5h26Q9 12-3 12T-16-5M11-3Q24-8 14 4l-5 1M-16 16h30M-6-10q-6-5 0-10M2-11q-4-5 0-8"
        />
      </g>
    </svg>
  );
}

export function LojiSketch() {
  return (
    <svg
      className="loji-map"
      viewBox="0 0 420 124"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g opacity=".64">
        <path d="M5 81q34-20 83 3t89 1q27-13 60-3M9 101q30-19 76 1t98 0q25-13 56-2M369 86q18 0 45-17m-47 36q23-4 47-18" />
        <path d="M29 63q7-35 17-8 6-49 25 4m-1-22q31-28 74 26 43-53 91-18M104 46l17-12 15 5M381 70q-23-18 4-21-8-29 14-15 20 15-2 27m-6-12 1 19" />
      </g>
      <path
        className="map-line"
        d="M14 90C83 58 87 138 187 91Q220 78 258 96"
        pathLength="1"
        stroke="#ffb899"
        strokeWidth="3"
      />
      <g transform="translate(265 14)">
        <path d="M4 88h99M12 88V43m82 0v45M4 31l13-19h72l13 19v6q-8 13-16 0-9 13-17 0-8 13-16 0-8 13-16 0-8 13-17 0-8 13-16 0ZM4 31h98M25 54h19v34H25zM56 54h28v20H56zM70 54v20" />
        <path
          fill="currentColor"
          d="M20 31l8-19h10l-1 19zm33 0V12h13l3 19zm33 0-7-19h10l13 19z"
        />
      </g>
      <g className="map-pin" transform="translate(244 83)">
        <path
          d="M0 0C-8-11-28-29-28-47a28 28 0 1 1 56 0Q28-30 0 0Z"
          stroke="#ffb899"
          fill="#ffb899"
        />
        <ellipse
          cx="0"
          cy="-47"
          rx="11"
          ry="16"
          transform="rotate(32 0 -47)"
          stroke="var(--ink)"
          fill="var(--ink)"
        />
        <path d="M7-61Q-5-56 0-47T-8-33" stroke="#ffb899" />
      </g>
    </svg>
  );
}
