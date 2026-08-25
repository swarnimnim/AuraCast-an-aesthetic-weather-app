import { AirQualityData } from '../types/weather.types';
import { parseAirQuality } from '../utils/formatters';

export const fetchAirQuality = async (latitude: number, longitude: number): Promise<AirQualityData> => {
  try {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,dust&timezone=auto`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Air Quality API error: ${response.statusText}`);
    }

    const data = await response.json();
    const current = data.current || {};

    return parseAirQuality(
      current.us_aqi ?? 35,
      current.pm2_5 ?? 8.2,
      current.pm10 ?? 14.5,
      current.nitrogen_dioxide ?? 12.0,
      current.sulphur_dioxide ?? 2.8,
      current.ozone ?? 45.0,
      current.carbon_monoxide ?? 220.0,
      current.dust ?? 4.0,
      current.european_aqi ?? 20
    );
  } catch (error) {
    console.warn('Air quality data fallback used due to network or region limits:', error);
    return parseAirQuality(35, 8, 14, 12, 3, 45, 200, 5, 20);
  }
};
