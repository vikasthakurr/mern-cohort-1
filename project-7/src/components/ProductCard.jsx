import { useWishlist } from "../context/WishlistContext.jsx";

const ProductCard = ({ product }) => {
  const { has, toggle } = useWishlist();
  const wished = has(product.id);

  return (
    <article className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 transition hover:shadow-md">
      <button
        onClick={() => toggle(product.id)}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={wished}
        className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-lg transition ${
          wished
            ? "bg-rose-500 text-white"
            : "bg-slate-100 text-slate-400 hover:text-rose-500 dark:bg-slate-700"
        }`}
      >
        {wished ? "♥" : "♡"}
      </button>

      <div className="flex h-28 items-center justify-center rounded-lg bg-slate-50 text-6xl dark:bg-slate-700">
        {product.emoji}
      </div>

      <span className="mt-3 text-xs font-medium uppercase tracking-wide text-indigo-500">
        {product.category}
      </span>
      <h3 className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{product.name}</h3>

      <div className="mt-2 flex flex-wrap gap-1">
        {product.tags.map((t) => (
          <span
            key={t}
            className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-700 dark:text-slate-300"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between pt-4">
        <span className="text-lg font-bold text-slate-900 dark:text-white">
          ${product.price.toFixed(2)}
        </span>
        <span className="text-sm text-amber-500">
          ★ {product.rating.toFixed(1)}
        </span>
      </div>
      <span
        className={`mt-1 text-xs font-medium ${
          product.inStock ? "text-emerald-600" : "text-red-500"
        }`}
      >
        {product.inStock ? "In stock" : "Out of stock"}
      </span>
    </article>
  );
};
export default ProductCard;
