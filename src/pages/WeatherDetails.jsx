import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "YOUR_OPENWEATHER_API_KEY"; // 🔑 Replace with your key

const WeatherDetails = () => {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => setWeather(data));
  }, [city]);

  if (!weather) return <h2>Loading...</h2>;
  if (weather.cod === "404") return <h2>City not found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather in {weather.name}</h1>
      <p><b>Temperature:</b> {weather.main.temp} °C</p>
      <p><b>Humidity:</b> {weather.main.humidity} %</p>
      <p><b>Condition:</b> {weather.weather[0].description}</p>

      {/* Bonus: Google Maps Embed */}
      <h3>Location:</h3>
      <iframe
        title="map"
        width="600"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        src={`https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${city}`}
      ></iframe>
    </div>
  );
};

export default WeatherDetails;
