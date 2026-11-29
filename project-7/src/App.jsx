import { useMemo, useState } from "react";
import { products } from "./data/products.js";
import { WishlistProvider, useWishlist } from "./context/WishlistContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FilterBar from "./components/FilterBar.jsx";
import ProductList from "./components/ProductList.jsx";
import Footer from "./components/Footer.jsx";

const defaultFilters = {
  search: "",
  category: "All",
  sort: "featured",
  minPrice: "",
  maxPrice: "",
  inStockOnly: false,
};

const sorters = {
  featured: () => 0,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "rating-desc": (a, b) => b.rating - a.rating,
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
  "name-asc": (a, b) => a.name.localeCompare(b.name),
};

const Catalog = () => {
  const { ids } = useWishlist();
  const [filters, setFilters] = useState(defaultFilters);
  const [showWishlist, setShowWishlist] = useState(false);

  const visible = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const min = filters.minPrice === "" ? -Infinity : Number(filters.minPrice);
    const max = filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);

    return products
      .filter((p) => !showWishlist || ids.includes(p.id))
      .filter(
        (p) => filters.category === "All" || p.category === filters.category,
      )
      .filter((p) => !filters.inStockOnly || p.inStock)
      .filter((p) => p.price >= min && p.price <= max)
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .sort(sorters[filters.sort]);
  }, [filters, showWishlist, ids]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar
        search={filters.search}
        onSearch={(search) => setFilters({ ...filters, search })}
        showWishlist={showWishlist}
        onToggleWishlist={() => setShowWishlist((v) => !v)}
      />
      <Hero
        category={filters.category}
        onCategory={(category) => setFilters({ ...filters, category })}
      />
      <main className="mx-auto max-w-6xl space-y-5 px-4 py-8">
        <FilterBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(defaultFilters)}
        />
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {showWishlist ? "Wishlist: " : ""}
          {visible.length} product{visible.length === 1 ? "" : "s"}
        </p>
        <ProductList items={visible} />
      </main>
      <Footer />
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <WishlistProvider>
      <Catalog />
    </WishlistProvider>
  </ThemeProvider>
);
export default App;
