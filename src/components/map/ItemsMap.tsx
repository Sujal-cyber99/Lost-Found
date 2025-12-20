"use client";

import { useId } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import type { Item } from "@/lib/types";
import { buildings } from "@/lib/locations";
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

const buildingIcon = new L.DivIcon({
  className: 'building-label',
  html: '',
  iconSize: [0, 0],
});

export function ItemsMap({ items }: { items: Item[] }) {
  const router = useRouter();
  const mapKey = useId();
  
  const gitamBounds: L.LatLngBoundsExpression = [
    [17.78, 83.37], // Southwest corner
    [17.795, 83.385], // Northeast corner
  ];
  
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
      zoom={16} 
      scrollWheelZoom={false} 
      style={{ height: '100%', width: '100%' }}
      maxBounds={gitamBounds}
      minZoom={14}
    >
      <style>{`
        .building-label {
          background-color: transparent;
          border: none;
          font-weight: bold;
          color: #333;
          text-shadow: 1px 1px 2px white;
          font-size: 12px;
          white-space: nowrap;
        }
      `}</style>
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
      {buildings.map((building) => (
        <Marker
          key={building.id}
          position={[building.location.lat, building.location.lng]}
          icon={buildingIcon}
        >
          <Tooltip permanent direction="top" offset={[-15, -10]} className="building-label">
            {building.name}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
