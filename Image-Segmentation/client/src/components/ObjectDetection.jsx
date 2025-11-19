// src/components/ObjectDetection.jsx
import React, { useState, useRef } from 'react';
import { Eye } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import CustomCursor from './CustomCursor';

const API_BASE_URL = 'http://localhost:5000';

const ObjectDetection = ({ loading, setLoading, error, setError }) => {
  const [detectionResult, setDetectionResult] = useState(null);
  const imageInputRef = useRef(null);

  const handleUpload = async () => {
    const file = imageInputRef.current?.files?.[0];
    if (!file) {
      setError('Please select an image file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch(`${API_BASE_URL}/api/detect_objects`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setDetectionResult(data);
    } catch (err) {
      setError(err.message || 'Error processing image');
      console.error('Object Detection Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white relative">
      <AnimatedBackground />
      <CustomCursor />
      <div className="bg-gray-900/80 rounded-lg p-6 relative z-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Eye className="text-neonPink" />
          Object Detection
        </h2>

        <div className="mb-4">
          <div className="mb-4">
            <input
              type="file"
              ref={imageInputRef}
              accept="image/jpeg,image/png"
              className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neonPink/20 file:text-neonPink hover:file:bg-neonPink/30"
            />
          </div>
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-neonPink text-dark px-6 py-2 rounded-lg hover:bg-neonPink/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Processing...' : 'Detect Objects'}
          </button>
        </div>

        {detectionResult && (
          <div className="border-t border-gray-700 pt-4">
            {detectionResult.image && (
              <img
                src={detectionResult.image}
                alt="Processed with object detection"
                className="max-w-full h-auto rounded-lg mb-4"
                onError={(e) => console.error('Error loading image:', e)}
              />
            )}
            {detectionResult.detections?.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2 text-gray-300">Detected Objects:</h3>
                <ul className="space-y-1">
                  {detectionResult.detections.map((detection, index) => (
                    <li key={index} className="bg-gray-800/50 px-3 py-2 rounded">
                      <span className="font-medium text-gray-200">{detection.class}</span>
                      <span className="text-gray-400 ml-2">
                        (Confidence: {(detection.confidence * 100).toFixed(2)}%)
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ObjectDetection;