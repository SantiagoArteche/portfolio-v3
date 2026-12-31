import { FiArrowUpRight } from "react-icons/fi";
import { FiAward } from "react-icons/fi";
import type { Language } from "../../Context";
export const Certificate = ({ language }: { language: Language }) => {
  return (
    <a
      className="card tile certificate"
      href="https://pub.coderhouse.com/legacy-certificates/65d0e50a43a4672c7f43f81c?lang=es"
      target="_blank"
      rel="noreferrer"
    >
      <FiAward />
      <div>
        <small>Coderhouse</small>
        {language === "ES"
          ? "Desarrollador Full Stack"
          : "Full Stack Developer"}
      </div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
