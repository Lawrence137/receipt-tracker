"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ReceiptForm from "@/components/receipt-form";
import { useReceipts } from "@/components/receipts-provider";

export default function EditReceipt({ id }: { id: number }) {
  const { receipts, loaded, update } = useReceipts();
  const router = useRouter();
  const [error, setError] = useState("");

  if (!loaded) return <p className="text-slate-500">Loading...</p>;

  const receipt = receipts.find((r) => r.id === id);
  if (!receipt) {
    return (
      <p className="text-slate-600">
        That receipt doesn&apos;t exist.{" "}
        <Link href="/dashboard/receipts" className="font-medium text-emerald-700">Back to receipts</Link>
      </p>
    );
  }

  return (
    <>
      {error && <p className="mb-3 text-sm text-red-600" role="alert">{error}</p>}
      <ReceiptForm
        initial={receipt}
        submitLabel="Save changes"
        onSubmit={async (data) => {
          try {
            setError("");
            await update(id, data);
            router.push("/dashboard/receipts");
          } catch {
            setError("Couldn't save your changes. Please try again.");
          }
        }}
      />
    </>
  );
}