import { useEffect, useRef, useState } from "react";
import "./Header.css";
import logo from "../assets/logo.jpeg";
import { inr, SHIRTS } from "../data.js";
import { ProductImage } from "./ProductImage.jsx";

export default function Header({ go, cartCount, wishCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchTriggerRef = useRef(null);
  const searchInputRef = useRef(null);
  const popularSearches = ["Men", "Women", "Kids", "New Born"];

  useEffect(() => {
    if (!searchOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    searchInputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      searchTriggerRef.current?.focus();
    };
  }, [searchOpen]);

  const links = [
    {
      label: "Men",
      items: [
        "Shirts",
        "T-Shirts",
        "Kurtas",
        "Ethnic Wear",
        "Jeans",
        "Trousers",
      ],
    },
    {
      label: "Women",
      items: [
        "Sarees",
        "Suits & Sets",
        "Kurtas",
        "Lehengas",
        "Dresses",
        "Tunics",
        "Unstitched Materials",
      ],
    },
    {
      label: "Kids",
      items: ["Boys", "Girls", "Kids Sets", "Kurtas", "Dresses", "Casual Wear"],
    },
    {
      label: "New Born",
      items: ["Bodysuits", "Rompers", "Newborn Sets", "Caps", "Socks"],
    },
    { label: "New In", items: ["Latest Arrivals", "Trending Styles", "Festive Collection"] },
    { label: "Collections", items: ["Wedding", "Festive", "Everyday", "Party Wear"] },
    { label: "Sale", items: ["View All Sale Styles"] },
  ];
  const categoryLabels = ["Men", "Women", "Kids", "New Born"];
  const categoryPath = (label) =>
    categoryLabels.includes(label)
      ? `/products?category=${encodeURIComponent(label)}`
      : "/products?all=1";
  const navigate = (path) => {
    setMenuOpen(false);
    setActiveMenu(null);
    setSearchOpen(false);
    setSearchQuery("");
    go(path);
  };
  const searchResults = searchQuery.trim()
    ? SHIRTS.filter((shirt) =>
      `${shirt.name} ${shirt.type} ${shirt.color.name}`
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase()),
    )
    : [];
  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };
  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) navigate(`/products?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="header">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <button
          className="brand-lockup"
          onClick={() => navigate("/")}
          aria-label="Raja Garments home"
        >
          <img className="brand-logo" src={logo} alt="" />
        </button>
        <nav
          id="main-navigation"
          className={`main-nav${menuOpen ? " open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="nav-item">
            <button className="nav-trigger" onClick={() => navigate("/")}>
              Home
            </button>
          </div>
          {links.map((link) => (
            <div className={`nav-item${activeMenu === link.label ? " expanded" : ""}`} key={link.label}>
              <button
                className="nav-trigger"
                aria-expanded={activeMenu === link.label}
                aria-haspopup="true"
                onClick={() => setActiveMenu(activeMenu === link.label ? null : link.label)}
              >
                {link.label}
              </button>
              <div className="nav-dropdown">
                <span className="nav-dropdown-title">Shop {link.label}</span>
                {link.items.map((item) => (
                  <button key={item} onClick={() => navigate(categoryPath(link.label))}>{item}</button>
                ))}
                <button className="nav-view-all" onClick={() => navigate(categoryPath(link.label))}>
                  View all styles <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <button
            ref={searchTriggerRef}
            className="icon-btn search-trigger"
            onClick={() => {
              setSearchOpen((open) => !open);
              setSearchQuery("");
              setMenuOpen(false);
              setActiveMenu(null);
            }}
            aria-label={searchOpen ? "Close product search" : "Search products"}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.4" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </button>
          <button
            className={`icon-btn wishlist-trigger${wishCount > 0 ? " has-items" : ""}`}
            onClick={() => navigate("/wishlist")}
            aria-label={wishCount > 0 ? `Open wishlist, ${wishCount} items` : "Open wishlist"}
          >
            <svg className="wishlist-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z" />
            </svg>
            {wishCount > 0 && <i className="badge">{wishCount}</i>}
          </button>
          <button
            className="icon-btn cart-trigger"
            onClick={() => navigate("/cart")}
            aria-label={cartCount > 0 ? `Open cart, ${cartCount} items` : "Open cart"}
          >
            <svg className="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l1.2 12H3.8L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {cartCount > 0 && <i className="badge">{cartCount}</i>}
          </button>
        </div>
        {searchOpen && (
          <div
            className="search-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeSearch();
            }}
          >
            <section
              className="header-search-panel"
              id="header-search-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Search products"
            >
              <div className="header-search-heading">
                <div>
                  <span>SEARCH THE COLLECTION</span>
                  <small>Find styles by name, type, or colour</small>
                </div>
                <button
                  className="search-close"
                  type="button"
                  aria-label="Close search"
                  onClick={closeSearch}
                >
                  ×
                </button>
              </div>
              <form className="header-search-form" role="search" onSubmit={submitSearch}>
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search products, categories, colours..."
                  aria-label="Search products"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                <button type="submit" aria-label="See all search results">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10.8" cy="10.8" r="6.4" />
                    <path d="m15.5 15.5 5 5" />
                  </svg>
                </button>
              </form>
              {searchQuery.trim() ? (
                searchResults.length > 0 ? (
                  <>
                    <div className="header-search-section-title">
                      {searchResults.length} matching {searchResults.length === 1 ? "style" : "styles"}
                    </div>
                    <div className="header-search-results" aria-label="Matching products">
                      {searchResults.slice(0, 6).map((item) => (
                        <button
                          className="header-search-result"
                          key={item.id}
                          onClick={() => navigate(`/products/${item.id}`)}
                        >
                          <div className="header-search-art" aria-hidden="true">
                            <ProductImage src={item.image} alt="" />
                          </div>
                          <span className="header-search-result-info">
                            <b>{item.name}</b>
                            <small>{item.type} · {item.color.name}</small>
                          </span>
                          <strong>{inr(item.price)}</strong>
                        </button>
                      ))}
                    </div>
                    <button className="header-search-view-all" onClick={submitSearch}>
                      View all {searchResults.length} results <span aria-hidden="true">→</span>
                    </button>
                  </>
                ) : (
                  <div className="header-search-empty-state">
                    <strong>No styles found for “{searchQuery.trim()}”</strong>
                    <span>Try a product type, colour, or a shorter search.</span>
                    <button onClick={() => navigate("/products?all=1")}>Browse all products</button>
                  </div>
                )
              ) : (
                <div className="header-search-suggestions">
                  <span className="header-search-section-title">POPULAR SEARCHES</span>
                  <div>
                    {popularSearches.map((term) => (
                      <button key={term} onClick={() => setSearchQuery(term)}>
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </header>
  );
}
