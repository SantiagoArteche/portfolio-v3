import type { Language } from "../../Context";
export const AgePresentational = ({
  language,
  age,
}: {
  language: Language;
  age: number;
}) => (
  <section className="card stat age bg-[#f9d796] text-[#412b0d]">
    <strong>{age}</strong>
    {language === "ES" ? "Años" : "Years old"}
  </section>
);
