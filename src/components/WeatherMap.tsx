import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, ZoomIn, ZoomOut, MousePointerClick } from 'lucide-react';
import { GeoLocation, WeatherData, UnitSystem } from '../types/weather.types';
import { formatTemperature } from '../utils/unitConversion';

interface WeatherMapProps {
  weather: WeatherData;
  unit: UnitSystem;
  onMapClickLocation: (location: GeoLocation) => void;
}

type MapLayerType = 'dark' | 'streets' | 'topo';

export const WeatherMap: React.FC<WeatherMapProps> = ({
  weather,
  unit,
  onMapClickLocation,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [layerType, setLayerType] = useState<MapLayerType>('dark');

  const { location, current } = weather;
  const temp = formatTemperature(current.temperature, unit);

  // Tile layer URLs
  const getTileLayer = (type: MapLayerType) => {
    switch (type) {
      case 'streets':
        return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 18,
        });
      case 'topo':
        return L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenTopoMap',
          maxZoom: 17,
        });
      case 'dark':
      default:
        return L.tileLayer(
          'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
          {
            attribution: '&copy; CARTO &copy; OpenStreetMap',
            maxZoom: 19,
          }
        );
    }
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [location.latitude, location.longitude],
        zoom: 10,
        zoomControl: false,
      });

      const currentLayer = getTileLayer(layerType);
      currentLayer.addTo(map);

      // Map click handler to pick any location on Earth
      map.on('click', (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        onMapClickLocation({
          id: Math.round(lat * 1000 + lng * 1000),
          name: `Lat ${lat.toFixed(2)}, Lon ${lng.toFixed(2)}`,
          latitude: lat,
          longitude: lng,
          timezone: 'auto',
        });
      });

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update marker and map position when location changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    map.flyTo([location.latitude, location.longitude], 10, { duration: 1.2 });

    if (markerRef.current) {
      markerRef.current.remove();
    }

    // Custom HTML Marker with glowing pulse and temperature in pastel pink
    const customIcon = L.divIcon({
      className: 'custom-weather-marker',
      html: `
        <div style="display:flex; flex-direction:column; align-items:center; transform: translate(-50%, -100%); cursor:pointer;">
          <div style="background: rgba(30, 18, 38, 0.95); border: 2px solid #f472b6; color: #fff; padding: 4px 10px; border-radius: 9999px; font-weight: 800; font-size: 11px; box-shadow: 0 6px 16px rgba(0,0,0,0.6), 0 0 12px rgba(244,114,182,0.4); white-space: nowrap; display: flex; align-items: center; gap: 5px;">
            <span>🌸 ${location.name}</span>
            <span style="color: #f472b6; font-weight: 800;">${temp.formatted}</span>
          </div>
          <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 6px solid #f472b6;"></div>
        </div>
      `,
      iconSize: [0, 0],
    });

    const marker = L.marker([location.latitude, location.longitude], { icon: customIcon }).addTo(map);
    markerRef.current = marker;
  }, [location, temp.formatted]);

  // Handle Layer Type Change
  const handleLayerChange = (type: MapLayerType) => {
    setLayerType(type);
    if (!mapInstanceRef.current) return;

    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        mapInstanceRef.current?.removeLayer(layer);
      }
    });

    getTileLayer(type).addTo(mapInstanceRef.current);
  };

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-4 border-pink-500/20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-pink-300" />
          <h2 className="text-lg font-bold text-white tracking-tight font-['Outfit']">Interactive Weather Radar Map</h2>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Layer switcher */}
          <div className="flex items-center bg-[#1e1326] p-1 rounded-2xl border border-pink-500/20 text-xs font-semibold">
            <button
              onClick={() => handleLayerChange('dark')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                layerType === 'dark'
                  ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 text-pink-100 border border-pink-400/40 shadow-sm'
                  : 'text-pink-300/60 hover:text-pink-200'
              }`}
            >
              Voyager
            </button>
            <button
              onClick={() => handleLayerChange('streets')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                layerType === 'streets'
                  ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 text-pink-100 border border-pink-400/40 shadow-sm'
                  : 'text-pink-300/60 hover:text-pink-200'
              }`}
            >
              Streets
            </button>
            <button
              onClick={() => handleLayerChange('topo')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                layerType === 'topo'
                  ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 text-pink-100 border border-pink-400/40 shadow-sm'
                  : 'text-pink-300/60 hover:text-pink-200'
              }`}
            >
              Terrain
            </button>
          </div>

          {/* Zoom buttons */}
          <div className="flex items-center bg-[#1e1326] p-1 rounded-2xl border border-pink-500/20">
            <button
              onClick={handleZoomIn}
              className="p-1.5 text-pink-300/70 hover:text-pink-100 rounded-lg hover:bg-pink-500/20 transition-colors"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-1.5 text-pink-300/70 hover:text-pink-100 rounded-lg hover:bg-pink-500/20 transition-colors"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-pink-500/20 shadow-inner z-0">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Map Click Hint Pill */}
        <div className="absolute bottom-3 left-3 z-[1000] bg-[#140d18]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-pink-400/40 text-[11px] font-semibold text-pink-100 flex items-center gap-1.5 shadow-xl pointer-events-none">
          <MousePointerClick className="w-3.5 h-3.5 text-pink-300" />
          <span>Click anywhere on map to view local weather</span>
        </div>
      </div>
    </div>
  );
};
