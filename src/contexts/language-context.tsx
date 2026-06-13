"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { UILanguage } from "@/lib/constants";

interface LanguageContextValue {
  language: UILanguage;
  setLanguage: (lang: UILanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<UILanguage>("en");

  const handleSetLanguage = useCallback((lang: UILanguage) => {
    setLanguage(lang);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
