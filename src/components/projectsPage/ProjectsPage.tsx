import { useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { LanguageContext } from "../../Context";
import { ProjectCard } from "./ProjectsPagePresentational";
import { projects } from "./projects";

export const ProjectsPage = () => {
  const { language } = useContext(LanguageContext);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main>
      <div className="page-title">
        <Link to="/" aria-label={language === "ES" ? "Volver" : "Back"}>
          <FiArrowLeft />
        </Link>
        <h1>
          {language === "ES" ? "Proyectos" : "Projects"}
          <span>.</span>
        </h1>
      </div>
      <div className="work grid gap-grid tablet:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.url}
            project={project}
            language={language}
          />
        ))}
      </div>
    </main>
  );
};
