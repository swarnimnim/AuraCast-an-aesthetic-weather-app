import React, { useMemo } from 'react';
import { WeatherConditionInfo } from '../types/weather.types';

interface BackgroundEffectsProps {
  condition?: WeatherConditionInfo;
  isDay?: boolean;
}

export const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ condition, isDay = true }) => {
  const particleType = condition?.particleType || (isDay ? 'sun' : 'stars');

  // Generate randomized stars for night sky
  const stars = useMemo(() => {
    return Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 85}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 2}s`,
      opacity: Math.random() * 0.7 + 0.3,
    }));
  }, []);

  // Generate rain drops
  const rainDrops = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      height: `${Math.random() * 20 + 15}px`,
      duration: `${Math.random() * 0.6 + 0.4}s`,
      delay: `${Math.random() * 1.5}s`,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  // Generate snowflakes
  const snowflakes = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 4 + 2}px`,
      duration: `${Math.random() * 4 + 3}s`,
      delay: `${Math.random() * 3}s`,
      opacity: Math.random() * 0.6 + 0.3,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-1000">
      {/* Dynamic Ambient Background Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${
          condition?.bgGradient || 'from-pink-950/20 via-[#180f20] to-[#120d17]'
        } transition-all duration-1000`}
      />

      {/* Pastel Sun Ray Warmth Glow */}
      {particleType === 'sun' && isDay && (
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-pink-400/15 blur-3xl animate-pulse-slow" />
      )}

      {/* Pastel Night Nebula Glow */}
      {!isDay && (
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-purple-500/15 blur-3xl" />
      )}

      {/* Floating ambient pastel bubbles */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-rose-400/10 blur-3xl" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-fuchsia-500/10 blur-3xl" />

      {/* Stars Animation */}
      {(!isDay || particleType === 'stars') && (
        <div className="absolute inset-0">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute rounded-full bg-pink-100 animate-pulse"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                animationDuration: star.duration,
                animationDelay: star.delay,
                opacity: star.opacity,
              }}
            />
          ))}
        </div>
      )}

      {/* Rain Animation */}
      {particleType === 'rain' && (
        <div className="absolute inset-0">
          {rainDrops.map((drop) => (
            <div
              key={drop.id}
              className="absolute w-[1.5px] bg-gradient-to-b from-pink-200/50 to-rose-300/80 rounded-full animate-rain"
              style={{
                left: drop.left,
                top: '-20px',
                height: drop.height,
                opacity: drop.opacity,
                animationDuration: drop.duration,
                animationDelay: drop.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Snow Animation */}
      {particleType === 'snow' && (
        <div className="absolute inset-0">
          {snowflakes.map((flake) => (
            <div
              key={flake.id}
              className="absolute rounded-full bg-pink-50/80 animate-snow"
              style={{
                left: flake.left,
                top: '-10px',
                width: flake.size,
                height: flake.size,
                opacity: flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Thunder Flash Animation */}
      {particleType === 'thunder' && (
        <div className="absolute inset-0 bg-pink-300/10 animate-thunder-flash" />
      )}
    </div>
  );
};
