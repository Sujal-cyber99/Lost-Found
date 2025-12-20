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

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 15);
  }, [center, map]);
  return null;
}

export function ItemsMap({ items }: { items: Item[] }) {
  const router = useRouter();
  const mapKey = useId();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  if (!items || items.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-muted-foreground/10 rounded-lg">
        <p className="text-muted-foreground">No items to display on the map.</p>
      </div>
    );
  }
  
  const center: [number, number] = items.length > 0 ? [items[0].location.lat, items[0].location.lng] : [17.785, 83.355];

  const getIcon = (status: Item['status']) => {
    switch (status) {
      case 'lost': return iconLost;
      case 'found': return iconFound;
      case 'resolved': return iconResolved;
      default: return iconResolved;
    }
  }

  return (
     <>
      {isClient && (
        <MapContainer key={mapKey} center={center} zoom={15} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapUpdater center={center} />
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
      )}
    </>
  );
}
