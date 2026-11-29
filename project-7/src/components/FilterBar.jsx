import { categories } from "../data/products.js";

const inputClass =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:focus:ring-indigo-500/40";

const FilterBar = ({ filters, onChange, onReset }) => {
  const set = (key) => (e) =>
    onChange({
      ...filters,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });

  return (
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:grid-cols-2 lg:grid-cols-5">
      <select
        value={filters.category}
        onChange={set("category")}
        className={inputClass}
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c === "All" ? "All categories" : c}
          </option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={set("sort")}
        className={inputClass}
      >
        <option value="featured">Sort: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
        <option value="newest">Newest first</option>
        <option value="name-asc">Name: A to Z</option>
      </select>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min="0"
          placeholder="Min $"
          value={filters.minPrice}
          onChange={set("minPrice")}
          className={`${inputClass} w-full`}
        />
        <input
          type="number"
          min="0"
          placeholder="Max $"
          value={filters.maxPrice}
          onChange={set("maxPrice")}
          className={`${inputClass} w-full`}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={set("inStockOnly")}
            className="h-4 w-4 accent-indigo-600"
          />
          In stock
        </label>
        <button
          onClick={onReset}
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
export default FilterBar;
