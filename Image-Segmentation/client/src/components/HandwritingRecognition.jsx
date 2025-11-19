// src/components/HandwritingRecognition.jsx
import React, { useState, useRef } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000';

const HandwritingRecognition = ({ loading, setLoading, error, setError }) => {
  const [recognitionResult, setRecognitionResult] = useState(null);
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

      const response = await fetch(`${API_BASE_URL}/api/recognize_handwriting`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setRecognitionResult(data);
    } catch (err) {
      setError(err.message || 'Error processing image');
      console.error('Handwriting Recognition Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900/80 rounded-lg p-6 text-white">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <ImageIcon className="text-neonCyan" />
        Handwriting Recognition
      </h2>

      <div className="mb-4">
        <div className="mb-4">
          <input
            type="file"
            ref={imageInputRef}
            accept="image/jpeg,image/png"
            className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neonCyan/20 file:text-neonCyan hover:file:bg-neonCyan/30"
          />
        </div>
        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-neonCyan text-dark px-6 py-2 rounded-lg hover:bg-neonCyan/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Processing...' : 'Recognize Handwriting'}
        </button>
      </div>

      {recognitionResult && (
        <div className="border-t border-gray-700 pt-4">
          <h3 className="font-semibold mb-2 text-gray-300">Recognized Text:</h3>
          <p className="text-gray-400">{recognitionResult.text || 'No text recognized'}</p>
        </div>
      )}
    </div>
  );
};

export default HandwritingRecognition;