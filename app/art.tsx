import Image from "next/image";

export function Wordmark() {
  return (
    <a
      href="#beranda"
      aria-label="Awalan Coffee, beranda"
      className="wordmark inline-flex items-center gap-3"
    >
      <Image src="/mark.webp" alt="" width={193} height={171} loading="eager" />
      <span>
        AWALAN <small>COFFEE</small>
      </span>
    </a>
  );
}

const paths = {
  tiktok: (
    <path d="M14 3h3a5 5 0 0 0 5 5v3a9 9 0 0 1-5-1.5v6a6.4 6.4 0 1 1-7-6.4v3.3a3.1 3.1 0 1 0 4 3V3Z" />
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  expand: <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6M4 4l6 6m4 4 6 6" />,
  next: <path d="M3 12h18m-8-8 8 8-8 8" />,
  out: <path d="M5 19 19 5M6 5h13v13" />,
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.9" />
    </>
  ),
  instagram: (
    <>
      <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="5.8" />
      <circle cx="12" cy="12" r="4.6" />
      <circle fill="currentColor" stroke="none" cx="17.8" cy="6.4" r="1.25" />
    </>
  ),
  close: <path d="m5 5 14 14M19 5 5 19" />,
  menu: <path d="M2 8h20M2 16h20" />,
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M16 5V3H3v13h2" />
    </>
  ),
};
export function Icon({
  name = "next",
  className = "",
}: {
  name?: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

export function Bean({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 65 50"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2.5"
    >
      <path d="M5 33C-2 21 12 7 24 4 39-1 56 3 61 16 68 31 55 44 37 47 22 49 9 45 5 33Z" />
      <path d="M4 32C16 17 33 30 41 19 47 11 54 11 59 13M6 35C19 23 32 35 44 23 50 16 55 15 60 16M13 19Q19 10 33 9M48 39q5-2 9-10" />
    </svg>
  );
}
export function Flourish() {
  return (
    <svg
      aria-hidden="true"
      className="flourish"
      viewBox="0 0 270 29"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path
        strokeWidth="3.5"
        d="M4 20Q94 -1 237 6Q259 7 266 10Q262 13 244 13Q125 13 66 25"
      />
    </svg>
  );
}
