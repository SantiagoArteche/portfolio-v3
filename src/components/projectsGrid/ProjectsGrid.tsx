import type { Language } from "../../Context";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCode } from "react-icons/fi";
export const ProjectsGrid = ({ language }: { language: Language }) => (
  <Link to="/projects" className="card projects">
    <h2>{language === "ES" ? "Proyectos" : "Projects"}</h2>
    <FiArrowUpRight className="arrow" />
    <div
      className="layers absolute inset-0 grid translate-y-[11%] place-items-center drop-shadow-[0_26px_18px_#5528c752]"
      aria-hidden="true"
    >
      <i />
      <i />
      <i>
        <FiCode />
      </i>
    </div>
  </Link>
);
