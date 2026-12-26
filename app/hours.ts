const weekday = { from: 390, until: 1380 };
export const schedule = [
  { days: "Senin sampai Jumat", ...weekday },
  { days: "Sabtu", from: 390, until: 1440 },
  { days: "Minggu", from: 600, until: 1440 },
];
export const clock = (minutes: number) =>
  [Math.floor(minutes / 60) % 24, minutes % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(".");
export function getHours(now: Date) {
  // WIB has a fixed UTC+7 offset, regardless of the visitor's time zone.
  const local = new Date(now.valueOf() + 7 * 3600_000);
  const day = local.getUTCDay();
  const today = schedule[day === 0 ? 2 : day === 6 ? 1 : 0];
  const minutes = local.getUTCHours() * 60 + local.getUTCMinutes();
  const open = minutes >= today.from && minutes < today.until;
  return { today, open, minutes };
}
