import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { translations, Language, BaseLanguage, LANGUAGE_OPTIONS } from "./translations";

type TranslationType = (typeof translations)[BaseLanguage];

const supportedLanguageSet = new Set<Language>(LANGUAGE_OPTIONS.map((item) => item.code));

function toBaseLanguage(language: Language): BaseLanguage {
  return language === "hi" ? "hi" : "en";
}

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
  languages: typeof LANGUAGE_OPTIONS;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("bioswarn_language");
    if (saved && supportedLanguageSet.has(saved as Language)) {
      return saved as Language;
    }

    return "en";
  });

  useEffect(() => {
    localStorage.setItem("bioswarn_language", language);
    document.documentElement.lang = toBaseLanguage(language);
    document.documentElement.dir = "ltr";
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t: translations[toBaseLanguage(language)], languages: LANGUAGE_OPTIONS }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
