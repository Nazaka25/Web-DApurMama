import { useState, createContext, useContext, useCallback } from 'react';

// ── Cart Context ──────────────────────────────────────────────────────────────
export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);   // [{ menu, quantity }]

  const addItem = useCallback((menu) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.menu.id === menu.id);
      if (exists) {
        return prev.map((i) =>
          i.menu.id === menu.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menu, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((menuId) => {
    setItems((prev) => prev.filter((i) => i.menu.id !== menuId));
  }, []);

  const updateQty = useCallback((menuId, qty) => {
    if (qty < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.menu.id === menuId ? { ...i, quantity: qty } : i))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems  = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice  = items.reduce((s, i) => s + i.menu.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
