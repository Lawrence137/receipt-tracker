import type { Receipt } from "./types";

function escapeCell(value: string | number) {
  let text = String(value);
  // Stop spreadsheets from running cells that start with =, +, - or @ as formulas
  if (typeof value === "string" && /^[=+\-@]/.test(text)) text = "'" + text;
  return `"${text.replace(/"/g, '""')}"`;
}

export function toCsv(rows: Receipt[]) {
  const header = ["Date", "Merchant", "Category", "Amount", "Currency"];
  const body = rows.map((r) => [r.date, r.merchant, r.category, r.amount, r.currency]);
  return [header, ...body].map((row) => row.map(escapeCell).join(",")).join("\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}