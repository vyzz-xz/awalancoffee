import Image from "next/image";
export function Seal({ id = "hero-seal" }: { id?: string }) {
  return (
    <svg className="seal" aria-hidden="true" viewBox="0 0 140 140">
      <defs>
        <path id={id} d="M70 70m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0" />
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
        <textPath href={`#${id}`} textLength="312">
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
export function Mark() {
  return <Image width={48} height={44} alt="" src="/ink.webp" />;
}
