import { useWishlist } from "../context/WishlistContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Navbar = ({ search, onSearch, showWishlist, onToggleWishlist }) => {
  const { ids, clear } = useWishlist();
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-10 bg-[#2874f0] shadow-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5">
        <div className="shrink-0 leading-tight">
          <div className="text-xl font-bold italic text-white">WishKart</div>
          <div className="text-[11px] italic text-white">
            Explore <span className="font-semibold text-[#ffe500]">Plus ✦</span>
          </div>
        </div>

        <div className="flex flex-1 items-center rounded-sm bg-white shadow-sm">
          <input
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search for products, brands and more"
            className="w-full bg-transparent px-4 py-2 text-sm text-slate-800 outline-none"
          />
          <span className="px-3 text-[#2874f0]">🔍</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={
              isDark ? "Switch to light theme" : "Switch to dark theme"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg hover:bg-white/30"
          >
            {isDark ? "☀️" : "🌙"}
          </button>
          {ids.length > 0 && (
            <button
              onClick={clear}
              className="px-2 text-sm text-white/80 hover:text-white"
            >
              Clear
            </button>
          )}
          <button
            onClick={onToggleWishlist}
            className={`flex items-center gap-2 rounded-sm px-5 py-1.5 text-sm font-semibold transition ${
              showWishlist
                ? "bg-[#ffe500] text-slate-900"
                : "bg-white text-[#2874f0] hover:bg-slate-100"
            }`}
          >
            ♥ Wishlist
            <span className="rounded-full bg-[#ff6161] px-1.5 text-xs font-bold text-white">
              {ids.length}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
