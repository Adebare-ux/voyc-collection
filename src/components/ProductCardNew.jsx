import { useState } from "react";

/* ── Product Card (home) ── */
export function ProductCard({ product, onOrder, delay }) {
  return (
    <div
      className={`pc au`}
      style={{ animationDelay: `${delay}s` }}
      onClick={() => onOrder(product)}
    >
      <div className="c-img">
        <div className="c-ii" style={{ background: product.grad }}>
          <img
            src={product.images}
            alt={product.name}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          />
          <span className="c-ph">VOYC</span>
        </div>
        {product.badge && (
          <span className={`c-bdg bdg-${product.badge}`}>
            {product.badge.toUpperCase()}
          </span>
        )}
        <div className="c-ov">
          <button
            className="qo-btn"
            onClick={(e) => {
              e.stopPropagation();
              onOrder(product);
            }}
          >
            Quick Order
          </button>
        </div>
      </div>
      <div className="c-info">
        <p className="c-cat">{product.cat}</p>
        <h3 className="c-nm">{product.name}</h3>
        <div className="c-ft">
          <span className="c-pr">{product.price}</span>
          <div className="c-szs">
            {product.sizes.slice(0, 3).map((s) => (
              <span key={s} className="c-sz">
                {s}
              </span>
            ))}
            {product.sizes.length > 3 && (
              <span className="c-sz">+{product.sizes.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Gallery Card ── */
export function GalleryCard({ product, onOrder, delay }) {
  return (
    <div
      className={`gc as`}
      style={{ animationDelay: `${Math.min(delay * 0.07, 0.55)}s` }}
      onClick={() => onOrder(product)}
    >
      <div className="gc-img">
        <div
          className="c-ii"
          style={{ background: product.grad, height: "100%" }}
        >
          <img
            src={product.images}
            alt={product.name}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          />
          <span className="c-ph" style={{ fontSize: "clamp(2rem,5vw,3.2rem)" }}>
            VOYC
          </span>
        </div>
        {product.badge && (
          <span className={`c-bdg bdg-${product.badge}`}>
            {product.badge.toUpperCase()}
          </span>
        )}
        <div className="c-ov">
          <button
            className="qo-btn"
            onClick={(e) => {
              e.stopPropagation();
              onOrder(product);
            }}
          >
            Order Now
          </button>
        </div>
      </div>
      <div className="gc-info">
        <p className="c-cat">{product.cat}</p>
        <p className="gc-nm">{product.name}</p>
        <p className="gc-pr">{product.price}</p>
      </div>
    </div>
  );
}
