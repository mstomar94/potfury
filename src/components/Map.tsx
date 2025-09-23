// src/components/Map.tsx
"use client";

import { Pothole, SetLatLng } from "@/types/common";
import L, { LatLngTuple } from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png?url";
import markerIcon from "leaflet/dist/images/marker-icon.png?url";
import markerShadow from "leaflet/dist/images/marker-shadow.png?url";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { useErrorAlert } from "../context/ErrorAlertContext";
import PotholeMarkers from "./PotholeMarkers";
import ReportPotholeForm from "./ReportPotholeForm";
import ZoomButtons from "./ZoomButtons";

/* @ts-expect-error: Property '_getIconUrl' does not exist on type 'Default' */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

import MapEvents from "./MapEvents";

const handleFixed = async (
  id: string,
  setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>,
  setSelectedPothole: React.Dispatch<React.SetStateAction<Pothole | null>>,
  setError: (msg: string | null) => void,
  fixed: boolean = true
) => {
  try {
    const response = await fetch(`/api/potholes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fixed }),
    });
    if (response.ok) {
      setPotholes((prevPotholes) =>
        prevPotholes.map((pothole) =>
          pothole.id === id ? { ...pothole, fixed } : pothole
        )
      );
      setSelectedPothole(null);
    } else {
      setError("Failed to update pothole: " + response.statusText);
    }
  } catch (error: unknown) {
    setError(
      "Failed to update pothole: " + ((error as Error)?.message ?? String(error))
    );
  }
};

const handleUpvote = async (
  id: string,
  setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>,
  setSelectedPothole: React.Dispatch<React.SetStateAction<Pothole | null>>,
  setError: (msg: string | null) => void
) => {
  try {
    const response = await fetch(`/api/potholes/${id}/upvote`, {
      method: "POST",
    });
    if (response.ok) {
      setPotholes((prevPotholes) =>
        prevPotholes.map((pothole) =>
          pothole.id === id
            ? { ...pothole, reportCount: pothole.reportCount + 1 }
            : pothole
        )
      );
      localStorage.setItem(`upvoted-${id}`, "true");
      setSelectedPothole((prevPothole: Pothole | null) =>
        prevPothole
          ? { ...prevPothole, reportCount: prevPothole.reportCount + 1 }
          : null
      );
    } else {
      setError("Failed to upvote pothole: " + response.statusText);
    }
  } catch (error: unknown) {
    setError(
      "Failed to upvote pothole: " +
        ((error as Error)?.message ?? String(error))
    );
  }
};

export default function Map({
  position,
  setPosition,
  centerPosition,
}: {
  position: LatLngTuple;
  setPosition: SetLatLng;
  centerPosition?: LatLngTuple;
}) {
  const [map, setMap] = useState<L.Map | null>(null);
  const [reportFormOpen, setReportFormOpen] = useState(false);
  const [potholes, setPotholes] = useState<Pothole[]>([]);

  const { setError } = useErrorAlert();

  // Fetch potholes helper, for initial mount and after report
  const fetchPotholes = async () => {
    try {
      const response = await fetch("/api/potholes");
      if (!response.ok) {
        setError(`Failed to fetch potholes: ${response.statusText}`);
        return;
      }
      const data = await response.json();
      setPotholes(data);
    } catch (error: unknown) {
      setError("Failed to fetch potholes: " + ((error as Error)?.message ?? String(error)));
    }
  };

  // Fetch on initial mount
  useEffect(() => {
    fetchPotholes();
    // eslint-disable-next-line
  }, []);

  // When report mode, hide pothole markers; show ReportPotholeForm fixed to bottom
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
        whenReady={({ target }) => setMap(target)}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} />
        {!reportFormOpen && (
          <PotholeMarkers
            setError={setError}
            handleFixed={handleFixed}
            handleUpvote={handleUpvote}
            potholes={potholes}
            setPotholes={setPotholes}
          />
        )}
        <MapEvents setPosition={setPosition} centerPosition={centerPosition} />
      </MapContainer>
      <ZoomButtons map={map} />
      {reportFormOpen && (
        <ReportPotholeForm
          position={position}
          onClose={() => {
            fetchPotholes();
            setReportFormOpen(false);
          }}
        />
      )}
    </div>
  );
}
