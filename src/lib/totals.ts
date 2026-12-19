import type { Receipt } from "./types";

export function totalsByCurrency(rows: Receipt[]) {
  const totals: Record<string, number> = {};
  for (const r of rows) totals[r.currency] = (totals[r.currency] ?? 0) + r.amount;
  return totals;
}