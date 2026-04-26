import { useState } from "react";
import { useInView } from "../hooks/useInView";

export function ProductCard({ product, onOrder, index }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`product-card ${visible ? "visible" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOrder(product)}
    >
      <div className="product-card-image" data-color={product.color}>
        <div className="product-card-image-inner">
          <span className="product-card-logo" data-color={product.color}>
            VOYC
          </span>
        </div>

        {product.badge && (
          <span className="product-badge" data-badge={product.badge}>
            {product.badge.toUpperCase()}
          </span>
        )}

        <div className="product-card-hover-overlay">
          <button className="product-card-button">Quick Order</button>
        </div>
      </div>

      <div className="product-card-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-title">{product.name}</h3>
        <div className="product-details-row">
          <span className="product-price">{product.price}</span>
          <div className="product-sizes">
            {product.sizes.slice(0, 4).map((size) => (
              <span key={size} className="product-size-tag">
                {size}
              </span>
            ))}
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
