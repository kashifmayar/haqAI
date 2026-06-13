"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { LANGUAGE_LABELS, type UILanguage } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={cn("flex items-center gap-1 rounded-lg border bg-white p-1", className)}>
      <Globe className="ml-2 h-4 w-4 text-gray-400" aria-hidden />
      {(Object.keys(LANGUAGE_LABELS) as UILanguage[]).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          className={cn(
            "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
            language === lang
              ? "bg-haq-green text-white"
              : "text-gray-600 hover:bg-gray-100"
          )}
          aria-pressed={language === lang}
        >
          {LANGUAGE_LABELS[lang]}
        </button>
      ))}
    </div>
  );
}
