"use client";

import { useEffect, useState } from "react";
import { createWorker } from "tesseract.js";
import { CATEGORIES, CURRENCIES } from "@/lib/types";
import { parseReceiptText } from "@/lib/parse-receipt";
import { receiptFormSchema } from "@/lib/schemas";
import { useRouter } from "next/navigation";
import { useReceipts } from "@/components/receipts-provider";
import { guessCategory } from "@/lib/categorize";

type Status = "idle" | "reading" | "done" | "error";
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

const inputClass = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";

export default function UploadForm() {
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    merchant: "",
    date: "",
    amount: "",
    currency: "KES",
    category: "Other",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();
  const { add } = useReceipts();  
  const [saving, setSaving] = useState(false);

  // Free the preview image from memory when it changes or the page unmounts
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrors({});

    if (!file.type.startsWith("image/")) {
      setStatus("error");
      setMessage("Please choose an image file.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setStatus("error");
      setMessage("That image is over 10 MB. Try a smaller one.");
      return;
    }

    setPreview(URL.createObjectURL(file));
    setStatus("reading");
    setProgress(0);
    setMessage("");

    try {
      const worker = await createWorker("eng", 1, {
        logger: (m) => {
          if (m.status === "recognizing text") setProgress(Math.round(m.progress * 100));
        },
      });
      const { data } = await worker.recognize(file);
      await worker.terminate();

      const parsed = parseReceiptText(data.text);
      setForm((f) => ({ ...f, ...parsed, category: guessCategory(parsed.merchant) }));
      setStatus("done");
    } catch {
      setStatus("error");
      setMessage("Couldn't read that image. You can fill in the details manually.");
    }
  }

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
    await add(result.data);
    router.push("/dashboard/receipts");
  } catch {
    setStatus("error");
    setMessage("Couldn't save the receipt. Please try again.");
    setSaving(false);
  }
}

  return (
    <div className="mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="receipt-file"
          className="flex h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-white text-center hover:border-emerald-400"
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Receipt preview" className="h-full w-full object-contain" />
          ) : (
            <>
              <span className="font-medium">Tap to add a receipt photo</span>
              <span className="mt-1 text-sm text-slate-500">Camera or gallery, up to 10 MB</span>
            </>
          )}
        </label>
        <input id="receipt-file" type="file" accept="image/*" onChange={handleFile} className="sr-only" />

        {status === "reading" && (
          <div className="mt-3" role="status">
            <p className="text-sm text-slate-600">Reading receipt... {progress}%</p>
            <div className="mt-1 h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-1 text-xs text-slate-400">The first scan downloads language data and takes longer.</p>
          </div>
        )}
        {status === "done" && (
          <p className="mt-3 text-sm text-emerald-700">Done. Please check the details before saving.</p>
        )}
        {status === "error" && <p className="mt-3 text-sm text-red-600">{message}</p>}
      </div>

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
  {saving ? "Saving..." : "Save receipt"}
</button>


      </form>
    </div>
  );
}