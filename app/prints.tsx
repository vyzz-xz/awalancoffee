import Image from "next/image";
export function Seal() {
  return (
    <svg className="seal" aria-hidden="true" viewBox="0 0 140 140">
      <defs>
        <path
          id="seal-path"
          d="M70 70m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"
        />
      </defs>
      <circle
        cx="70"
        cy="70"
        r="68"
        fill="var(--cream)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      <circle
        cx="70"
        cy="70"
        r="63"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <text
        className="loop"
        fontSize="11.7"
        fontWeight="800"
        fill="currentColor"
      >
        <textPath href="#seal-path" textLength="312">
          AWALAN COFFEE • PANGKALAN LOJI • KARAWANG •{" "}
        </textPath>
      </text>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M39 64q4 31 29 31t28-31zM96 67q16-6 12 6-3 9-18 10M32 92q35 15 74 0" />
        <path
          className="steam loop"
          d="M52 56c-11-8 10-9 1-18M66 54c-10-8 10-11 3-21M80 56c-10-7 11-11 4-17"
        />
        <path d="M57 72v3m18-3v3M61 80q5 8 10 0" />
      </g>
    </svg>
  );
}
export function Wave() {
  return (
    <div className="wave" aria-hidden="true">
      <svg className="loop" viewBox="0 0 2400 100" preserveAspectRatio="none">
        <path
          d="M0 50 Q300 -25 600 50 T1200 50 T1800 50 T2400 50 V101 H0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
export function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-scroll">
        <div className="tape loop">
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              <Sketch />
              Kopi<em>Matcha</em>
              <Sketch food />
              Teman ngemil<em>Loji, Karawang</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Orbit() {
  return (
    <svg
      viewBox="0 0 540 420"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="orbit"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    >
      <ellipse
        cx="270"
        cy="210"
        rx="266"
        ry="201"
        strokeDasharray="4 10"
        className="orbit-line loop"
      />
      <path
        className="pen"
        pathLength="1"
        d="M44 82 14 58m42 10L42 31m28 33 8-42M462 365l-6 35m20-43 18 32m-6-49 33 16"
      />
    </svg>
  );
}
export function Sketch({ food = false }: { food?: boolean }) {
  return (
    <svg
      className="sketch"
      viewBox="0 0 140 124"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {food ? (
        <>
          <path d="M21 72C18 51 51 25 80 33c24 6 35 21 36 44L65 95 21 72ZM21 72q-6 3-3 11l48 22 52-20q3-5-2-8M65 95l1 10M38 79Q30 58 66 34M46 65q29-22 50-18M60 79q26-21 47-18" />
          <path d="m84 26 6-14m3 18 14-10m-5 18 15-2" />
        </>
      ) : (
        <>
          <path d="M26 50q40 12 77 0l-9 55q-29 11-58 0L26 50Zm1 0q-1-9 36-9t40 9M41 62q22 5 46 0M52 46l5-32 23-6m-19 38 6-24 16-6-3-8M38 85q25 10 60-3M15 112q50 11 105-2" />
          <path d="M53 74v3m23-3v3m-18 1q6 8 12 0m28-45 10-15m-1 22 16-9m-8 17 16 1" />
        </>
      )}
    </svg>
  );
}
export function Mark() {
  return <Image width={48} height={44} alt="" src="/ink.webp" />;
}
