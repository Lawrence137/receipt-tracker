"use client";

import { useState } from "react";
import { CATEGORIES, CURRENCIES, type Receipt } from "@/lib/types";
import { receiptFormSchema } from "@/lib/schemas";
import type { NewReceipt } from "@/lib/repository";

const inputClass = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";

type Props = {
  initial: Receipt;
  submitLabel: string;
  onSubmit: (data: NewReceipt) => Promise<void>;
};

export default function ReceiptForm({ initial, submitLabel, onSubmit }: Props) {
  const [form, setForm] = useState({
    merchant: initial.merchant,
    date: initial.date,
    amount: String(initial.amount),
    currency: initial.currency as string,
    category: initial.category as string,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  function update(field: string) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = receiptFormSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      await onSubmit(result.data);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <div>
        <label htmlFor="merchant" className="text-sm font-medium">Merchant</label>
        <input id="merchant" value={form.merchant} onChange={update("merchant")} className={inputClass} />
        {errors.merchant && <p className="mt-1 text-xs text-red-600">{errors.merchant}</p>}
      </div>
      <div>
        <label htmlFor="date" className="text-sm font-medium">Date</label>
        <input id="date" type="date" value={form.date} onChange={update("date")} className={inputClass} />
        {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <label htmlFor="amount" className="text-sm font-medium">Amount</label>
          <input id="amount" inputMode="decimal" value={form.amount} onChange={update("amount")} className={inputClass} />
          {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount}</p>}
        </div>
        <div>
          <label htmlFor="currency" className="text-sm font-medium">Currency</label>
          <select id="currency" value={form.currency} onChange={update("currency")} className={inputClass}>
            {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="category" className="text-sm font-medium">Category</label>
        <select id="category" value={form.category} onChange={update("category")} className={inputClass}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-lg bg-emerald-600 py-2.5 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}