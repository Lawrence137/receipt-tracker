"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, type Category } from "@/lib/types";
import { formatMoney } from "@/lib/format";
import { downloadCsv, toCsv } from "@/lib/csv";
import { totalsByCurrency } from "@/lib/totals";
import { useReceipts } from "@/components/receipts-provider";

export default function ReceiptsTable() {
  const { receipts, loaded, remove } = useReceipts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | Category>("All");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return receipts.filter(
      (r) =>
        (category === "All" || r.category === category) &&
        r.merchant.toLowerCase().includes(q)
    );
  }, [receipts, query, category]);

  const totalText =
    Object.entries(totalsByCurrency(filtered))
      .map(([currency, amount]) => formatMoney(amount, currency))
      .join(" · ") || "no total";

  async function handleDelete(id: number, merchant: string) {
    if (!window.confirm(`Delete the receipt from ${merchant}?`)) return;
    try {
      setError("");
      await remove(id);
    } catch {
      setError("Couldn't delete that receipt. Please try again.");
    }
  }

  if (!loaded) return <p className="mt-6 text-slate-500">Loading receipts...</p>;

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search merchant..."
          aria-label="Search merchant"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:max-w-xs"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as "All" | Category)}
          aria-label="Filter by category"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          onClick={() => downloadCsv("risiti-expenses.csv", toCsv(filtered))}
          disabled={filtered.length === 0}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50 sm:ml-auto"
        >
          Export CSV
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-600" role="alert">{error}</p>}

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Merchant</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 text-right font-medium">Amount</th>
              <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                  No receipts match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3">{r.merchant}</td>
                  <td className="px-4 py-3">{r.date}</td>
                  <td className="px-4 py-3">{r.category}</td>
                  <td className="px-4 py-3 text-right">{formatMoney(r.amount, r.currency)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(r.id, r.merchant)}
                      className="text-xs font-medium text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        {filtered.length} receipts · {totalText}
      </p>
    </div>
  );
}