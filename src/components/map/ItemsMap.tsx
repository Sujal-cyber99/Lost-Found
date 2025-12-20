"use client";

import { useId } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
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

export function ItemsMap({ items }: { items: Item[] }) {
  const router = useRouter();
  const mapKey = useId();
  
  const gitamBounds: L.LatLngBoundsExpression = [
    [17.780, 83.350], // Approx South-West corner
    [17.789, 83.360], // Approx North-East corner
  ];
  
  const gitamCenter: [number, number] = [17.7845, 83.355];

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
      zoom={16} 
      scrollWheelZoom={false} 
      style={{ height: '100%', width: '100%' }}
      maxBounds={gitamBounds}
      minZoom={15}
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
    </MapContainer>
  );
}
