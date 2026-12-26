"use client";
import { useState, useRef } from "react";
import menu from "./menu.json";
import { drinks, links, external, price, type Item } from "./data";
import { Icon } from "./art";
import Category from "./category";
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
  const desc = drinks.find((d) => d.name === product?.name)?.text;
  return (
    <>
      <section className="wrap menu" id="menu">
        <div className="menu-head">
          <h2>
            <span>Menu</span> <em>Awalan.</em>
          </h2>
        </div>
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
      </section>

      <dialog
        className="order"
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
          <Mark />
          <h3 id="order-heading">{product?.name}</h3>
          <b>{product && price(product.price)}</b>
          <p>{desc || product?.note}</p>
          {product && <Message product={product} />}
        </div>
      </dialog>
    </>
  );
}
