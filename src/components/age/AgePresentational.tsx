import { translate } from "../../languages";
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
    {translate(language, "home_age")}
  </section>
);
