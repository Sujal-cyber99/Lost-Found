"use client";

import { Map, AdvancedMarker } from "@vis.gl/react-google-maps";

type Location = {
  lat: number;
  lng: number;
};

type LocationPickerProps = {
  value: Location;
  onChange: (location: Location) => void;
};

export function LocationPicker({ value, onChange }: LocationPickerProps) {
  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      onChange({ lat: e.latLng.lat(), lng: e.latLng.lng() });
    }
  };

  return (
    <Map
      center={value}
      zoom={12}
      gestureHandling={"greedy"}
      disableDefaultUI={true}
      mapId={"location_picker_map"}
      onClick={handleMapClick}
      className="cursor-crosshair"
    >
      <AdvancedMarker position={value}>
         <div className="h-6 w-6 rounded-full border-2 border-white bg-accent shadow-lg" />
      </AdvancedMarker>
    </Map>
  );
}
