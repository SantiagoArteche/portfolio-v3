import { useContext, useEffect, useState } from "react";
import { DarkModeContext, LanguageContext } from "../../Context";
import { ProjectsPagePresentational } from "./ProjectsPagePresentational";

type Project = "calendar" | "journal" | "asoc" | "gif" | "fitness" | "am" | "ober" | "eJs";
export type ProjectViews = Record<Project, "none" | "tech" | "repo">;

export const ProjectsPage = () => {
  const { darkMode } = useContext(DarkModeContext);
  const { language } = useContext(LanguageContext);

  document.title =
    language === "ES" ? "Portafolio - Proyectos" : "Portfolio - Projects";

  const [contentView, setContentView] = useState<ProjectViews>({
    calendar: "none",
    journal: "none",
    asoc: "none",
    gif: "none",
    fitness: "none",
    am: "none",
    ober: "none",
    eJs: "none",
  });

  useEffect(() => {
    if (typeof window !== "undefined" && window.scrollTo) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <ProjectsPagePresentational
      darkMode={darkMode}
      language={language}
      {...contentView}
      handleContentView={setContentView}
    />
  );
};
