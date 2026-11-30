import logo from "../assets/logo.jpeg";
import "./Footer.css";

const shopLinks = [
  { label: "Home", path: "/" },
  { label: "All products", path: "/products?all=1" },
  { label: "Wishlist", path: "/wishlist" },
  { label: "Cart", path: "/cart" },
];

export default function Footer({ go }) {
  return (
    <footer className="store-footer">
      <div className="store-footer-feature-row">
        <section>
          <h2>Follow us</h2>
          <p>Stay connected for new arrivals and style inspiration.</p>
        </section>
        <section>
          <h2>Shop in-store</h2>
          <p>Visit Raja Garments in Sira, Karnataka.</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Raja+Garments+Sira+Karnataka"
            target="_blank"
            rel="noreferrer"
          >
            Find a store near you <span aria-hidden="true">→</span>
          </a>
        </section>
      </div>

      <div className="store-footer-main">
        <div className="store-footer-brand">
          <img src={logo} alt="" />
          <h2>Raja Garments</h2>
          <p>Traditional style for every generation.</p>
        </div>

        <nav className="store-footer-links" aria-label="Shop links">
          <h3>Shop</h3>
          {shopLinks.map((link) => (
            <button key={link.label} onClick={() => go(link.path)}>
              {link.label}
            </button>
          ))}
        </nav>

        <nav className="store-footer-links" aria-label="Explore links">
          <h3>Explore</h3>
          <a href="/#shop-by-heading">Shop by category</a>
          <a href="/#brand-story-heading">Our story</a>
        </nav>

        <div className="store-footer-visit">
          <h3>Visit us</h3>
          <p>Raja Garments<br />Sira, Karnataka</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Raja+Garments+Sira+Karnataka"
            target="_blank"
            rel="noreferrer"
          >
            Get directions <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="store-footer-bottom">
        <span>© {new Date().getFullYear()} Raja Garments. All rights reserved.</span>
        <span>Made with care in Sira, Karnataka.</span>
      </div>
    </footer>
  );
}
