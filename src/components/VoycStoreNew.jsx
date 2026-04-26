import { useState, useEffect } from "react";

/* ── Inject Google Fonts ── */
if (!document.getElementById("voyc-fonts")) {
  const l = document.createElement("link");
  l.id = "voyc-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap";
  document.head.appendChild(l);
}

/* ── Inject Global CSS ── */
if (!document.getElementById("voyc-css")) {
  const s = document.createElement("style");
  s.id = "voyc-css";
  s.textContent = `
    *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
    :root{
      --y:#FFD000;--black:#0A0A0A;--white:#FFFFFF;--off:#FAFAF5;
      --mid:#F2F1EA;--text:#111111;--muted:#88887F;
      --D:'Bebas Neue',cursive;--B:'DM Sans',sans-serif;
    }
    html{scroll-behavior:smooth}
    body{background:#fff;color:var(--text);font-family:var(--B);overflow-x:hidden}

    @keyframes fadeUp{from{opacity:0;transform:translateY(38px)}to{opacity:1;transform:none}}
    @keyframes fadeDown{from{opacity:0;transform:translateY(-22px)}to{opacity:1;transform:none}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.93)}to{opacity:1;transform:scale(1)}}
    @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @keyframes pulse{0%,100%{transform:scaleY(1)}50%{transform:scaleY(0.25)}}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes modalIn{from{opacity:0;transform:translateY(28px) scale(0.97)}to{opacity:1;transform:none}}
    @keyframes overlayIn{from{opacity:0}to{opacity:1}}
    @keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

    .au{animation:fadeUp 0.7s cubic-bezier(.22,1,.36,1) both}
    .ad{animation:fadeDown 0.5s cubic-bezier(.22,1,.36,1) both}
    .af{animation:fadeIn 0.6s ease both}
    .as{animation:scaleIn 0.6s cubic-bezier(.22,1,.36,1) both}
    .d1{animation-delay:.08s}.d2{animation-delay:.16s}.d3{animation-delay:.26s}
    .d4{animation-delay:.36s}.d5{animation-delay:.46s}.d6{animation-delay:.56s}

    /* NAV */
    .v-nav{
      position:fixed;top:0;left:0;right:0;z-index:300;
      display:flex;align-items:center;justify-content:space-between;
      padding:1rem 4%;
      background:rgba(255,255,255,0.93);
      backdrop-filter:blur(16px);
      border-bottom:1px solid rgba(0,0,0,0.07);
      transition:box-shadow .3s;
    }
    .v-nav.sc{box-shadow:0 4px 24px rgba(0,0,0,0.09)}
    .v-logo{font-family:var(--D);font-size:1.9rem;letter-spacing:.1em;color:var(--black);cursor:pointer;user-select:none}
    .v-logo b{color:var(--y)}
    .v-links{display:flex;gap:2.2rem;list-style:none}
    .v-links a{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--text);text-decoration:none;opacity:.55;transition:opacity .2s,color .2s;cursor:pointer}
    .v-links a:hover,.v-links a.on{opacity:1;color:var(--black)}
    .v-links a.on{border-bottom:2px solid var(--y);padding-bottom:2px}
    .v-cta{font-family:var(--B);font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;background:var(--y);color:var(--black);border:none;padding:.5rem 1.3rem;cursor:pointer;font-weight:700;transition:background .2s,transform .15s}
    .v-cta:hover{background:var(--black);color:var(--y);transform:translateY(-1px)}
    .v-ham{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px}
    .v-ham span{display:block;width:23px;height:2px;background:var(--black);transition:transform .3s,opacity .3s}
    .v-mob{display:none;position:fixed;top:62px;left:0;right:0;z-index:290;background:#fff;border-bottom:1px solid rgba(0,0,0,0.08);padding:1.25rem 4%;flex-direction:column;gap:1.1rem;animation:fadeDown .3s ease}
    .v-mob.op{display:flex}
    .v-mob a{font-size:.8rem;letter-spacing:.18em;text-transform:uppercase;text-decoration:none;color:var(--text);opacity:.65;cursor:pointer;transition:opacity .2s}
    .v-mob a:hover{opacity:1}
    @media(max-width:768px){.v-links{display:none}.v-cta{display:none}.v-ham{display:flex}}

    /* HERO */
    .hero{min-height:100vh;display:flex;flex-direction:column;justify-content:flex-end;padding:7rem 4% 4rem;position:relative;overflow:hidden;background:#fff}
    .h-circle{position:absolute;width:55vw;height:55vw;max-width:680px;max-height:680px;border-radius:50%;background:radial-gradient(circle,rgba(255,208,0,.18) 0%,transparent 70%);top:-15%;right:-8%;pointer-events:none}
    .h-ring{position:absolute;width:28vw;height:28vw;max-width:380px;max-height:380px;border-radius:50%;border:1px solid rgba(255,208,0,.15);bottom:8%;left:-4%;pointer-events:none;animation:spin 32s linear infinite}
    .h-ticker{position:absolute;top:36%;left:0;right:0;overflow:hidden;pointer-events:none;opacity:.04}
    .h-ticker-t{display:flex;width:max-content;animation:ticker 22s linear infinite}
    .h-ticker-t span{font-family:var(--D);font-size:18vw;color:var(--black);letter-spacing:-.02em;white-space:nowrap;padding-right:2rem}
    .h-tag{position:relative;font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--y);margin-bottom:1.2rem;font-weight:700;display:flex;align-items:center;gap:.6rem}
    .h-tag::before{content:'';display:inline-block;width:26px;height:2px;background:var(--y)}
    .h-hl{position:relative;font-family:var(--D);font-size:clamp(4.2rem,12vw,10rem);line-height:.88;letter-spacing:-.01em;color:var(--black);margin-bottom:1.8rem}
    .h-hl em{color:var(--y);font-style:normal;position:relative}
    .h-hl em::after{content:'';position:absolute;bottom:4px;left:0;right:0;height:6px;background:var(--y);opacity:.22}
    .h-sub{position:relative;font-size:clamp(.88rem,1.7vw,1rem);line-height:1.8;color:var(--muted);max-width:28rem;margin-bottom:2.4rem;font-weight:300}
    .h-actions{position:relative;display:flex;gap:.9rem;flex-wrap:wrap;align-items:center;margin-bottom:.75rem}
    .h-scroll{position:absolute;right:4%;bottom:2.5rem;display:flex;flex-direction:column;align-items:center;gap:.5rem;opacity:.28}
    .h-scroll-line{width:1px;height:48px;background:var(--black);transform-origin:top;animation:pulse 2.2s ease-in-out infinite}
    .h-scroll-lbl{font-size:.58rem;letter-spacing:.24em;text-transform:uppercase;writing-mode:vertical-rl;color:var(--black)}

    /* MARQUEE */
    .mq-bar{background:var(--black);padding:.8rem 0;overflow:hidden;white-space:nowrap}
    .mq-t{display:inline-flex;animation:marquee 15s linear infinite}
    .mq-t span{font-family:var(--D);font-size:.95rem;letter-spacing:.24em;color:var(--y);padding:0 2.2rem}
    .mq-t .dot{padding:0;opacity:.45}

    /* SECTION */
    .s-lbl{font-size:.67rem;letter-spacing:.3em;text-transform:uppercase;color:var(--y);margin-bottom:.55rem;font-weight:700;display:flex;align-items:center;gap:.45rem}
    .s-lbl::before{content:'—';opacity:.55}
    .s-ttl{font-family:var(--D);font-size:clamp(2.1rem,5vw,3.7rem);color:var(--black);line-height:.94}

    /* PRODUCTS SECTION */
    .ps{padding:5rem 4%}
    .ps-hd{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:2.8rem;flex-wrap:wrap;gap:1rem}
    .va-btn{font-family:var(--B);font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;background:none;border:none;color:var(--black);cursor:pointer;display:flex;align-items:center;gap:.45rem;border-bottom:1.5px solid var(--black);padding-bottom:2px;transition:color .2s,border-color .2s}
    .va-btn:hover{color:var(--y);border-color:var(--y)}
    .pg{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}
    @media(max-width:900px){.pg{grid-template-columns:repeat(2,1fr)}}
    @media(max-width:520px){.pg{grid-template-columns:1fr}}

    /* CARD */
    .pc{background:var(--off);overflow:hidden;position:relative;cursor:pointer;transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .3s}
    .pc:hover{transform:translateY(-5px);box-shadow:0 18px 48px rgba(0,0,0,.1);z-index:2}
    .pc:hover .c-ov{opacity:1}
    .pc:hover .c-ii{transform:scale(1.05)}
    .c-img{aspect-ratio:3/4;overflow:hidden;position:relative}
    .c-ii{width:100%;height:100%;display:flex;align-items:center;justify-content:center;transition:transform .5s ease;position:relative}
    .c-ph{font-family:var(--D);font-size:clamp(2.8rem,7vw,5rem);letter-spacing:-.02em;color:rgba(0,0,0,.07);user-select:none;position:relative;z-index:1}
    .c-bdg{position:absolute;top:.9rem;left:.9rem;font-size:.58rem;letter-spacing:.18em;text-transform:uppercase;padding:.26rem .52rem;font-weight:700;z-index:3}
    .bdg-new{background:var(--y);color:var(--black)}
    .bdg-hot{background:#FF3B30;color:#fff}
    .c-ov{position:absolute;inset:0;background:rgba(0,0,0,.58);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s;z-index:4}
    .qo-btn{font-family:var(--D);font-size:1rem;letter-spacing:.1em;background:var(--y);color:var(--black);border:none;padding:.7rem 1.5rem;cursor:pointer;transform:translateY(10px);transition:transform .3s,box-shadow .2s}
    .pc:hover .qo-btn{transform:translateY(0)}
    .qo-btn:hover{box-shadow:0 8px 24px rgba(255,208,0,.45)}
    .c-info{padding:1rem 1.2rem 1.3rem;background:#fff;border-top:1px solid rgba(0,0,0,.055)}
    .c-cat{font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:var(--y);opacity:.85;margin-bottom:.28rem;font-weight:600}
    .c-nm{font-family:var(--D);font-size:1.3rem;color:var(--black);margin-bottom:.65rem;line-height:1}
    .c-ft{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.4rem}
    .c-pr{font-size:.98rem;font-weight:600;color:var(--black)}
    .c-szs{display:flex;gap:.3rem;flex-wrap:wrap}
    .c-sz{font-size:.56rem;letter-spacing:.08em;color:var(--muted);border:1px solid rgba(0,0,0,.1);padding:.12rem .32rem}

    /* GALLERY PAGE */
    .gp{padding:7rem 4% 5rem;min-height:100vh;background:#fff}
    .g-hero{margin-bottom:2.5rem;padding-bottom:2rem;border-bottom:1px solid rgba(0,0,0,.08)}
    .g-hero-in{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:1rem}
    .g-hl{font-family:var(--D);font-size:clamp(2.8rem,7vw,5.5rem);line-height:.92;color:var(--black)}
    .g-hl span{color:var(--y)}
    .g-cnt{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-top:.6rem}
    .f-row{display:flex;gap:.45rem;flex-wrap:wrap;margin-bottom:2.5rem;align-items:center}
    .f-lbl{font-size:.66rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-right:.4rem}
    .f-btn{font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;background:transparent;border:1px solid rgba(0,0,0,.14);color:var(--text);padding:.42rem .95rem;cursor:pointer;transition:all .2s;font-family:var(--B)}
    .f-btn:hover{border-color:var(--black)}
    .f-btn.on{background:var(--black);color:#fff;border-color:var(--black)}
    .gg{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
    @media(max-width:1100px){.gg{grid-template-columns:repeat(3,1fr)}}
    @media(max-width:740px){.gg{grid-template-columns:repeat(2,1fr)}}
    @media(max-width:420px){.gg{grid-template-columns:1fr}}
    .gc{background:var(--off);cursor:pointer;overflow:hidden;position:relative;border-radius:2px;transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .3s}
    .gc:hover{transform:translateY(-6px);box-shadow:0 16px 40px rgba(0,0,0,.1)}
    .gc:hover .c-ov{opacity:1}
    .gc:hover .c-ii{transform:scale(1.06)}
    .gc-img{aspect-ratio:3/4;overflow:hidden;position:relative}
    .gc-info{padding:.85rem 1rem 1rem;background:#fff;border-top:1px solid rgba(0,0,0,.05)}
    .gc-nm{font-family:var(--D);font-size:1.1rem;color:var(--black);line-height:1;margin-bottom:.28rem}
    .gc-pr{font-size:.88rem;font-weight:600;color:var(--black)}

    /* ABOUT */
    .ab{padding:6rem 4%;background:var(--off);display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center}
    @media(max-width:768px){.ab{grid-template-columns:1fr;gap:3rem;padding:4rem 4%}}
    .ab-hl{font-family:var(--D);font-size:clamp(2.4rem,4.5vw,3.8rem);line-height:.92;color:var(--black);margin-bottom:1.6rem}
    .ab-hl span{color:var(--y)}
    .ab-bd{font-size:clamp(.88rem,1.5vw,.98rem);line-height:1.82;color:var(--muted);font-weight:300;max-width:30rem;margin-bottom:2rem}
    .sg{display:grid;grid-template-columns:1fr 1fr;gap:2px}
    .sb{background:#fff;padding:1.9rem 1.6rem;border:1px solid rgba(0,0,0,.05);transition:transform .2s}
    .sb:hover{transform:translateY(-3px)}
    .sn{font-family:var(--D);font-size:2.8rem;color:var(--black);line-height:1;margin-bottom:.35rem}
    .sn span{color:var(--y)}
    .sl{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}

    /* MODAL */
    .mo{position:fixed;inset:0;z-index:500;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:1.5rem;animation:overlayIn .25s ease}
    .mb{background:#fff;max-width:520px;width:100%;max-height:92vh;overflow-y:auto;padding:2.5rem;position:relative;border-top:4px solid var(--y);animation:modalIn .35s cubic-bezier(.22,1,.36,1)}
    .mc{position:absolute;top:1.2rem;right:1.2rem;background:none;border:none;font-size:1.25rem;cursor:pointer;color:var(--muted);transition:color .2s,transform .25s}
    .mc:hover{color:var(--black);transform:rotate(90deg)}
    .m-cat{font-size:.6rem;letter-spacing:.24em;text-transform:uppercase;color:var(--y);margin-bottom:.35rem;font-weight:700}
    .m-ttl{font-family:var(--D);font-size:2.3rem;color:var(--black);line-height:1;margin-bottom:.35rem}
    .m-pr{font-size:1.15rem;font-weight:600;color:var(--black);margin-bottom:1.9rem}
    .fg{margin-bottom:1.15rem}
    .fl{display:block;font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:.42rem}
    .fi,.fs{width:100%;background:var(--off);border:1px solid rgba(0,0,0,.12);color:var(--text);padding:.72rem 1rem;font-family:var(--B);font-size:.88rem;outline:none;transition:border-color .2s,-webkit-appearance none;-webkit-appearance:none}
    .fi:focus,.fs:focus{border-color:var(--black);background:#fff}
    .sz-row{display:flex;gap:.45rem;flex-wrap:wrap}
    .sz-p{padding:.48rem .95rem;font-size:.72rem;letter-spacing:.06em;background:transparent;border:1px solid rgba(0,0,0,.14);color:var(--text);cursor:pointer;transition:all .15s;font-family:var(--B)}
    .sz-p:hover{border-color:var(--black)}
    .sz-p.on{background:var(--black);color:#fff;border-color:var(--black)}
    .wa-btn{width:100%;background:#25D366;color:#fff;border:none;padding:1rem;font-family:var(--D);font-size:1.2rem;letter-spacing:.1em;display:flex;align-items:center;justify-content:center;gap:.65rem;margin-top:1.7rem;cursor:pointer;transition:transform .15s,box-shadow .2s}
    .wa-btn:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(37,211,102,.38)}
    .wa-btn svg{width:21px;height:21px;flex-shrink:0;fill:#fff}

    /* BUTTONS */
    .btn-blk{font-family:var(--D);font-size:1.05rem;letter-spacing:.1em;background:var(--black);color:#fff;border:none;padding:.88rem 2.1rem;cursor:pointer;transition:background .2s,transform .15s,box-shadow .2s;display:inline-block;text-decoration:none}
    .btn-blk:hover{background:var(--y);color:var(--black);transform:translateY(-2px);box-shadow:0 8px 28px rgba(255,208,0,.35)}
    .btn-ol{font-size:.75rem;letter-spacing:.18em;text-transform:uppercase;background:transparent;color:var(--black);border:1.5px solid var(--black);padding:.68rem 1.55rem;cursor:pointer;transition:background .2s,color .2s;font-family:var(--B)}
    .btn-ol:hover{background:var(--black);color:#fff}

    /* FOOTER */
    .vf{background:var(--black);padding:2.8rem 4%;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1.4rem}
    .vf-logo{font-family:var(--D);font-size:2.1rem;letter-spacing:.1em;color:var(--y)}
    .vf-copy{font-size:.65rem;color:rgba(255,255,255,.22);letter-spacing:.1em}
    .vf-links{display:flex;gap:1.8rem;list-style:none}
    .vf-links a{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.32);text-decoration:none;cursor:pointer;transition:color .2s}
    .vf-links a:hover{color:var(--y)}
    .vf-social{display:flex;gap:.6rem;margin-top:1rem}
    .vf-social a{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;text-decoration:none;transition:background .2s,transform .2s}
    .vf-social a:hover{background:var(--y);transform:scale(1.1)}
    .vf-social svg{width:10px;height:10px;fill:currentColor}
    @media(max-width:580px){.vf{flex-direction:column;text-align:center}.vf-links{justify-content:center}.mb{padding:1.75rem}.gp{padding:6rem 4% 3.5rem}.vf-social{justify-content:center}}
    @media(min-width:1000px){.pg{grid-template-columns:repeat(4,1fr)}}
    @media(min-width:1400px){.ps,.gp,.hero{padding-left:2%;padding-right:2%}}
    @media(max-width:480px){.qo-btn{font-size:1.1rem;padding:1rem 2rem}.btn-blk{font-size:1.2rem;padding:1rem 2.5rem}.sz-p{padding:.6rem 1.2rem;font-size:.8rem}.ps,.gp,.hero{padding:4rem 4% 3rem}.v-nav{padding:1rem 4%}.v-mob a{font-size:1rem}}
  `;
  document.head.appendChild(s);
}

import { PRODUCTS, WA, CATS } from "../data/products";
import { Marquee } from "./Marquee";
import { ProductCard, GalleryCard } from "./ProductCardNew";
import { OrderModal } from "./OrderModalNew";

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
              Collections
            </a>
          </li>
          <li>
            <a onClick={goAbout}>About</a>
          </li>
          <li>
            <a
              onClick={() => {
                document
                  .querySelector(".vf")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact
            </a>
          </li>
        </ul>
        <button
          className="v-cta"
          onClick={() => window.open(`https://wa.me/${WA}`, "_blank")}
        >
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
        <a onClick={() => go("gallery")}>View All</a>
        <a onClick={goAbout}>About</a>
        <a
          onClick={() => {
            document
              .querySelector(".vf")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Contact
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
    <footer className="vf" id="footer">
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
          Amplify Your Voice|Amplify Your Style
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
      <div>
        <span className="vf-copy">© 2026 VOYC. All rights reserved.</span>
        <div className="vf-social">
          <a
            href="https://www.instagram.com/voycclothing?igsh=MWd6ZDJ5Y29uamJydA=="
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            href="https://www.tiktok.com/@voycclothing?_r=1&_t=ZS-95rfAOWNKEM"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
          </a>
          <a
            href={`https://wa.me/${WA}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
          <a
            href="https://behance.net/voyc"
            target="_blank"
            rel="noreferrer"
            aria-label="Behance"
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 7h-7v10h7v3H9v-5H7V7H1V4h21M7 10H3v3h4" />
            </svg>
          </a>
        </div>
      </div>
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
