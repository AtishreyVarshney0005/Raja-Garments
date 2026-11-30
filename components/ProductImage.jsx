export function ProductImage({ src, alt, className = "" }) {
  return (
    <div
      className={`product-image ${className}`.trim()}
      role={src ? undefined : "img"}
      aria-label={src ? undefined : `${alt} photo coming soon`}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <div className="product-image-placeholder" aria-hidden="true">
          <span className="product-image-monogram">RG</span>
          <span className="product-image-caption">Product photo coming soon</span>
        </div>
      )}
    </div>
  );
}
