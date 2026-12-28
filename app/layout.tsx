import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "./data";
import "./globals.css";

const serif = localFont({
  variable: "--serif",
  src: [
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      style: "italic",
    },
  ],
});
const sans = localFont({
  variable: "--sans",
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
});
const note = localFont({
  variable: "--note",
  src: "../node_modules/@fontsource/caveat/files/caveat-latin-500-normal.woff2",
  weight: "500",
});
const title = "Awalan Coffee | Kedai Kopi di Loji, Karawang";
const description =
  "Temukan Creamy Butter, Matcha Berry, dan racikan Awalan lainnya. Lihat menu, harga dan jam buka, tanya lewat Instagram, atau mampir ke Jl. Raya Pangkalan, Loji.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/icon.png?v=2" },
  ...(site && { metadataBase: new URL(site), alternates: { canonical: "/" } }),
  openGraph: {
    title,
    description,
    locale: "id_ID",
    type: "website",
    siteName: "Awalan Coffee",
    ...(site && { url: site, images: ["/share.jpg"] }),
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${serif.variable} ${sans.variable} ${note.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
