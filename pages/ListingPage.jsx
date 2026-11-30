import { useMemo, useState } from "react";
import { COLORS, SHIRTS, discount, inr } from "../data.js";
import { ProductImage } from "../components/ProductImage.jsx";

const productCategories = [...new Set(SHIRTS.map((product) => product.category))];
const availableSizes = [...new Set(SHIRTS.flatMap((product) => product.sizes))];

export default function ListingPage({ go, initialQuery = "", initialCategory = "" }) {
  const [type, setType] = useState(initialCategory || "All");
  const [sort, setSort] = useState("popularity");
  const [query, setQuery] = useState(initialQuery);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggle = (values, setValues, value) =>
    setValues(values.includes(value)
      ? values.filter((item) => item !== value)
      : [...values, value]);

  const items = useMemo(() => {
    let filtered = SHIRTS.filter((shirt) =>
      (type === "All" || shirt.category === type) &&
      `${shirt.name} ${shirt.type} ${shirt.color.name}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );
    if (sizes.length) {
      filtered = filtered.filter((shirt) => shirt.sizes.some((size) => sizes.includes(size)));
    }
    if (colors.length) {
      filtered = filtered.filter((shirt) => colors.includes(shirt.color.name));
    }
    const sorters = {
      popularity: (a, b) => b.popularity - a.popularity,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
    };
    return [...filtered].sort(sorters[sort]);
  }, [type, sort, query, sizes, colors]);

  const filterCount = Number(sizes.length > 0) + Number(colors.length > 0);

  return (
    <main className="listing-page">
      <p className="eyebrow">RAJA GARMENTS · SIRA</p>
      <h1 className="page-title">
        {query ? `Search results for “${query}”` : type === "All" ? "Shop All Collections" : `${type} Collection`}{" "}
        <small>({items.length} items)</small>
      </h1>
      <input
        className="search input"
        placeholder="Search products, categories, colours..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          if (event.target.value.trim()) setType("All");
        }}
      />
      <div className="chips">
        {["All", ...productCategories].map((itemType) => (
          <button
            key={itemType}
            className={"chip" + (itemType === type ? " on" : "")}
            onClick={() => setType(itemType)}
          >
            {itemType === "All" ? "All products" : itemType}
          </button>
        ))}
      </div>
      <div className="toolbar">
        <button className="chip on" onClick={() => setFiltersOpen((open) => !open)}>
          Filters ({filterCount}) ≡
        </button>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort by">
          <option value="popularity">Sort by: Popularity</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      {filtersOpen && (
        <div className="filter-panel">
          <p>Size</p>
          <div className="chips">
            {availableSizes.map((size) => (
              <button
                key={size}
                className={"chip sm" + (sizes.includes(size) ? " on" : "")}
                onClick={() => toggle(sizes, setSizes, size)}
              >{size}</button>
            ))}
          </div>
          <p>Color</p>
          <div className="chips">
            {COLORS.map((color) => (
              <button
                key={color.name}
                className={"chip sm" + (colors.includes(color.name) ? " on" : "")}
                onClick={() => toggle(colors, setColors, color.name)}
              >{color.name}</button>
            ))}
          </div>
        </div>
      )}
      {(sizes.length > 0 || colors.length > 0) && (
        <div className="applied">
          {sizes.length > 0 && (
            <span className="tag">Size: {sizes.join(", ")} <button onClick={() => setSizes([])} aria-label="Clear size">×</button></span>
          )}
          {colors.length > 0 && (
            <span className="tag">Color: {colors.join(", ")} <button onClick={() => setColors([])} aria-label="Clear color">×</button></span>
          )}
        </div>
      )}
      {items.length === 0 ? (
        <p className="empty">No products match these filters. Clear a filter to see more.</p>
      ) : (
        <div className="grid">
          {items.map((shirt) => (
            <button key={shirt.id} className="card" onClick={() => go(`/products/${shirt.id}`)}>
              <ProductImage src={shirt.image} alt={shirt.name} />
              <b>{shirt.name}</b>
              <span>{inr(shirt.price)} <s>{inr(shirt.mrp)}</s> <em>{discount(shirt)}% off</em></span>
            </button>
          ))}
        </div>
      )}
      <button
        className="primary wide"
        onClick={() => {
          setType("All");
          setSizes([]);
          setColors([]);
          setQuery("");
        }}
      >
        Explore all products
      </button>
    </main>
  );
}
