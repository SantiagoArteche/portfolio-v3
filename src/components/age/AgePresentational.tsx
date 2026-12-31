import type { Language } from "../../Context";
export const AgePresentational = ({
  language,
  age,
}: {
  language: Language;
  age: number;
}) => (
  <section className="card stat age">
    <strong>{age}</strong>
    {language === "ES" ? "Años" : "Years old"}
  </section>
);
