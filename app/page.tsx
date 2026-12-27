import { BeanJourney, LojiSketch, Pocket } from "./journey";
import Gallery from "./gallery";
import { Hours } from "./visit";
import { Wave, Orbit, Seal } from "./prints";
import { NearPhoto } from "./near-photo";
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
      <main>
        <section className="hero" id="beranda" aria-label="Awalan Coffee">
          <div className="poster wine">
            <div className="intro">
              <h1>
                <span className="line">Setiap cerita</span>{" "}
                <span className="line">
                  memiliki{" "}
                  <em>
                    Awalan.
                    <Flourish />
                  </em>
                </span>
              </h1>
              <p>
                Kopi arabika, matcha, dan teman ngemil di Pangkalan loji,
                Karawang.
              </p>
              <div className="actions">
                <a className="btn solid" href="#menu">
                  Lihat Menu
                </a>
                <a className="btn" href="#cerita">
                  Intip Kedai
                </a>
              </div>
            </div>
            <Stage />
            <Wave />
          </div>
        </section>
        <Catalog />
        <Gallery />
        <div id="layanan" className="services">
          <section className="roast wrap grid items-center">
            <div className="brew">
              <div className="photo">
                <NearPhoto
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
                Coba Lime Bloom dari Sumatra Mandailing. Di balik aroma bunga
                dan jeruk nipis, ada rasa kakao dan gula merah.
              </p>
              <a href={links.beans} {...away} className="link">
                Katalog Awalan Roastery <Icon name="out" />
              </a>
            </div>
            <BeanJourney />
          </section>
          <section id="booth" className="booth wrap">
            <div className="prose">
              <h2>
                <span>Awalan</span> <em>di acaramu.</em>
              </h2>
              <p>
                Mau ada yang menyeduh kopi di hari pernikahanmu? Ceritakan
                tanggal dan lokasi acaramu ke tim Awalan.
              </p>
              <a className="link" href={links.dm} {...away}>
                Tanya booth kopi <Icon name="out" />
              </a>
            </div>
            <div className="envelope">
              <div className="event-photo">
                <div className="event-crop">
                  <NearPhoto
                    width={1100}
                    height={733}
                    src="/booth.webp"
                    alt="Tim Awalan melayani tamu pernikahan di booth kopi"
                  />
                </div>{" "}
                <span aria-hidden="true">Kopi untuk tamu</span>
              </div>
              <Pocket />
            </div>
          </section>
        </div>
        <div className="checker" aria-hidden="true">
          <div>
            <i className="loop" />
          </div>
        </div>
        <section id="lokasi" className="visit wine">
          <div className="wrap visit-layout">
            <div className="directions">
              <h2>
                <span>Mampir</span> <em>ke Loji.</em>
              </h2>
              <address>
                Jl. Raya Pangkalan, Loji
                <br />
                Karawang, Jawa Barat
              </address>
              <a className="btn solid route" href={links.maps} {...away}>
                <Icon name="pin" />
                Buka Google Maps
              </a>
              <LojiSketch />
            </div>
            <Hours />
          </div>
          <svg
            className="trail"
            viewBox="0 0 1400 140"
            preserveAspectRatio="none"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              pathLength="1"
              d="M-5 70Q196 140 312 75T640 68C790 160 806 -21 740 29S930 151 1106 65Q1270 -5 1410 89"
            />
          </svg>
        </section>
      </main>
      <footer className="wine">
        <div className="footer-paper">
          <div className="footer-stamp">
            <Seal id="footer-seal" />
          </div>
          <div className="wrap base">
            <div className="footer-brand">
              <p className="signature">
                <span>Awalan</span> <em>Coffee</em>
              </p>
              <p className="footer-note">Setiap cerita memiliki Awalan.</p>
            </div>
            <nav aria-label="Tentang kedai">
              <a href="#beranda">Beranda</a>
              <a href="#menu">Menu</a>
              <a href="#cerita">Cerita Kami</a>
            </nav>
            <nav aria-label="Layanan dan lokasi">
              <a href="#layanan">Roastery</a>
              <a href="#booth">Coffee Booth</a>
              <a href="#lokasi">Lokasi</a>
            </nav>
            <div className="social">
              <a href={links.instagram} className="link" {...away}>
                <Icon name="instagram" /> Instagram
              </a>
              <a href={links.tiktok} className="link" {...away}>
                <Icon name="tiktok" /> TikTok
              </a>
            </div>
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
