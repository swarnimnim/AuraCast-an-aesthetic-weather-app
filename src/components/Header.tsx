import React from 'react';
import { Sparkles, RefreshCw, Star, Thermometer } from 'lucide-react';
import { GeoLocation, UnitSystem } from '../types/weather.types';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  isFavorite: boolean;
  unit: UnitSystem;
  isLoading: boolean;
  isLocating: boolean;
  recentSearches: GeoLocation[];
  onToggleFavorite: () => void;
  onToggleUnit: () => void;
  onRefresh: () => void;
  onSelectLocation: (loc: GeoLocation) => void;
  onLocateMe: () => void;
  onClearRecent: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isFavorite,
  unit,
  isLoading,
  isLocating,
  recentSearches,
  onToggleFavorite,
  onToggleUnit,
  onRefresh,
  onSelectLocation,
  onLocateMe,
  onClearRecent,
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#140d18]/75 border-b border-pink-500/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-pink-400 via-rose-400 to-fuchsia-400 shadow-lg shadow-pink-500/25 text-pink-950">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-2xl tracking-tight text-white font-['Outfit']">
                  Aura<span className="text-pink-300">Cast</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30">
                  Live
                </span>
              </div>
              <p className="text-xs text-pink-200/60 font-medium">Aesthetic Weather & Forecast Intelligence</p>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleFavorite}
              className={`p-2 rounded-xl border transition-all ${
                isFavorite
                  ? 'bg-rose-500/20 text-rose-300 border-rose-400/50'
                  : 'bg-[#1f1426] text-pink-300/70 border-pink-500/20 hover:text-pink-200'
              }`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-rose-300' : ''}`} />
            </button>
            <button
              onClick={onToggleUnit}
              className="px-2.5 py-1.5 text-xs font-bold rounded-xl bg-[#1f1426] border border-pink-400/30 text-pink-300"
            >
              {unit === 'metric' ? '°C' : '°F'}
            </button>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="w-full md:w-auto flex-1 max-w-lg mx-auto md:mx-6">
          <SearchBar
            onSelectLocation={onSelectLocation}
            onLocateMe={onLocateMe}
            isLocating={isLocating}
            recentSearches={recentSearches}
            onClearRecent={onClearRecent}
          />
        </div>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Favorite current city button */}
          <button
            onClick={onToggleFavorite}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-2xl border transition-all ${
              isFavorite
                ? 'bg-rose-500/20 text-rose-200 border-rose-400/50 shadow-sm shadow-rose-500/15'
                : 'bg-[#1f1426]/90 text-pink-200/80 border-pink-500/20 hover:bg-[#281832] hover:text-pink-100'
            }`}
            title={isFavorite ? 'Saved to favorites' : 'Save current city to favorites'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-rose-300 text-rose-300' : 'text-pink-300/60'}`} />
            <span>{isFavorite ? 'Saved' : 'Save City'}</span>
          </button>

          {/* Unit Switcher */}
          <button
            onClick={onToggleUnit}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-2xl bg-[#1f1426]/90 hover:bg-[#281832] border border-pink-500/25 text-pink-200 transition-all shadow-sm"
            title="Toggle between Metric (°C, km/h) and Imperial (°F, mph)"
          >
            <Thermometer className="w-4 h-4 text-pink-300" />
            <span>Unit:</span>
            <span className="font-bold text-pink-300">{unit === 'metric' ? '°C / Metric' : '°F / Imperial'}</span>
          </button>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="p-2.5 text-pink-200/80 hover:text-pink-100 rounded-2xl bg-[#1f1426]/90 hover:bg-[#281832] border border-pink-500/20 transition-all disabled:opacity-50"
            title="Refresh weather data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-pink-300' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
