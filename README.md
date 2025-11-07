# Web Development Project 5 - _WeatherDash_ Part 1 & 2

Submitted by: **Chibela Changwe**

This web app: **WeatherDash is an interactive weather dashboard that allows users to search for any city and view detailed multi-day forecasts. The app displays temperature highs and lows, precipitation levels, wind speeds, and weather descriptions, alongside key statistics like average temperature, hottest day, and rainy day percentage. In Part 2, the app was expanded to include individual details page, interactive charts, and a persistent sidebar layout for easier navigation and a modern, transparent-glass UI.**

Time spent (Part 1): **15 hours spent in total**
Time spent (Part 2): **10 hours spent in total**

## Required Features

### Part 1

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard displays a 7–16 day forecast for the selected city.
  - Each row includes multiple features such as date, max/min temperature, precipitation, wind speed, and weather description.
- [x] **`useEffect` React hook and `async`/`await` are used**
  - The app uses `useEffect` to fetch weather data asynchronously whenever the user changes cities.
- [x] **The app dashboard includes at least three summary statistics about the data**
  - The dashboard shows:
    - Total forecast days
    - Average maximum temperature
    - Hottest day and its temperature
    - Percentage of rainy days
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar filters the list dynamically by date, temperature, or weather description as the user types.
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - The dropdown filter allows users to filter the forecast by weather condition (e.g., Clear, Rain, Clouds).

### Part 2

- [x] **Sidebar component Added**
  - City search and navigation persist across pages.
- [x] **Detail View**
  - Clicking “Details” opens a page showing:
    - Weather icon and description
    - Max/Min temperature
    - Wind speed, humidity, and precipitation chance
- [x] **Interactive Charts**
  - Added:
    - **LineChart** – Temperature trends
    - **BarChart** – Precipitation over time
- [x] **Routing with React Router**
  - Smooth transitions between dashboard and details.
- [x] **Improved UI**
  - Transparent “glass” cards, soft shadows, and consistent layout.
- [x] **Persistent City State**
  - City selection updates dashboard and detail view dynamically.

The following **optional** features are implemented (Part 1):

- [x] Multiple filters can be applied simultaneously (search + weather type)
- [x] Styled responsive interface with fixed background and gradients
- [x] Default city set to Grambling for quick initial load

The following **additional** features are implemented:

- [x] Search button for city lookup
- [x] Loading state and empty state messages
- [x] Animated hover effects for forecast rows
- [x] Gradient theme with background image and modern UI

## Video Walkthrough

Here's a walkthrough of implemented user stories:

**Part 1: Dashboard and Filtering**  
<img src='https://raw.githubusercontent.com/Chibela/Weather_App/main/public/walkthrough5.gif' title='Weather App Video Walkthrough' alt='Weather App Video Walkthrough' />

**Part 2: Sidebar, Charts, and Detail View**
<img src='https://raw.githubusercontent.com/Chibela/Weather_App/main/public/walkthrough6.gif' title='Weather App Video Walkthrough Part2' alt='Weather App Video Walkthrough' />

GIF created with **ScreenToGif** for Windows.

## ⚙️ Tech Stack & Dependencies

- **Frontend:** React (Vite)
- **Routing:** React Router DOM
- **Charts:** Recharts
- **Styling:** Custom CSS (gradient + glassmorphism)
- **API:** [Weatherbit API](https://www.weatherbit.io/)
- **Build Tool:** Vite + JSX
- **Package Manager:** npm

## Notes

Challenges included:

- Handling async API errors gracefully when city names were invalid.
- Ensuring background images remained fixed and responsive across all screen sizes.
- Making dropdown and input elements visually accessible on dark backgrounds.
- Passing `city` state between routes for accurate detail display.
- Maintaining layout responsiveness with charts and tables combined.

## License

    Copyright 2025 Chibela Changwe
