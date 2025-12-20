"use client";

import { useId, useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

type Location = {
  lat: number;
  lng: number;
};

type LocationPickerProps = {
  value: Location;
  onChange: (location: Location) => void;
};

const pickerIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function LocationFinder({ onChange }: { onChange: (location: Location) => void; }) {
  useMapEvents({
    click(e) {
      onChange(e.latlng);
    },
  });
  return null;
}

export function LocationPicker({ value, onChange }: LocationPickerProps) {
  const mapKey = useId();
  const [isClient, setIsClient] = useState(false);

  // Define the bounds for GITAM University based on the provided image
  const gitamBounds: L.LatLngBoundsExpression = [
    [17.780, 83.350], // Approx South-West corner
    [17.789, 83.360], // Approx North-East corner
  ];

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <MapContainer
      key={mapKey}
      center={value}
      zoom={16}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%', cursor: 'crosshair' }}
      maxBounds={gitamBounds} // This locks the map view to the defined bounds
      minZoom={15} // Prevents zooming out too far
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={value} icon={pickerIcon} />
      <LocationFinder onChange={onChange} />
    </MapContainer>
  );
}
