import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Plus, Minus } from 'lucide-react';

interface RouteLeafletMapProps {
  startLat: number;
  startLng: number;
  startLabel: string;
  endLat: number;
  endLng: number;
  endLabel: string;
}

export const RouteLeafletMap: React.FC<RouteLeafletMapProps> = ({
  startLat,
  startLng,
  startLabel,
  endLat,
  endLng,
  endLabel,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(el, {
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const startIcon = L.divIcon({
      className: 'pothik-map-pin',
      html: `<div style="width:26px;height:26px;border-radius:9999px;background:#059669;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(5,150,105,0.45);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:11px;">1</div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
    });

    const endIcon = L.divIcon({
      className: 'pothik-map-pin',
      html: `<div style="width:28px;height:28px;border-radius:9999px;background:#0284c7;border:3px solid #ffffff;box-shadow:0 4px 14px rgba(2,132,199,0.5);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:11px;">2</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const startMarker = L.marker([startLat, startLng], { icon: startIcon }).addTo(map);
    startMarker.bindPopup(`<strong>Start Hub:</strong> ${startLabel}`);

    const endMarker = L.marker([endLat, endLng], { icon: endIcon }).addTo(map);
    endMarker.bindPopup(`<strong>Destination:</strong> ${endLabel}`);

    const line = L.polyline(
      [
        [startLat, startLng],
        [endLat, endLng],
      ],
      {
        color: '#0284c7',
        weight: 3.5,
        dashArray: '8 8',
        opacity: 0.9,
      }
    ).addTo(map);

    const bounds = line.getBounds();
    if (bounds.isValid()) {
      const dist = Math.hypot(endLat - startLat, endLng - startLng);
      if (dist < 0.05) {
        map.setView([endLat, endLng], 12);
      } else {
        map.fitBounds(bounds, { padding: [46, 46], maxZoom: 12 });
      }
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [startLat, startLng, startLabel, endLat, endLng, endLabel]);

  return (
    <div className="pothik-leaflet-container relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Custom Zoom Controls matching reference style */}
      <div className="absolute top-3 left-3 z-[400] flex flex-col rounded-lg overflow-hidden bg-white border border-slate-300 shadow-sm">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Zoom in map"
          className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 border-b border-slate-200 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Zoom out map"
          className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
