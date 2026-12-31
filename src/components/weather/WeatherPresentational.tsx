import { FiMapPin } from "react-icons/fi";
type Props = { degrees: string | null; isNight: boolean; currentTime: string };
export const WeatherPresentational = ({
  degrees,
  isNight,
  currentTime,
}: Props) => (
  <section
    className={`card weather col-span-2 flex flex-col justify-between text-white tablet:col-span-5 ${isNight ? "night" : ""}`}
  >
    <h2 className="text-[18px] tracking-[-0.4px]">
      <FiMapPin /> Rosario, AR
    </h2>
    <div className="sky" aria-hidden="true">
      <i />
    </div>
    <div className="clock flex items-center gap-[15px] font-heading text-[52px] leading-none tracking-[-3px]">
      {currentTime}
      {degrees !== null && (
        <small className="text-[20px] tracking-[-1px]">{degrees}°C</small>
      )}
    </div>
  </section>
);
