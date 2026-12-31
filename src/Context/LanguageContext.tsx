import { createContext, useState, type PropsWithChildren } from "react";

export type Language = "ES" | "EN";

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
  const [language, setLanguage] = useState<Language>(
    localStorage.getItem("language") === JSON.stringify("ES") ? "EN" : "ES"
  );

  const changeLanguage = () => {
    setLanguage(language === "ES" ? "EN" : "ES");
    localStorage.setItem("language", JSON.stringify(language));
  };
  const data = { changeLanguage, language };

  return (
    <LanguageContext.Provider value={data}>{children}</LanguageContext.Provider>
  );
};
