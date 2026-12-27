"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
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
  const reduced = useReducedMotion();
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
  function ask(p: Item) {
    setProduct(p);
    ref.current?.showModal();
  }
  const drink = drinks.find((d) => d.name === product?.name);
  return (
    <>
      <section className="wrap menu" id="menu">
        <h2>
          <span>Pilihan</span> <em>Awalan.</em>
        </h2>
        <div className="picks">
          {drinks.map((d) => (
            <div className="pick-frame" data-drink={d.id} key={d.id}>
              <button
                className="pick"
                onClick={() => ask(item(d.name))}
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
        <button
          className="btn solid full-menu"
          aria-haspopup="dialog"
          onClick={() => {
            setReading(true);
            book.current?.showModal();
          }}
        >
          Menu lengkap <Icon name="expand" />
        </button>
        <noscript>
          <a href="/menu-minuman.png">Menu minuman</a> ·{" "}
          <a href="/menu-makanan.png">Menu makanan</a>
        </noscript>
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
          {["Minuman", "Makanan", "Cari"].map((name, i) => (
            <button
              key={name}
              data-tab={i}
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
        <div className="list-panel" hidden={tab !== 2}>
          <div className="tools">
            <label>
              <Icon name="search" />
              <input
                type="search"
                placeholder="Cari menu…"
                aria-label="Cari menu"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <Category value={group} change={setGroup} />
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
        onClose={() => setProduct(null)}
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
