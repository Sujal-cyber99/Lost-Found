"use client";

import { useId, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import type { Item } from "@/lib/types";
import { useRouter } from "next/navigation";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';


const iconLost = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const iconFound = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const iconResolved = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-grey.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function RecenterMap({ items }: { items: Item[] }) {
  const map = useMap();
  useEffect(() => {
    if (!items || items.length === 0) return;
    
    if (items.length === 1) {
      map.setView([items[0].location.lat, items[0].location.lng], 16);
      return;
    }

    const bounds = L.latLngBounds(items.map(item => [item.location.lat, item.location.lng]));
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [items, map]);
  return null;
}

export function ItemsMap({ items }: { items: Item[] }) {
  const router = useRouter();
  const mapKey = useId();
  
  const gitamCenter: [number, number] = [17.787, 83.377];

  const getIcon = (status: Item['status']) => {
    switch (status) {
      case 'lost': return iconLost;
      case 'found': return iconFound;
      case 'resolved': return iconResolved;
      default: return iconResolved;
    }
  }
  
  return (
    <MapContainer 
      key={mapKey} 
      center={gitamCenter} 
      zoom={15} 
      scrollWheelZoom={false} 
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {items.map((item) => (
        <Marker
          key={item.id}
          position={[item.location.lat, item.location.lng]}
          icon={getIcon(item.status)}
          eventHandlers={{
            click: () => {
              router.push(`/items/${item.id}`)
            },
          }}
        >
          <Popup>
            {item.title}
          </Popup>
        </Marker>
      ))}
       <RecenterMap items={items} />
    </MapContainer>
  );
}
