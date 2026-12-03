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
import AdminPage from "./pages/AdminPage.jsx";
import { DEFAULT_CAROUSEL_SLIDES } from "./homeCarousel.js";
import {
  getStorefrontCatalog,
  getStorefrontCarousel,
  saveAdminCarousel,
  saveAdminProducts,
} from "./adminApi.js";

const LOCAL_PRODUCTS_BY_ID = new Map(SHIRTS.map((product) => [product.id, product]));
const LOCAL_CAROUSEL_BY_ID = new Map(DEFAULT_CAROUSEL_SLIDES.map((slide) => [slide.id, slide]));

function resolveBundledProductImages(products) {
  return products.map((product) => {
    const localProduct = LOCAL_PRODUCTS_BY_ID.get(product.id);
    const image = product.image?.startsWith("/src/assets/")
      ? localProduct?.image || product.image
      : product.image;
    const images = Object.fromEntries(Object.entries(product.images || {}).map(([angle, source]) => [
      angle,
      source?.startsWith("/src/assets/")
        ? localProduct?.images?.[angle] || image
        : source,
    ]));
    return { ...product, image, ...(Object.keys(images).length ? { images } : {}) };
  });
}

function resolveBundledCarouselImages(slides) {
  return slides.map((slide) => {
    if (!slide.image?.startsWith("/src/assets/")) return slide;
    return { ...slide, image: LOCAL_CAROUSEL_BY_ID.get(slide.id)?.image || slide.image };
  });
}

function getPage(path) {
  if (path === "/admin") return "admin";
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
  const [products, setProducts] = useState(SHIRTS);
  const [carouselSlides, setCarouselSlides] = useState(DEFAULT_CAROUSEL_SLIDES);

  useEffect(() => {
    let active = true;
    Promise.all([getStorefrontCatalog(), getStorefrontCarousel()])
      .then(([catalog, slides]) => {
        if (!active) return;
        if (Array.isArray(catalog.products) && catalog.products.length) {
          setProducts(resolveBundledProductImages(catalog.products));
        }
        if (Array.isArray(slides) && slides.length) {
          setCarouselSlides(resolveBundledCarouselImages(slides));
        }
      })
      .catch((error) => console.error("Could not load storefront data from the backend.", error));

    return () => {
      active = false;
    };
  }, []);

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
  const saveProducts = async (nextProducts) => {
    const savedProducts = await saveAdminProducts(nextProducts);
    const resolvedProducts = resolveBundledProductImages(savedProducts);
    setProducts(resolvedProducts);
    return resolvedProducts;
  };
  const saveCarousel = async (nextSlides) => {
    if (nextSlides.length < 1 || nextSlides.length > 8) {
      throw new Error("The homepage carousel must contain between 1 and 8 images.");
    }
    const savedSlides = await saveAdminCarousel(nextSlides);
    const resolvedSlides = resolveBundledCarouselImages(savedSlides);
    setCarouselSlides(resolvedSlides);
    return resolvedSlides;
  };

  const pathname = path.split("?")[0];
  const searchParams = new URLSearchParams(path.split("?")[1] || "");
  const searchQuery = searchParams.get("q") || "";
  const showAllProducts = searchParams.get("all") === "1";
  const selectedCategory = searchParams.get("category") || "";
  const initialSort = searchParams.get("sort") || "";
  const page = getPage(pathname);
  const productId = Number(pathname.split("/").pop());
  const product = products.find((shirt) => shirt.id === productId) || products[0];
  const wishlistItems = products.filter((shirt) => wishlist.includes(shirt.id));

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

  if (page === "admin") {
    return (
      <AdminPage
        products={products}
        onProductsChange={saveProducts}
        carouselSlides={carouselSlides}
        onCarouselSlidesChange={saveCarousel}
        onProductsLoaded={(loadedProducts) => setProducts(resolveBundledProductImages(loadedProducts))}
        onCarouselLoaded={(loadedSlides) => setCarouselSlides(resolveBundledCarouselImages(loadedSlides))}
        go={navigate}
      />
    );
  }

  return (
    <div className="app">
      <Header
        go={navigate}
        products={products}
        cartCount={cart.reduce((count, item) => count + (item.quantity || 1), 0)}
        wishCount={wishlist.length}
      />
      {page === "home" && (
        <HomePage
          go={navigate}
          products={products}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          carouselSlides={carouselSlides}
        />
      )}
      {page === "products" && (
        <ListingPage
          key={`${searchQuery}-${selectedCategory}-${showAllProducts}-${initialSort}`}
          go={navigate}
          catalogProducts={products}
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
          products={products}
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
