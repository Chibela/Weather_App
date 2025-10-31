const KEY = import.meta.env.VITE_WEATHERBIT_KEY;

if (!KEY) {
  console.warn("VITE_WEATHERBIT_KEY not set. Set in .env file.");
}

export async function fetchDailyForecast(city = "New York") {
  const endpoint = `https://api.weatherbit.io/v2.0/forecast/daily?city=${encodeURIComponent(
    city
  )}&days=16&key=${KEY}`;

  const res = await fetch(endpoint);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Weatherbit error ${res.status}: ${text}`);
  }
  const json = await res.json();
  return json;
}
