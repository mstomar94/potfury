import { Pothole } from "@/types/common";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import React from "react";
import Image from "next/image";

const painValues = [
  { value: 1, label: "Slight Bump", emoji: "😐" },
  { value: 2, label: "Noticeable", emoji: "😬" },
  { value: 3, label: "Jarring", emoji: "😱" },
  { value: 4, label: "Very Rough", emoji: "😨" },
  { value: 5, label: "Extremely Rough", emoji: "🤯" },
];
const getPainValue = (rating: number) =>
  painValues.find((pain) => pain.value === rating);

function formatDate(dateString: string) {
  const date = new Date(dateString);
  // e.g. "Sep 23, 2025, 09:15 AM"
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function PotholeDetails({
  pothole,
  onFixed,
  onUpvote,
  hasUpvoted,
}: {
  pothole: Pothole;
  onFixed: (fixed?: boolean) => void;
  onUpvote: () => void;
  hasUpvoted: boolean;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-xl font-bold mb-2 text-center text-gray-900 tracking-tight">
        Pothole Details
      </h2>
      <div className="flex flex-col items-center mb-2">
        <div className="bg-gray-50 h-20 w-20 flex items-center justify-center rounded-full text-5xl shadow-inner border-2 border-blue-200 mb-2">
          {getPainValue(pothole.rating)?.emoji || ""}
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-base font-semibold text-gray-800">
            {getPainValue(pothole.rating)?.label || "Unknown"}
          </span>
          {pothole.fixed && (
            <span className="flex items-center gap-1 mt-1 px-2 py-0.5 bg-green-50 border border-green-200 rounded-full text-xs font-semibold text-green-700 shadow-sm">
              <svg
                className="w-4 h-4 text-green-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Fixed
            </span>
          )}
        </div>
      </div>
      {pothole.photo && (
        <div className="mb-4">
          <Image
            src={pothole.photo}
            alt="Pothole Photo"
            width={416}
            height={186}
            className="w-full h-44 object-cover rounded-lg border border-gray-200 shadow-inner"
            priority={false}
          />
        </div>
      )}
      <div className="flex flex-col items-center justify-center gap-2 mb-3 flex-wrap text-sm">
        {pothole.reportedAt && (
          <span className="inline-block px-2 py-1 rounded bg-gray-100 text-gray-500">
            Reported at: {formatDate(pothole.reportedAt)}
          </span>
        )}
        <span className="inline-block px-2 py-1 rounded bg-blue-50 text-blue-600 font-medium">
          Reported by {pothole.reportCount} user{pothole.reportCount !== 1 ? "s" : ""}
        </span>
      </div>
      {!pothole.fixed && <hr className="my-4" />}
      <div className="flex justify-between gap-2">
        {!pothole.fixed && (
          <button
            className="bg-green-500 text-white p-2 rounded hover:bg-green-600 flex items-center justify-center gap-2 font-semibold shadow transition-all"
            style={{ width: hasUpvoted ? "100%" : "50%" }}
            onClick={() => onFixed(true)}
          >
            <CheckCircleOutlineIcon className="w-5 h-5" />
            Mark Fixed
          </button>
        )}
        {pothole.fixed && (
          <button
            className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 flex items-center justify-center gap-2 font-semibold shadow transition-all w-full"
            onClick={() => {
              if (window.confirm("Are you sure you want to reopen this pothole?")) {
                onFixed(false);
              }
            }}
          >
            Reopen
          </button>
        )}
        {!pothole.fixed && !hasUpvoted && (
          <button
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 flex-1 font-semibold shadow transition-all"
            style={{ width: pothole.fixed ? "100%" : "50%" }}
            onClick={onUpvote}
          >
            +1
          </button>
        )}
      </div>
    </div>
  );
}
