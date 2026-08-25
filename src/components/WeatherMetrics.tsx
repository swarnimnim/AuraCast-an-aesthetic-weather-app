import React from 'react';
import {
  Wind,
  Droplets,
  Sun,
  Gauge,
  Eye,
  Cloud,
  Compass,
} from 'lucide-react';
import { CurrentWeather, UnitSystem } from '../types/weather.types';
import {
  formatWindSpeed,
  formatPressure,
  formatVisibility,
  formatTemperature,
} from '../utils/unitConversion';
import { getWindDirectionName, getUvRiskLevel } from '../utils/formatters';

interface WeatherMetricsProps {
  current: CurrentWeather;
  unit: UnitSystem;
}

export const WeatherMetrics: React.FC<WeatherMetricsProps> = ({ current, unit }) => {
  const wind = formatWindSpeed(current.wind_speed_10m, unit);
  const gusts = formatWindSpeed(current.wind_gusts_10m, unit);
  const windDirName = getWindDirectionName(current.wind_direction_10m);
  const uvInfo = getUvRiskLevel(current.uv_index);
  const pressure = formatPressure(current.pressure_msl, unit);
  const visibility = formatVisibility(current.visibility, unit);
  const dewPoint = formatTemperature(current.dew_point_2m, unit);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {/* 1. Wind & Compass */}
      <div className="glass-panel p-5 rounded-3xl space-y-3 flex flex-col justify-between border-pink-500/20">
        <div className="flex items-center justify-between text-pink-300/70">
          <span className="text-xs font-bold uppercase tracking-wider">Wind & Gusts</span>
          <Wind className="w-4 h-4 text-pink-400" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-2xl font-extrabold text-white font-['Outfit']">{wind.formatted}</div>
            <div className="text-xs text-pink-200/60 mt-0.5">
              Gusts to <span className="text-pink-100 font-semibold">{gusts.formatted}</span>
            </div>
          </div>
          {/* Compass Graphic */}
          <div className="relative w-12 h-12 rounded-full border border-pink-500/30 bg-[#24172e] flex items-center justify-center shrink-0 shadow-sm">
            <Compass
              className="w-7 h-7 text-pink-300 transition-transform duration-700 ease-out"
              style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
            />
            <span className="absolute -bottom-1 text-[9px] font-mono font-bold bg-[#1b1022] px-1 rounded text-pink-300 border border-pink-500/30">
              {windDirName}
            </span>
          </div>
        </div>
        <div className="text-[11px] text-pink-300/60 border-t border-pink-500/15 pt-2 flex justify-between">
          <span>Direction</span>
          <span className="text-pink-100 font-medium">
            {windDirName} ({Math.round(current.wind_direction_10m)}°)
          </span>
        </div>
      </div>

      {/* 2. Humidity & Dew Point */}
      <div className="glass-panel p-5 rounded-3xl space-y-3 flex flex-col justify-between border-pink-500/20">
        <div className="flex items-center justify-between text-pink-300/70">
          <span className="text-xs font-bold uppercase tracking-wider">Humidity</span>
          <Droplets className="w-4 h-4 text-rose-300" />
        </div>
        <div>
          <div className="text-2xl font-extrabold text-white font-['Outfit']">{current.relative_humidity_2m}%</div>
          <div className="text-xs text-pink-200/60 mt-0.5">
            Dew point is <span className="text-pink-100 font-semibold">{dewPoint.formatted}</span>
          </div>
        </div>
        {/* Progress Bar */}
        <div>
          <div className="w-full bg-[#23152a] rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-rose-400 to-pink-300 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, current.relative_humidity_2m)}%` }}
            />
          </div>
          <div className="text-[11px] text-pink-300/60 pt-2 flex justify-between">
            <span>Comfort</span>
            <span className="text-pink-100 font-medium">
              {current.relative_humidity_2m < 30
                ? 'Dry'
                : current.relative_humidity_2m > 65
                ? 'Humid'
                : 'Ideal'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. UV Index */}
      <div className="glass-panel p-5 rounded-3xl space-y-3 flex flex-col justify-between border-pink-500/20">
        <div className="flex items-center justify-between text-pink-300/70">
          <span className="text-xs font-bold uppercase tracking-wider">UV Index</span>
          <Sun className="w-4 h-4 text-pink-300" />
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white font-['Outfit']">
              {Math.round(current.uv_index * 10) / 10}
            </span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${uvInfo.color}`}>
              {uvInfo.label}
            </span>
          </div>
          <p className="text-[11px] text-pink-200/60 line-clamp-1 mt-1">{uvInfo.advice}</p>
        </div>
        {/* UV Scale Bar */}
        <div>
          <div className="w-full bg-[#23152a] rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-pink-300 via-rose-400 to-fuchsia-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (current.uv_index / 11) * 100)}%` }}
            />
          </div>
          <div className="text-[11px] text-pink-300/60 pt-2 flex justify-between">
            <span>Peak</span>
            <span className="text-pink-100 font-medium">{uvInfo.label} Risk</span>
          </div>
        </div>
      </div>

      {/* 4. Air Pressure */}
      <div className="glass-panel p-5 rounded-3xl space-y-3 flex flex-col justify-between border-pink-500/20">
        <div className="flex items-center justify-between text-pink-300/70">
          <span className="text-xs font-bold uppercase tracking-wider">Pressure</span>
          <Gauge className="w-4 h-4 text-purple-300" />
        </div>
        <div>
          <div className="text-2xl font-extrabold text-white font-['Outfit']">{pressure.formatted}</div>
          <div className="text-xs text-pink-200/60 mt-0.5">
            {current.pressure_msl >= 1013 ? 'High pressure system' : 'Low pressure system'}
          </div>
        </div>
        <div className="text-[11px] text-pink-300/60 border-t border-pink-500/15 pt-2 flex justify-between">
          <span>Atmosphere</span>
          <span className="text-pink-100 font-medium">
            {current.pressure_msl >= 1013 ? 'Stable & Clear' : 'Unsettled'}
          </span>
        </div>
      </div>

      {/* 5. Visibility */}
      <div className="glass-panel p-5 rounded-3xl space-y-3 flex flex-col justify-between border-pink-500/20">
        <div className="flex items-center justify-between text-pink-300/70">
          <span className="text-xs font-bold uppercase tracking-wider">Visibility</span>
          <Eye className="w-4 h-4 text-pink-300" />
        </div>
        <div>
          <div className="text-2xl font-extrabold text-white font-['Outfit']">{visibility.formatted}</div>
          <div className="text-xs text-pink-200/60 mt-0.5">
            {current.visibility >= 10000
              ? 'Crystal clear view'
              : current.visibility >= 5000
              ? 'Good visibility'
              : 'Haze or mist'}
          </div>
        </div>
        <div className="text-[11px] text-pink-300/60 border-t border-pink-500/15 pt-2 flex justify-between">
          <span>Clarity</span>
          <span className="text-pink-100 font-medium">
            {current.visibility >= 10000 ? 'Excellent' : 'Moderate'}
          </span>
        </div>
      </div>

      {/* 6. Cloud Cover */}
      <div className="glass-panel p-5 rounded-3xl space-y-3 flex flex-col justify-between border-pink-500/20">
        <div className="flex items-center justify-between text-pink-300/70">
          <span className="text-xs font-bold uppercase tracking-wider">Cloud Cover</span>
          <Cloud className="w-4 h-4 text-rose-300" />
        </div>
        <div>
          <div className="text-2xl font-extrabold text-white font-['Outfit']">{current.cloud_cover}%</div>
          <div className="text-xs text-pink-200/60 mt-0.5">
            {current.cloud_cover < 20
              ? 'Clear starry/blue sky'
              : current.cloud_cover < 70
              ? 'Partly cloudy sky'
              : 'Overcast skies'}
          </div>
        </div>
        <div>
          <div className="w-full bg-[#23152a] rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-pink-300 to-rose-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${current.cloud_cover}%` }}
            />
          </div>
          <div className="text-[11px] text-pink-300/60 pt-2 flex justify-between">
            <span>Sky</span>
            <span className="text-pink-100 font-medium">
              {current.cloud_cover < 20 ? 'Clear' : current.cloud_cover < 70 ? 'Scattered' : 'Heavy'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
