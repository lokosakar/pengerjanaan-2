'use client';
import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // ✅ 1. LOAD DATA (Hanya di Client Side untuk cegah Hydration Error)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedCart = localStorage.getItem('cartItems');
      if (storedCart) {
        try {
          setItems(JSON.parse(storedCart));
        } catch (error) {
          console.error("Gagal parsing cart data:", error);
          setItems([]);
        }
      }
      setIsInitialized(true); // Tandai bahwa data sudah dimuat
    }
  }, []);

  // ✅ 2. SAVE DATA (Hanya simpan jika sudah inisialisasi)
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('cartItems', JSON.stringify(items));
    }
  }, [items, isInitialized]);

  // ✅ 3. Add to Cart (Lebih Canggih: Bisa custom quantity)
  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === product.id);
      
      if (existing) {
        // Cek stok jika ada data stok (Opsional, biar gak minus)
        if (product.stock && existing.qty + quantity > product.stock) {
          return prevItems; // Atau throw error/notification
        }

        return prevItems.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + quantity } : i
        );
      }
      
      // Item baru
      return [...prevItems, { ...product, qty: quantity }];
    });
  }, []);

  // ✅ 4. Decrease Quantity (Kurangi 1, kalau 0 hapus)
  const removeFromCart = useCallback((id) => {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  // ✅ 5. Delete Item (BARU: Hapus item sepenuhnya, misal tombol sampah)
  const deleteItem = useCallback((id) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }, []);

  // ✅ 6. Clear Cart
  const clearCart = useCallback(() => {
    setItems([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cartItems');
    }
  }, []);

  // ✅ 7. Perhitungan Total (Pakai useMemo biar gak hitung ulang terus)
  const cartTotals = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.totalItems += item.qty;
        acc.totalPrice += item.price * item.qty;
        return acc;
      },
      { totalItems: 0, totalPrice: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        deleteItem, // Fitur baru diekspos
        clearCart,
        totalItems: cartTotals.totalItems,
        totalPrice: cartTotals.totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);