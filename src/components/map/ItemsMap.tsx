"use client";

import { useId, useEffect, useState } from "react";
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

function MapUpdater({ items }: { items: Item[] }) {
  const map = useMap();
  useEffect(() => {
    if (items.length > 0) {
      const center: [number, number] = [items[0].location.lat, items[0].location.lng];
      map.flyTo(center, map.getZoom());
    }
  }, [items, map]);
  return null;
}

export function ItemsMap({ items }: { items: Item[] }) {
  const router = useRouter();
  const mapKey = useId();
  const [isClient, setIsClient] = useState(false);
  
  // Define the bounds for GITAM University based on the provided image
  const gitamBounds: L.LatLngBoundsExpression = [
    [17.780, 83.350], // Approx South-West corner
    [17.789, 83.360], // Approx North-East corner
  ];
  
  // A fixed center point for GITAM based on the provided image
  const gitamCenter: [number, number] = [17.7845, 83.355];

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }
  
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
      maxBounds={gitamBounds} // This locks the map view to the defined bounds
      minZoom={15} // Prevents zooming out too far
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater items={items} />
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
