import { painRatingEmoji, Pothole, SetErrorHandler } from "@/types/common";
import Drawer from "@mui/material/Drawer";
import L from "leaflet";
import { useState } from "react";
import { Marker } from "react-leaflet";
import PotholeDetails from "./PotholeDetails";

export default function PotholeMarkers({
  setError,
  handleFixed,
  handleUpvote,
  potholes,
  setPotholes,
}: {
  setError: SetErrorHandler;
  handleFixed: (
    id: string,
    setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>,
    setSelectedPothole: React.Dispatch<React.SetStateAction<Pothole | null>>,
    setError: SetErrorHandler
  ) => void;
  handleUpvote: (
    id: string,
    setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>,
    setSelectedPothole: React.Dispatch<React.SetStateAction<Pothole | null>>,
    setError: SetErrorHandler
  ) => void;
  potholes: Pothole[];
  setPotholes: React.Dispatch<React.SetStateAction<Pothole[]>>;
}) {
  const [selectedPothole, setSelectedPothole] = useState<Pothole | null>(null);

  return (
    <>
      {potholes.map((pothole, index) => {
        const emoji = painRatingEmoji[pothole.rating] || "❔";
        const emojiIcon = L.divIcon({
          html: `<span style="display:inline-flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;background:#fff;border-radius:50%;box-shadow:0 2px 8px 0 #0002;font-size:1.75rem;line-height:2rem; border: 2px solid grey;padding:4px">${emoji}</span>`,
          className: "emoji-marker",
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });
        return (
          <Marker
            key={index}
            position={[pothole.latitude, pothole.longitude]}
            icon={emojiIcon}
            eventHandlers={{
              click: () => setSelectedPothole(pothole),
            }}
          />
        );
      })}
      {selectedPothole && (
        <Drawer
          anchor="bottom"
          open={true}
          onClose={() => setSelectedPothole(null)}
        >
          <PotholeDetails
            pothole={selectedPothole}
            onFixed={(fixed = true) =>
              handleFixed(
                selectedPothole.id,
                setPotholes,
                setSelectedPothole,
                setError,
                fixed
              )
            }
            onUpvote={() =>
              handleUpvote(
                selectedPothole.id,
                setPotholes,
                setSelectedPothole,
                setError
              )
            }
            hasUpvoted={
              localStorage.getItem(`upvoted-${selectedPothole.id}`) === "true"
            }
          />
        </Drawer>
      )}
    </>
  );
}
