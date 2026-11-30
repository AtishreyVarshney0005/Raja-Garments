import { inr } from "../data.js";
import { ProductImage } from "../components/ProductImage.jsx";
import { RemoveButton } from "../components/RemoveButton.jsx";

export default function CartPage({ items, go, removeItem }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="cart-page">
      <h1 className="page-title">Your cart <small>({items.length} items)</small></h1>
      {items.length === 0 ? (
        <div className="empty-state">
          <p>Your cart is waiting for something lovely.</p>
          <button className="primary" onClick={() => go("/products")}>Continue shopping</button>
        </div>
      ) : (
        <>
          <div className="line-items">
            {items.map((item) => (
              <article className="line-item" key={item.lineId}>
                <ProductImage src={item.image} alt={item.name} />
                <div>
                  <b>{item.name}</b>
                  <p>Size: {item.size} · Color: {item.color.name}</p>
                  <strong>{inr(item.price)}</strong>
                  <RemoveButton
                    label={`Remove ${item.name} from cart`}
                    onClick={() => removeItem(item.lineId)}
                  />
                </div>
              </article>
            ))}
          </div>
          <div className="cart-total"><span>Total</span><b>{inr(total)}</b></div>
          <button className="primary wide">Proceed to checkout</button>
        </>
      )}
    </main>
  );
}
