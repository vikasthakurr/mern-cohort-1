import { categories } from "../data/products.js";

const icons = {
  All: "🛍️",
  Accessories: "🖱️",
  Audio: "🎧",
  Displays: "🖥️",
  Storage: "💾",
  Video: "📷",
  Wearables: "⌚",
};

const Hero = ({ category, onCategory }) => {
  return (
    <header className="bg-white dark:bg-slate-800">
      <div className="border-b border-slate-200 shadow-sm dark:border-slate-700">
        <ul className="mx-auto flex max-w-6xl justify-between gap-4 overflow-x-auto px-4 py-3">
          {categories.map((c) => (
            <li key={c}>
              <button
                onClick={() => onCategory(c)}
                className="flex min-w-16 flex-col items-center gap-1 text-sm font-medium"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl ${
                    category === c
                      ? "bg-[#2874f0]/15 ring-2 ring-[#2874f0]"
                      : "bg-slate-100 dark:bg-slate-700"
                  }`}
                >
                  {icons[c]}
                </span>
                <span
                  className={
                    category === c
                      ? "text-[#2874f0] dark:text-[#6da4ff]"
                      : "text-slate-800 dark:text-slate-200"
                  }
                >
                  {c}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center justify-between overflow-hidden rounded-sm bg-gradient-to-r from-[#2874f0] via-[#4a90ff] to-[#ffe500] px-8 py-10 text-white">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#ffe500]">
              Big Savings Days
            </p>
            <h1 className="mt-1 text-3xl font-extrabold sm:text-5xl">
              Top Tech Deals
            </h1>
            <p className="mt-2 text-sm text-white/90 sm:text-base">
              Headphones, keyboards, monitors &amp; more. Wishlist what you
              love.
            </p>
            <span className="mt-4 inline-block rounded-sm bg-[#fb641b] px-6 py-2 text-sm font-bold">
              Up to 40% off
            </span>
          </div>
          <div className="hidden text-8xl sm:block">🎧</div>
        </div>
      </div>
    </header>
  );
};
export default Hero;
