import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchDailyForecast } from "../api/weatherApi";

export default function DetailView({city}) {
  const { date } = useParams();
  const [day, setDay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetchDailyForecast(city);
        const found = res.data.find((d) => d.valid_date === date);
        setDay(found);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (city && date) load();
  }, [city, date]);

  if (loading) return <div className="loading">Loading details...</div>;
  if (!day) return <div className="empty">No details found for {date}</div>;

  const { weather, max_temp, min_temp, wind_spd, pop, rh } = day;

  return (
    <div className="detail-view">
      <Link to="/" className="back-btn">← Back</Link>
      <h2>Forecast for {date}</h2>
      <p>{weather.description}</p>
      <img
        src={`https://www.weatherbit.io/static/img/icons/${weather.icon}.png`}
        alt={weather.description}
        width="64"
        height="64"
      />
      <ul className="details-list">
        <li><strong>Max Temp:</strong> {max_temp}°C</li>
        <li><strong>Min Temp:</strong> {min_temp}°C</li>
        <li><strong>Wind Speed:</strong> {wind_spd} m/s</li>
        <li><strong>Precipitation Chance:</strong> {pop}%</li>
        <li><strong>Humidity:</strong> {rh}%</li>
      </ul>
    </div>
  );
}
