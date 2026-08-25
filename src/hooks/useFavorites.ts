import { useState, useEffect } from 'react';
import { GeoLocation } from '../types/weather.types';

const STORAGE_KEY = 'auracast_favorites_v3';
const RECENT_KEY = 'auracast_recent_v3';

const DEFAULT_POPULAR_CITIES: GeoLocation[] = [
  {
    id: 1273294,
    name: 'Delhi',
    latitude: 28.65195,
    longitude: 77.23149,
    country: 'India',
    admin1: 'Delhi',
    country_code: 'IN',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1277333,
    name: 'Bangalore',
    latitude: 12.97194,
    longitude: 77.59369,
    country: 'India',
    admin1: 'Karnataka',
    country_code: 'IN',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1275004,
    name: 'Kolkata',
    latitude: 22.56263,
    longitude: 88.36304,
    country: 'India',
    admin1: 'West Bengal',
    country_code: 'IN',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1259229,
    name: 'Pune',
    latitude: 18.51957,
    longitude: 73.85535,
    country: 'India',
    admin1: 'Maharashtra',
    country_code: 'IN',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1275817,
    name: 'Bhubaneshwar',
    latitude: 20.27241,
    longitude: 85.83385,
    country: 'India',
    admin1: 'Odisha',
    country_code: 'IN',
    timezone: 'Asia/Kolkata',
  },
];

export function useFavorites() {
  const [favorites, setFavorites] = useState<GeoLocation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_POPULAR_CITIES;
    } catch {
      return DEFAULT_POPULAR_CITIES;
    }
  });

  const [recentSearches, setRecentSearches] = useState<GeoLocation[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage:', e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentSearches));
    } catch (e) {
      console.error('Failed to save recent searches:', e);
    }
  }, [recentSearches]);

  const isFavorite = (location: GeoLocation): boolean => {
    return favorites.some(
      (f) =>
        f.id === location.id ||
        f.name.toLowerCase() === location.name.toLowerCase() ||
        (Math.abs(f.latitude - location.latitude) < 0.05 &&
          Math.abs(f.longitude - location.longitude) < 0.05)
    );
  };

  const toggleFavorite = (location: GeoLocation) => {
    setFavorites((prev) => {
      const exists = isFavorite(location);
      if (exists) {
        return prev.filter(
          (f) =>
            f.id !== location.id &&
            f.name.toLowerCase() !== location.name.toLowerCase() &&
            (Math.abs(f.latitude - location.latitude) >= 0.05 ||
              Math.abs(f.longitude - location.longitude) >= 0.05)
        );
      } else {
        return [...prev, location];
      }
    });
  };

  const addRecentSearch = (location: GeoLocation) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) =>
          item.id !== location.id &&
          item.name.toLowerCase() !== location.name.toLowerCase() &&
          (Math.abs(item.latitude - location.latitude) >= 0.05 ||
            Math.abs(item.longitude - location.longitude) >= 0.05)
      );
      return [location, ...filtered].slice(0, 6);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  };
}
