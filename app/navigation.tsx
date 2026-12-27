"use client";
import { useEffect, useRef, useState } from "react";
import { Icon, Wordmark } from "./art";
import { links, external } from "./data";
const anchors = {
  beranda: "Beranda",
  menu: "Menu",
  cerita: "Cerita Kami",
  layanan: "Layanan",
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
    const poster = document.querySelector<HTMLElement>(".hero > .poster")!;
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
      const dock = String(id !== "beranda");
      const exiting = String(
        id === "beranda" && poster.getBoundingClientRect().top < -1,
      );
      if (el.dataset.dock !== dock) el.dataset.dock = dock;
      if (el.dataset.exit !== exiting) el.dataset.exit = exiting;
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
    const desktop = matchMedia("(min-width: 761px)");
    const collapse = () => setOpen(false);
    desktop.addEventListener("change", collapse);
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
      desktop.removeEventListener("change", collapse);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <>
      {open && <div className="nav-shade" aria-hidden="true" />}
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
          <span aria-hidden="true" />
        </button>
        <div className="nav-panel" id="nav" data-open={open}>
          <nav aria-label="Utama">
            {Object.entries(anchors).map(([id, title]) => (
              <a
                key={id}
                aria-current={active === id ? "location" : undefined}
                href={"#" + id}
              >
                <span>{title}</span>
                <Icon name="out" />
              </a>
            ))}
          </nav>
          <a className="contact btn solid" href={links.instagram} {...external}>
            Kontak <Icon name="out" />
          </a>
        </div>
      </header>
    </>
  );
}
