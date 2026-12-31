import { pageMetadata } from "./metadata";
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
    const { title, url, meta, openGraph, schema } = pageMetadata(
      pathname,
      language,
    );
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    for (const [key, value] of Object.entries({ ...meta, ...openGraph })) {
      document
        .querySelector(`meta[name="${key}"], meta[property="${key}"]`)
        ?.setAttribute("content", value);
    }
    const structuredData = document.querySelector(
      'script[type="application/ld+json"]',
    );
    if (structuredData) structuredData.textContent = JSON.stringify(schema);
  }, [language, pathname]);
  return (
    <div
      className="site min-h-screen bg-canvas px-[4vw] pb-6 text-ink tablet:px-[3vw] tablet:pb-12 laptop:px-[4vw]"
      data-theme={darkMode}
    >
      <div className="shell mx-auto max-w-[1160px]">
        <header className="flex h-20 items-center gap-[7px] tablet:h-[106px] tablet:gap-3">
          <Link
            to="/"
            className="brand mr-auto flex items-center gap-2 font-heading text-[14px] font-bold tracking-[-0.8px] phone:text-[16px] tablet:gap-3 tablet:text-[20px]"
          >
            <img
              className="size-7 rounded-full border border-edge phone:size-[34px] tablet:size-[42px]"
              src="/profileimg.jpg"
              alt=""
            />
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
