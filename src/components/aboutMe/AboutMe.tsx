import type { Language } from "../../Context";
import { FiCode } from "react-icons/fi";

// A bundle of curves forms the folded ribbon on the introduction card.
const ribbon = Array.from({ length: 68 }, (_, i) => {
  const t = i / 67;
  return (
    <path
      key={i}
      d={`M ${-50 + 130 * t} 440 C ${65 + 260 * t} ${100 + 210 * t} ${90 + 110 * t} ${45 - 110 * t} ${225 + 55 * t} ${95 + 92 * t} S ${380 - 35 * t} ${410 - 200 * t} 520 ${-50 + 180 * t}`}
    />
  );
});
export const AboutMe = ({ language }: { language: Language }) => (
  <section className="card intro col-span-2 flex flex-col justify-center p-[19px] text-white phone:p-6 tablet:col-span-8 tablet:p-[5%] laptop:p-[5.5%]">
    <svg
      className="ribbon absolute -right-[15%] top-[37%] -z-1 w-[65%] -translate-y-1/2 tablet:-right-[13%] tablet:top-1/2 tablet:w-[58%] laptop:-right-[8%]"
      viewBox="0 0 440 380"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silk" x1="0" x2=".9" y1=".9" y2=".15">
          <stop stopColor="#64efbb" stopOpacity="0" />
          <stop offset=".42" stopColor="#6ff7ba" />
          <stop offset=".76" stopColor="#4cd9ab" />
          <stop offset="1" stopColor="#bdffdb" />
        </linearGradient>
      </defs>
      <g stroke="url(#silk)" strokeWidth="1.15" fill="none">
        {ribbon}
      </g>
    </svg>
    <div className="role flex items-center gap-[9px] font-heading text-[13px] font-semibold tracking-[0.15px] text-[#7befbe] tablet:text-[15px] [&>svg]:text-[22px]">
      <FiCode />
      Full Stack Developer
    </div>
    <h1>
      {language === "ES" ? "Hola, soy" : "Hi, I’m"}
      <br />
      Santiago<span>.</span>
    </h1>
    <p>
      {language === "ES"
        ? "Desarrollo aplicaciones web con JavaScript y Java. Me gusta explorar nuevas tecnologías y cuidar cada detalle."
        : "I build web apps with JavaScript and Java. I love exploring new technologies and getting the details right."}
    </p>
  </section>
);
