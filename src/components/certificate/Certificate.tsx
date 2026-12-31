import { translate } from "../../languages";
import { FiArrowUpRight, FiAward } from "react-icons/fi";
import type { Language } from "../../Context";

const images = import.meta.glob<string>("./full-stack.{jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

const certificateUrl =
  Object.values(images)[0] ??
  "https://pub.coderhouse.com/legacy-certificates/65d0e50a43a4672c7f43f81c?lang=es";

export const Certificate = ({ language }: { language: Language }) => {
  return (
    <a
      className="card tile certificate"
      href={certificateUrl}
      target="_blank"
      rel="noreferrer"
    >
      <FiAward />
      <div>
        <small>Coderhouse</small>
        {translate(language, "home_role")}
      </div>
      <FiArrowUpRight className="arrow" />
    </a>
  );
};
