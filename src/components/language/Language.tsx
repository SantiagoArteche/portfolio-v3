import { translate } from "../../languages";
import { useContext } from "react";
import { LanguageContext } from "../../Context";
export const Language = () => {
  const { language, changeLanguage } = useContext(LanguageContext);
  return (
    <button
      className="language"
      aria-label={translate(language, "header_language")}
      title={translate(language, "header_language")}
      onClick={changeLanguage}
    >
      {["ES", "EN"].map((value) => (
        <span key={value} aria-current={value === language}>
          {value}
        </span>
      ))}
    </button>
  );
};
