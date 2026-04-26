import { useState, useEffect } from "react";

import { PRODUCTS, WA, CATS } from "../data/products";
import { Marquee } from "./Marquee";
import { ProductCard, GalleryCard } from "./ProductCard";
import { OrderModal } from "./OrderModal";

/* ── Nav ── */
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (p) => {
    setPage(p);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goAbout = () => {
    go("home");
    setTimeout(
      () =>
        document
          .getElementById("about")
          ?.scrollIntoView({ behavior: "smooth" }),
      320,
    );
  };

  return (
    <>
      <nav className={`v-nav${scrolled ? " sc" : ""}`}>
        <span className="v-logo" onClick={() => go("home")}>
          VOY<b>C</b>
        </span>
        <ul className="v-links">
          <li>
            <a
              className={page === "home" ? "on" : ""}
              onClick={() => go("home")}
            >
              Home
            </a>
          </li>
          <li>
            <a
              className={page === "gallery" ? "on" : ""}
              onClick={() => go("gallery")}
            >
              Collection
            </a>
          </li>
          <li>
            <a onClick={goAbout}>About</a>
          </li>
          <li>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
              Contact
            </a>
          </li>
        </ul>
        <button className="v-cta" onClick={() => go("gallery")}>
          Order Now
        </button>
        <button className="v-ham" onClick={() => setOpen(!open)}>
          <span
            style={
              open ? { transform: "rotate(45deg) translate(5px,5px)" } : {}
            }
          />
          <span style={open ? { opacity: 0 } : {}} />
          <span
            style={
              open ? { transform: "rotate(-45deg) translate(5px,-5px)" } : {}
            }
          />
        </button>
      </nav>
      <div className={`v-mob${open ? " op" : ""}`}>
        <a onClick={() => go("home")}>Home</a>
        <a onClick={() => go("gallery")}>Collection</a>
        <a onClick={goAbout}>About</a>
        <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
          Contact via WhatsApp
        </a>
      </div>
    </>
  );
}

/* ── Home Page ── */
function HomePage({ onViewAll, onOrder }) {
  const featured = PRODUCTS.filter((p) => p.featured);
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="h-circle" />
        <div className="h-ring" />
        <div className="h-ticker">
          <div className="h-ticker-t">
            {[...Array(8)].map((_, i) => (
              <span key={i}>VOYC</span>
            ))}
          </div>
        </div>
        <p className="h-tag au d1">New Collection 2026</p>
        <h1 className="h-hl au d2">
          Wear
          <br />
          Your
          <br />
          <em>Voice.</em>
        </h1>
        <p className="h-sub au d3">
          Clothing that speaks before you do. Every thread, every cut — built
          for those who refuse to be ordinary.
        </p>
        <div className="h-actions au d4">
          <button className="btn-blk" onClick={onViewAll}>
            Shop Collection
          </button>
          <button
            className="btn-ol"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Our Story →
          </button>
        </div>
        <div className="h-scroll">
          <div className="h-scroll-line" />
          <span className="h-scroll-lbl">Scroll</span>
        </div>
      </section>

      <Marquee />

      {/* Featured */}
      <section className="ps" id="collection">
        <div className="ps-hd">
          <div>
            <p className="s-lbl">The Collection</p>
            <h2 className="s-ttl">Fresh Drops</h2>
          </div>
          <button className="va-btn" onClick={onViewAll}>
            View All →
          </button>
        </div>
        <div className="pg">
          {featured.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              onOrder={onOrder}
              delay={i * 0.1}
            />
          ))}
        </div>
      </section>

      {/* About */}
      <section className="ab" id="about">
        <div className="au">
          <p className="s-lbl">Who We Are</p>
          <h2 className="ab-hl">
            Born to
            <br />
            <span>Stand Out.</span>
          </h2>
          <p className="ab-bd">
            VOYC is more than a clothing brand — it's a movement. We design for
            the bold, the expressive, the ones who walk into a room and own it.
            Every piece is crafted with intention, built to last, and made to be
            felt.
          </p>
          <button className="btn-blk" onClick={onViewAll}>
            Explore All Pieces
          </button>
        </div>
        <div className="sg au d2">
          {[
            ["500+", "Pieces Sold"],
            ["12", "Collections"],
            ["100%", "Premium Quality"],
            ["24H", "Order Response"],
          ].map(([n, l]) => (
            <div className="sb" key={l}>
              <div className="sn">
                <span>{n}</span>
              </div>
              <div className="sl">{l}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ── Gallery Page ── */
function GalleryPage({ onOrder }) {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);

  return (
    <div className="gp">
      <div className="g-hero ad">
        <div className="g-hero-in">
          <div>
            <p className="s-lbl">Full Collection</p>
            <h1 className="g-hl">
              The <span>VOYC</span>
              <br />
              Collection
            </h1>
          </div>
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                fontFamily: "var(--D)",
                fontSize: "3rem",
                color: "var(--black)",
                lineHeight: 1,
              }}
            >
              {filtered.length}
            </p>
            <p className="g-cnt">pieces available</p>
          </div>
        </div>
      </div>

      <div className="f-row au d1">
        <span className="f-lbl">Filter:</span>
        {CATS.map((c) => (
          <button
            key={c}
            className={`f-btn${filter === c ? " on" : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="gg">
          {filtered.map((p, i) => (
            <GalleryCard key={p.id} product={p} onOrder={onOrder} delay={i} />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "4rem",
            color: "var(--muted)",
          }}
        >
          <p style={{ fontFamily: "var(--D)", fontSize: "2rem" }}>
            No items found
          </p>
        </div>
      )}
    </div>
  );
}

/* ── Footer ── */
function Footer({ setPage }) {
  return (
    <footer className="vf">
      <div>
        <div className="vf-logo">VOYC</div>
        <p
          style={{
            fontSize: ".62rem",
            color: "rgba(255,255,255,.28)",
            letterSpacing: ".2em",
            textTransform: "uppercase",
            marginTop: ".22rem",
          }}
        >
          Wear Your Voice
        </p>
      </div>
      <ul className="vf-links">
        <li>
          <a
            onClick={() => {
              setPage("gallery");
              window.scrollTo({ top: 0 });
            }}
          >
            Collection
          </a>
        </li>
        <li>
          <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </li>
        <li>
          <a href="#">Sizing Guide</a>
        </li>
        <li>
          <a href="#">Returns</a>
        </li>
      </ul>
      <span className="vf-copy">© 2026 VOYC. All rights reserved.</span>
    </footer>
  );
}

/* ── Root ── */
export default function VoycStore() {
  const [page, setPage] = useState("home");
  const [modalProduct, setModalProduct] = useState(null);

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      style={{ fontFamily: "var(--B)", background: "#fff", minHeight: "100vh" }}
    >
      <Nav page={page} setPage={navigate} />

      {page === "home" && (
        <HomePage
          onViewAll={() => navigate("gallery")}
          onOrder={setModalProduct}
        />
      )}
      {page === "gallery" && <GalleryPage onOrder={setModalProduct} />}

      <Footer setPage={navigate} />

      {modalProduct && (
        <OrderModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </div>
  );
}
