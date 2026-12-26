"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Icon } from "./art";
import { links, external } from "./data";
const shots = [
  ["Di balik bar", "Barista melayani tamu di meja pesanan"],
  ["Malam mingguan", "Dua musisi di depan tulisan Awalan"],
  ["Satu meja lagi", "Teman-teman berkumpul di dalam kedai"],
  ["Racikan hari ini", "Barista menyiapkan minuman di booth pernikahan"],
  ["Di hari bahagiamu", "Tamu pernikahan mengambil minuman Awalan"],
  ["Teras Loji", "Dua pengunjung duduk di teras kedai malam hari"],
];
export default function Gallery() {
  const [start, setStart] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const count = shots.length;
  const move = (delta: number) => {
    if (zoom === null) setStart((i) => (i + delta + count) % count);
    else setZoom((i) => ((i ?? 0) + delta + count) % count);
  };
  const index = zoom ?? start;
  function controls() {
    return (
      <div className="controls flex items-center justify-center gap-5">
        <button
          className="round"
          onClick={() => move(-1)}
          aria-label="Foto sebelumnya"
        >
          <Icon className="rotate-180" />
        </button>
        <span aria-live="polite">
          0{index + 1} / 0{count}
        </span>
        <button
          className="round"
          onClick={() => move(1)}
          aria-label="Foto berikutnya"
        >
          <Icon />
        </button>
      </div>
    );
  }
  return (
    <section
      id="cerita"
      className="story"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="wrap story-head">
        <h2>
          <span>Cerita</span> <em>kami.</em>
        </h2>
        <p>
          Kalau satu meja di Loji mulai penuh, kami tinggal geser kursi. Kadang
          obrolannya lanjut sampai malam, ditemani petikan gitar.
        </p>
      </div>
      <div
        className="album"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current = [t.clientX, t.clientY];
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0];
          if (!touch.current) return;
          const dx = t.clientX - touch.current[0];
          if (
            Math.abs(dx) > 45 &&
            Math.abs(dx) > Math.abs(t.clientY - touch.current[1])
          )
            move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div className="rail">
          {[-1, 0, 1].map((slot) => {
            const id = (start + slot + count) % count;
            return (
              <div key={slot} className="print">
                <button
                  className="snap"
                  key={id}
                  aria-label={`Perbesar foto: ${shots[id][0]}`}
                  aria-haspopup="dialog"
                  onClick={() => {
                    setZoom(id);
                    ref.current?.showModal();
                  }}
                >
                  <span className="frame">
                    <Image
                      src={`/album/t${id}.webp`}
                      alt={shots[id][1]}
                      draggable={false}
                      width={728}
                      height={410}
                    />
                    <Icon name="expand" />
                  </span>
                  <span>{shots[id][0]}</span>
                </button>
              </div>
            );
          })}
        </div>
        <dialog
          ref={ref}
          className="lightbox"
          onClose={() => setZoom(null)}
          aria-label="Album Awalan"
          onClick={(e) => {
            if (e.target === e.currentTarget) ref.current?.close();
          }}
        >
          <button
            className="round dismiss"
            aria-label="Tutup galeri"
            onClick={() => ref.current?.close()}
          >
            <Icon name="close" />
          </button>
          {zoom !== null && (
            <figure key={zoom}>
              <Image
                alt={shots[zoom][1]}
                src={`/album/${zoom}.webp`}
                width={zoom === 3 || zoom === 4 ? 1800 : 1276}
                height={zoom === 3 || zoom === 4 ? 1200 : 718}
                loading="eager"
              />
              <figcaption>{shots[zoom][0]}</figcaption>
            </figure>
          )}
          {controls()}
        </dialog>
      </div>
      <div className="wrap albums-end">
        {controls()}
        <a className="link" href={links.instagram} {...external}>
          <Icon name="instagram" /> @awalan.coffee <Icon name="out" />
        </a>
      </div>
    </section>
  );
}
