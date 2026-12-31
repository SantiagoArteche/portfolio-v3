import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
export const Github = () => (
  <a
    className="card github flex flex-col justify-between tablet:col-span-3"
    href="https://github.com/SantiagoArteche"
    target="_blank"
    rel="noreferrer"
  >
    <h2 className="gap-1.5 text-[15px] phone:text-[17px] tablet:gap-2.5 tablet:text-[20px] laptop:text-[23px]">
      <FaGithub />
      GitHub
    </h2>
    <FiArrowUpRight className="arrow" />
    <div
      className="pixels grid max-h-20 grid-cols-16 gap-0.5 -mx-[5px] -mb-2.5 tablet:max-h-[110px] tablet:grid-cols-18 tablet:gap-[3px] desktop:-mx-2 desktop:-mt-2 desktop:-mb-[18px] desktop:max-h-none desktop:grid-cols-21"
      aria-hidden="true"
    >
      {Array.from({ length: 210 }, (_, i) => (
        <i
          className="aspect-square rounded-xs bg-mint"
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
