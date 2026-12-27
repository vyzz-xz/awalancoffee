import type { drinks } from "./data";

type Flavor = (typeof drinks)[number]["id"];
const tiles = {
  butter: (
    <>
      <path
        d="M0 0H22V22H0ZM22 22H44V44H22Z"
        fill="var(--cream)"
        opacity=".78"
      />
      <path d="M3 28l8-3 5 7-8 5zM31 7l5 1-1 6-6-1z" />
    </>
  ),
  berry: (
    <>
      <path d="M3 21Q0 0 23 3Q23 22 3 21M23 25Q43 21 42 42Q23 46 23 25" />
      <path
        fill="none"
        stroke="var(--paper)"
        strokeWidth="2"
        d="M2 22L16 9M22 24L36 37"
      />
      <circle cx="12" cy="34" r="7" fill="#a64046" />
      <circle cx="35" cy="12" r="6" fill="var(--cream)" />
    </>
  ),
  aren: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        d="M-2 13C10 -4 33 31 46 10M-2 35C10 18 33 53 46 32"
      />
      <path
        fill="none"
        stroke="var(--cream)"
        strokeWidth="3"
        d="M-2 22C10 5 33 40 46 19M-2 44C10 27 33 62 46 41M-2 0C10 -17 33 18 46 -3"
      />
    </>
  ),
  fruty: (
    <>
      <path d="M2 3H42A20 20 0 0 1 2 3" fill="var(--cream)" />
      <path d="M6 6H38A16 16 0 0 1 6 6M9 39Q11 25 35 26Q32 44 9 39" />
      <path
        stroke="var(--cream)"
        strokeWidth="2.5"
        d="M22 5L11 19M22 5V22M22 5L33 19"
      />
    </>
  ),
  bericano: (
    <>
      <path d="M4 20C-3 11 13 -3 21 4C29 12 12 29 4 20M22 27C29 15 48 32 40 41C32 49 17 36 22 27" />
      <path
        stroke="var(--paper)"
        strokeWidth="2"
        fill="none"
        d="M4 21C7 12 19 14 21 3M22 26C32 26 31 38 41 41"
      />
      <circle cx="35" cy="10" r="5" fill="var(--cream)" />
      <circle cx="10" cy="35" r="3.5" fill="var(--cream)" />
    </>
  ),
};

export function Coaster({
  flavor,
  detail = false,
}: {
  flavor: Flavor;
  detail?: boolean;
}) {
  const id = `${detail ? "detail" : "print"}-${flavor}`;
  return (
    <span className="coaster" aria-hidden="true" data-flavor={flavor}>
      <svg
        viewBox="0 0 240 240"
        preserveAspectRatio="xMidYMid slice"
        fill="currentColor"
      >
        <defs>
          <pattern
            id={id}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
            patternTransform={flavor === "aren" ? "rotate(-17)" : "rotate(4)"}
          >
            {tiles[flavor]}
          </pattern>
        </defs>
        <rect width="240" height="240" fill={`url(#${id})`} />
      </svg>
    </span>
  );
}
