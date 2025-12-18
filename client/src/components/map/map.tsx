import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { OfferLocation } from '../../types/offer';

type MapProps = {
  city: OfferLocation;
  points: OfferLocation[];
  selectedPoint?: OfferLocation | null;
};

// Убедитесь, что эти файлы есть в public/img/
const defaultCustomIcon = leaflet.icon({
  iconUrl: '/img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

const currentCustomIcon = leaflet.icon({
  iconUrl: '/img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

function Map({ city, points, selectedPoint }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<leaflet.Map | null>(null);
  const markersRef = useRef<leaflet.Marker[]>([]);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      mapInstanceRef.current = leaflet.map(mapRef.current, {
        center: [city.latitude, city.longitude],
        zoom: city.zoom,
        scrollWheelZoom: false,
      });

      leaflet
        .tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        })
        .addTo(mapInstanceRef.current);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [city]);

  useEffect(() => {
    if (mapInstanceRef.current) {
      // Удаляем старые маркеры
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];

      // Добавляем новые маркеры
      points.forEach((point) => {
        const marker = leaflet.marker([point.latitude, point.longitude], {
          icon: selectedPoint && 
                point.latitude === selectedPoint.latitude && 
                point.longitude === selectedPoint.longitude
            ? currentCustomIcon
            : defaultCustomIcon,
        }).addTo(mapInstanceRef.current!);
        
        markersRef.current.push(marker);
      });

      // Обновляем центр карты
      mapInstanceRef.current.setView([city.latitude, city.longitude], city.zoom);
    }
  }, [city, points, selectedPoint]);

  return <div ref={mapRef} style={{ height: '100%', width: '100%' }} />;
}

export default Map;