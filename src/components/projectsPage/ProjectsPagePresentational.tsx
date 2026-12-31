import { translate } from "../../languages";
import { useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { Language } from "../../Context";
import type { projects } from "./projects";

type Project = (typeof projects)[number];
export const ProjectCard = ({
  project,
  language,
}: {
  project: Project;
  language: Language;
}) => {
  const [loaded, setLoaded] = useState(false);
  const { url, image, name, repositories, stack } = project;
  return (
    <article className="card project">
      <a href={url} target="_blank" rel="noreferrer">
        <div className="cover" aria-hidden="true">
          <strong>{name}</strong>
          <img
            src={image}
            alt=""
            loading="lazy"
            style={{ opacity: loaded ? 1 : 0 }}
            onLoad={() => setLoaded(true)}
          />
        </div>
        <h2>
          {name}
          <FiArrowUpRight />
        </h2>
      </a>
      <ul>
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="sources">
        {repositories.map((repo, i) => (
          <a key={repo} href={repo} target="_blank" rel="noreferrer">
            <FiGithub />
            {repositories.length === 1
              ? translate(language, "projects_code")
              : i === 0
                ? translate(language, "projects_frontend")
                : translate(language, "projects_backend")}
          </a>
        ))}
      </div>
    </article>
  );
};
