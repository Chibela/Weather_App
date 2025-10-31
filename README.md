# Web Development Project 5 - _WeatherDash_

Submitted by: **Chibela Changwe**

This web app: **WeatherDash is an interactive weather dashboard that allows users to search for any city and view detailed multi-day forecasts. The app displays temperature highs and lows, precipitation levels, wind speeds, and weather descriptions, alongside key statistics like average temperature, hottest day, and rainy day percentage.**

Time spent: **15 hours spent in total**

## Required Features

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

The following **optional** features are implemented:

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

<img src='https://raw.githubusercontent.com/Chibela/Weather_App/main/public/walkthrough5.gif' title='Weather App Video Walkthrough' alt='Weather App Video Walkthrough' />

GIF created with **ScreenToGif** for Windows.

## Notes

Challenges included:

- Handling async API errors gracefully when city names were invalid.
- Ensuring background images remained fixed and responsive across all screen sizes.
- Making dropdown and input elements visually accessible on dark backgrounds.

## License

    Copyright 2025 Chibela Changwe
