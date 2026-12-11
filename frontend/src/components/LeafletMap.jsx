import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Sparkles } from 'lucide-react';

// Custom Leaflet marker icon
const customIcon = L.divIcon({
  className: 'custom-leaflet-marker',
  html: `<div class="w-8 h-8 rounded-full bg-[#1b4332] text-[#74c69d] border-2 border-[#52b788] shadow-lg flex items-center justify-center hover:scale-125 transition-transform duration-200 cursor-pointer">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

export default function LeafletMap({ projects = [], height = "480px" }) {
  // Tamil Nadu coordinates center
  const center = [10.8000, 78.7000];
  const zoom = 7;

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-[#2d6a4f]/20 bg-[#081c15]">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: height, width: '100%', zIndex: 1 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {projects.map((proj) => {
          if (!proj.latitude || !proj.longitude) return null;
          return (
            <Marker
              key={proj.id}
              position={[proj.latitude, proj.longitude]}
              icon={customIcon}
            >
              <Popup>
                <div className="p-2 space-y-2 max-w-xs font-sans">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-[#1b4332] text-[#74c69d]">
                      {proj.category}
                    </span>
                    <span className="text-[11px] font-medium text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#40916c]" />
                      {proj.district}
                    </span>
                  </div>

                  <h4 className="font-bold text-gray-900 text-sm leading-snug">
                    {proj.title}
                  </h4>

                  <p className="text-xs text-gray-600 line-clamp-2">
                    {proj.short_description || proj.impact_summary}
                  </p>

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-emerald-700">
                      Status: {proj.status}
                    </span>
                    <Link
                      to={`/projects/${proj.slug || proj.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1b4332] hover:text-[#40916c]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating map legend */}
      <div className="absolute bottom-4 left-4 z-[400] bg-[#081c15]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#2d6a4f]/40 text-white text-xs flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-[#74c69d] font-semibold">
          <Sparkles className="w-4 h-4 text-[#52b788]" />
          <span>Active POZHIL Project Locations</span>
        </span>
        <span className="w-2 h-2 rounded-full bg-[#52b788] animate-ping"></span>
      </div>
    </div>
  );
}
