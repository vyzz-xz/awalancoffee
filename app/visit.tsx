"use client";
import { useSyncExternalStore } from "react";
import { clock, getHours, schedule } from "./hours";
import { Icon } from "./art";
import { links } from "./data";

function subscribe(notify: () => void) {
  const id = setInterval(notify, 10000);
  document.addEventListener("visibilitychange", notify);
  return () => {
    clearInterval(id);
    document.removeEventListener("visibilitychange", notify);
  };
}
const minute = () => Math.floor(Date.now() / 60000);
function useToday() {
  const tick = useSyncExternalStore(subscribe, minute, () => null);
  return tick === null ? null : getHours(new Date(tick * 60000));
}
export function Today() {
  const state = useToday();
  return (
    <a href="#lokasi" className="today">
      <span aria-hidden="true" data-open={state?.open} />
      {state
        ? `${state.open ? "Buka" : "Tutup"} · ${clock(state.minutes)} WIB`
        : "Jam buka"}
      <Icon className="rotate-90" />
    </a>
  );
}
export function Hours() {
  const state = useToday();
  return (
    <div className="receipt">
      <h3>
        Jam buka <span>WIB</span>
      </h3>
      <dl>
        {schedule.map((s) => (
          <div key={s.days} data-current={s === state?.today}>
            <dt>{s.days}</dt>
            <dd>
              {clock(s.from)} – {clock(s.until)}
            </dd>
          </div>
        ))}
      </dl>
      <p>
        Jam buka bisa berbeda saat hari libur.{" "}
        <a href={links.instagram} target="_blank" rel="noopener noreferrer">
          Cek Instagram
        </a>
      </p>
    </div>
  );
}
