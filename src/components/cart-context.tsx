"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type CartLine = { slug: string; qty: number };
export type CartAdded = { slug: string; qty: number };

type CartValue = {
  lines: CartLine[];
  count: number;
  added: CartAdded | null;
  add: (slug: string, qty?: number) => void;
  dismissAdded: () => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);
const KEY = "hs-cart";
const EVENT = "hs-cart-change";

function parse(raw: string): CartLine[] {
  try {
    const parsed = JSON.parse(raw) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line) => line && typeof line.slug === "string" && typeof line.qty === "number" && line.qty > 0,
    );
  } catch {
    return [];
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function read() {
  return localStorage.getItem(KEY) ?? "[]";
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVENT));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const lines = useMemo(() => parse(raw), [raw]);
  const [added, setAdded] = useState<CartAdded | null>(null);

  const dismissAdded = useCallback(() => setAdded(null), []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      added,
      dismissAdded,
      add: (slug, qty = 1) => {
        const nextQty = Math.max(1, Math.min(99, qty));
        const existing = lines.find((line) => line.slug === slug);
        const next = existing
          ? lines.map((line) =>
              line.slug === slug ? { ...line, qty: Math.min(99, line.qty + nextQty) } : line,
            )
          : [...lines, { slug, qty: nextQty }];
        write(next);
        setAdded({ slug, qty: nextQty });
      },
      setQty: (slug, qty) => {
        write(
          qty <= 0
            ? lines.filter((line) => line.slug !== slug)
            : lines.map((line) => (line.slug === slug ? { ...line, qty } : line)),
        );
      },
      remove: (slug) => write(lines.filter((line) => line.slug !== slug)),
      clear: () => write([]),
    }),
    [lines, added, dismissAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
