import { createContext, useState, type PropsWithChildren } from "react";

import type { Language } from "../languages";
export type { Language } from "../languages";

export const LanguageContext = createContext<{
  language: Language;
  changeLanguage: () => void;
}>({
  language: "ES",
  changeLanguage: () => {
    throw new Error("Missing LanguageContextProvider");
  },
});

export const LanguageContextProvider = ({ children }: PropsWithChildren) => {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem("language");
    // Older versions stored the previous language as a JSON string.
    return stored === "EN" || stored === JSON.stringify("ES") ? "EN" : "ES";
  });

  const changeLanguage = () => {
    const next = language === "ES" ? "EN" : "ES";
    setLanguage(next);
    localStorage.setItem("language", next);
  };
  const data = { changeLanguage, language };

  return (
    <LanguageContext.Provider value={data}>{children}</LanguageContext.Provider>
  );
};
