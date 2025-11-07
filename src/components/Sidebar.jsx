import React from "react";

export default function Sidebar({
  searchCity,
  setSearchCity,
  setCity,
}) {
  return (
    <aside className="sidebar">
      <h1 className="logo">WeatherDash</h1>
      <p className="muted">Beautiful forecast dashboards</p>

      <div className="city-control">
        <label>City</label>
        <input
          className="city-input"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setCity(searchCity)}
          placeholder="Enter city (e.g. Grambling)"
        />
        <button className="search-btn" onClick={() => setCity(searchCity)}>
          Search
        </button>
        <small className="hint">
          Tip: use "City,CountryCode" for precision (e.g. Paris,FR)
        </small>
      </div>
    </aside>
  );
}
