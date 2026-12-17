const receipts = [
  { id: 1, merchant: "Naivas Supermarket", date: "2026-12-10", category: "Supplies", amount: "KES 3,420" },
  { id: 2, merchant: "Uber", date: "2026-12-09", category: "Transport", amount: "KES 1,150" },
  { id: 3, merchant: "Java House", date: "2026-12-07", category: "Meals", amount: "KES 980" },
];

export default function Receipts() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Receipts</h1>
      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Merchant</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {receipts.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3">{r.merchant}</td>
                <td className="px-4 py-3">{r.date}</td>
                <td className="px-4 py-3">{r.category}</td>
                <td className="px-4 py-3 text-right">{r.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}