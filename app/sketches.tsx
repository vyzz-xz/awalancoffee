export function CoffeeGarden() {
  return (
    <div className="story-garden" aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute", width: 0 }}>
        <defs>
          <g id="coffee-leaf" strokeWidth="1.6">
            <path
              d="M0 0C10-12 10-25 39-30C68-35 69-23 101-24C85-11 90-4 60 6C38 15 20 3 0 0Z"
              fill="currentColor"
              fillOpacity=".29"
            />
            <path d="M0 0Q52 0 96-23M17-2Q22-12 32-19M33-4Q43-21 52-25M51-8Q62-20 68-21M22-3L37 6M40-6L55 4M58-11L74-6" />
          </g>
          <g id="coffee-cherries">
            <path d="M0 0l-9-16m10 13 13-22m-14 20 24 4" />
            <g fill="currentColor" fillOpacity=".54">
              <circle cx="-10" cy="-19" r="10" />
              <circle cx="12" cy="-25" r="12" />
              <circle cx="23" cy="-4" r="11" />
            </g>
            <path
              d="M-15-20q0-4 4-4M6-26q1-5 6-5M17-5q1-4 5-5"
              stroke="var(--cream)"
              strokeWidth="3"
            />
          </g>
          <g
            id="coffee-sprig"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M-9 16C82 35 88 112 169 128S271 179 296 200M-8 39Q45 53 80 147T185 241M153 124Q198 116 240 75" />
            <use
              href="#coffee-leaf"
              transform="translate(49 40) rotate(-7) scale(1.2)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(58 48) rotate(109) scale(.85)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(125 114) rotate(-45) scale(.85)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(160 127) rotate(75) scale(.91)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(211 99) rotate(-26) scale(.94)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(222 145) rotate(12)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(265 176) rotate(67) scale(.8)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(88 166) rotate(150)"
            />
            <use
              href="#coffee-leaf"
              transform="translate(155 229) rotate(14) scale(.77)"
            />
            <use
              href="#coffee-cherries"
              transform="translate(95 84) rotate(-5)"
            />
            <use
              href="#coffee-cherries"
              transform="translate(135 117) rotate(174)"
            />
            <use
              href="#coffee-cherries"
              transform="translate(202 103) rotate(-63) scale(.75)"
            />
            <use
              href="#coffee-cherries"
              transform="translate(216 145) rotate(159) scale(.8)"
            />
            <use
              href="#coffee-cherries"
              transform="translate(108 199) rotate(162)"
            />
          </g>
        </defs>
      </svg>
      {["a", "b", "c", "d"].map((letter) => (
        <svg key={letter} className={`sprig-${letter}`} viewBox="0 0 340 270">
          <use href="#coffee-sprig" />
        </svg>
      ))}
    </div>
  );
}

export function JamSession() {
  return (
    <svg
      aria-hidden="true"
      className="jam"
      viewBox="0 0 344 108"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.3"
    >
      <g transform="rotate(-9 47 64)">
        <path d="M9 80Q53 100 91 80M24 91Q54 101 78 90M75 51C107 36 99 72 72 68" />
        <path d="M13 45Q11 83 47 84Q75 86 79 45Z" fill="var(--cream)" />
        <ellipse cx="46" cy="45" rx="33" ry="6" fill="currentColor" />
        <path d="M29 44q12-3 29 0" stroke="var(--cream)" strokeWidth="2" />
        <path d="M34 60v2M54 60v2M40 67q6 7 11 0M28 34q-6-5 0-12t-2-11M57 32q-5-6 0-12" />
      </g>
      <path
        className="thread"
        pathLength="1"
        d="M42 33C28 1 79 -5 96 32S125 91 164 63C202 36 173 6 160 32C141 70 202 94 251 71"
      />
      <path d="M115 40l-4-21 18-7 5 18m-23-5 19-7M215 47l4-21q6 10 13 10M247 31l-5-9m14 6 2-10" />
      <g fill="currentColor">
        <ellipse cx="110" cy="41" rx="6" ry="4" />
        <ellipse cx="129" cy="32" rx="6" ry="4" />
        <ellipse cx="210" cy="48" rx="6" ry="4" />
      </g>
      <g className="guitar">
        <path
          d="M262 52C232 47 230 91 255 96Q273 100 282 79C313 81 304 37 282 38Q274 37 262 52Z"
          fill="#e9a17d"
        />
        <path d="M282 54L319 15L326 22L289 61Z" fill="var(--cream)" />
        <path d="M316 16L329 2L341 13L327 26ZM319 7L316 4M325 2L323 0M335 22L338 25M340 17L343 20M256 70L268 82M299 38L305 44M305 31L312 38" />
        <circle cx="276" cy="64" r="9" fill="currentColor" />
        <path
          d="M261 76L328 10M264 79L331 13"
          stroke="var(--cream)"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}
