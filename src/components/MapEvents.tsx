import { useEffect } from "react";
import { useMap, useMapEvents } from "react-leaflet";
import { LatLngTuple, LeafletMouseEvent } from "leaflet";
import { SetLatLng } from "@/types/common";

export default function MapEvents({
  setPosition,
  centerPosition,
}: {
  setPosition: SetLatLng;
  centerPosition?: LatLngTuple;
}) {
  const map = useMap();

  useEffect(() => {
    if (centerPosition) {
      map.flyTo(centerPosition, 13, { animate: true });
    }
  }, [centerPosition, map]);

  useMapEvents({
    click: (e: LeafletMouseEvent) => {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return null;
}
