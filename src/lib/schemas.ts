import { z } from "zod";
import { CATEGORIES, CURRENCIES } from "./types";

export const receiptFormSchema = z.object({
  merchant: z.string().trim().min(1, "Merchant is required").max(120, "Too long"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date"),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  currency: z.enum(CURRENCIES),
  category: z.enum(CATEGORIES),
});

export const storedReceiptsSchema = z.array(
  receiptFormSchema.extend({ id: z.number().int() })
);