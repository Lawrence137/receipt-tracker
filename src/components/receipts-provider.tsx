"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { repository } from "@/lib/repository-instance";
import type { NewReceipt } from "@/lib/repository";
import type { Receipt } from "@/lib/types";

type ReceiptsContextValue = {
  receipts: Receipt[];
  loaded: boolean;
  add: (input: NewReceipt) => Promise<Receipt>;
  update: (id: number, input: NewReceipt) => Promise<Receipt>;
  remove: (id: number) => Promise<void>;
  reset: () => Promise<void>;
  clear: () => Promise<void>;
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

  const update = useCallback(async (id: number, input: NewReceipt) => {
    const updated = await repository.update(id, input);
    setReceipts((prev) => prev.map((r) => (r.id === id ? updated : r)).sort(byDateDesc));
    return updated;
  }, []);

  const remove = useCallback(async (id: number) => {
    await repository.remove(id);
    setReceipts((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const reset = useCallback(async () => {
    await repository.reset();
    const rows = await repository.list();
    setReceipts([...rows].sort(byDateDesc));
  }, []);

  const clear = useCallback(async () => {
    await repository.clear();
    setReceipts([]);
  }, []);

  const value = useMemo(
    () => ({ receipts, loaded, add, update, remove, reset, clear }),
    [receipts, loaded, add, update, remove, reset, clear]
  );

  return <ReceiptsContext.Provider value={value}>{children}</ReceiptsContext.Provider>;
}

export function useReceipts() {
  const ctx = useContext(ReceiptsContext);
  if (!ctx) throw new Error("useReceipts must be used inside <ReceiptsProvider>");
  return ctx;
}