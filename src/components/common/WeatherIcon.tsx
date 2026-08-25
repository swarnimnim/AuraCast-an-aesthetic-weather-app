import React from 'react';
import {
  Sun,
  SunMedium,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudHail,
  CloudSnow,
  Snowflake,
  CloudLightning,
  Moon,
  CloudMoon,
  Wind,
} from 'lucide-react';
import { getWeatherCondition } from '../../utils/weatherCodes';

interface WeatherIconProps {
  code?: number;
  iconName?: string;
  isDay?: boolean;
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  iconName,
  isDay = true,
  className = 'w-6 h-6',
  size = 24,
}) => {
  let resolvedIconName = iconName;

  if (code !== undefined && !resolvedIconName) {
    const condition = getWeatherCondition(code, isDay);
    resolvedIconName = condition.iconName;
  }

  const iconProps = {
    className,
    size,
    strokeWidth: 2,
  };

  switch (resolvedIconName) {
    case 'Sun':
      return <Sun {...iconProps} className={`${className} text-rose-300 animate-spin-slow`} />;
    case 'SunMedium':
      return <SunMedium {...iconProps} className={`${className} text-pink-300`} />;
    case 'CloudSun':
      return <CloudSun {...iconProps} className={`${className} text-pink-300`} />;
    case 'Cloud':
      return <Cloud {...iconProps} className={`${className} text-pink-200/80`} />;
    case 'CloudFog':
      return <CloudFog {...iconProps} className={`${className} text-rose-200`} />;
    case 'CloudDrizzle':
      return <CloudDrizzle {...iconProps} className={`${className} text-pink-300`} />;
    case 'CloudRain':
      return <CloudRain {...iconProps} className={`${className} text-rose-300`} />;
    case 'CloudRainWind':
      return <CloudRainWind {...iconProps} className={`${className} text-fuchsia-300`} />;
    case 'CloudHail':
      return <CloudHail {...iconProps} className={`${className} text-purple-200`} />;
    case 'CloudSnow':
      return <CloudSnow {...iconProps} className={`${className} text-pink-100`} />;
    case 'Snowflake':
      return <Snowflake {...iconProps} className={`${className} text-pink-100 animate-pulse`} />;
    case 'CloudLightning':
      return <CloudLightning {...iconProps} className={`${className} text-pink-300 animate-pulse`} />;
    case 'Moon':
      return <Moon {...iconProps} className={`${className} text-purple-300`} />;
    case 'CloudMoon':
      return <CloudMoon {...iconProps} className={`${className} text-purple-200`} />;
    case 'Wind':
      return <Wind {...iconProps} className={`${className} text-rose-300`} />;
    default:
      return <CloudSun {...iconProps} className={`${className} text-pink-300`} />;
  }
};
