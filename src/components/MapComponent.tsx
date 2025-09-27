'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Clock, Eye } from 'lucide-react';
import Link from 'next/link';
import { Site } from '@/types';
import { getRiskColor, getRiskIcon } from '@/data/mockData';

// Fix for default markers in Next.js
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons for different risk levels
const createCustomIcon = (riskLevel: string, isSelected: boolean = false) => {
  const size = isSelected ? 25 : 20;
  const color = getRiskColor(riskLevel).replace('text-', '');
  
  const colorMap: { [key: string]: string } = {
    'red-500': '#ef4444',
    'orange-500': '#f97316',
    'yellow-500': '#f59e0b',
    'green-500': '#22c55e',
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${colorMap[color] || '#6b7280'};
        border: 2px solid white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ${riskLevel === 'critical' ? 'animation: pulse 2s infinite;' : ''}
      ">
        <span style="color: white; font-size: 10px; font-weight: bold;">
          ${getRiskIcon(riskLevel)}
        </span>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

interface MapComponentProps {
  sites: Site[];
  selectedSite: Site | null;
  onSiteSelect: (site: Site) => void;
}

function MapController({ selectedSite }: { selectedSite: Site | null }) {
  const map = useMap();

  useEffect(() => {
    if (selectedSite) {
      map.setView([selectedSite.coordinates[0], selectedSite.coordinates[1]], 15);
    }
  }, [selectedSite, map]);

  return null;
}

export default function MapComponent({ sites, selectedSite, onSiteSelect }: MapComponentProps) {
  const [mapCenter] = useState<[number, number]>([28.6139, 77.2090]); // Delhi coordinates
  const [mapZoom] = useState(12);

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        className="w-full h-full"
        style={{ background: '#1a1a2e' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        <MapController selectedSite={selectedSite} />
        
        {sites.map((site) => (
          <Marker
            key={site.id}
            position={[site.coordinates[0], site.coordinates[1]]}
            icon={createCustomIcon(site.riskLevel, selectedSite?.id === site.id)}
            eventHandlers={{
              click: () => onSiteSelect(site),
            }}
          >
            <Popup className="custom-popup hover-lift">
              <div className="p-4 min-w-[250px]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <span className="text-lg mr-2">{getRiskIcon(site.riskLevel)}</span>
                    <h3 className="font-semibold text-gray-900">{site.name}</h3>
                  </div>
                  <span className={`text-sm font-bold ${getRiskColor(site.riskLevel)}`}>
                    {site.riskPercentage}%
                  </span>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center justify-between">
                    <span>Type:</span>
                    <span className="font-medium">{site.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Risk Level:</span>
                    <span className={`font-medium capitalize ${getRiskColor(site.riskLevel)}`}>
                      {site.riskLevel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Last Updated:</span>
                    <span className="font-medium">
                      {new Date(site.lastUpdated).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(site.lastUpdated).toLocaleTimeString()}
                  </div>
                  <Link
                    href={`/site/${site.id}`}
                    className="inline-flex items-center px-3 py-1 bg-[var(--accent)] text-white text-xs font-medium rounded-md hover:bg-[var(--border)] transition-colors hover-scale"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View Details
                  </Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg p-3 shadow-lg hover-lift">
        <h4 className="text-sm font-semibold text-white mb-2">Risk Levels</h4>
        <div className="space-y-1">
          {[
            { level: 'safe', label: 'Safe', color: 'bg-green-500' },
            { level: 'moderate', label: 'Moderate', color: 'bg-yellow-500' },
            { level: 'high', label: 'High', color: 'bg-orange-500' },
            { level: 'critical', label: 'Critical', color: 'bg-red-500' }
          ].map(({ level, label, color }) => (
            <div key={level} className="flex items-center text-xs group cursor-pointer">
              <div className={`w-3 h-3 rounded-full ${color} mr-2 ${level === 'critical' ? 'animate-pulse' : ''} group-hover:scale-110 transition-transform`}></div>
              <span className="text-gray-300 group-hover:text-white transition-colors">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Site Count Badge */}
      <div className="absolute top-4 right-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg px-3 py-2 shadow-lg hover-lift">
        <div className="flex items-center text-sm">
          <MapPin className="w-4 h-4 mr-2 text-[var(--accent)] animate-bounce" />
          <span className="text-white font-medium">{sites.length} Sites</span>
        </div>
      </div>

      {/* Risk Status Indicator */}
      <div className="absolute top-4 left-4 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg px-3 py-2 shadow-lg hover-lift">
        <div className="flex items-center text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
          <span className="text-white font-medium">Live Monitoring</span>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 left-4 flex flex-col space-y-2">
        <button className="w-10 h-10 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg flex items-center justify-center text-white hover:bg-[var(--background)] transition-colors hover-scale">
          <span className="text-lg">+</span>
        </button>
        <button className="w-10 h-10 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg flex items-center justify-center text-white hover:bg-[var(--background)] transition-colors hover-scale">
          <span className="text-lg">-</span>
        </button>
        <button className="w-10 h-10 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg flex items-center justify-center text-white hover:bg-[var(--background)] transition-colors hover-scale">
          <span className="text-lg">⌂</span>
        </button>
      </div>
    </div>
  );
}
