import { createContext, useState, type PropsWithChildren } from "react";

export type DarkMode = "black" | "white";

export const DarkModeContext = createContext<{
  darkMode: DarkMode;
  changeDarkMode: () => void;
}>({
  darkMode: "black",
  changeDarkMode: () => {
    throw new Error("Missing DarkModeContextProvider");
  },
});

export const DarkModeContextProvider = ({ children }: PropsWithChildren) => {
  const [darkMode, setDarkMode] = useState<DarkMode>(
    localStorage.getItem("darkMode") === JSON.stringify("black")
      ? "white"
      : "black"
  );

  const changeDarkMode = () => {
    setDarkMode(darkMode === "black" ? "white" : "black");
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  };
  const data = { darkMode, changeDarkMode };
  return (
    <DarkModeContext.Provider value={data}>{children}</DarkModeContext.Provider>
  );
};
