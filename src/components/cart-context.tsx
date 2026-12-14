"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type CartLine = { slug: string; qty: number };

type CartValue = {
  lines: CartLine[];
  count: number;
  notice: string | null;
  add: (slug: string, qty?: number, notice?: string) => void;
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
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<number | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 2400);
  }, []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      notice,
      add: (slug, qty = 1, message) => {
        const existing = lines.find((line) => line.slug === slug);
        const next = existing
          ? lines.map((line) => (line.slug === slug ? { ...line, qty: line.qty + qty } : line))
          : [...lines, { slug, qty }];
        write(next);
        if (message) showNotice(message);
      },
      setQty: (slug, qty) => {
        write(qty <= 0 ? lines.filter((line) => line.slug !== slug) : lines.map((line) => (line.slug === slug ? { ...line, qty } : line)));
      },
      remove: (slug) => write(lines.filter((line) => line.slug !== slug)),
      clear: () => write([]),
    }),
    [lines, notice, showNotice],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {notice ? (
        <div role="status" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm text-white shadow-lg">
          {notice}
        </div>
      ) : null}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
