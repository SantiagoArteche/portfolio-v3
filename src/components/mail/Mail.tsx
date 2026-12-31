import { translate } from "../../languages";
import { useContext } from "react";
import { LanguageContext } from "../../Context";
import { FiArrowUpRight } from "react-icons/fi";
import { FiMail } from "react-icons/fi";
export const Mail = () => {
  const { language } = useContext(LanguageContext);
  return (
    <a
      className="card tile mail"
      href="mailto:santiagoarteche7@gmail.com"
      target="_blank"
      rel="noreferrer"
    >
      <FiMail />
      <div>{translate(language, "home_email")}</div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
