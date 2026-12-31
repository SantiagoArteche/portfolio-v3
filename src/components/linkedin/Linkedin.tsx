import { FiArrowUpRight } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
export const Linkedin = () => {
  return (
    <a
      className="card tile linkedin bg-linear-[145deg,#308bff,#1154ca] text-white tablet:col-span-2"
      href="https://www.linkedin.com/in/santiago-arteche/"
      target="_blank"
      rel="noreferrer"
    >
      <FaLinkedinIn />
      <div>LinkedIn</div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
