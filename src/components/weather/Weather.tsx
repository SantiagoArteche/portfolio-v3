import { useState, useEffect, useContext } from "react";
import { WeatherPresentational } from "./WeatherPresentational";
import { DarkModeContext } from "../../Context";

export const Weather = () => {
  const [time, setTime] = useState(() => new Date());
  const [degrees, setDegrees] = useState<string | null>(null);
  const { darkMode } = useContext(DarkModeContext);
  const hour = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const isNight = time.getHours() >= 20 || time.getHours() < 6;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const APIkey = "39d19eac955bc798e83d7f0bc5496d55";
    const lat = "-32.9595004";
    const long = "-60.6615415";
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${APIkey}`
    )
      .then((res) => res.ok ? res.json() : null)
      .then((data: unknown) => {
        if (data && typeof data === "object" && "main" in data) {
          const main = data.main;
          if (main && typeof main === "object" && "temp" in main && typeof main.temp === "number") {
            setDegrees((main.temp - 273.15).toFixed(0));
            return;
          }
        }
        setDegrees(null);
      })
      .catch(() => setDegrees(null));
  }, []);

  return (
    <WeatherPresentational
      isNight={isNight}
      hour={hour}
      darkMode={darkMode}
      currentTime={`${hour}:${minutes}`}
      degrees={degrees}
    />
  );
};
