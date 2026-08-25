import { AirQualityData } from '../types/weather.types';

export const getWindDirectionName = (degree: number): string => {
  const directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW'
  ];
  const index = Math.round((degree % 360) / 22.5) % 16;
  return directions[index];
};

export const getUvRiskLevel = (uv: number): { label: string; color: string; advice: string } => {
  if (uv <= 2) {
    return { label: 'Low', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', advice: 'No protection needed. Safe outdoors.' };
  } else if (uv <= 5) {
    return { label: 'Moderate', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30', advice: 'Wear sunglasses & SPF 30+ if outside for long.' };
  } else if (uv <= 7) {
    return { label: 'High', color: 'text-orange-400 bg-orange-500/10 border-orange-500/30', advice: 'Cover up, wear hat, SPF 30+, seek shade midday.' };
  } else if (uv <= 10) {
    return { label: 'Very High', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30', advice: 'Extra protection needed. Avoid sun from 10am-4pm.' };
  }
  return { label: 'Extreme', color: 'text-purple-400 bg-purple-500/10 border-purple-500/30', advice: 'Take all precautions. Unprotected skin can burn in minutes.' };
};

export const parseAirQuality = (aqiUs: number, pm2_5: number, pm10: number, no2: number, so2: number, o3: number, co: number, dust: number, europeanAqi: number): AirQualityData => {
  let status: AirQualityData['status'] = 'Good';
  let color = 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';
  let description = 'Air quality is satisfactory and poses little to no risk.';
  let advisory = 'Great day for outdoor activities, jogging, and opening windows.';

  if (aqiUs > 300) {
    status = 'Hazardous';
    color = 'text-purple-400 border-purple-500/40 bg-purple-500/10';
    description = 'Health warning of emergency conditions. Entire population is likely affected.';
    advisory = 'Avoid all outdoor exertion. Keep all windows closed and use air purifiers.';
  } else if (aqiUs > 200) {
    status = 'Very Unhealthy';
    color = 'text-rose-500 border-rose-500/40 bg-rose-500/10';
    description = 'Health alert: everyone may experience more serious health effects.';
    advisory = 'Active children and adults, and people with respiratory disease, should avoid outdoor exertion.';
  } else if (aqiUs > 150) {
    status = 'Unhealthy';
    color = 'text-rose-400 border-rose-500/40 bg-rose-500/10';
    description = 'Everyone may begin to experience health effects; sensitive groups more serious.';
    advisory = 'Wear an N95 mask outdoors, run indoor air filters, and avoid strenuous exercise.';
  } else if (aqiUs > 100) {
    status = 'Unhealthy for Sensitive Groups';
    color = 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    description = 'Members of sensitive groups may experience health effects.';
    advisory = 'People with asthma or heart conditions should reduce heavy outdoor exertion.';
  } else if (aqiUs > 50) {
    status = 'Moderate';
    color = 'text-yellow-400 border-yellow-500/40 bg-yellow-500/10';
    description = 'Air quality is acceptable; some pollutants may pose moderate concern.';
    advisory = 'Air quality is acceptable for most people; sensitive individuals should monitor.';
  }

  return {
    usAqi: Math.round(aqiUs || 35),
    europeanAqi: Math.round(europeanAqi || 20),
    pm2_5: Math.round((pm2_5 || 8) * 10) / 10,
    pm10: Math.round((pm10 || 14) * 10) / 10,
    nitrogenDioxide: Math.round((no2 || 12) * 10) / 10,
    sulphurDioxide: Math.round((so2 || 3) * 10) / 10,
    ozone: Math.round((o3 || 45) * 10) / 10,
    carbonMonoxide: Math.round((co || 200) * 10) / 10,
    dust: Math.round((dust || 5) * 10) / 10,
    status,
    color,
    description,
    advisory,
  };
};

export const calculateMoonPhase = (date: Date = new Date()): { phase: number; name: string; illumination: number; icon: string } => {
  // Known new moon reference: Jan 11, 2024
  const knownNewMoon = new Date('2024-01-11T11:57:00Z').getTime();
  const synodicMonth = 29.53058867 * 86400 * 1000;
  const diff = date.getTime() - knownNewMoon;
  const phase = ((diff % synodicMonth) + synodicMonth) % synodicMonth / synodicMonth;
  const illumination = Math.round((0.5 * (1 - Math.cos(2 * Math.PI * phase))) * 100);

  let name = 'New Moon';
  let icon = '🌑';

  if (phase < 0.03 || phase > 0.97) {
    name = 'New Moon';
    icon = '🌑';
  } else if (phase < 0.22) {
    name = 'Waxing Crescent';
    icon = '🌒';
  } else if (phase < 0.28) {
    name = 'First Quarter';
    icon = '🌓';
  } else if (phase < 0.47) {
    name = 'Waxing Gibbous';
    icon = '🌔';
  } else if (phase < 0.53) {
    name = 'Full Moon';
    icon = '🌕';
  } else if (phase < 0.72) {
    name = 'Waning Gibbous';
    icon = '🌖';
  } else if (phase < 0.78) {
    name = 'Last Quarter';
    icon = '🌗';
  } else {
    name = 'Waning Crescent';
    icon = '🌘';
  }

  return { phase, name, illumination, icon };
};

export const formatLocalTime = (isoString: string, timezone?: string): string => {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: timezone,
    }).format(date);
  } catch {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
};

export const formatDayName = (dateString: string, index: number): string => {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  try {
    const date = new Date(dateString + 'T00:00:00');
    return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
  } catch {
    return dateString;
  }
};
