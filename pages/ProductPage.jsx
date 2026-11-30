import { useState } from "react";
import { REVIEWS, discount, inr } from "../data.js";
import { ProductImage } from "../components/ProductImage.jsx";
import { Stars } from "../components/Reviews.jsx";

export default function ProductPage({ item, addToCart, isWishlisted, toggleWishlist, go }) {
  const [size, setSize] = useState(item.sizes.includes("M") ? "M" : item.sizes[0]);

  return (
    <main className="product-page">
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => go("/")}>Home</button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => go(`/products?category=${encodeURIComponent(item.category)}`)}
        >
          {item.category}
        </button>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{item.name}</span>
      </nav>
      <div className="product-layout">
        <div className="gallery">
          <ProductImage
            className="product-image-main"
            src={item.image}
            alt={item.name}
          />
        </div>
        <section className="product-info">
          <p className="product-category">RAJA GARMENTS <span>•</span> {item.category} COLLECTION</p>
          <h1 className="page-title">{item.name}</h1>
          {item.reviews > 0 && (
            <div className="product-rating">
              <Stars n={Math.round(item.rating)} />
              <span>{item.rating.toFixed(1)}</span>
              <span className="product-review-count">({item.reviews} reviews)</span>
            </div>
          )}
          {item.stockStatus && (
            <div className="product-status-badges">
              {item.stockStatus.map((status) => <span key={status}>{status}</span>)}
            </div>
          )}
          <div className="product-price-block">
            <div className="product-price-line">
              <p className="price">{inr(item.price)}</p>
              <s>{inr(item.mrp)}</s>
              <em>{discount(item)}% off</em>
            </div>
            <small>Inclusive of all taxes</small>
          </div>
          {item.description && (
            <section className="product-description" aria-labelledby="product-description-heading">
              <h2 id="product-description-heading">Description</h2>
              <p>{item.description}</p>
            </section>
          )}
          {item.productDetails && (
            <div className="product-color-option">
              <span>Select colour <strong>{item.productDetails.find(([label]) => label === "Colour")?.[1]}</strong></span>
              <span className="product-color-swatch" style={{ backgroundColor: item.color.hex }} aria-hidden="true" />
            </div>
          )}
          {!item.productDetails && <div className="product-highlights">
            <h2>Product highlights</h2>
            <ul>
              <li>From our {item.category.toLowerCase()} collection</li>
              <li>Available sizes: {item.sizes.join(", ")}</li>
              <li>Choose your size before adding to bag</li>
            </ul>
          </div>}
          <div className="row-title">
            <h2 className="label">Select size</h2>
            <a href="#size-chart" className="link">Size chart</a>
          </div>
          <div className="chips">
            {item.sizes.map((itemSize) => (
              <button
                key={itemSize}
                className={"chip sm round" + (itemSize === size ? " on" : "")}
                onClick={() => setSize(itemSize)}
              >{itemSize}</button>
            ))}
          </div>
          <div className="product-actions">
            <button className="primary wide" onClick={() => addToCart({ ...item, size })}>Add to bag <span aria-hidden="true">→</span></button>
            <button
              className={"wishlist-action" + (isWishlisted ? " on" : "")}
              onClick={toggleWishlist}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >{isWishlisted ? "♥" : "♡"}</button>
          </div>
          {(item.paymentMethods || item.returnPolicy) && (
            <div className="product-service-info">
              {item.paymentMethods?.map((method) => <span key={method}>{method}</span>)}
              {item.returnPolicy && <span>{item.returnPolicy}</span>}
            </div>
          )}
          <div className="product-accordions">
            <details open>
              <summary>Product details</summary>
              <dl>
                {item.productDetails
                  ? item.productDetails.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))
                  : (
                    <>
                      <div><dt>Collection</dt><dd>{item.category}</dd></div>
                      <div><dt>Style code</dt><dd>RG-{String(item.id).padStart(4, "0")}</dd></div>
                      <div><dt>Available sizes</dt><dd>{item.sizes.join(", ")}</dd></div>
                    </>
                  )}
              </dl>
            </details>
            <details id="size-chart">
              <summary>Size &amp; fit</summary>
              <p>{item.sizeFit || `Available sizes for this style: ${item.sizes.join(", ")}.`}</p>
            </details>
            <details>
              <summary>Wash care</summary>
              <p>{item.careInstructions || "Please follow the care instructions provided with the garment."}</p>
            </details>
            {item.manufacturer && (
              <details>
                <summary>More information</summary>
                <dl>
                  <div><dt>Manufactured and marketed by</dt><dd>{item.manufacturer}</dd></div>
                  <div><dt>Country of origin</dt><dd>{item.countryOfOrigin}</dd></div>
                </dl>
              </details>
            )}
          </div>
        </section>
      </div>
      {item.reviews > 0 && (
        <>
          <div className="row-title reviews-title">
            <h2 className="section-title">Customer reviews ({item.reviews})</h2>
            <b>{item.rating.toFixed(1)}/5</b>
          </div>
          <div className="reviews product-reviews">
            {REVIEWS.slice(2).map((review) => (
              <blockquote key={review.name} className="review">
                <b>{review.name}</b> <Stars n={review.stars} />
                <p>{review.text}</p>
              </blockquote>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
