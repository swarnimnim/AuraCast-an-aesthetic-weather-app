# 🌸 AuraCast — Aesthetic Real-Time Weather & Forecast Dashboard

[![React](https://img.shields.io/badge/React-18.3-f472b6?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-fb7185?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.1-e879f9?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-pink?style=for-the-badge)](LICENSE)

**AuraCast** is an aesthetic, production-grade real-time meteorological dashboard engineered with **React**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Leaflet**. Designed with a pastel pink glassmorphism UI, atmospheric ambient background animations, and instant zero-key API integrations via Open-Meteo.

---

## ✨ Features

- 🌸 **Pastel Pink Glassmorphic UI**: Ambient atmospheric backgrounds that dynamically reflect weather conditions (sun warmth, rain drops, snowfall, lightning flashes, starry night).
- 🌡️ **Real-Time Meteorology Hub**: Live temperature, "Feels Like" index, daily High/Low temperature range, and WMO weather condition badges.
- 🧭 **Detailed Weather Matrix**:
  - **Wind Dynamics**: Speed, gusts, and an interactive 360° rotating compass needle.
  - **UV Index**: Risk levels (Low to Extreme), color-coded scale, and sun safety advisory.
  - **Humidity & Dew Point**: Moisture percentage, comfort level, and calculated dew point.
  - **Atmospheric Pressure**: Barometric reading in hPa / inHg with stability indicators.
  - **Visibility & Cloud Cover**: Distance clarity and sky coverage meters.
- 📈 **Interactive 24-Hour Forecast Curve**: Smooth Recharts area chart with metric toggles for **Temperature**, **Precipitation %**, and **Wind Speed**, coupled with a scrollable hourly card strip.
- 📅 **7-Day Extended Forecast**: Proportional temperature range bars, rain chance percentages, and expandable daily cards with sunrise, sunset, max wind, and UV peak.
- 🍃 **Air Quality Index (AQI) & Health Hub**: US EPA AQI meter, severity ratings (Good to Hazardous), personalized health recommendations, and individual monitors for **PM2.5, PM10, O₃, NO₂, SO₂, and CO**.
- ☀️ **Solar & Lunar Ephemeris**: Animated SVG solar trajectory arc showing real-time sun position from sunrise to sunset, daylight elapsed percentage, and lunar phase illumination tracker.
- 🗺️ **Interactive Radar Map**: Embedded Leaflet map with CartoDB Voyager, OpenStreetMap, and Topo layers, plus **click-anywhere-on-Earth** instant weather fetching.
- 🔍 **Smart Location Search & Geolocation**:
  - Real-time debounced autocomplete searching thousands of global cities.
  - One-click native GPS Geolocation with reverse geocoding fallback.
  - Recent searches history saved to `localStorage`.
- ⭐ **Pinned / Favorite Cities**: Quick-access chips for **Delhi**, **Bangalore**, **Kolkata**, **Pune**, and **Bhubaneshwar** (with full customization).
- 🔄 **Unit Customization**: One-click toggle between **Metric (°C, km/h, mm, hPa)** and **Imperial (°F, mph, in, inHg)**.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, Custom Glassmorphism, CSS Animations |
| **Icons** | Lucide React |
| **Data Visualization** | Recharts (AreaChart, ResponsiveContainer) |
| **Mapping** | Leaflet, OpenStreetMap, CartoDB |
| **APIs** | Open-Meteo Weather API, Air Quality API, Geocoding API |

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/auracast-weather-dashboard.git
cd auracast-weather-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 📁 Project Structure

```
weather-dashboard/
├── src/
│   ├── types/
│   │   └── weather.types.ts       # TypeScript interfaces for API models and state
│   ├── services/
│   │   ├── weatherApi.ts          # Open-Meteo weather & forecast queries
│   │   ├── geocodingApi.ts        # City autocomplete & GPS reverse geocoding
│   │   └── aqiApi.ts              # Air quality data queries
│   ├── hooks/
│   │   ├── useWeather.ts          # Primary state & API coordinator
│   │   ├── useFavorites.ts        # LocalStorage persistence for favorite cities
│   │   └── useDebounce.ts         # Search input debouncing
│   ├── utils/
│   │   ├── weatherCodes.ts        # WMO weather code mapping to themes/icons
│   │   ├── unitConversion.ts      # Metric <-> Imperial conversion utilities
│   │   └── formatters.ts          # UV, AQI, time, and compass formatters
│   ├── components/
│   │   ├── Header.tsx             # Navigation, search bar, unit switcher
│   │   ├── SearchBar.tsx          # Autocomplete search with recent queries
│   │   ├── FavoritesBar.tsx       # Saved city chips
│   │   ├── CurrentWeather.tsx     # Hero weather card
│   │   ├── WeatherMetrics.tsx     # 6-card meteorological grid
│   │   ├── HourlyForecastChart.tsx# 24-hr interactive Recharts graph
│   │   ├── DailyForecast.tsx      # 7-day extended forecast with bars
│   │   ├── AirQualityCard.tsx     # US AQI meter & pollutant monitors
│   │   ├── SunMoonTracker.tsx     # Solar arc & moon phase visualizer
│   │   ├── WeatherMap.tsx         # Interactive Leaflet radar map
│   │   ├── BackgroundEffects.tsx  # Dynamic atmospheric particles
│   │   └── common/
│   │       ├── WeatherIcon.tsx    # WMO icon resolver
│   │       ├── LoadingSkeleton.tsx# Shimmer loading screen
│   │       └── ErrorAlert.tsx     # Graceful error banner
│   ├── App.tsx                    # Master layout
│   ├── index.css                  # Tailwind styles and keyframes
│   └── main.tsx                   # React root entry
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
