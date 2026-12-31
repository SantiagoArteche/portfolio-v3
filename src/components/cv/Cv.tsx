import { translate } from "../../languages";
import { FiArrowUpRight } from "react-icons/fi";
import { FiFileText } from "react-icons/fi";
import { useContext } from "react";
import { LanguageContext } from "../../Context";
export const Cv = () => {
  const { language } = useContext(LanguageContext);
  return (
    <a
      className="card tile cv bg-[#97efcc] text-[#0c372c] tablet:col-span-3"
      href={
        language === "ES"
          ? "/CV-SANTIAGOARTECHE.pdf"
          : "/CV-SANTIAGOARTECHE-EN.pdf"
      }
      target="_blank"
      rel="noreferrer"
    >
      <FiFileText />
      <div>
        <small>PDF</small>
        {translate(language, "home_cv")}
      </div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
