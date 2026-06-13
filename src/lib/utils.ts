import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function detectLanguage(text: string): "en" | "ur" | "roman-ur" {
  const urduScript = /[\u0600-\u06FF]/;
  // Roman Urdu grammar/connective words only — not English civic terms
  const romanUrduWords =
    /\b(mera|meri|mere|hai|nahi|nahin|kya|kaise|kab|kahan|ho\s+gaya|ho\s+raha|hua|gaya|karta|karti|chahta|chahti|masla|shikayat|bijli|paani|tankhwa|naukri|zameen|khoya|mein|se|ko|ka|ki|ke|par|aur|ya|lekin|magar|bhi|ab|kal|aaj|barah|karam|shukriya|mohtaram|darkhwast)\b/i;

  if (urduScript.test(text)) return "ur";
  if (romanUrduWords.test(text)) return "roman-ur";
  return "en";
}

export function downloadText(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
