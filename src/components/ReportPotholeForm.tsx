// src/components/ReportPotholeForm.tsx
import { LatLngTuple } from 'leaflet';
import { PainValue } from '@/types/common';
import { useState } from 'react';
import { useErrorAlert } from '../context/ErrorAlertContext';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { v4 as uuidv4 } from 'uuid';

const painValues: PainValue[] = [
  { value: 1, label: 'Slight Bump', emoji: '😐' },
  { value: 2, label: 'Noticeable', emoji: '😬' },
  { value: 3, label: 'Jarring', emoji: '😱' },
  { value: 4, label: 'Very Rough', emoji: '😨' },
  { value: 5, label: 'Extremely Rough', emoji: '🤯' },
];

export default function ReportPotholeForm({
  position,
  onClose,
}: {
  position: LatLngTuple;
  onClose: () => void;
}) {
  const [rating, setRating] = useState<number>(3);
  const [photo, setPhoto] = useState<File | null>(null);

  const resizeImage = (file: File): Promise<File> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          let width = img.width;
          let height = img.height;

          if (width > 512 || height > 512) {
            if (width > height) {
              height = (height / width) * 512;
              width = 512;
            } else {
              width = (width / height) * 512;
              height = 512;
            }
          }

          canvas.width = width;
          canvas.height = height;

          ctx?.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            if (blob) {
              const resizedFile = new File([blob], file.name, { type: file.type });
              resolve(resizedFile);
            } else {
              resolve(file);
            }
          }, file.type);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const [success, setSuccess] = useState<string | null>(null);
  const { setError } = useErrorAlert();

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (photo) {
      setError('Please remove the existing image before uploading a new one.');
      return;
    }
    const file = e.target.files?.[0];
    if (file) {
      const resizedFile = await resizeImage(file);
      setPhoto(resizedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess(null);
    const formData = {
      id: uuidv4(),
      latitude: position[0],
      longitude: position[1],
      rating: rating,
      photo: photo ? await toBase64(photo) : null,
    };

    try {
      const response = await fetch('/api/potholes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess('Pothole reported successfully!');
        setTimeout(() => {
          setSuccess(null);
          onClose();
        }, 1500);
      } else {
        setError('Failed to report pothole');
      }
    } catch (error: unknown) {
      console.error('Error reporting pothole:', error);
      setError('Error reporting pothole');
    }
  };

  const toBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const selectedPainValue = painValues.find((pain) => pain.value === rating);

  return (
    <div className="fixed bottom-0 left-0 w-full z-[1000] animate-slide-up flex justify-center items-end pointer-events-none">
      <div className="bg-white w-full max-w-md rounded-t-2xl shadow-2xl p-6 border-t border-gray-200 pointer-events-auto">
        <h2 className="text-lg font-bold text-center mb-3 text-gray-800">Report a Pothole</h2>
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Severity (Road Bump)</label>
            <div className="flex flex-col items-center mb-2">
              <span className="text-4xl mb-1">{selectedPainValue?.emoji}</span>
              <span className="text-xs text-gray-500">{selectedPainValue?.label}</span>
            </div>
            <Box sx={{ width: '100%', padding: '0 4px' }}>
              <Slider
                value={rating}
                onChange={(e, newValue) => setRating(newValue as number)}
                step={1}
                marks={painValues.map((pain) => ({ value: pain.value }))}
                min={1}
                max={5}
                aria-label="Severity"
                valueLabelDisplay="off"
              />
            </Box>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Upload Photo</label>
            <input
              type="file"
              accept="image/*"
              id="photo"
              onChange={handleImageChange}
              className="hidden"
            />
            {photo ? (
              <div className="flex flex-col items-center justify-center w-full p-3 border-2 border-dashed border-blue-300 rounded-lg bg-blue-50">
                <div className="mb-2">
                  <img
                    src={URL.createObjectURL(photo)}
                    alt="Uploaded"
                    className="w-24 h-24 object-cover rounded-md shadow"
                  />
                </div>
                <button
                  type="button"
                  className="text-xs text-red-600 font-semibold hover:text-red-700"
                  onClick={() => setPhoto(null)}
                >
                  Remove Image
                </button>
              </div>
            ) : (
              <label
                htmlFor="photo"
                className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition"
              >
                <PhotoCameraIcon fontSize="large" className="text-blue-400 mb-1" />
                <span className="text-xs text-gray-600 font-medium">Tap or drag a photo (optional, max 1)</span>
              </label>
            )}
          </div>
          <div className="flex flex-col gap-2 mt-2">
            <button
              type="submit"
              className="w-full bg-blue-500 text-white font-semibold p-2 rounded-xl hover:bg-blue-600 shadow transition"
            >
              Report Pothole
            </button>
            <button
              type="button"
              className="w-full bg-gray-100 text-gray-700 font-semibold p-2 rounded-xl hover:bg-gray-200 transition"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
