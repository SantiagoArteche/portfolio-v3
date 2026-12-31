import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
export const Github = () => (
  <a
    className="card github"
    href="https://github.com/SantiagoArteche"
    target="_blank"
    rel="noreferrer"
  >
    <h2>
      <FaGithub />
      GitHub
    </h2>
    <FiArrowUpRight className="arrow" />
    <div className="pixels" aria-hidden="true">
      {Array.from({ length: 210 }, (_, i) => (
        <i
          key={i}
          style={{
            opacity:
              Math.pow(Math.abs(Math.sin(i * i * 55.8)), 5) * 0.94 + 0.06,
          }}
        />
      ))}
    </div>
  </a>
);
