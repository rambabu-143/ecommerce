import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../utils/index';

export interface CartItem extends Product {
  quantity: number;
}

interface AppContextType {
  cartItems: CartItem[];
  wishlistIds: string[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  cartTotal: number;
  cartCount: number;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  // Persist cart + wishlist
  useEffect(() => {
    (async () => {
      const savedCart = await AsyncStorage.getItem('cart');
      const savedWishlist = await AsyncStorage.getItem('wishlist');
      if (savedCart) setCartItems(JSON.parse(savedCart));
      if (savedWishlist) setWishlistIds(JSON.parse(savedWishlist));
    })();
  }, []);

  const saveCart = async (items: CartItem[]) => {
    await AsyncStorage.setItem('cart', JSON.stringify(items));
  };

  const saveWishlist = async (ids: string[]) => {
    await AsyncStorage.setItem('wishlist', JSON.stringify(ids));
  };

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      const updated = existing
        ? prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...product, quantity: 1 }];
      saveCart(updated);
      return updated;
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => {
      const updated = prev.filter((i) => i.id !== id);
      saveCart(updated);
      return updated;
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) { removeFromCart(id); return; }
    setCartItems((prev) => {
      const updated = prev.map((i) => i.id === id ? { ...i, quantity } : i);
      saveCart(updated);
      return updated;
    });
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id];
      saveWishlist(updated);
      return updated;
    });
  };

  const isInWishlist = (id: string) => wishlistIds.includes(id);

  const cartTotal = cartItems.reduce((sum, i) => {
    const price = parseFloat(i.price.replace('$', ''));
    return sum + price * i.quantity;
  }, 0);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const clearCart = () => {
    setCartItems([]);
    AsyncStorage.removeItem('cart');
  };

  return (
    <AppContext.Provider value={{
      cartItems, wishlistIds, addToCart, removeFromCart,
      updateQuantity, toggleWishlist, isInWishlist,
      cartTotal, cartCount, clearCart,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
