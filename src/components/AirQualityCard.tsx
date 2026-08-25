import React from 'react';
import { ShieldCheck, ShieldAlert, Activity, Info } from 'lucide-react';
import { AirQualityData } from '../types/weather.types';

interface AirQualityCardProps {
  aqi: AirQualityData;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ aqi }) => {
  const getPollutantStatus = (val: number, goodMax: number, modMax: number) => {
    if (val <= goodMax) return { label: 'Good', color: 'text-emerald-300' };
    if (val <= modMax) return { label: 'Moderate', color: 'text-pink-300' };
    return { label: 'High', color: 'text-rose-400' };
  };

  const pollutants = [
    { name: 'PM2.5', value: aqi.pm2_5, unit: 'µg/m³', desc: 'Fine Particles', status: getPollutantStatus(aqi.pm2_5, 12, 35) },
    { name: 'PM10', value: aqi.pm10, unit: 'µg/m³', desc: 'Inhalable Dust', status: getPollutantStatus(aqi.pm10, 54, 154) },
    { name: 'Ozone (O₃)', value: aqi.ozone, unit: 'µg/m³', desc: 'Surface Ozone', status: getPollutantStatus(aqi.ozone, 50, 100) },
    { name: 'NO₂', value: aqi.nitrogenDioxide, unit: 'µg/m³', desc: 'Nitrogen Dioxide', status: getPollutantStatus(aqi.nitrogenDioxide, 40, 90) },
    { name: 'SO₂', value: aqi.sulphurDioxide, unit: 'µg/m³', desc: 'Sulphur Dioxide', status: getPollutantStatus(aqi.sulphurDioxide, 20, 50) },
    { name: 'CO', value: aqi.carbonMonoxide, unit: 'µg/m³', desc: 'Carbon Monoxide', status: getPollutantStatus(aqi.carbonMonoxide, 400, 1000) },
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-5 border-pink-500/20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-pink-300" />
          <h2 className="text-lg font-bold text-white tracking-tight font-['Outfit']">Air Quality Index (AQI)</h2>
        </div>
        <span className={`text-xs font-bold px-3.5 py-1 rounded-full border ${aqi.color}`}>
          {aqi.status}
        </span>
      </div>

      {/* Main AQI Gauge Display */}
      <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-[#1e1326]/70 border border-pink-500/20">
        <div className="text-center sm:text-left">
          <div className="flex items-baseline justify-center sm:justify-start gap-2">
            <span className="text-4xl sm:text-5xl font-black tracking-tight text-white font-['Outfit']">
              {aqi.usAqi}
            </span>
            <span className="text-xs text-pink-300/60 font-bold uppercase">US AQI</span>
          </div>
          <p className="text-xs text-pink-200/60 mt-1">{aqi.description}</p>
        </div>

        {/* Meter Gauge Bar */}
        <div className="flex-1 w-full space-y-2">
          <div className="flex justify-between text-[11px] font-semibold text-pink-300/60">
            <span className="text-emerald-300">0 Good</span>
            <span className="text-pink-300">50 Mod</span>
            <span className="text-rose-400">100 Unhealthy</span>
            <span className="text-purple-300">200+</span>
          </div>
          <div className="w-full bg-[#23152a] rounded-full h-3 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 via-pink-400 to-rose-500 opacity-80" />
            {/* Current marker */}
            <div
              className="absolute top-0 bottom-0 w-2.5 bg-white border-2 border-[#120d17] rounded-full shadow-lg transition-all duration-700"
              style={{
                left: `${Math.min(96, Math.max(2, (aqi.usAqi / 300) * 100))}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Health Advisory Alert */}
      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#1e1326]/90 border border-pink-500/15 text-xs">
        {aqi.usAqi <= 50 ? (
          <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
        ) : (
          <ShieldAlert className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        )}
        <div className="space-y-0.5">
          <div className="font-semibold text-pink-100">Health Recommendation</div>
          <p className="text-pink-200/70">{aqi.advisory}</p>
        </div>
      </div>

      {/* Pollutant Breakdown Grid */}
      <div>
        <div className="flex items-center gap-1 text-xs font-bold text-pink-300/70 uppercase tracking-wider mb-3">
          <Info className="w-3.5 h-3.5" /> Pollutant Concentrations
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {pollutants.map((p) => (
            <div
              key={p.name}
              className="p-3 rounded-2xl bg-[#1e1326]/50 border border-pink-500/15 hover:border-pink-400/30 transition-colors"
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-pink-100">{p.name}</span>
                <span className={`text-[10px] font-semibold ${p.status.color}`}>{p.status.label}</span>
              </div>
              <div className="text-lg font-extrabold text-white mt-1 font-['Outfit']">
                {p.value}{' '}
                <span className="text-[10px] font-normal text-pink-300/50">{p.unit}</span>
              </div>
              <div className="text-[10px] text-pink-300/50 truncate">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
