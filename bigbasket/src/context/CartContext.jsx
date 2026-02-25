import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

const GST_PERCENT = 18;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Add product to cart (or increase qty if already there)
  const addToCart = (product) => {
    setItems((prev) => {
      const id = product.productId || product.ProductId;
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) =>
          i.id === id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id,
          name: product.productName || product.ProductName,
          price: Number(product.productPrice || product.ProductPrice),
          image: product.productImageUrl || product.ProductImageUrl || "",
          category: product.categoryName || product.CategoryName || "",
          qty: 1,
        },
      ];
    });
  };

  // Remove product entirely
  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Update quantity
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  };

  // Clear cart
  const clearCart = () => setItems([]);

  // Calculations
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gstAmount = Math.round((subtotal * GST_PERCENT) / 100);
  const grandTotal = subtotal + gstAmount;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        subtotal,
        gstAmount,
        gstPercent: GST_PERCENT,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
