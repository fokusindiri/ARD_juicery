"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, ProductItem, ProductVariant } from "@/types/store";
import { getProductDisplayName, isProductOrderable } from "@/lib/format";

const STORAGE_KEY = "ard_juicery_cart_v1";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isHydrated: boolean;
  isDrawerOpen: boolean;
  toastMessage: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (
    product: ProductItem,
    quantity?: number,
    variant?: ProductVariant
  ) => boolean;
  updateQuantity: (cartKey: string, nextQty: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Baca localStorage hanya di client setelah mount untuk mencegah hydration mismatch
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Abaikan error storage (misal mode private/restricted)
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Simpan perubahan keranjang ke localStorage setelah hydrated
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan error kuota storage
    }
  }, [items, isHydrated]);

  // Auto-dismiss feedback toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (product: ProductItem, quantity = 1, variant?: ProductVariant): boolean => {
      if (!isProductOrderable(product)) {
        return false;
      }

      const unitPrice =
        variant && typeof variant.price === "number"
          ? variant.price
          : product.price;

      if (typeof unitPrice !== "number" || unitPrice <= 0) {
        return false;
      }

      const cartKey = variant ? `${product.id}__${variant.id}` : product.id;
      const displayName = getProductDisplayName(product);

      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.cartKey === cartKey);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            slotNumber: product.slotNumber,
            productName: displayName,
            category: product.category,
            variantId: variant?.id,
            variantLabel: variant?.label,
            unitPrice,
            quantity,
            image: product.image,
          },
        ];
      });

      const variantSuffix = variant ? ` (${variant.label})` : "";
      setToastMessage(`${displayName}${variantSuffix} ditambahkan ke keranjang.`);
      return true;
    },
    []
  );

  const updateQuantity = useCallback((cartKey: string, nextQty: number) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: nextQty } : item
      )
    );
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      isHydrated,
      isDrawerOpen,
      toastMessage,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      dismissToast: () => setToastMessage(null),
    }),
    [
      items,
      totalItems,
      subtotal,
      isHydrated,
      isDrawerOpen,
      toastMessage,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart harus digunakan di dalam CartProvider");
  }
  return ctx;
}
