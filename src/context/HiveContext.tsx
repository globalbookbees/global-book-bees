"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Book } from "@/lib/books";

interface HiveContextType {
  hiveItems: Book[];
  addToHive: (book: Book) => void;
  removeFromHive: (id: number) => void;
  isInHive: (id: number) => boolean;
}

const HiveContext = createContext<HiveContextType | undefined>(undefined);

export function HiveProvider({ children }: { children: React.ReactNode }) {
  const [hiveItems, setHiveItems] = useState<Book[]>([]);

  /* Load from localStorage */
  useEffect(() => {
    const stored = localStorage.getItem("hive");
    if (stored) setHiveItems(JSON.parse(stored));
  }, []);

  /* Save to localStorage */
  useEffect(() => {
    localStorage.setItem("hive", JSON.stringify(hiveItems));
  }, [hiveItems]);

  const addToHive = (book: Book) => {
    setHiveItems((prev) =>
      prev.find((item) => item.id === book.id) ? prev : [...prev, book]
    );
  };

  const removeFromHive = (id: number) => {
    setHiveItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isInHive = (id: number) => {
    return hiveItems.some((item) => item.id === id);
  };

  return (
    <HiveContext.Provider
      value={{ hiveItems, addToHive, removeFromHive, isInHive }}
    >
      {children}
    </HiveContext.Provider>
  );
}

export function useHive() {
  const context = useContext(HiveContext);
  if (!context) throw new Error("useHive must be used within HiveProvider");
  return context;
}
