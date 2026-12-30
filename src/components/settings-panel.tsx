"use client";

import { useState } from "react";
import { useReceipts } from "@/components/receipts-provider";
import { downloadJson } from "@/lib/csv";

export default function SettingsPanel() {
  const { receipts, loaded, reset, clear } = useReceipts();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function run(action: () => Promise<void>, success: string) {
    setMessage("");
    setError("");
    try {
      await action();
      setMessage(success);
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  const card = "rounded-xl border border-slate-200 bg-white p-5";
  const button = "mt-3 rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50";

  return (
    <div className="mt-6 max-w-xl space-y-4">
      <div className={card}>
        <h2 className="font-semibold">Export your data</h2>
        <p className="mt-1 text-sm text-slate-600">Download every receipt as a JSON file.</p>
        <button
          onClick={() => downloadJson("risiti-backup.json", receipts)}
          disabled={!loaded || receipts.length === 0}
          className={`${button} bg-emerald-600 text-white hover:bg-emerald-700`}
        >
          Download JSON
        </button>
      </div>

      <div className={card}>
        <h2 className="font-semibold">Reset demo data</h2>
        <p className="mt-1 text-sm text-slate-600">Replace everything with the original sample receipts.</p>
        <button
          onClick={() => {
            if (window.confirm("Replace all receipts with the sample data?")) {
              run(reset, "Sample data restored.");
            }
          }}
          disabled={!loaded}
          className={`${button} border border-slate-300 hover:bg-slate-100`}
        >
          Reset to sample data
        </button>
      </div>

      <div className={card}>
        <h2 className="font-semibold text-red-700">Delete all data</h2>
        <p className="mt-1 text-sm text-slate-600">Permanently removes every receipt stored in this browser.</p>
        <button
          onClick={() => {
            if (window.confirm("Delete all receipts? This can't be undone.")) {
              run(clear, "All receipts deleted.");
            }
          }}
          disabled={!loaded}
          className={`${button} border border-red-300 text-red-700 hover:bg-red-50`}
        >
          Delete everything
        </button>
      </div>

      {message && <p className="text-sm text-emerald-700" role="status">{message}</p>}
      {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
    </div>
  );
}