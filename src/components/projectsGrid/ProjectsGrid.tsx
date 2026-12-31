import { translate } from "../../languages";
import type { Language } from "../../Context";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCode } from "react-icons/fi";
export const ProjectsGrid = ({ language }: { language: Language }) => (
  <Link to="/projects" className="card projects">
    <h2>{translate(language, "projects_title")}</h2>
    <FiArrowUpRight className="arrow" />
    <div className="layers" aria-hidden="true">
      <i />
      <i />
      <i>
        <FiCode />
      </i>
    </div>
  </Link>
);
