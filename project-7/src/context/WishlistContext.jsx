import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage("wishlist:id", []);

  function toggle(id) {
    if (ids.includes(id)) {
      setIds(ids.filter((i) => i !== id));
    } else {
      setIds([...ids, id]);
    }
  }
  function remove(id) {
    setIds(ids.filter((i) => i !== id));
  }
  function clear() {
    setIds([]);
  }
  function has(id) {
    return ids.includes(id);
  }

  return (
    <WishlistContext.Provider value={{ ids, toggle, remove, clear, has }}>
      {children}
    </WishlistContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  return useContext(WishlistContext);
}
