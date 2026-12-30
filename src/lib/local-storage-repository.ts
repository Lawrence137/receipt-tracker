import { mockReceipts } from "./mock-data";
import { storedReceiptsSchema } from "./schemas";
import type { ReceiptRepository } from "./repository";
import type { Receipt } from "./types";

const KEY = "risiti:receipts:v1";

function write(rows: Receipt[]) {
  // Throws if storage is full or blocked, so callers can show an error
  localStorage.setItem(KEY, JSON.stringify(rows));
}

function read(): Receipt[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) {
      // First visit: seed sample data so the demo isn't empty
      write(mockReceipts);
      return [...mockReceipts];
    }
    const parsed = storedReceiptsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export const localStorageRepository: ReceiptRepository = {
  async list() {
    return read();
  },
  async add(input) {
    const rows = read();
    const id = rows.reduce((max, r) => Math.max(max, r.id), 0) + 1;
    const created: Receipt = { id, ...input };
    write([created, ...rows]);
    return created;
  },
  async update(id, input) {
    const rows = read();
    const index = rows.findIndex((r) => r.id === id);
    if (index === -1) throw new Error("Receipt not found");
    const updated: Receipt = { id, ...input };
    rows[index] = updated;
    write(rows);
    return updated;
  },
  async remove(id) {
    write(read().filter((r) => r.id !== id));
  },
  async reset() {
    write(mockReceipts);
  },
  async clear() {
    write([]);
  },
};