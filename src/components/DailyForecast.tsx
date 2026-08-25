import React, { useState } from 'react';
import {
  CalendarDays,
  Droplets,
  ChevronDown,
  ChevronUp,
  Sunrise,
  Sunset,
  Sun,
  Wind,
} from 'lucide-react';
import { DailyForecastItem, UnitSystem } from '../types/weather.types';
import { formatTemperature, formatWindSpeed, formatPrecipitation } from '../utils/unitConversion';
import { getWeatherCondition } from '../utils/weatherCodes';
import { getWindDirectionName, formatLocalTime } from '../utils/formatters';
import { WeatherIcon } from './common/WeatherIcon';

interface DailyForecastProps {
  daily: DailyForecastItem[];
  unit: UnitSystem;
  timezone?: string;
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ daily, unit, timezone }) => {
  const [expandedDate, setExpandedDate] = useState<string | null>(null);

  const globalMin = Math.min(...daily.map((d) => d.tempMin));
  const globalMax = Math.max(...daily.map((d) => d.tempMax));
  const tempRange = Math.max(1, globalMax - globalMin);

  const toggleExpand = (date: string) => {
    setExpandedDate((prev) => (prev === date ? null : date));
  };

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-4 border-pink-500/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-pink-300" />
          <h2 className="text-lg font-bold text-white tracking-tight font-['Outfit']">7-Day Extended Forecast</h2>
        </div>
        <span className="text-xs text-pink-300/60 font-medium">Click row for details</span>
      </div>

      <div className="divide-y divide-pink-500/15">
        {daily.slice(0, 7).map((day) => {
          const condition = getWeatherCondition(day.weatherCode, true);
          const minTemp = formatTemperature(day.tempMin, unit);
          const maxTemp = formatTemperature(day.tempMax, unit);
          const isExpanded = expandedDate === day.date;

          const leftPercent = ((day.tempMin - globalMin) / tempRange) * 100;
          const widthPercent = Math.max(8, ((day.tempMax - day.tempMin) / tempRange) * 100);

          return (
            <div key={day.date} className="py-3 group transition-colors">
              <div
                onClick={() => toggleExpand(day.date)}
                className="flex items-center justify-between gap-2 sm:gap-4 cursor-pointer hover:bg-[#25172f]/60 p-2.5 rounded-2xl transition-all"
              >
                {/* Day name & date */}
                <div className="w-24 sm:w-28 shrink-0">
                  <div className="font-bold text-sm text-pink-100 group-hover:text-pink-300 transition-colors">
                    {day.dayName}
                  </div>
                  <div className="text-[11px] text-pink-300/50">{day.fullDate}</div>
                </div>

                {/* Weather Icon & Rain */}
                <div className="flex items-center gap-2 sm:gap-3 w-32 shrink-0">
                  <WeatherIcon code={day.weatherCode} size={22} className="w-5 h-5" />
                  <div className="hidden sm:block text-xs font-medium text-pink-200/80 truncate max-w-[90px]">
                    {condition.description}
                  </div>
                  {day.precipitationProbabilityMax > 15 && (
                    <span className="flex items-center text-[11px] text-rose-300 font-semibold gap-0.5">
                      <Droplets className="w-3 h-3" />
                      {day.precipitationProbabilityMax}%
                    </span>
                  )}
                </div>

                {/* Temperature Range Bar */}
                <div className="flex-1 hidden md:flex items-center gap-3 px-4">
                  <span className="text-xs font-semibold text-pink-300/70 w-8 text-right">
                    {minTemp.formatted}
                  </span>
                  <div className="flex-1 bg-[#23152a] rounded-full h-2 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 opacity-90 shadow-sm"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-bold text-white w-8">
                    {maxTemp.formatted}
                  </span>
                </div>

                {/* Mobile Temperature Range */}
                <div className="flex md:hidden items-center gap-2 text-xs font-bold shrink-0">
                  <span className="text-pink-300/70">{minTemp.formatted}</span>
                  <span className="text-pink-500/40">/</span>
                  <span className="text-white">{maxTemp.formatted}</span>
                </div>

                {/* Expand toggle */}
                <div className="text-pink-400/50 group-hover:text-pink-200 shrink-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </div>

              {/* Expandable Breakdown Drawer */}
              {isExpanded && (
                <div className="mt-2 p-4 rounded-2xl bg-[#1e1326]/90 border border-pink-500/20 text-xs space-y-3 animate-fadeIn">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {/* Sunrise */}
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-[#281832]/60 border border-pink-500/10">
                      <Sunrise className="w-4 h-4 text-pink-300" />
                      <div>
                        <div className="text-pink-300/60 text-[10px]">Sunrise</div>
                        <div className="font-semibold text-pink-100">
                          {formatLocalTime(day.sunrise, timezone)}
                        </div>
                      </div>
                    </div>

                    {/* Sunset */}
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-[#281832]/60 border border-pink-500/10">
                      <Sunset className="w-4 h-4 text-purple-300" />
                      <div>
                        <div className="text-pink-300/60 text-[10px]">Sunset</div>
                        <div className="font-semibold text-pink-100">
                          {formatLocalTime(day.sunset, timezone)}
                        </div>
                      </div>
                    </div>

                    {/* UV Peak */}
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-[#281832]/60 border border-pink-500/10">
                      <Sun className="w-4 h-4 text-rose-300" />
                      <div>
                        <div className="text-pink-300/60 text-[10px]">Max UV</div>
                        <div className="font-semibold text-pink-100">
                          {Math.round(day.uvIndexMax * 10) / 10}
                        </div>
                      </div>
                    </div>

                    {/* Max Wind */}
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-[#281832]/60 border border-pink-500/10">
                      <Wind className="w-4 h-4 text-fuchsia-300" />
                      <div>
                        <div className="text-pink-300/60 text-[10px]">Max Wind</div>
                        <div className="font-semibold text-pink-100">
                          {formatWindSpeed(day.windSpeedMax, unit).formatted} (
                          {getWindDirectionName(day.windDirectionDominant)})
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary row */}
                  <div className="flex items-center justify-between text-[11px] text-pink-300/60 pt-1 border-t border-pink-500/15">
                    <span>
                      Expected Precipitation: <strong className="text-pink-100">{formatPrecipitation(day.precipitationSum, unit).formatted}</strong>
                    </span>
                    <span>
                      Feels like: <strong className="text-pink-100">{formatTemperature(day.apparentTempMin, unit).formatted}</strong> to{' '}
                      <strong className="text-pink-100">{formatTemperature(day.apparentTempMax, unit).formatted}</strong>
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
