import { GeoLocation } from '../types/weather.types';

export const DEFAULT_LOCATION: GeoLocation = {
  id: 1273294,
  name: 'Delhi',
  latitude: 28.65195,
  longitude: 77.23149,
  country: 'India',
  admin1: 'Delhi',
  country_code: 'IN',
  timezone: 'Asia/Kolkata',
};

export const searchLocations = async (query: string): Promise<GeoLocation[]> => {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      trimmed
    )}&count=8&language=en&format=json`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding failed: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.results || !Array.isArray(data.results)) {
      return [];
    }

    return data.results.map((item: any) => ({
      id: item.id,
      name: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
      country: item.country,
      admin1: item.admin1,
      country_code: item.country_code,
      timezone: item.timezone || 'auto',
      elevation: item.elevation,
      population: item.population,
    }));
  } catch (error) {
    console.error('Error fetching locations:', error);
    return [];
  }
};

export const reverseGeocode = async (latitude: number, longitude: number): Promise<GeoLocation> => {
  try {
    // We use OpenStreetMap Nominatim with fallback
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&zoom=10`
    );
    if (res.ok) {
      const data = await res.json();
      const address = data.address || {};
      const cityName =
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        address.county ||
        data.name ||
        'Current Location';
      const country = address.country || '';
      const admin1 = address.state || address.region || '';
      const country_code = (address.country_code || '').toUpperCase();

      return {
        id: Math.round(latitude * 1000 + longitude * 1000),
        name: cityName,
        latitude,
        longitude,
        country,
        admin1,
        country_code,
        timezone: 'auto',
      };
    }
  } catch (err) {
    console.warn('Reverse geocoding failed, using coordinates name:', err);
  }

  return {
    id: Math.round(latitude * 1000 + longitude * 1000),
    name: `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`,
    latitude,
    longitude,
    country: '',
    timezone: 'auto',
  };
};
