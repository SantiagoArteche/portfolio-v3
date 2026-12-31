import { translate } from "../../languages";
import { useContext } from "react";
import { LanguageContext } from "../../Context";
import { IoLogoReact, IoLogoNodejs } from "react-icons/io5";
import { FaAws, FaGitAlt, FaGithub, FaJava } from "react-icons/fa";
import { BsBootstrapFill } from "react-icons/bs";
import {
  SiJavascript,
  SiMongodb,
  SiSpring,
  SiExpress,
  SiTailwindcss,
  SiTypescript,
  SiPostgresql,
  SiAngular,
  SiDocker,
  SiMysql,
} from "react-icons/si";
import { FiLayers } from "react-icons/fi";
const tools = [
  [IoLogoReact, "React", "#52d4f8"],
  [SiTypescript, "TypeScript", "#418ee9"],
  [SiJavascript, "JavaScript", "#ffe146"],
  [SiAngular, "Angular", "#ff4169"],
  [SiTailwindcss, "Tailwind CSS", "#37c6f2"],
  [BsBootstrapFill, "Bootstrap", "#a77bff"],
  [FaJava, "Java", "#f38c49"],
  [SiSpring, "Spring", "#77c749"],
  [IoLogoNodejs, "Node.js", "#78c863"],
  [SiExpress, "Express", "currentColor"],
  [SiMongodb, "MongoDB", "#51c76e"],
  [SiPostgresql, "PostgreSQL", "#629ed5"],
  [SiMysql, "MySQL", "#539ec7"],
  [SiDocker, "Docker", "#2e9eff"],
  [FaGitAlt, "Git", "#ff6746"],
  [FaGithub, "GitHub", "currentColor"],
  [FaAws, "AWS", "#ff9900"],
] as const;
export const Tech = () => {
  const { language } = useContext(LanguageContext);
  return (
    <section className="card tech">
      <h2>
        <FiLayers />
        {translate(language, "home_stack")}
      </h2>
      <div>
        {tools.map(([Icon, name, color]) => (
          <span
            title={name}
            key={name}
            className={name === "AWS" ? "col-span-2 aspect-auto" : undefined}
          >
            <Icon aria-label={name} color={color} />
          </span>
        ))}
      </div>
    </section>
  );
};
