import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nyxii-cart')) || []; }
    catch { return []; }
  });

  useEffect(() => localStorage.setItem('nyxii-cart', JSON.stringify(cart)), [cart]);
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nyxii-wishlist')) || []; }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem('nyxii-wishlist', JSON.stringify(wishlist)), [wishlist]);

  const addToCart = (product) => setCart(current => {
    const found = current.find(item => item.id === product.id);
    return found
      ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, quantity: 1 }];
  });
  const updateQuantity = (id, quantity) => setCart(current =>
    quantity <= 0 ? current.filter(item => item.id !== id)
      : current.map(item => item.id === id ? { ...item, quantity } : item));
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const toggleWishlist = (product) => setWishlist(current =>
    current.some(item => item.id === product.id)
      ? current.filter(item => item.id !== product.id)
      : [...current, product]);
  const isWishlisted = (id) => wishlist.some(item => item.id === id);
  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  return <CartContext.Provider value={{ cart, wishlist, addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, isWishlisted, itemCount, total }}>
    {children}
  </CartContext.Provider>;
}