import { useState, useEffect } from "react";

export function useWeather() {
  const [weather, setWeather] = useState({ temp: "--°C", desc: "FETCHING WEATHER..." });

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=11.6667&longitude=75.6667&current_weather=true");
        const data = await res.json();
        if (data?.current_weather) {
          setWeather({
            temp: `${Math.round(data.current_weather.temperature)}°C`,
            desc: `WIND: ${data.current_weather.windspeed} km/h`
          });
        }
      } catch (e) {
        setWeather({ temp: "26°C", desc: "TACTICAL SKY CLEAR" });
      }
    };
    fetchWeather();
    const weatherInterval = setInterval(fetchWeather, 600000);
    return () => clearInterval(weatherInterval);
  }, []);

  return weather;
}