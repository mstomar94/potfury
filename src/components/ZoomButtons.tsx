import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import L from "leaflet";

export default function ZoomButtons({ map }: { map: L.Map | null }) {
  const handleZoomIn = () => map?.zoomIn();
  const handleZoomOut = () => map?.zoomOut();

  return (
    <div className="absolute top-20 right-4 z-[1000] flex flex-col items-center">
      <button
        className="bg-white w-8 h-8 rounded-t-full shadow-md flex items-center justify-center border-b border-gray-300"
        onClick={e => {
          e.stopPropagation();
          handleZoomIn();
        }}
        disabled={!map}
      >
        <AddIcon className="w-6 h-6" />
      </button>
      <button
        className="bg-white w-8 h-8 rounded-b-full shadow-md flex items-center justify-center"
        onClick={e => {
          e.stopPropagation();
          handleZoomOut();
        }}
        disabled={!map}
      >
        <RemoveIcon className="w-6 h-6" />
      </button>
    </div>
  );
}
