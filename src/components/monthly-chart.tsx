"use client";

import { useMemo, useState } from "react";
import type { Currency, Receipt } from "@/lib/types";
import { monthlyTotals } from "@/lib/trends";
import { formatMoney } from "@/lib/format";

const compact = new Intl.NumberFormat("en-KE", { notation: "compact", maximumFractionDigits: 1 });

export default function MonthlyChart({ receipts }: { receipts: Receipt[] }) {
  const currencies = useMemo(() => Array.from(new Set(receipts.map((r) => r.currency))), [receipts]);
  const [selected, setSelected] = useState<Currency>("KES");
  const currency = currencies.includes(selected) ? selected : (currencies[0] ?? "KES");

  const data = useMemo(() => monthlyTotals(receipts, currency), [receipts, currency]);
  const max = Math.max(...data.map((m) => m.total), 1);

  return (
    <div className="mt-6 max-w-2xl rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Monthly spending ({currency})</h2>
        {currencies.length > 1 && (
          <select
            value={currency}
            onChange={(e) => setSelected(e.target.value as Currency)}
            aria-label="Chart currency"
            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm"
          >
            {currencies.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        )}
      </div>

      <div className="mt-4 flex h-48 items-stretch gap-3" role="img" aria-label={`Monthly spending in ${currency} for the last six months`}>
        {data.map((m) => (
          <div key={m.key} className="flex flex-1 flex-col" title={`${m.label}: ${formatMoney(m.total, currency)}`}>
            <span className="h-4 text-center text-[10px] text-slate-500">
              {m.total > 0 ? compact.format(m.total) : ""}
            </span>
            <div className="flex flex-1 items-end">
              <div
                className="w-full rounded-t bg-emerald-500"
                style={{ height: `${(m.total / max) * 100}%`, minHeight: m.total > 0 ? 4 : 0 }}
              />
            </div>
            <span className="mt-1 text-center text-xs text-slate-500">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}