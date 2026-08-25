import React from 'react';
import { Sunrise, Sunset, Sun, Moon } from 'lucide-react';
import { SunMoonData } from '../types/weather.types';

interface SunMoonTrackerProps {
  data: SunMoonData;
}

export const SunMoonTracker: React.FC<SunMoonTrackerProps> = ({ data }) => {
  const {
    sunriseTime,
    sunsetTime,
    daylightDurationHours,
    daylightProgressPercent,
    isDay,
    solarNoon,
    moonPhase,
  } = data;

  const clampedProgress = Math.max(0, Math.min(100, daylightProgressPercent)) / 100;
  const angle = Math.PI * (1 - clampedProgress);
  const sunX = 100 + 80 * Math.cos(angle);
  const sunY = 100 - 80 * Math.sin(angle);

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-6 border-pink-500/20">
      <div className="flex items-center gap-2">
        <Sun className="w-5 h-5 text-pink-300" />
        <h2 className="text-lg font-bold text-white tracking-tight font-['Outfit']">Sun & Moon Ephemeris</h2>
      </div>

      {/* Solar Arc */}
      <div className="relative flex flex-col items-center justify-center pt-2">
        <svg viewBox="0 0 200 115" className="w-full max-w-[280px] overflow-visible">
          <defs>
            <linearGradient id="arcGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f472b6" stopOpacity={0.9} />
              <stop offset="50%" stopColor="#fda4af" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#c084fc" stopOpacity={0.9} />
            </linearGradient>
            <filter id="sunGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
            </filter>
          </defs>

          {/* Horizon ground line */}
          <line
            x1="10"
            y1="100"
            x2="190"
            y2="100"
            stroke="#3b2046"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Dotted Arch path */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#26162f"
            strokeWidth="3"
          />

          {/* Active progress arch */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#arcGradient)"
            strokeWidth="3.5"
            strokeDasharray="251.32"
            strokeDashoffset={251.32 * (1 - clampedProgress)}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />

          {/* Sun Glow and Marker */}
          {isDay && (
            <>
              <circle
                cx={sunX}
                cy={sunY}
                r="10"
                fill="#f472b6"
                opacity="0.4"
                filter="url(#sunGlow)"
              />
              <circle
                cx={sunX}
                cy={sunY}
                r="6"
                fill="#fbcfe8"
                stroke="#f472b6"
                strokeWidth="2"
                className="transition-all duration-1000 ease-out"
              />
            </>
          )}
        </svg>

        {/* Sunrise & Sunset labels */}
        <div className="w-full flex justify-between items-center text-xs font-semibold px-2 mt-1">
          <div className="flex items-center gap-1.5 text-pink-300">
            <Sunrise className="w-4 h-4" />
            <div>
              <div className="text-[10px] text-pink-300/50 uppercase">Sunrise</div>
              <div className="font-bold">{sunriseTime}</div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-[10px] text-pink-300/50 uppercase">Solar Noon</div>
            <div className="text-pink-100 font-medium">{solarNoon}</div>
          </div>

          <div className="flex items-center gap-1.5 text-purple-300 text-right">
            <div>
              <div className="text-[10px] text-pink-300/50 uppercase">Sunset</div>
              <div className="font-bold">{sunsetTime}</div>
            </div>
            <Sunset className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Daylight & Moon Grid */}
      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-pink-500/15">
        {/* Daylight Duration */}
        <div className="p-3.5 rounded-2xl bg-[#1e1326]/70 border border-pink-500/15">
          <div className="flex items-center justify-between text-pink-300/60 text-xs">
            <span>Daylight</span>
            <Sun className="w-3.5 h-3.5 text-pink-300" />
          </div>
          <div className="text-base font-extrabold text-white mt-1 font-['Outfit']">
            {daylightDurationHours}
          </div>
          <div className="text-[10px] text-pink-300/50 mt-0.5">
            {isDay ? `${daylightProgressPercent}% elapsed` : 'Night time'}
          </div>
        </div>

        {/* Moon Phase */}
        <div className="p-3.5 rounded-2xl bg-[#1e1326]/70 border border-pink-500/15">
          <div className="flex items-center justify-between text-pink-300/60 text-xs">
            <span>Moon Phase</span>
            <Moon className="w-3.5 h-3.5 text-purple-300" />
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl">{moonPhase.icon}</span>
            <div className="truncate">
              <div className="text-xs font-bold text-white truncate">{moonPhase.name}</div>
              <div className="text-[10px] text-pink-300/60">{moonPhase.illumination}% lit</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
