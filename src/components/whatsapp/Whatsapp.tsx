import { FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
export const Whatsapp = () => {
  return (
    <a
      className="card tile whatsapp"
      href="https://wa.me/3413650110"
      target="_blank"
      rel="noreferrer"
    >
      <FaWhatsapp />
      <div>WhatsApp</div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
