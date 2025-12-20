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

  const gitamBounds: L.LatLngBoundsExpression = [
    [17.78, 83.37], // Southwest corner
    [17.795, 83.385], // Northeast corner
  ];
  
  const gitamCenter: [number, number] = [17.787, 83.377];

  return (
    <MapContainer
      key={mapKey}
      center={value.lat && value.lng ? value : gitamCenter}
      zoom={16}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%', cursor: 'crosshair' }}
      maxBounds={gitamBounds}
      minZoom={14}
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
