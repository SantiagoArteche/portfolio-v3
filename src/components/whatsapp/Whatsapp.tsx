import { FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
export const Whatsapp = () => {
  return (
    <a
      className="card tile whatsapp tablet:col-span-3 [&>svg:first-child]:text-mint"
      href="https://wa.me/5493413650110"
      target="_blank"
      rel="noreferrer"
    >
      <FaWhatsapp />
      <div>WhatsApp</div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
