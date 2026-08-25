import { useWeather } from './hooks/useWeather';
import { useFavorites } from './hooks/useFavorites';
import { getWeatherCondition } from './utils/weatherCodes';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Header } from './components/Header';
import { FavoritesBar } from './components/FavoritesBar';
import { CurrentWeather } from './components/CurrentWeather';
import { WeatherMetrics } from './components/WeatherMetrics';
import { HourlyForecastChart } from './components/HourlyForecastChart';
import { DailyForecast } from './components/DailyForecast';
import { AirQualityCard } from './components/AirQualityCard';
import { SunMoonTracker } from './components/SunMoonTracker';
import { WeatherMap } from './components/WeatherMap';
import { LoadingSkeleton } from './components/common/LoadingSkeleton';
import { ErrorAlert } from './components/common/ErrorAlert';
import { GeoLocation } from './types/weather.types';
import { Globe, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export function App() {
  const {
    selectedLocation,
    weatherData,
    isLoading,
    isLocating,
    error,
    unit,
    setLocation,
    toggleUnit,
    refreshWeather,
    useCurrentLocation,
  } = useWeather();

  const {
    favorites,
    isFavorite,
    toggleFavorite,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  } = useFavorites();

  const handleSelectLocation = (loc: GeoLocation) => {
    addRecentSearch(loc);
    setLocation(loc);
  };

  const condition = weatherData
    ? getWeatherCondition(weatherData.current.weather_code, weatherData.current.is_day === 1)
    : undefined;

  return (
    <div className="relative min-h-screen text-pink-50 flex flex-col justify-between selection:bg-pink-300 selection:text-pink-950 font-['Outfit']">
      {/* Dynamic atmospheric ambient background & particles */}
      <BackgroundEffects
        condition={condition}
        isDay={weatherData ? weatherData.current.is_day === 1 : true}
      />

      {/* Main Content Wrapper */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Navigation Header */}
        <Header
          isFavorite={isFavorite(selectedLocation)}
          unit={unit}
          isLoading={isLoading}
          isLocating={isLocating}
          recentSearches={recentSearches}
          onToggleFavorite={() => toggleFavorite(selectedLocation)}
          onToggleUnit={toggleUnit}
          onRefresh={refreshWeather}
          onSelectLocation={handleSelectLocation}
          onLocateMe={useCurrentLocation}
          onClearRecent={clearRecentSearches}
        />

        {/* Favorite Cities Pills */}
        <FavoritesBar
          favorites={favorites}
          currentLocation={selectedLocation}
          onSelectCity={handleSelectLocation}
          onRemoveFavorite={toggleFavorite}
        />

        {/* Error notification */}
        {error && (
          <div className="mt-4">
            <ErrorAlert message={error} onRetry={refreshWeather} />
          </div>
        )}

        {/* Main Dashboard Body */}
        <main className="max-w-7xl w-full mx-auto px-4 py-6 space-y-6 flex-1">
          {isLoading && !weatherData ? (
            <LoadingSkeleton />
          ) : weatherData ? (
            <>
              {/* 1. Hero Current Weather Card */}
              <CurrentWeather weather={weatherData} unit={unit} />

              {/* 2. Detailed Meteorological Metrics Grid */}
              <WeatherMetrics current={weatherData.current} unit={unit} />

              {/* 3. Analytics & Extended Forecast Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column (7 cols on lg screens): Hourly Trend & 7-Day Forecast */}
                <div className="lg:col-span-7 space-y-6">
                  <HourlyForecastChart hourly={weatherData.hourly} unit={unit} />
                  <DailyForecast
                    daily={weatherData.daily}
                    unit={unit}
                    timezone={weatherData.timezone}
                  />
                </div>

                {/* Right Column (5 cols on lg screens): Air Quality & Sun/Moon Celestial Tracker */}
                <div className="lg:col-span-5 space-y-6">
                  <AirQualityCard aqi={weatherData.aqi} />
                  <SunMoonTracker data={weatherData.sunMoon} />
                </div>
              </div>

              {/* 4. Interactive Weather Radar Map */}
              <WeatherMap
                weather={weatherData}
                unit={unit}
                onMapClickLocation={handleSelectLocation}
              />
            </>
          ) : null}
        </main>

        {/* App Footer */}
        <footer className="relative z-10 border-t border-pink-500/15 bg-[#140d18]/80 backdrop-blur-xl py-6 text-xs text-pink-300/60">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-pink-100">AuraCast Dashboard</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                Powered by <Globe className="w-3.5 h-3.5 text-pink-300" /> Open-Meteo & OpenStreetMap
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-pink-300" /> Aesthetic Pastel Edition
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Real-Time Live Data
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-rose-300">
                <Heart className="w-3.5 h-3.5 fill-rose-300" /> Built with React & Vite
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
