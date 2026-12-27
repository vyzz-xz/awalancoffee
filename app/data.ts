import menu from "./menu.json";

export const links = {
  tiktok: "https://www.tiktok.com/@awalan.coffee",
  instagram: "https://www.instagram.com/awalan.coffee/",
  dm: "https://ig.me/m/awalan.coffee",
  beans: "https://www.instagram.com/awalan.roastery/",
  maps: "https://maps.app.goo.gl/SZQGbaHgNe3AUsZq5",
} as const;

export const drinks = [
  {
    id: "butter",
    name: "Creamy Butter",
    type: "Kopi",
    text: "Kopi lembut dengan rasa mentega dan taburan renyah di atas krimnya.",
  },
  {
    id: "berry",
    name: "Matcha Berry",
    type: "Matcha",
    text: "Ada lapisan beri di dasar gelas. Aduk dulu supaya rasa asam manisnya menyatu dengan matcha.",
  },
  {
    id: "aren",
    name: "Creamy Aren",
    type: "Kopi",
    text: "Kopi susu dingin dengan manis gula aren. Aduk sampai lapisan aren di bawahnya larut.",
  },
  {
    id: "fruty",
    name: "Creamy Fruty",
    type: "Buah",
    text: "Rasa buah yang segar di balik lapisan krim. Pas buat siang yang panas di Karawang.",
  },
  {
    id: "bericano",
    name: "Bericano",
    type: "Kopi",
    text: "Warna kopinya pekat, dengan lapisan buih keemasan. Coba kalau kamu ingin rasa kopi yang lebih menonjol.",
  },
] as const;
export function cupPhoto(id: (typeof drinks)[number]["id"]) {
  return `/${id}${id === "butter" || id === "fruty" ? "-cup" : ""}.webp`;
}
export const bank = menu.flatMap((group) => group.items);
export type Item = { name: string; price: number; note?: string };
export function item(name: string): Item {
  const product = bank.find((x) => x.name === name);
  if (!product) throw Error(`Menu belum tersedia: ${name}`);
  return product;
}
export function price(amount: number) {
  return `Rp${amount.toLocaleString("id-ID")}`;
}
export const external = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
export const site = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
