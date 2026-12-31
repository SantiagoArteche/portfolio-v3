import { translate } from "../../languages";
import { useContext } from "react";
import { LanguageContext } from "../../Context";
import { IoLogoReact, IoLogoNodejs } from "react-icons/io5";
import { FaAws, FaGitAlt, FaJava, FaLinux } from "react-icons/fa";
import {
  SiMongodb,
  SiSpringboot,
  SiExpress,
  SiTailwindcss,
  SiTypescript,
  SiPostgresql,
  SiAngular,
  SiDocker,
  SiMysql,
} from "react-icons/si";
import { FiLayers } from "react-icons/fi";

const groups = [
  [
    "Frontend",
    [
      [IoLogoReact, "React", "#52d4f8"],
      [SiAngular, "Angular", "#ff4169"],
      [SiTypescript, "TypeScript", "#418ee9"],
      [SiTailwindcss, "Tailwind CSS", "#37c6f2"],
    ],
  ],
  [
    "Backend",
    [
      [IoLogoNodejs, "Node.js", "#78c863"],
      [FaJava, "Java", "#f38c49"],
      [SiSpringboot, "Spring Boot", "#77c749"],
      [SiExpress, "Express", "currentColor"],
    ],
  ],
  [
    "Database",
    [
      [SiPostgresql, "PostgreSQL", "#629ed5"],
      [SiMongodb, "MongoDB", "#51c76e"],
      [SiMysql, "MySQL", "#539ec7"],
    ],
  ],
  [
    "DevOps",
    [
      [FaAws, "AWS", "#ff9900"],
      [SiDocker, "Docker", "#2e9eff"],
      [FaLinux, "Linux", "currentColor"],
      [FaGitAlt, "Git", "#ff6746"],
    ],
  ],
] as const;

export const Tech = () => {
  const { language } = useContext(LanguageContext);
  return (
    <section className="card tech">
      <h2>
        <FiLayers />
        {translate(language, "home_stack")}
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-5 tablet:grid-cols-[1.12fr_1fr_1fr_0.88fr] laptop:grid-cols-4">
        {groups.map(([category, tools]) => (
          <div key={category}>
            <h3 className="mb-2 font-heading text-sm font-semibold text-muted tablet:text-xs laptop:text-sm">
              {category}
            </h3>
            <ul className="grid gap-2 text-xs font-medium tablet:text-[11px] laptop:text-xs desktop:text-sm">
              {tools.map(([Icon, name, color]) => (
                <li
                  key={name}
                  className="flex items-center gap-1.5 desktop:gap-2"
                >
                  <Icon
                    aria-hidden="true"
                    color={color}
                    className="size-4 shrink-0 tablet:size-3.5 laptop:size-4 desktop:size-5"
                  />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
