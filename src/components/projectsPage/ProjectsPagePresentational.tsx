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
    <article className="card project flex flex-col gap-[18px] p-[18px]">
      <a href={url} target="_blank" rel="noreferrer">
        <div
          className="cover relative grid aspect-[2.55] place-items-center overflow-hidden rounded-[14px] text-[#18152a]"
          aria-hidden="true"
        >
          <strong>{name}</strong>
          <img
            className="absolute z-1 size-full object-cover object-top"
            src={image}
            alt=""
            loading="lazy"
            style={{ opacity: loaded ? 1 : 0 }}
            onLoad={() => setLoaded(true)}
          />
        </div>
        <h2 className="mt-[18px] justify-between gap-3">
          {name}
          <FiArrowUpRight />
        </h2>
      </a>
      <ul className="flex flex-wrap gap-[5px]">
        {stack.map((item) => (
          <li
            className="rounded-xl bg-canvas px-2.5 py-[5px] text-[13px] text-muted"
            key={item}
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="sources mt-auto flex items-center gap-[22px]">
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
