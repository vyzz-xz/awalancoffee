"use client";
import { useState, useRef } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { motion } from "motion/react";
import menu from "./menu.json";
import {
  cupPhoto,
  drinks,
  item,
  links,
  external,
  price,
  type Item,
} from "./data";
import { Icon } from "./art";
import { useAnimation } from "./preference";
import Category from "./category";
import { Coaster } from "./coaster";
import { Mark } from "./prints";

function Message({ product }: { product: Item }) {
  const [status, setStatus] = useState("");

  const text = `Halo Awalan, apakah ${product.name} tersedia hari ini? Kalau ada, gimana cara pesannya?`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Tersalin. Tempel pesannya di DM Instagram.");
    } catch {
      setStatus("Pilih teks di atas dan salin secara manual.");
    }
  }
  return (
    <>
      <blockquote>{text}</blockquote>
      <div className="flex flex-wrap gap-3">
        <button className="btn" onClick={copy}>
          <Icon name="copy" />
          Salin pesan
        </button>
        <a className="btn solid" href={links.dm} {...external}>
          Buka DM <Icon name="out" />
        </a>
      </div>
      <p className="status" role="status">
        {status}
      </p>
    </>
  );
}
export default function Catalog() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const [product, setProduct] = useState<Item | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const book = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [reading, setReading] = useState(false);
  const reduced = !useAnimation();
  const list = useRef<HTMLDivElement>(null);
  const term = query.trim().toLowerCase();
  const groups = menu
    .filter((g) => !group || g.label === group)
    .map((g) => ({
      ...g,
      items: (g.items as Item[]).filter((x) =>
        `${x.name} ${x.note ?? ""} ${g.label}`.toLowerCase().includes(term),
      ),
    }))
    .filter((g) => g.items.length);
  function ask(p: Item, source?: HTMLButtonElement) {
    const from = source?.querySelector("img")?.getBoundingClientRect();
    const dialog = ref.current!;
    // Measure only after the selected product is in the native top layer.
    flushSync(() => setProduct(p));
    dialog.showModal();
    const sheet = dialog.querySelector<HTMLElement>(".sheet")!;
    sheet.scrollTop = 0;
    if (!from || reduced || innerHeight < 540 || !dialog.animate) return;
    const to = sheet.querySelector(".tasting img")?.getBoundingClientRect();
    if (!to?.height || !from.height) return;
    const rect = dialog.getBoundingClientRect();
    const x = to.left + to.width / 2,
      y = to.top + to.height / 2;
    const dx = from.left + from.width / 2 - x,
      dy = from.top + from.height / 2 - y;
    const scale = Math.min(1, from.height / to.height);
    dialog.animate(
      [
        {
          transformOrigin: `${x - rect.left}px ${y - rect.top}px`,
          transform: `translate(${dx}px,${dy}px) scale(${scale})`,
          opacity: 0.65,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 380, easing: "cubic-bezier(.2,.72,.22,1)" },
    );
  }
  const drink = drinks.find((d) => d.name === product?.name);
  return (
    <>
      <section className="wrap menu" id="menu">
        <div className="menu-intro">
          <h2>
            <span>Pilihan</span> <em>Awalan.</em>
          </h2>
          <button
            className="btn solid full-menu"
            aria-haspopup="dialog"
            onClick={() => {
              flushSync(() => {
                setTab(matchMedia("(max-width: 760px)").matches ? 2 : 0);
                setReading(true);
              });
              book.current?.showModal();
              book.current
                ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
                ?.focus({ preventScroll: true });
            }}
          >
            Menu lengkap <Icon name="expand" />
          </button>
          <noscript>
            <a href="/menu-minuman.png">Menu minuman</a> ·{" "}
            <a href="/menu-makanan.png">Menu makanan</a>
          </noscript>
        </div>
        <div className="picks">
          {drinks.map((d) => (
            <div className="pick-frame" data-drink={d.id} key={d.id}>
              <button
                className="pick"
                onClick={(e) => ask(item(d.name), e.currentTarget)}
                aria-haspopup="dialog"
              >
                <span className="swatch">
                  <Coaster flavor={d.id} />
                  <span className="pour">
                    <Image
                      src={cupPhoto(d.id)}
                      width={229}
                      height={310}
                      unoptimized
                      alt=""
                    />
                  </span>
                </span>
                <strong>{d.name}</strong>
                <span>{price(item(d.name).price)}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
      <dialog
        ref={book}
        className="book"
        aria-label="Menu lengkap"
        onClick={(e) => {
          if (e.target === e.currentTarget) book.current?.close();
        }}
        onClose={() => {
          setTab(0);
          setReading(false);
          setZoom(false);
          setGroup("");
          setQuery("");
        }}
      >
        <div className="book-head">
          {["Minuman", "Makanan", "Daftar"].map((name, i) => (
            <button
              key={name}
              data-tab={i}
              aria-label={
                i === 2 ? "Daftar harga dan pencarian" : `Foto menu ${name}`
              }
              aria-pressed={tab === i}
              onClick={() => {
                setTab(i);
                setZoom(false);
              }}
            >
              {i === 2 && <Icon name="search" />}
              {name}
            </button>
          ))}
          <button
            className="round"
            aria-label="Tutup menu lengkap"
            onClick={() => book.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        {reading && tab !== 2 && (
          <div className="illustrated" key={tab}>
            <div className="paper-scroll">
              <motion.button
                initial={reduced ? false : { y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.27 }}
                className="board"
                aria-pressed={zoom}
                aria-label="Perbesar gambar menu"
                onClick={() => setZoom(!zoom)}
              >
                <Image
                  unoptimized
                  width={680}
                  height={481}
                  src={tab === 0 ? "/menu-minuman.png" : "/menu-makanan.png"}
                  alt={
                    tab === 0
                      ? "Papan harga kopi, matcha, teh dan minuman lainnya"
                      : "Papan harga camilan, dessert, roti dan makanan"
                  }
                />
              </motion.button>
            </div>
            <div className="board-help">
              <button onClick={() => setZoom(!zoom)}>
                {zoom ? "Perkecil" : "Perbesar"} <Icon name="expand" />
              </button>
              <button onClick={() => setTab(2)}>Lihat daftar teks</button>
            </div>
          </div>
        )}
        <div ref={list} className="list-panel" hidden={tab !== 2}>
          <div className="tools">
            <label>
              <Icon name="search" />
              <input
                type="search"
                placeholder="Cari menu atau kategori"
                aria-label="Cari menu"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  list.current?.scrollTo(0, 0);
                }}
              />
            </label>
            <Category
              value={group}
              change={(value) => {
                setGroup(value);
                list.current?.scrollTo(0, 0);
              }}
            />
            <span role="status">
              {groups.reduce((n, g) => n + g.items.length, 0)} menu
            </span>
          </div>
          <div className="groups">
            {groups.map((g) => (
              <div key={group + g.label} data-category={g.label}>
                <h3>{g.label}</h3>
                {g.items.map((x) => (
                  <button
                    key={x.name}
                    aria-haspopup="dialog"
                    className="row"
                    data-price={x.price}
                    onClick={() => ask(x)}
                  >
                    <span>
                      {x.name}
                      {x.note && <small>{x.note}</small>}
                    </span>
                    <b>{price(x.price)}</b>
                    <Icon name="out" />
                  </button>
                ))}
              </div>
            ))}
          </div>
          {!groups.length && (
            <div className="empty">
              Menu nggak ketemu.{" "}
              <button
                className="link"
                onClick={() => {
                  setGroup("");
                  setQuery("");
                }}
              >
                Lihat semua menu <Icon />
              </button>
            </div>
          )}
        </div>
      </dialog>

      <dialog
        className="order"
        data-flavor={drink?.id}
        ref={ref}
        aria-labelledby="order-heading"
        onClose={() => {
          ref.current?.getAnimations().forEach((a) => a.cancel());
          setProduct(null);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div className="sheet">
          <button
            className="round dismiss"
            aria-label="Tutup detail"
            onClick={() => ref.current?.close()}
          >
            <Icon name="close" />
          </button>
          {drink ? (
            <div className="tasting" aria-hidden="true">
              <Coaster flavor={drink.id} detail />
              <Image
                src={cupPhoto(drink.id)}
                width={260}
                height={348}
                alt=""
                unoptimized
              />
            </div>
          ) : (
            <Mark />
          )}
          <div className="tasting-copy">
            <h3 id="order-heading">{product?.name}</h3>
            <b>{product && price(product.price)}</b>
            <p>{drink?.text || product?.note}</p>
            {product && <Message key={product.name} product={product} />}
          </div>
        </div>
      </dialog>
    </>
  );
}
