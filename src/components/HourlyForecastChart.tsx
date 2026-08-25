import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { HourlyForecastPoint, UnitSystem } from '../types/weather.types';
import { formatTemperature, formatWindSpeed } from '../utils/unitConversion';
import { WeatherIcon } from './common/WeatherIcon';
import { Clock, Droplets, Thermometer, Wind } from 'lucide-react';

interface HourlyForecastChartProps {
  hourly: HourlyForecastPoint[];
  unit: UnitSystem;
}

type ChartMetric = 'temperature' | 'precipitation' | 'wind';

export const HourlyForecastChart: React.FC<HourlyForecastChartProps> = ({ hourly, unit }) => {
  const [metric, setMetric] = useState<ChartMetric>('temperature');

  const chartData = hourly.map((item) => {
    const tempFormatted = formatTemperature(item.temperature, unit);
    const windFormatted = formatWindSpeed(item.windSpeed, unit);

    return {
      displayTime: item.displayTime,
      rawTime: item.time,
      temp: tempFormatted.value,
      apparentTemp: formatTemperature(item.apparentTemperature, unit).value,
      precipProb: item.precipitationProbability,
      precipAmount: item.precipitation,
      windSpeed: windFormatted.value,
      humidity: item.humidity,
      weatherCode: item.weatherCode,
      isDay: item.isDay,
    };
  });

  const getMetricConfig = () => {
    switch (metric) {
      case 'precipitation':
        return {
          dataKey: 'precipProb',
          stroke: '#f472b6',
          fill: 'url(#precipGradient)',
          unitLabel: '%',
          name: 'Precipitation Chance',
          yDomain: [0, 100],
        };
      case 'wind':
        return {
          dataKey: 'windSpeed',
          stroke: '#e879f9',
          fill: 'url(#windGradient)',
          unitLabel: unit === 'metric' ? ' km/h' : ' mph',
          name: 'Wind Speed',
          yDomain: ['dataMin - 2', 'dataMax + 4'],
        };
      case 'temperature':
      default:
        return {
          dataKey: 'temp',
          stroke: '#fb7185',
          fill: 'url(#tempGradient)',
          unitLabel: unit === 'metric' ? '°C' : '°F',
          name: 'Temperature',
          yDomain: ['dataMin - 2', 'dataMax + 2'],
        };
    }
  };

  const config = getMetricConfig();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#1f1327]/95 border border-pink-500/30 p-3.5 rounded-2xl shadow-2xl backdrop-blur-xl text-xs">
          <div className="flex items-center justify-between gap-4 font-semibold text-pink-200 border-b border-pink-500/20 pb-1.5 mb-2">
            <span>{label}</span>
            <span className="text-pink-300 font-mono">
              {metric === 'precipitation'
                ? `${data.precipProb}% chance (${data.precipAmount}mm)`
                : metric === 'wind'
                ? `${data.windSpeed} ${unit === 'metric' ? 'km/h' : 'mph'}`
                : `${data.temp}°${unit === 'metric' ? 'C' : 'F'} (feels like ${data.apparentTemp}°)`}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-pink-200/60">
            <span>Humidity:</span>
            <span className="text-pink-100 text-right">{data.humidity}%</span>
            <span>Rain Chance:</span>
            <span className="text-pink-100 text-right">{data.precipProb}%</span>
            <span>Wind:</span>
            <span className="text-pink-100 text-right">
              {data.windSpeed} {unit === 'metric' ? 'km/h' : 'mph'}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-6 border-pink-500/20">
      {/* Header & Metric Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-pink-300" />
          <h2 className="text-lg font-bold text-white tracking-tight font-['Outfit']">24-Hour Forecast Trend</h2>
        </div>

        {/* Switcher Buttons */}
        <div className="flex items-center bg-[#1e1326] p-1 rounded-2xl border border-pink-500/20 text-xs font-semibold">
          <button
            onClick={() => setMetric('temperature')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              metric === 'temperature'
                ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 text-pink-100 shadow-sm border border-pink-400/40'
                : 'text-pink-300/60 hover:text-pink-200'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>Temp</span>
          </button>
          <button
            onClick={() => setMetric('precipitation')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              metric === 'precipitation'
                ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 text-pink-100 shadow-sm border border-pink-400/40'
                : 'text-pink-300/60 hover:text-pink-200'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>Rain %</span>
          </button>
          <button
            onClick={() => setMetric('wind')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              metric === 'wind'
                ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 text-pink-100 shadow-sm border border-pink-400/40'
                : 'text-pink-300/60 hover:text-pink-200'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Wind</span>
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-56 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fb7185" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#fb7185" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f472b6" stopOpacity={0.50} />
                <stop offset="95%" stopColor="#f472b6" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="windGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e879f9" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#e879f9" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="displayTime"
              stroke="#be185d"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={2}
              tick={{ fill: '#f472b6', opacity: 0.7 }}
            />
            <YAxis
              stroke="#be185d"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              domain={config.yDomain as any}
              tickFormatter={(v) => `${Math.round(v)}${config.unitLabel}`}
              tick={{ fill: '#f472b6', opacity: 0.7 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={config.dataKey}
              stroke={config.stroke}
              strokeWidth={2.5}
              fillOpacity={1}
              fill={config.fill}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Horizontal Hourly Cards Carousel */}
      <div className="flex gap-3 overflow-x-auto pb-2 pt-1 custom-scrollbar">
        {hourly.map((item, idx) => {
          const temp = formatTemperature(item.temperature, unit);
          const wind = formatWindSpeed(item.windSpeed, unit);

          return (
            <div
              key={idx}
              className={`shrink-0 flex flex-col items-center justify-between p-3.5 rounded-2xl border transition-all ${
                idx === 0
                  ? 'bg-pink-500/20 border-pink-400/50 text-pink-100 font-semibold shadow-sm'
                  : 'bg-[#1e1326]/70 hover:bg-[#281832] border-pink-500/15 text-pink-200/80'
              } min-w-[85px]`}
            >
              <span className="text-xs font-semibold text-pink-300/70">{item.displayTime}</span>

              <div className="my-2">
                <WeatherIcon
                  code={item.weatherCode}
                  isDay={item.isDay}
                  size={24}
                  className="w-6 h-6"
                />
              </div>

              <span className="text-base font-extrabold text-white font-['Outfit']">{temp.formatted}</span>

              {/* Rain chance pill */}
              <div className="flex items-center gap-0.5 text-[10px] text-pink-300 font-semibold mt-1">
                <Droplets className="w-2.5 h-2.5" />
                <span>{item.precipitationProbability}%</span>
              </div>

              <span className="text-[10px] text-pink-300/50 mt-1">{wind.formatted}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
