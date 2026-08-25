import React from 'react';
import { Star, MapPin, X } from 'lucide-react';
import { GeoLocation } from '../types/weather.types';

interface FavoritesBarProps {
  favorites: GeoLocation[];
  currentLocation: GeoLocation;
  onSelectCity: (location: GeoLocation) => void;
  onRemoveFavorite: (location: GeoLocation) => void;
}

export const FavoritesBar: React.FC<FavoritesBarProps> = ({
  favorites,
  currentLocation,
  onSelectCity,
  onRemoveFavorite,
}) => {
  if (favorites.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-2">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <div className="flex items-center gap-1 text-xs font-semibold text-rose-300 shrink-0 mr-1">
          <Star className="w-3.5 h-3.5 fill-rose-300" />
          <span className="hidden sm:inline">Favorites:</span>
        </div>

        {favorites.map((city) => {
          const isActive =
            city.id === currentLocation.id ||
            (Math.abs(city.latitude - currentLocation.latitude) < 0.05 &&
              Math.abs(city.longitude - currentLocation.longitude) < 0.05);

          return (
            <div
              key={city.id}
              className={`group shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                isActive
                  ? 'bg-pink-500/25 text-pink-100 border-pink-400/60 shadow-sm shadow-pink-500/20 font-semibold'
                  : 'bg-[#1e1326]/70 hover:bg-[#281832] text-pink-200/80 border-pink-500/15 hover:border-pink-400/40'
              }`}
              onClick={() => onSelectCity(city)}
            >
              <MapPin className={`w-3 h-3 ${isActive ? 'text-pink-300' : 'text-pink-400/60'}`} />
              <span>{city.name}</span>
              {city.country_code && (
                <span className="text-[10px] text-pink-300/60 uppercase font-mono">
                  {city.country_code}
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(city);
                }}
                className="ml-1 opacity-0 group-hover:opacity-100 hover:text-rose-400 rounded-full transition-opacity p-0.5"
                title="Remove from favorites"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
