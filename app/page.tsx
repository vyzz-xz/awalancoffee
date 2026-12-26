import Gallery from "./gallery";
import { Hours } from "./visit";
import { Wave, Ribbon, Orbit } from "./prints";
import Image from "next/image";
import { links, site } from "./data";
import { Icon, Flourish, Bean } from "./art";
import Navigation from "./navigation";
import Stage from "./stage";
import Catalog from "./catalog";
import ScrollEffects from "./scroll";

const shop = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Awalan Coffee",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Raya Pangkalan, Loji",
    addressLocality: "Karawang",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -6.4740935,
    longitude: 107.2144554,
  },
  hasMap: links.maps,
  sameAs: [links.instagram, links.tiktok],
  openingHours: ["Mo-Fr 06:30-23:00", "Sa 06:30-00:00", "Su 10:00-00:00"],
  url: site,
};
const away = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <a className="skip" href="#menu">
        Lewati ke menu
      </a>
      <Navigation />
      <div className="hero wine" id="beranda">
        <section aria-label="Awalan Coffee" className="poster wrap">
          <div className="intro">
            <h1>
              <span className="line">
                <span>Setiap</span> <span>cerita</span>
              </span>
              <br />
              <span className="line">
                <span>memiliki</span>{" "}
                <em>
                  Awalan.
                  <Flourish />
                </em>
              </span>
            </h1>
            <p>
              Kopi arabika, matcha, dan teman ngemil di Jl. Raya Pangkalan,
              Loji, Karawang.
            </p>
            <div className="actions flex items-center">
              <a href="#menu" className="btn solid">
                Lihat Menu <Icon className="rotate-90" />
              </a>
              <a href={links.maps} {...away} className="link">
                <Icon name="pin" /> Petunjuk Arah
              </a>
            </div>
          </div>
          <Stage />
        </section>
        <Wave />
      </div>
      <main>
        <Catalog />
        <Ribbon />
        <Gallery />
        <section className="roast wrap grid items-center">
          <div className="brew">
            <div className="photo">
              <Image
                src="/lime.webp"
                alt="Biji kopi Lime Bloom dari Awalan Roastery"
                width={800}
                height={992}
              />
            </div>
            <Orbit />
            <Bean className="seed seed-a" />
            <Bean className="seed seed-b" />
          </div>
          <div className="prose">
            <h2>
              <span>Seduh</span>{" "}
              <em>
                <span>di</span> <span>rumah.</span>
              </em>
            </h2>
            <p>
              Coba Lime Bloom dari Sumatra Mandailing. Di balik aroma bunga dan
              jeruk nipis, ada rasa kakao dan gula merah.
            </p>
            <a href={links.beans} {...away} className="link">
              Katalog Awalan Roastery <Icon name="out" />
            </a>
          </div>
        </section>
        <section className="booth wine">
          <div className="wrap">
            <h2>
              <span>Awalan</span> <em>di acaramu.</em>
            </h2>
            <a className="btn" href={links.dm} {...away}>
              Tanya booth kopi <Icon name="out" />
            </a>
          </div>
        </section>
      </main>
      <footer className="wine" id="lokasi">
        <div className="checker" aria-hidden="true">
          <div>
            <i className="loop" />
          </div>
        </div>
        <div className="wrap">
          <div className="visit">
            <div>
              <h2>
                <span>Mampir</span> <em>ke Loji.</em>
              </h2>
              <address>Jl. Raya Pangkalan, Loji, Karawang, Jawa Barat</address>
              <a href={links.maps} className="btn solid" {...away}>
                <Icon name="pin" />
                Buka Google Maps <Icon name="out" />
              </a>
            </div>
            <Hours />
          </div>
          <div className="base">
            <a href={links.instagram} className="link" {...away}>
              <Icon name="instagram" /> Instagram
            </a>
            <a href={links.tiktok} className="link" {...away}>
              <Icon name="tiktok" /> TikTok
            </a>
            <a
              className="top round"
              href="#beranda"
              aria-label="Kembali ke atas"
            >
              <Icon className="-rotate-90" />
            </a>
          </div>
          <div className="signature" role="img" aria-label="Awalan Coffee">
            {"AWALAN".split("").map((c, i) => (
              <span key={i} aria-hidden="true">
                {c}
              </span>
            ))}
            <Image width={193} height={171} alt="" src="/mark.webp" />
          </div>
        </div>
      </footer>
      <ScrollEffects />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(shop).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
