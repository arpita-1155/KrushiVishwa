import { useEffect, useState } from "react";

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const apiKey = "YOUR_OPENWEATHER_API_KEY"; // 🔑 replace with your key
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const data = await res.json();
      setWeather(data);
    });
  }, []);

  if (!weather) return <p className="text-gray-600">Loading weather...</p>;

  return (
    <div className="bg-green-100 p-4 rounded-xl shadow w-fit">
      <h3 className="font-semibold text-green-700">Weather Forecast</h3>
      <p className="text-gray-800">{weather.name}</p>
      <p className="text-gray-700">
        🌡 {weather.main.temp}°C | {weather.weather[0].description}
      </p>
      <p className="text-sm text-gray-600">
        📍 Lat: {weather.coord.lat}, Lon: {weather.coord.lon}
      </p>
    </div>
  );
}
