import type { Category } from "./types";

const RULES: Record<Exclude<Category, "Other">, string[]> = {
  Meals: ["cafe", "café", "coffee", "restaurant", "java", "artcaffe", "kfc", "pizza", "burger", "bakery", "eatery"],
  Transport: ["uber", "bolt", "little cab", "taxi", "fuel", "petrol", "shell", "rubis", "parking", "matatu"],
  Supplies: ["supermarket", "naivas", "quickmart", "carrefour", "stationery", "hardware", "pharmacy"],
  Utilities: ["safaricom", "kenya power", "water", "airtel", "zuku", "internet", "fibre", "kplc"],
  Software: ["github", "figma", "notion", "google", "adobe", "microsoft", "vercel", "aws", "subscription"],
};

// Matches against the merchant name only, so receipt text like "TOTAL" can't mislead it
export function guessCategory(merchant: string): Category {
  const name = merchant.toLowerCase();
  for (const [category, keywords] of Object.entries(RULES)) {
    if (keywords.some((k) => name.includes(k))) return category as Category;
  }
  return "Other";
}