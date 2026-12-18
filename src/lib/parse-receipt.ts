export type ParsedReceipt = { merchant: string; date: string; amount: string };

const NUMBER = /\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?/g;
const toNumber = (s: string) => parseFloat(s.replace(/,/g, ""));
const pad = (n: number) => String(n).padStart(2, "0");

function toIso(y: number, m: number, d: number) {
  if (m < 1 || m > 12 || d < 1 || d > 31) return "";
  return `${y}-${pad(m)}-${pad(d)}`;
}

export function parseReceiptText(text: string): ParsedReceipt {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);

  // Merchant: first line that contains real letters
  const merchant = lines.find((l) => /[A-Za-z]{3,}/.test(l)) ?? "";

  // Amount: prefer the last "total" line (ignoring subtotal), else the largest number
  let amount = 0;
  const totalLines = lines.filter((l) => /total/i.test(l) && !/sub\s*-?\s*total/i.test(l));
  for (const line of totalLines.reverse()) {
    const nums = line.match(NUMBER);
    if (nums) {
      amount = toNumber(nums[nums.length - 1]);
      break;
    }
  }
  if (!amount) {
    const all = (text.match(NUMBER) ?? []).map(toNumber).filter(Number.isFinite);
    amount = all.length ? Math.max(...all) : 0;
  }

  // Date: YYYY-MM-DD first, then DD/MM/YYYY (the common format in Kenya)
  let date = "";
  const ymd = text.match(/\b(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})\b/);
  const dmy = text.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})\b/);
  if (ymd) date = toIso(+ymd[1], +ymd[2], +ymd[3]);
  else if (dmy) date = toIso(+dmy[3], +dmy[2], +dmy[1]);

  return { merchant, date, amount: amount ? amount.toFixed(2) : "" };
}