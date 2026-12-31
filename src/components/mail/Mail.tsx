import { FiArrowUpRight } from "react-icons/fi";
import { FiMail } from "react-icons/fi";
export const Mail = () => {
  return (
    <a
      className="card tile mail"
      href="mailto:santiagoarteche7@gmail.com"
      target="_blank"
      rel="noreferrer"
    >
      <FiMail />
      <div>Email</div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
