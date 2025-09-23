// src/app/page.tsx
"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { LatLngTuple } from "leaflet";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import AddIcon from "@mui/icons-material/Add";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });
const ReportPotholeForm = dynamic(
  () => import("@/components/ReportPotholeForm"),
  { ssr: false }
);

export default function Home() {
  const [position, setPosition] = useState<LatLngTuple>([28.5355, 77.391]);
  const [centerPosition, setCenterPosition] = useState<LatLngTuple | undefined>(
    undefined
  );
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col">
      <div className="flex-1 relative">
        <Map
          position={position}
          setPosition={setPosition}
          centerPosition={centerPosition}
        />
      </div>
      <div className="fixed bottom-12 right-4 z-[1000] flex flex-col items-center gap-2">
        <button
          className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center"
          onClick={() => {
            if (!navigator.geolocation) {
              alert("Geolocation is not supported by your browser.");
              return;
            }
            navigator.geolocation.getCurrentPosition(
              (position) => {
                const newPosition = [
                  position.coords.latitude,
                  position.coords.longitude,
                ] as LatLngTuple;
                setPosition(newPosition);
                setCenterPosition(newPosition);
              },
              (error) => {
                if (error.code === 1)
                  alert("Permission denied. Please enable location permissions in your browser settings.");
                else if (error.code === 2)
                  alert("Location unavailable. Please check your device/geolocation settings.");
                else if (error.code === 3)
                  alert("Location request timed out. Try again.");
                else
                  alert("Failed to get your location.");
              }
            );
          }}
        >
          <MyLocationIcon className="w-5 h-5" />
        </button>
        <button
          className="bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center"
          onClick={() => setShowForm(true)}
        >
          <AddIcon className="w-6 h-6" />
        </button>
      </div>
      {showForm && (
        <ReportPotholeForm
          position={position}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
