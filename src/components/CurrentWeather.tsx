import React from 'react';
import { MapPin, ArrowUp, ArrowDown, Clock, ShieldAlert, Sparkles } from 'lucide-react';
import { WeatherData, UnitSystem } from '../types/weather.types';
import { getWeatherCondition } from '../utils/weatherCodes';
import { formatTemperature } from '../utils/unitConversion';
import { WeatherIcon } from './common/WeatherIcon';

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: UnitSystem;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather, unit }) => {
  const { location, current, daily, aqi, sunMoon, updatedAt } = weather;
  const condition = getWeatherCondition(current.weather_code, current.is_day === 1);

  const currentTemp = formatTemperature(current.temperature, unit);
  const feelsLikeTemp = formatTemperature(current.apparent_temperature, unit);
  const todayHigh = daily[0] ? formatTemperature(daily[0].tempMax, unit) : null;
  const todayLow = daily[0] ? formatTemperature(daily[0].tempMin, unit) : null;
  const rainChance = daily[0]?.precipitationProbabilityMax ?? 0;

  return (
    <div className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-8 border border-pink-500/20 shadow-2xl transition-all">
      {/* Background radial pastel glow */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-pink-500/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-20 w-64 h-64 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left: Location & Condition */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-pink-500/20 text-pink-300">
              <MapPin className="w-5 h-5" />
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-2 font-['Outfit']">
              {location.name}
              {location.country_code && (
                <span className="text-xs font-mono uppercase bg-[#25172f] text-pink-300 px-2.5 py-0.5 rounded-lg border border-pink-500/30">
                  {location.country_code}
                </span>
              )}
            </h1>
          </div>

          {(location.admin1 || location.country) && (
            <p className="text-sm font-medium text-pink-200/60 pl-9">
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </p>
          )}

          {/* Condition Badge */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl text-sm font-semibold border backdrop-blur-md ${condition.badgeColor} shadow-sm`}
            >
              <WeatherIcon code={current.weather_code} isDay={current.is_day === 1} size={18} />
              <span>{condition.description}</span>
            </div>

            {aqi.usAqi > 100 && (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-rose-500/20 text-rose-200 border border-rose-400/40">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>AQI: {aqi.status}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Big Temperature Display */}
        <div className="flex items-center gap-6 self-stretch md:self-auto justify-between md:justify-end">
          <div className="p-4 sm:p-5 rounded-3xl bg-[#22152b]/80 border border-pink-500/25 backdrop-blur-xl shadow-inner">
            <WeatherIcon
              code={current.weather_code}
              isDay={current.is_day === 1}
              size={64}
              className="w-14 h-14 sm:w-20 sm:h-20"
            />
          </div>

          <div className="text-right">
            <div className="flex items-baseline justify-end">
              <span className="text-5xl sm:text-7xl font-black tracking-tighter text-white font-['Outfit']">
                {currentTemp.value}
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-pink-300 ml-1">
                {currentTemp.unitStr}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-medium text-pink-200/70 mt-1">
              Feels like <span className="text-pink-100 font-semibold">{feelsLikeTemp.formatted}</span>
            </p>

            {/* High / Low pills */}
            {todayHigh && todayLow && (
              <div className="flex items-center justify-end gap-3 mt-2 text-xs font-semibold">
                <span className="flex items-center text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded-lg border border-rose-500/20">
                  <ArrowUp className="w-3.5 h-3.5 mr-0.5" />
                  {todayHigh.formatted}
                </span>
                <span className="flex items-center text-pink-300 bg-pink-500/10 px-2 py-0.5 rounded-lg border border-pink-500/20">
                  <ArrowDown className="w-3.5 h-3.5 mr-0.5" />
                  {todayLow.formatted}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom info strip */}
      <div className="mt-6 pt-5 border-t border-pink-500/15 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-pink-200/60">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-pink-300" /> Rain Probability:{' '}
            <strong className="text-pink-100">{rainChance}%</strong>
          </span>
          <span>
            ☀️ Daylight:{' '}
            <strong className="text-pink-100">{sunMoon.daylightDurationHours}</strong>
          </span>
          {weather.elevation !== undefined && (
            <span>
              ⛰️ Elevation:{' '}
              <strong className="text-pink-100">{weather.elevation}m</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-pink-300/60">
          <Clock className="w-3.5 h-3.5" />
          <span>Updated: {updatedAt}</span>
        </div>
      </div>
    </div>
  );
};
