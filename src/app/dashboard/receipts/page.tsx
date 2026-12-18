import ReceiptsTable from "@/components/receipts-table";
import { mockReceipts } from "@/lib/mock-data";

export default function Receipts() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Receipts</h1>
      <ReceiptsTable receipts={mockReceipts} />
    </div>
  );
}