import { useState, useEffect, useCallback } from 'react';
import { GeoLocation, WeatherData, UnitSystem } from '../types/weather.types';
import { DEFAULT_LOCATION, reverseGeocode } from '../services/geocodingApi';
import { fetchCompleteWeatherData } from '../services/weatherApi';

const SELECTED_LOCATION_KEY = 'auracast_selected_location_v3';
const UNIT_KEY = 'auracast_unit_v3';

export function useWeather() {
  const [selectedLocation, setSelectedLocation] = useState<GeoLocation>(() => {
    try {
      const saved = localStorage.getItem(SELECTED_LOCATION_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
    } catch {
      return DEFAULT_LOCATION;
    }
  });

  const [unit, setUnit] = useState<UnitSystem>(() => {
    try {
      const saved = localStorage.getItem(UNIT_KEY);
      return saved === 'imperial' ? 'imperial' : 'metric';
    } catch {
      return 'metric';
    }
  });

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SELECTED_LOCATION_KEY, JSON.stringify(selectedLocation));
    } catch (e) {
      console.error('Failed to save selected location:', e);
    }
  }, [selectedLocation]);

  useEffect(() => {
    try {
      localStorage.setItem(UNIT_KEY, unit);
    } catch (e) {
      console.error('Failed to save unit preference:', e);
    }
  }, [unit]);

  const loadWeather = useCallback(async (location: GeoLocation) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchCompleteWeatherData(location);
      setWeatherData(data);
    } catch (err: any) {
      console.error('Failed to fetch weather data:', err);
      setError(err.message || 'Unable to fetch weather data. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch weather when location changes
  useEffect(() => {
    loadWeather(selectedLocation);
  }, [selectedLocation, loadWeather]);

  const refreshWeather = () => {
    loadWeather(selectedLocation);
  };

  const setLocation = (location: GeoLocation) => {
    setSelectedLocation(location);
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'));
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const detectedLocation = await reverseGeocode(lat, lon);
          setSelectedLocation(detectedLocation);
        } catch (err: any) {
          setError('Failed to resolve your address from GPS coordinates.');
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        setIsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setError('Location access was denied. Please search for your city manually.');
        } else {
          setError('Unable to retrieve your current location.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return {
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
  };
}
