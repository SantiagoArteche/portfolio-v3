import { FiMapPin } from "react-icons/fi";
type Props = { degrees: string | null; isNight: boolean; currentTime: string };
export const WeatherPresentational = ({
  degrees,
  isNight,
  currentTime,
}: Props) => (
  <section className={`card weather ${isNight ? "night" : ""}`}>
    <h2>
      <FiMapPin /> Rosario, AR
    </h2>
    <div className="sky" aria-hidden="true">
      <i />
    </div>
    <div className="clock">
      {currentTime}
      {degrees !== null && <small>{degrees}°C</small>}
    </div>
  </section>
);
