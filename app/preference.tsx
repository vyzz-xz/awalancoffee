"use client";
import { useSyncExternalStore } from "react";
const query = "(prefers-reduced-motion: reduce)";
function subscribe(fn: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", fn);
  window.addEventListener("awalan-motion", fn);
  return () => {
    media.removeEventListener("change", fn);
    window.removeEventListener("awalan-motion", fn);
  };
}
function snapshot() {
  return document.documentElement.dataset.motion
    ? document.documentElement.dataset.motion === "on"
    : !matchMedia(query).matches;
}
export function useAnimation() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
export function MotionToggle() {
  const enabled = useAnimation();
  const label = enabled ? "Matikan animasi" : "Aktifkan animasi";
  return (
    <button
      className="motion-toggle round"
      aria-label={label}
      title={label}
      onClick={() => {
        document.documentElement.dataset.motion = enabled ? "off" : "on";
        window.dispatchEvent(new Event("awalan-motion"));
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
        fill="currentColor"
      >
        {enabled ? (
          <path d="M5 4h5v16H5zM14 4h5v16h-5z" />
        ) : (
          <path d="M6 3 21 12 6 21Z" />
        )}
      </svg>
    </button>
  );
}
