import { notFound } from "next/navigation";
import EditReceipt from "@/components/edit-receipt";

export default async function EditReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) notFound();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Edit receipt</h1>
      <div className="mt-6 max-w-md">
        <EditReceipt id={numericId} />
      </div>
    </div>
  );
}