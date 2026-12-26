"use client";
import { useEffect, useRef, useState } from "react";
import { Icon, Wordmark } from "./art";
import { MotionToggle } from "./preference";
import { Today } from "./visit";
import { links, external } from "./data";
const anchors = {
  beranda: "Beranda",
  menu: "Menu",
  cerita: "Cerita Kami",
  lokasi: "Lokasi",
};
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const toggle = useRef<HTMLButtonElement>(null);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const sections = Object.keys(anchors).map((id) =>
      document.getElementById(id)!,
    );
    let frame = 0,
      previous = "";
    function update() {
      frame = 0;
      const id =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? "lokasi"
          : sections.reduce(
              (last, s) =>
                s.getBoundingClientRect().top <=
                Math.min(innerHeight * 0.32, 240)
                  ? s.id
                  : last,
              "beranda",
            );
      if (id !== previous) {
        setActive(id);
        previous = id;
      }
      const dock = String(scrollY > 45);
      if (el.dataset.dock !== dock) el.dataset.dock = dock;
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <header
      className="mast"
      ref={ref}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Wordmark />
      <button
        className="toggle round"
        onClick={() => setOpen(!open)}
        ref={toggle}
        aria-expanded={open}
        aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
        aria-controls="nav"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav id="nav" data-open={open} aria-label="Utama">
        {Object.entries(anchors).map(([id, title]) => (
          <a
            key={id}
            aria-current={active === id ? "location" : undefined}
            href={"#" + id}
          >
            {title}
          </a>
        ))}
      </nav>
      <div className="nav-right">
        <Today />
        <MotionToggle />
        <a
          className="go round"
          aria-label="Rute ke kedai di Google Maps"
          {...external}
          href={links.maps}
        >
          <Icon name="pin" />
        </a>
      </div>
    </header>
  );
}
