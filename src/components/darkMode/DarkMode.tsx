import { translate } from "../../languages";
import { useContext } from "react";
import { DarkModeContext, LanguageContext } from "../../Context";
import { FiMoon, FiSun } from "react-icons/fi";
export const DarkMode = () => {
  const { language } = useContext(LanguageContext);
  const { darkMode, changeDarkMode } = useContext(DarkModeContext);
  return (
    <button
      className="theme"
      aria-label={translate(language, "header_theme")}
      aria-pressed={darkMode === "black"}
      onClick={changeDarkMode}
    >
      {darkMode === "black" ? <FiSun /> : <FiMoon />}
    </button>
  );
};
