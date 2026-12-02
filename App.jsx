import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import CartPage from "./pages/CartPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListingPage from "./pages/ListingPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import WishlistPage from "./pages/WishlistPage.jsx";
import { SHIRTS } from "./data.js";

function getPage(path) {
  if (path === "/cart") return "cart";
  if (path === "/wishlist") return "wishlist";
  if (path.startsWith("/products/")) return "product";
  if (path === "/products") return "products";
  return "home";
}

export default function App() {
  const [path, setPath] = useState(
    `${window.location.pathname}${window.location.search}`,
  );
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const handlePopState = () =>
      setPath(`${window.location.pathname}${window.location.search}`);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextPath) => {
    if (nextPath === path) return;
    window.history.pushState({}, "", nextPath);
    setPath(`${window.location.pathname}${window.location.search}`);
    window.scrollTo(0, 0);
  };

  const pathname = path.split("?")[0];
  const searchParams = new URLSearchParams(path.split("?")[1] || "");
  const searchQuery = searchParams.get("q") || "";
  const showAllProducts = searchParams.get("all") === "1";
  const selectedCategory = searchParams.get("category") || "";
  const initialSort = searchParams.get("sort") || "";
  const page = getPage(pathname);
  const productId = Number(pathname.split("/").pop());
  const product = SHIRTS.find((shirt) => shirt.id === productId) || SHIRTS[0];
  const wishlistItems = SHIRTS.filter((shirt) => wishlist.includes(shirt.id));

  const addToCart = (item) => {
    setCart((items) => [...items, { ...item, lineId: `${item.id}-${Date.now()}` }]);
  };

  const buyNow = (item) => {
    addToCart(item);
    navigate("/cart");
  };

  const toggleWishlist = (itemOrId) => {
    const itemId = typeof itemOrId === "number" ? itemOrId : itemOrId.id;
    setWishlist((items) =>
      items.includes(itemId)
        ? items.filter((id) => id !== itemId)
        : [...items, itemId],
    );
  };

  const updateCartQuantity = (lineId, quantity) => {
    setCart((items) =>
      items.map((item) =>
        item.lineId === lineId
          ? { ...item, quantity: Math.max(1, Math.min(10, quantity)) }
          : item,
      ),
    );
  };

  return (
    <div className="app">
      <Header
        go={navigate}
        cartCount={cart.reduce((count, item) => count + (item.quantity || 1), 0)}
        wishCount={wishlist.length}
      />
      {page === "home" && (
        <HomePage
          go={navigate}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
        />
      )}
      {page === "products" && (
        <ListingPage
          key={`${searchQuery}-${selectedCategory}-${showAllProducts}-${initialSort}`}
          go={navigate}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          initialQuery={searchQuery}
          initialCategory={selectedCategory}
          initialSort={initialSort}
        />
      )}
      {page === "product" && (
        <ProductPage
          key={product.id}
          item={product}
          go={navigate}
          addToCart={addToCart}
          buyNow={buyNow}
          isWishlisted={wishlist.includes(product.id)}
          toggleWishlist={() => toggleWishlist(product)}
        />
      )}
      {page === "cart" && (
        <CartPage
          items={cart}
          go={navigate}
          updateQuantity={updateCartQuantity}
          removeItem={(lineId) =>
            setCart((items) => items.filter((item) => item.lineId !== lineId))
          }
        />
      )}
      {page === "wishlist" && (
        <WishlistPage
          items={wishlistItems}
          go={navigate}
          removeItem={(id) =>
            setWishlist((items) => items.filter((itemId) => itemId !== id))
          }
        />
      )}
      <Footer go={navigate} />
    </div>
  );
}
