import type { Language } from "../../Context";
import { useEffect, useState } from "react";
import { AgePresentational } from "./AgePresentational";

export const Age = ({ language }: { language: Language }) => {
  const [age, setAge] = useState(19);

  useEffect(() => {
    if (age >= 28) return;
    const timer = setTimeout(() => setAge(age + 1), 200);
    return () => clearTimeout(timer);
  }, [age]);

  return <AgePresentational language={language} age={age} />;
};
