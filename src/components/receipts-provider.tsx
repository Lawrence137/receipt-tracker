"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { repository } from "@/lib/repository-instance";
import type { NewReceipt } from "@/lib/repository";
import type { Receipt } from "@/lib/types";

type ReceiptsContextValue = {
  receipts: Receipt[];
  loaded: boolean;
  add: (input: NewReceipt) => Promise<Receipt>;
  remove: (id: number) => Promise<void>;
};

const ReceiptsContext = createContext<ReceiptsContextValue | null>(null);

const byDateDesc = (a: Receipt, b: Receipt) => b.date.localeCompare(a.date) || b.id - a.id;

export function ReceiptsProvider({ children }: { children: React.ReactNode }) {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    repository
      .list()
      .then((rows) => {
        if (active) setReceipts([...rows].sort(byDateDesc));
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const add = useCallback(async (input: NewReceipt) => {
    const created = await repository.add(input);
    setReceipts((prev) => [...prev, created].sort(byDateDesc));
    return created;
  }, []);

  const remove = useCallback(async (id: number) => {
    await repository.remove(id);
    setReceipts((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const value = useMemo(() => ({ receipts, loaded, add, remove }), [receipts, loaded, add, remove]);

  return <ReceiptsContext.Provider value={value}>{children}</ReceiptsContext.Provider>;
}

export function useReceipts() {
  const ctx = useContext(ReceiptsContext);
  if (!ctx) throw new Error("useReceipts must be used inside <ReceiptsProvider>");
  return ctx;
}