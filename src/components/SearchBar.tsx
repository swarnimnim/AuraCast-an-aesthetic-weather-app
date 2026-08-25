import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, X, Clock, Navigation } from 'lucide-react';
import { GeoLocation } from '../types/weather.types';
import { searchLocations } from '../services/geocodingApi';
import { useDebounce } from '../hooks/useDebounce';

interface SearchBarProps {
  onSelectLocation: (location: GeoLocation) => void;
  onLocateMe: () => void;
  isLocating?: boolean;
  recentSearches: GeoLocation[];
  onClearRecent: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  onLocateMe,
  isLocating,
  recentSearches,
  onClearRecent,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoLocation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const debouncedQuery = useDebounce(query, 300);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search effect
  useEffect(() => {
    const fetchResults = async () => {
      if (debouncedQuery.trim().length < 2) {
        setResults([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const locations = await searchLocations(debouncedQuery);
        setResults(locations);
        setIsOpen(true);
      } catch (err) {
        console.error('Search error:', err);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [debouncedQuery]);

  const handleSelect = (location: GeoLocation) => {
    onSelectLocation(location);
    setQuery('');
    setResults([]);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const items = results.length > 0 ? results : (query === '' ? recentSearches : []);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && items[selectedIndex]) {
        handleSelect(items[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="relative flex items-center">
        {/* Search Icon or Loading Spinner */}
        <div className="absolute left-4 pointer-events-none text-pink-300/60">
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-pink-400" />
          ) : (
            <Search className="w-5 h-5" />
          )}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search city, region, or country (e.g. Paris, Tokyo, Kyoto)..."
          className="w-full pl-11 pr-24 py-3 bg-[#1e1326]/90 hover:bg-[#25172f] focus:bg-[#25172f] text-pink-50 placeholder-pink-300/40 rounded-2xl border border-pink-500/25 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 shadow-inner backdrop-blur-xl outline-none text-sm font-medium transition-all"
        />

        {/* Clear & Locate Buttons */}
        <div className="absolute right-2 flex items-center gap-1.5">
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setResults([]);
                inputRef.current?.focus();
              }}
              className="p-1.5 text-pink-300/60 hover:text-pink-100 rounded-xl hover:bg-pink-500/20 transition-colors"
              title="Clear text"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onLocateMe}
            disabled={isLocating}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-pink-500/20 to-rose-500/20 hover:from-pink-500/30 hover:to-rose-500/30 text-pink-200 border border-pink-400/30 transition-all disabled:opacity-50 shadow-sm"
            title="Use current GPS location"
          >
            {isLocating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-pink-300" />
            ) : (
              <Navigation className="w-3.5 h-3.5 fill-pink-300 text-pink-300" />
            )}
            <span className="hidden sm:inline font-semibold">GPS</span>
          </button>
        </div>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 py-2 bg-[#1c1224]/95 backdrop-blur-2xl border border-pink-500/30 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-80 overflow-y-auto custom-scrollbar">
          {/* Active Search Results */}
          {results.length > 0 ? (
            <div>
              <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-pink-300/60">
                Matching Cities
              </div>
              {results.map((loc, idx) => (
                <button
                  key={`${loc.id}-${idx}`}
                  onClick={() => handleSelect(loc)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full px-4 py-2.5 text-left flex items-center justify-between transition-colors ${
                    selectedIndex === idx
                      ? 'bg-pink-500/20 text-pink-100'
                      : 'hover:bg-[#281934] text-pink-100/90'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                    <span className="font-semibold text-sm truncate">{loc.name}</span>
                    {(loc.admin1 || loc.country) && (
                      <span className="text-xs text-pink-300/50 truncate">
                        {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                      </span>
                    )}
                  </div>
                  {loc.country_code && (
                    <span className="text-[11px] font-mono uppercase bg-[#281832] text-pink-300 px-1.5 py-0.5 rounded border border-pink-500/30">
                      {loc.country_code}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : query.trim().length >= 2 && !isLoading ? (
            <div className="px-4 py-6 text-center text-pink-300/60 text-sm">
              No matching locations found for <span className="text-pink-300 font-medium">"{query}"</span>
            </div>
          ) : null}

          {/* Recent Searches */}
          {query.trim().length < 2 && recentSearches.length > 0 && (
            <div>
              <div className="px-4 py-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-pink-300/60">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Recent Searches
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onClearRecent();
                  }}
                  className="text-xs text-rose-400 hover:underline normal-case"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((recent, idx) => (
                <button
                  key={`recent-${recent.id}-${idx}`}
                  onClick={() => handleSelect(recent)}
                  className="w-full px-4 py-2 text-left flex items-center justify-between hover:bg-[#281934] text-pink-100/90 transition-colors"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Clock className="w-4 h-4 text-pink-400/50 shrink-0" />
                    <span className="font-medium text-sm truncate">{recent.name}</span>
                    {recent.country && (
                      <span className="text-xs text-pink-300/50 truncate">{recent.country}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
