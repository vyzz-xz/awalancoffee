"use client";
import { useEffect, useState, useRef, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAnimation } from "./preference";
import menu from "./menu.json";
const options = ["", ...menu.map((g) => g.label)];
export default function Category({
  value,
  change,
}: {
  value: string;
  change: (next: string) => void;
}) {
  const animate = useAnimation();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const selected = options.indexOf(value);
  function show(index: number) {
    setCurrent(index);
    setOpen(true);
  }
  function pick(i: number) {
    change(options[i]);
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    const trigger = button.current!;
    const panel = popup.current!;
    const bottom =
      trigger.getBoundingClientRect().bottom + panel.offsetHeight + 18;
    if (bottom > innerHeight)
      trigger.scrollIntoView({ block: "start", behavior: "instant" });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  useEffect(() => {
    if (open) {
      const box = popup.current!;
      const target = box.children[current] as HTMLElement;
      if (target.offsetTop < box.scrollTop) box.scrollTop = target.offsetTop;
      else if (
        target.offsetTop + target.offsetHeight >
        box.scrollTop + box.clientHeight
      )
        box.scrollTop =
          target.offsetTop + target.offsetHeight - box.clientHeight;
    }
  }, [current, open]);
  function keys(e: KeyboardEvent) {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        show(Math.min(last, (open ? current : selected) + 1));
        break;
      case "ArrowUp":
        show(Math.max(0, (open ? current : selected) - 1));
        break;
      case "Home":
        show(0);
        break;
      case "End":
        show(last);
        break;
      case "Enter":
      case " ":
        if (open) pick(current);
        else show(selected);
        break;
      case "Escape":
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        return;
      default:
        if (e.key.length !== 1 || e.ctrlKey || e.altKey || e.metaKey) return;
        const match = options.findIndex((label) =>
          label.toLowerCase().startsWith(e.key.toLowerCase()),
        );
        if (match < 0) return;
        show(match);
    }
    e.preventDefault();
  }
  return (
    <div className="category" ref={root}>
      <button
        className="category-trigger"
        ref={button}
        role="combobox"
        aria-label={`Kategori menu: ${value || "Semua kategori"}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls="categories"
        aria-activedescendant={open ? `option-${current}` : undefined}
        onKeyDown={keys}
        onClick={() => (open ? setOpen(false) : show(selected))}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 7h4m5 0h9M3 17h9m5 0h4" />
          <circle cx="9.5" cy="7" r="2.5" />
          <circle cx="14.5" cy="17" r="2.5" />
        </svg>
        <span>{value || "Semua kategori"}</span>
        <motion.svg
          className="chevron"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          initial={false}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: animate ? 0.24 : 0 }}
          aria-hidden="true"
        >
          <path
            d="M5 8.5 12 15.5 19 8.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="categories"
            ref={popup}
            role="listbox"
            aria-label="Kategori menu"
            initial={{ opacity: 0, scale: 0.94, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.98,
              y: -6,
              transition: { duration: animate ? 0.13 : 0 },
            }}
            transition={{
              duration: animate ? 0.25 : 0,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            {options.map((label, i) => (
              <motion.button
                key={label}
                id={"option-" + i}
                role="option"
                aria-selected={i === selected}
                data-current={i === current}
                tabIndex={-1}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setCurrent(i);
                }}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(i)}
                initial={animate ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: animate ? i * 0.012 : 0,
                  duration: animate ? 0.18 : 0,
                }}
              >
                {label || "Semua kategori"}
                {i === selected ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="m4 12 5 5 11-11" />
                  </svg>
                ) : (
                  <small aria-hidden="true">
                    {i
                      ? menu[i - 1].items.length
                      : menu.reduce((n, g) => n + g.items.length, 0)}
                  </small>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
