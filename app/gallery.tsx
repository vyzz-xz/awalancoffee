"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { NearPhoto } from "./near-photo";
import { Icon } from "./art";
import { CoffeeGarden, JamSession } from "./sketches";

const shots = [
  ["Di balik bar", "Barista melayani tamu di meja pesanan"],
  ["Malam mingguan", "Dua musisi di depan tulisan Awalan"],
  ["Satu meja lagi", "Teman-teman berkumpul di dalam kedai"],
  ["Racikan hari ini", "Barista menyiapkan minuman di booth pernikahan"],
  ["Di hari bahagiamu", "Tamu pernikahan mengambil minuman Awalan"],
  ["Teras Loji", "Dua pengunjung duduk di teras kedai malam hari"],
];
export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  function move(by: number) {
    setZoom((i) =>
      i === null ? null : (i + by + shots.length) % shots.length,
    );
  }
  return (
    <>
      <section id="cerita" className="story">
        <div className="shutters" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="story-stage">
          <CoffeeGarden />
          <div className="story-head wrap">
            <h2>
              <span>Cerita</span> <em>kami.</em>
            </h2>
            <JamSession />
            <p>
              Kalau satu meja di Loji mulai penuh, kami tinggal geser kursi.
              Kadang obrolannya lanjut sampai malam, ditemani petikan gitar.
            </p>
          </div>
          <div className="album">
            <div className="rail">
              {shots.map(([title, alt], i) => (
                <button
                  key={title}
                  className="print"
                  aria-label={`Perbesar foto: ${title}`}
                  aria-haspopup="dialog"
                  onClick={() => {
                    setZoom(i);
                    dialog.current?.showModal();
                  }}
                >
                  <span className="shot">
                    <NearPhoto
                      src={`/album/t${i}.webp`}
                      width={728}
                      height={410}
                      alt={alt}
                      unoptimized
                    />
                  </span>
                  <span>{title}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="film-line wrap" aria-hidden="true">
            <i />
            <span className="film-pin">
              <svg
                className="film-bean"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="#f5ddbc"
                strokeWidth="2"
              >
                <ellipse cx="12" cy="12" rx="8" ry="11" />
                <path d="M13 1C6 10 19 13 11 23" fill="none" />
              </svg>
            </span>
          </div>
        </div>
      </section>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Foto Awalan"
        onClose={() => setZoom(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx =
            e.changedTouches[0].clientX -
            (touch.current ?? e.changedTouches[0].clientX);
          if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="round dismiss"
          aria-label="Tutup foto"
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
        {zoom !== null && (
          <figure>
            <Image
              unoptimized
              width={1276}
              height={718}
              src={`/album/${zoom}.webp`}
              alt={shots[zoom][1]}
            />
            <figcaption aria-live="polite">
              <button
                type="button"
                className="round previous"
                aria-label="Foto sebelumnya"
                onClick={() => move(-1)}
              >
                <Icon />
              </button>
              <span>
                {shots[zoom][0]}{" "}
                <small>
                  {zoom + 1} / {shots.length}
                </small>
              </span>
              <button
                type="button"
                className="round"
                aria-label="Foto berikutnya"
                onClick={() => move(1)}
              >
                <Icon />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
