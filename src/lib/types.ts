export const CATEGORIES = ["Meals", "Transport", "Supplies", "Utilities", "Software", "Other"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CURRENCIES = ["KES", "USD"] as const;
export type Currency = (typeof CURRENCIES)[number];

export type Receipt = {
  id: number;
  merchant: string;
  date: string; // ISO format: YYYY-MM-DD
  category: Category;
  amount: number;
  currency: Currency;
};