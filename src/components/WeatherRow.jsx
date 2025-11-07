import React from "react";
import { Link } from "react-router-dom";

export default function WeatherRow({ day }) {
  const { valid_date, max_temp, min_temp, pop, wind_spd, weather } = day;
  const desc = (weather && weather.description) || "";
  const icon = (weather && weather.icon) || "";

  return (
    <tr className="row">
      <td>{valid_date}</td>
      <td>{Number(max_temp).toFixed(1)}°C</td>
      <td>{Number(min_temp).toFixed(1)}°C</td>
      <td>{pop ? `${pop}%` : "-"}</td>
      <td>{wind_spd ? Number(wind_spd).toFixed(1) : "-"}</td>
      <td className="weather">
        {icon && (
          <img
            alt={desc}
            src={`https://www.weatherbit.io/static/img/icons/${icon}.png`}
            width="36"
            height="36"
          />
        )}
        <span className="desc">{desc}</span>
      </td>
      <td>
        <Link to={`/detail/${valid_date}`} className="link-btn">
          🔗
        </Link>
      </td>
    </tr>
  );
}
