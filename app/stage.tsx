"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useAnimation } from "./preference";
import { motion } from "motion/react";
import { drinks, item, price } from "./data";
import { Bean, Icon } from "./art";
import { Seal } from "./prints";
export default function Stage() {
  const origin = useRef<{ x: number; y: number; id: number } | null>(null);
  const [index, setIndex] = useState(0);
  const current = drinks[index];
  const reduced = !useAnimation();
  const step = (delta: number) =>
    setIndex((i) => (i + delta + drinks.length) % drinks.length);
  return (
    <div
      className="stage"
      role="region"
      aria-label="Minuman pilihan"
      aria-roledescription="karusel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="fan">
        <div className="fan-depth">
          <Bean className="bean bean-a" />
          <Bean className="bean bean-b" />
          <div className="sticker">
            <Seal />
          </div>
          {[-1, 1, 0].map((offset) => {
            const d = drinks[(index + offset + drinks.length) % drinks.length];
            const side =
              offset === 0 ? "center" : offset === 1 ? "right" : "left";
            return (
              <div key={side} className={"place " + side}>
                <motion.div
                  key={d.id}
                  className="cup"
                  initial={
                    reduced ? false : { rotate: offset * 14, x: offset * 26 }
                  }
                  animate={{ rotate: offset * 2, x: 0 }}
                  transition={{ duration: reduced ? 0 : 0.56 }}
                >
                  <Image
                    draggable={false}
                    alt=""
                    width={496}
                    height={628}
                    src={`/${d.id}.webp`}
                    loading="eager"
                    fetchPriority={offset === 0 ? "high" : "auto"}
                  />
                </motion.div>
              </div>
            );
          })}
          <div
            className="swipe"
            aria-hidden="true"
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              origin.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerCancel={() => {
              origin.current = null;
            }}
            onPointerUp={(e) => {
              const start = origin.current;
              if (!start || e.pointerId !== start.id) return;
              origin.current = null;
              const dx = e.clientX - start.x,
                dy = e.clientY - start.y;
              if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
                step(dx < 0 ? 1 : -1);
                return;
              }
              if (Math.hypot(dx, dy) < 10) {
                const box = e.currentTarget.getBoundingClientRect();
                step(e.clientX < box.left + box.width / 2 ? -1 : 1);
              }
            }}
          />
        </div>
      </div>
      <div className="selection">
        <div className="flavour" aria-live="polite" aria-atomic="true">
          <div key={current.id}>
            {current.name}
            <span>{price(item(current.name).price)}</span>
          </div>
        </div>
        <div className="controls flex items-center justify-center gap-4">
          <button
            aria-label="Minuman sebelumnya"
            className="round"
            onClick={() => step(-1)}
          >
            <Icon className="rotate-180" />
          </button>
          <span aria-hidden="true">
            0{index + 1} <i>/</i> 0{drinks.length}
          </span>
          <button
            aria-label="Minuman berikutnya"
            className="round"
            onClick={() => step(1)}
          >
            <Icon />
          </button>
        </div>
      </div>
    </div>
  );
}
