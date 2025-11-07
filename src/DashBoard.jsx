import React, { useEffect, useState, useMemo } from "react";
import { fetchDailyForecast } from "./api/weatherApi";
import SearchBar from "./components/SearchBar";
import StatCard from "./components/StatCard";
import WeatherRow from "./components/WeatherRow";
import DetailView from "./components/DetailView";
import Sidebar from "./components/Sidebar";
import { useParams, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function Dashboard({city}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetchDailyForecast(city);
        setData(res.data || []);
      } catch (err) {
        console.error(err);
        setData([]);
      } finally {
        setLoading(false);
      }
    }
    if (city) load();
  }, [city]);

  const stats = useMemo(() => {
    if (!data.length) return null;

    const total = data.length;
    let sumMax = 0;
    let minTemp = Infinity;
    let maxTemp = -Infinity;
    let maxTempDate = "";
    let rainyCount = 0;

    for (let i = 0; i < data.length; i++) {
      const d = data[i];
      const max_t = Number(d.max_temp);
      const min_t = Number(d.min_temp);
      sumMax += max_t;
      if (min_t < minTemp) minTemp = min_t;
      if (max_t > maxTemp) {
        maxTemp = max_t;
        maxTempDate = d.valid_date;
      }
      const desc = (d.weather && d.weather.description) || "";
      if (/rain/i.test(desc) || /shower/i.test(desc)) rainyCount++;
    }

    const avgMax = sumMax / total;
    const pctRainy = Math.round((rainyCount / total) * 100);

    return {
      total,
      avgMax: Number(avgMax.toFixed(1)),
      minTemp,
      maxTemp,
      maxTempDate,
      pctRainy,
    };
  }, [data]);

  const categories = useMemo(() => {
    const set = new Set();
    data.forEach((d) => {
      if (d.weather && d.weather.description) set.add(d.weather.description);
    });
    return ["All", ...Array.from(set)];
  }, [data]);

  const filtered = data
    .filter((d) => {
      if (!search) return true;
      const s = search.toLowerCase();
      const date = d.valid_date.toLowerCase();
      const desc = (d.weather && d.weather.description || "").toLowerCase();
      const tempStr = String(d.max_temp);
      return (
        date.includes(s) ||
        desc.includes(s) ||
        tempStr.includes(s)
      );
    })
    .filter((d) => {
      if (category === "All") return true;
      return d.weather && d.weather.description === category;
    });

    const location = useLocation();
    const isDetailView = location.pathname.startsWith("/detail/");


  return (
    <>
      <header className="header">
            <div>
              <h2>{city}</h2>
              <p className="muted">7–16 day forecast from Weatherbit</p>
            </div>

            <div className="controls">
              <SearchBar value={search} onChange={setSearch} />
              <select
                className="filter"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by weather description"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </header>

          <section className="stats">
            {stats ? (
              <>
                <StatCard title="Days" value={stats.total} />
                <StatCard title="Avg Max (°C)" value={stats.avgMax} />
                <StatCard title="Hottest" value={`${stats.maxTemp}°C on ${stats.maxTempDate}`} />
                <StatCard title="% Rainy" value={`${stats.pctRainy}%`} />
              </>
            ) : (
              <p className="muted">No data yet, pick a city and wait a second.</p>
            )}
          </section>

          <section className="dashboard-content">
            <div className="table-section">
              {loading && <div className="loading">Loading...</div>}
              {!loading && filtered.length === 0 && (
                <div className="empty">No days match your query/filter.</div>
              )}
              {!loading && filtered.length > 0 && (
                <table className="forecast-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Max</th>
                      <th>Min</th>
                      <th>Precip (mm)</th>
                      <th>Wind (m/s)</th>
                      <th>Weather</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((day) => (
                      <WeatherRow key={day.valid_date} day={day} />
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="charts-section">
              <div className="chart-card">
                <h3>Temperature Trend</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="valid_date" stroke="#ccc" />
                    <YAxis stroke="#ccc" />
                    <Tooltip />
                    <Line type="monotone" dataKey="max_temp" stroke="#00bfff" />
                    <Line type="monotone" dataKey="min_temp" stroke="#ff6b6b" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Precipitation (mm)</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="valid_date" stroke="#ccc" />
                    <YAxis stroke="#ccc" />
                    <Tooltip />
                    <Bar dataKey="precip" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
    </>
  );
}
