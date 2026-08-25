import { UnitSystem } from '../types/weather.types';

export const formatTemperature = (celsius: number, unit: UnitSystem): { value: number; unitStr: string; formatted: string } => {
  if (unit === 'imperial') {
    const fahrenheit = (celsius * 9) / 5 + 32;
    const rounded = Math.round(fahrenheit);
    return { value: rounded, unitStr: '°F', formatted: `${rounded}°F` };
  }
  const rounded = Math.round(celsius);
  return { value: rounded, unitStr: '°C', formatted: `${rounded}°C` };
};

export const formatWindSpeed = (kmh: number, unit: UnitSystem): { value: number; unitStr: string; formatted: string } => {
  if (unit === 'imperial') {
    const mph = kmh * 0.621371;
    const rounded = Math.round(mph * 10) / 10;
    return { value: rounded, unitStr: 'mph', formatted: `${rounded} mph` };
  }
  const rounded = Math.round(kmh * 10) / 10;
  return { value: rounded, unitStr: 'km/h', formatted: `${rounded} km/h` };
};

export const formatPressure = (hpa: number, unit: UnitSystem): { value: number; unitStr: string; formatted: string } => {
  if (unit === 'imperial') {
    const inhg = hpa * 0.02953;
    const rounded = Math.round(inhg * 100) / 100;
    return { value: rounded, unitStr: 'inHg', formatted: `${rounded} inHg` };
  }
  const rounded = Math.round(hpa);
  return { value: rounded, unitStr: 'hPa', formatted: `${rounded} hPa` };
};

export const formatPrecipitation = (mm: number, unit: UnitSystem): { value: number; unitStr: string; formatted: string } => {
  if (unit === 'imperial') {
    const inches = mm * 0.0393701;
    const rounded = Math.round(inches * 100) / 100;
    return { value: rounded, unitStr: 'in', formatted: `${rounded} in` };
  }
  const rounded = Math.round(mm * 10) / 10;
  return { value: rounded, unitStr: 'mm', formatted: `${rounded} mm` };
};

export const formatVisibility = (meters: number, unit: UnitSystem): { value: number; unitStr: string; formatted: string } => {
  if (unit === 'imperial') {
    const miles = (meters / 1000) * 0.621371;
    const rounded = Math.round(miles * 10) / 10;
    return { value: rounded, unitStr: 'mi', formatted: `${rounded} mi` };
  }
  const km = meters / 1000;
  const rounded = Math.round(km * 10) / 10;
  return { value: rounded, unitStr: 'km', formatted: `${rounded} km` };
};
