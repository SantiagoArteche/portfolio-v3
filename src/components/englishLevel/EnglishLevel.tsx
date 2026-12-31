import type { Language } from "../../Context";
import { FiArrowUpRight } from "react-icons/fi";
export const EnglishLevel = ({ language }: { language: Language }) => (
  <a
    className="card stat english [&>strong]:text-mint"
    href="https://cert.efset.org/en/1Yr129"
    target="_blank"
    rel="noreferrer"
  >
    <FiArrowUpRight className="arrow" />
    <strong>C2</strong>
    {language === "ES" ? "Nivel de inglés" : "English level"}
  </a>
);
