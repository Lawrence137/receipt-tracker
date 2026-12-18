import { mockReceipts } from "@/lib/mock-data";
import { CATEGORIES } from "@/lib/types";
import { formatMoney } from "@/lib/format";

export default function Overview() {
  const byCategory = CATEGORIES.map((category) => ({
    category,
    total: mockReceipts
      .filter((r) => r.category === category)
      .reduce((sum, r) => sum + r.amount, 0),
  }))
    .filter((c) => c.total > 0)
    .sort((a, b) => b.total - a.total);

  const grandTotal = byCategory.reduce((sum, c) => sum + c.total, 0);
  const max = byCategory[0]?.total ?? 1;

  const stats = [
    { label: "Total spend", value: formatMoney(grandTotal, "KES") },
    { label: "Receipts", value: String(mockReceipts.length) },
    { label: "Top category", value: byCategory[0]?.category ?? "None" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold">Overview</h1>
      <p className="mt-1 text-slate-600">Sample data for now. Real numbers come later.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 max-w-2xl rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">Spending by category</h2>
        <ul className="mt-4 space-y-3">
          {byCategory.map((c) => (
            <li key={c.category}>
              <div className="flex justify-between text-sm">
                <span>{c.category}</span>
                <span className="text-slate-500">{formatMoney(c.total, "KES")}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-emerald-500"
                  style={{ width: `${(c.total / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}