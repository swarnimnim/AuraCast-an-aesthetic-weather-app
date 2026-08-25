import { GeoLocation, WeatherData, HourlyForecastPoint, DailyForecastItem, SunMoonData } from '../types/weather.types';
import { fetchAirQuality } from './aqiApi';
import { calculateMoonPhase, formatDayName, formatLocalTime } from '../utils/formatters';

export const fetchCompleteWeatherData = async (location: GeoLocation): Promise<WeatherData> => {
  const { latitude, longitude, timezone = 'auto' } = location;

  const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast');
  weatherUrl.searchParams.append('latitude', latitude.toString());
  weatherUrl.searchParams.append('longitude', longitude.toString());
  weatherUrl.searchParams.append(
    'current',
    [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'uv_index',
      'visibility',
      'dew_point_2m',
    ].join(',')
  );
  weatherUrl.searchParams.append(
    'hourly',
    [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'pressure_msl',
      'cloud_cover',
      'visibility',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
      'is_day',
    ].join(',')
  );
  weatherUrl.searchParams.append(
    'daily',
    [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'daylight_duration',
      'sunshine_duration',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_direction_10m_dominant',
    ].join(',')
  );
  weatherUrl.searchParams.append('timezone', timezone);
  weatherUrl.searchParams.append('forecast_days', '10');

  // Parallel fetch weather & air quality
  const [weatherRes, aqiData] = await Promise.all([
    fetch(weatherUrl.toString()),
    fetchAirQuality(latitude, longitude),
  ]);

  if (!weatherRes.ok) {
    throw new Error(`Weather API failed with status ${weatherRes.status}`);
  }

  const raw = await weatherRes.json();
  const currentRaw = raw.current;
  const hourlyRaw = raw.hourly;
  const dailyRaw = raw.daily;

  // Process 24-hour forecast from current hour onwards
  const currentTimeIso = currentRaw.time;
  const currentHourIndex = Math.max(
    0,
    hourlyRaw.time.findIndex((t: string) => t >= currentTimeIso)
  );

  const hourly: HourlyForecastPoint[] = [];
  const hoursToTake = 24;
  for (let i = 0; i < hoursToTake; i++) {
    const idx = currentHourIndex + i;
    if (idx >= hourlyRaw.time.length) break;

    const timeStr = hourlyRaw.time[idx];
    const displayTime = i === 0 ? 'Now' : formatLocalTime(timeStr, raw.timezone);

    hourly.push({
      time: timeStr,
      displayTime,
      temperature: hourlyRaw.temperature_2m[idx],
      apparentTemperature: hourlyRaw.apparent_temperature[idx],
      humidity: hourlyRaw.relative_humidity_2m[idx],
      precipitationProbability: hourlyRaw.precipitation_probability ? hourlyRaw.precipitation_probability[idx] : 0,
      precipitation: hourlyRaw.precipitation[idx] || 0,
      weatherCode: hourlyRaw.weather_code[idx],
      windSpeed: hourlyRaw.wind_speed_10m[idx],
      windDirection: hourlyRaw.wind_direction_10m[idx],
      uvIndex: hourlyRaw.uv_index ? hourlyRaw.uv_index[idx] : 0,
      isDay: hourlyRaw.is_day ? hourlyRaw.is_day[idx] === 1 : true,
    });
  }

  // Process Daily Forecast (next 7 to 10 days)
  const daily: DailyForecastItem[] = [];
  const daysCount = dailyRaw.time.length;
  for (let i = 0; i < daysCount; i++) {
    const dateStr = dailyRaw.time[i];
    const dateObj = new Date(dateStr + 'T12:00:00');
    const fullDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    daily.push({
      date: dateStr,
      dayName: formatDayName(dateStr, i),
      fullDate,
      weatherCode: dailyRaw.weather_code[i],
      tempMax: dailyRaw.temperature_2m_max[i],
      tempMin: dailyRaw.temperature_2m_min[i],
      apparentTempMax: dailyRaw.apparent_temperature_max[i],
      apparentTempMin: dailyRaw.apparent_temperature_min[i],
      precipitationProbabilityMax: dailyRaw.precipitation_probability_max ? dailyRaw.precipitation_probability_max[i] : 0,
      precipitationSum: dailyRaw.precipitation_sum[i] || 0,
      sunrise: dailyRaw.sunrise[i],
      sunset: dailyRaw.sunset[i],
      uvIndexMax: dailyRaw.uv_index_max ? dailyRaw.uv_index_max[i] : 5,
      windSpeedMax: dailyRaw.wind_speed_10m_max[i],
      windDirectionDominant: dailyRaw.wind_direction_10m_dominant[i],
    });
  }

  // Process Sun & Moon Data
  const todaySunrise = dailyRaw.sunrise[0] || '';
  const todaySunset = dailyRaw.sunset[0] || '';
  const daylightSec = dailyRaw.daylight_duration ? dailyRaw.daylight_duration[0] : 43200;
  const daylightHours = Math.floor(daylightSec / 3600);
  const daylightMinutes = Math.floor((daylightSec % 3600) / 60);

  // Daylight progress
  const nowTime = new Date().getTime();
  const sunriseTimeMs = new Date(todaySunrise).getTime();
  const sunsetTimeMs = new Date(todaySunset).getTime();
  let progress = 0;
  if (nowTime <= sunriseTimeMs) {
    progress = 0;
  } else if (nowTime >= sunsetTimeMs) {
    progress = 100;
  } else {
    progress = Math.min(100, Math.max(0, Math.round(((nowTime - sunriseTimeMs) / (sunsetTimeMs - sunriseTimeMs)) * 100)));
  }

  const sunMoon: SunMoonData = {
    sunrise: todaySunrise,
    sunset: todaySunset,
    sunriseTime: formatLocalTime(todaySunrise, raw.timezone),
    sunsetTime: formatLocalTime(todaySunset, raw.timezone),
    daylightDurationHours: `${daylightHours}h ${daylightMinutes}m`,
    daylightProgressPercent: progress,
    isDay: currentRaw.is_day === 1,
    solarNoon: formatLocalTime(
      new Date((sunriseTimeMs + sunsetTimeMs) / 2).toISOString(),
      raw.timezone
    ),
    moonPhase: calculateMoonPhase(new Date()),
  };

  return {
    location: {
      ...location,
      timezone: raw.timezone,
      elevation: raw.elevation,
    },
    current: {
      time: currentRaw.time,
      temperature: currentRaw.temperature_2m,
      relative_humidity_2m: currentRaw.relative_humidity_2m,
      apparent_temperature: currentRaw.apparent_temperature,
      is_day: currentRaw.is_day,
      precipitation: currentRaw.precipitation,
      weather_code: currentRaw.weather_code,
      cloud_cover: currentRaw.cloud_cover,
      pressure_msl: currentRaw.pressure_msl,
      wind_speed_10m: currentRaw.wind_speed_10m,
      wind_direction_10m: currentRaw.wind_direction_10m,
      wind_gusts_10m: currentRaw.wind_gusts_10m,
      uv_index: currentRaw.uv_index,
      visibility: currentRaw.visibility,
      dew_point_2m: currentRaw.dew_point_2m,
    },
    hourly,
    daily,
    aqi: aqiData,
    sunMoon,
    timezone: raw.timezone,
    elevation: raw.elevation,
    updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  };
};
