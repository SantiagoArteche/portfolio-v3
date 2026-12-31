import english from "./en-GB-language.json";
import spanish from "./es-AR-language.json";

const translations = { ES: spanish, EN: english };
export type Language = keyof typeof translations;
type TranslationKey = keyof typeof spanish | keyof typeof english;

export function translate(language: Language, key: TranslationKey) {
  return translations[language][key];
}
