import type { Receipt } from "./types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type MonthTotal = { key: string; label: string; total: number };

// Totals for `count` consecutive months ending at the latest month that has data
export function monthlyTotals(rows: Receipt[], currency: string, count = 6): MonthTotal[] {
  const matching = rows.filter((r) => r.currency === currency);
  const keys = matching.map((r) => r.date.slice(0, 7)).sort();
  const latest = keys[keys.length - 1] ?? new Date().toISOString().slice(0, 7);

  let [year, month] = latest.split("-").map(Number);
  const result: MonthTotal[] = [];

  for (let i = 0; i < count; i++) {
    const key = `${year}-${String(month).padStart(2, "0")}`;
    const total = matching
      .filter((r) => r.date.startsWith(key))
      .reduce((sum, r) => sum + r.amount, 0);
    result.unshift({ key, label: `${MONTHS[month - 1]} ${String(year).slice(2)}`, total });

    month -= 1;
    if (month === 0) {
      month = 12;
      year -= 1;
    }
  }
  return result;
}