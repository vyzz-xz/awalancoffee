"use client";
import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

// Chrome on slow networks can fetch an entire horizontal album several screens early.
// Keep an image box for the scroll timeline, and the real HTML fallback without JS.
const blank = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
export function NearPhoto({ alt, ...props }: ImageProps) {
  const frame = useRef<HTMLPictureElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const reveal = () => setNear(true);
    if (!("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(reveal);
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        reveal();
      },
      { rootMargin: "780px 420px" },
    );
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <picture ref={frame} className="near-photo">
      {!near && <source media="(scripting: enabled)" srcSet={blank} />}
      <Image {...props} alt={alt} loading="lazy" />
    </picture>
  );
}
