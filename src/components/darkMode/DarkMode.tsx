import { useContext } from "react";
import { DarkModeContext } from "../../Context";
import { FiMoon, FiSun } from "react-icons/fi";
export const DarkMode = () => {
  const { darkMode, changeDarkMode } = useContext(DarkModeContext);
  return (
    <button
      className="theme"
      aria-label="dark-mode-button"
      aria-pressed={darkMode === "black"}
      onClick={changeDarkMode}
    >
      {darkMode === "black" ? <FiSun /> : <FiMoon />}
    </button>
  );
};
