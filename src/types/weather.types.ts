export interface GeoLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string; // State / Province / Region
  country_code?: string;
  timezone?: string;
  elevation?: number;
  population?: number;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  weather_code: number;
  cloud_cover: number;
  pressure_msl: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
  uv_index: number;
  visibility: number; // in meters
  dew_point_2m: number;
}

export interface HourlyForecastPoint {
  time: string; // ISO string
  displayTime: string; // e.g. "3 PM", "15:00"
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  precipitationProbability: number;
  precipitation: number;
  weatherCode: number;
  windSpeed: number;
  windDirection: number;
  uvIndex: number;
  isDay: boolean;
}

export interface DailyForecastItem {
  date: string; // "2026-08-26"
  dayName: string; // "Wed", "Today", "Tomorrow"
  fullDate: string; // "Aug 26, 2026"
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  apparentTempMax: number;
  apparentTempMin: number;
  precipitationProbabilityMax: number;
  precipitationSum: number;
  sunrise: string;
  sunset: string;
  uvIndexMax: number;
  windSpeedMax: number;
  windDirectionDominant: number;
}

export interface AirQualityData {
  usAqi: number; // US EPA AQI (0-500)
  europeanAqi: number; // European EAQI (1-5 or 0-100)
  pm2_5: number; // µg/m³
  pm10: number; // µg/m³
  nitrogenDioxide: number; // µg/m³
  sulphurDioxide: number; // µg/m³
  ozone: number; // µg/m³
  carbonMonoxide: number; // µg/m³
  dust: number; // µg/m³
  status: 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  color: string;
  description: string;
  advisory: string;
}

export interface SunMoonData {
  sunrise: string;
  sunset: string;
  sunriseTime: string; // Formatted "06:14 AM"
  sunsetTime: string; // Formatted "06:45 PM"
  daylightDurationHours: string; // "12h 31m"
  daylightProgressPercent: number; // 0 - 100%
  isDay: boolean;
  solarNoon: string;
  moonPhase: {
    phase: number; // 0 to 1
    name: string; // "Waxing Gibbous", "Full Moon", etc.
    illumination: number; // 0 - 100%
    icon: string;
  };
}

export interface WeatherData {
  location: GeoLocation;
  current: CurrentWeather;
  hourly: HourlyForecastPoint[];
  daily: DailyForecastItem[];
  aqi: AirQualityData;
  sunMoon: SunMoonData;
  timezone: string;
  elevation: number;
  updatedAt: string;
}

export type UnitSystem = 'metric' | 'imperial';

export interface WeatherConditionInfo {
  code: number;
  description: string;
  iconName: string;
  bgGradient: string;
  badgeColor: string;
  particleType?: 'rain' | 'snow' | 'clouds' | 'stars' | 'sun' | 'thunder';
}
