import ProductCard from "./ProductCard.jsx";

const ProductList = ({ items }) => {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-600 dark:text-slate-400">
        No products match your filters.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};
export default ProductList;
