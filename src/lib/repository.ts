import type { Receipt } from "./types";

export type NewReceipt = Omit<Receipt, "id">;

export interface ReceiptRepository {
  list(): Promise<Receipt[]>;
  add(input: NewReceipt): Promise<Receipt>;
  remove(id: number): Promise<void>;
}