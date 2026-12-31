import { useContext, useEffect } from "react";
import {
  Route,
  Routes,
  BrowserRouter,
  Link,
  useLocation,
} from "react-router-dom";
import { Grid } from "./components/grid/Grid";
import { ProjectsPage } from "./components/projectsPage/ProjectsPage";
import { GeneralProvider } from "./Context/GeneralProvider";
import { DarkModeContext, LanguageContext } from "./Context";
import { Language } from "./components/language/Language";
import { DarkMode } from "./components/darkMode/DarkMode";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";

function Portfolio() {
  const { darkMode } = useContext(DarkModeContext);
  const { language } = useContext(LanguageContext);
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    document.title =
      pathname === "/projects"
        ? language === "ES"
          ? "Portafolio - Proyectos"
          : "Portfolio - Projects"
        : language === "ES"
          ? "Portafolio"
          : "Portfolio";
  }, [language, pathname]);
  return (
    <div className="site" data-theme={darkMode}>
      <div className="shell">
        <header>
          <Link to="/" className="brand">
            <img src="/profileimg.jpg" alt="" />
            Santiago Arteche
          </Link>
          <Language />
          <DarkMode />
        </header>
        <Routes>
          <Route path="/" element={<Grid />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </div>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <GeneralProvider>
        <Portfolio />
      </GeneralProvider>
    </BrowserRouter>
  );
}
