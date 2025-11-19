// src/components/WebcamDetection.jsx
import React, { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import CustomCursor from './CustomCursor';

const API_BASE_URL = 'http://localhost:5000';

const WebcamDetection = ({ loading, setLoading, error, setError }) => {
  const [webcamStreamUrl, setWebcamStreamUrl] = useState('');
  const [webcamActive, setWebcamActive] = useState(false);

  useEffect(() => {
    const checkWebcamStatus = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/webcam_status`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setWebcamActive(data.active);

        if (data.active) {
          const timestamp = new Date().getTime();
          setWebcamStreamUrl(`${API_BASE_URL}/webcam?t=${timestamp}`);
        }
      } catch (err) {
        console.error('Error checking webcam status:', err);
        setError('Error checking webcam status');
      }
    };

    checkWebcamStatus();

    return () => {
      if (webcamActive) {
        fetch(`${API_BASE_URL}/api/stop_webcam`, { method: 'POST' })
          .catch((err) => console.error('Error stopping webcam on cleanup:', err));
      }
    };
  }, [webcamActive, setError]);

  const toggleWebcam = async () => {
    setLoading(true);
    setError('');

    try {
      if (webcamActive) {
        const response = await fetch(`${API_BASE_URL}/api/stop_webcam`, {
          method: 'POST',
        });
        if (!response.ok) throw new Error('Network response was not ok');

        setWebcamActive(false);
        setWebcamStreamUrl('');
      } else {
        const response = await fetch(`${API_BASE_URL}/api/start_webcam`, {
          method: 'POST',
        });
        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        setWebcamActive(true);
        const timestamp = new Date().getTime();
        setWebcamStreamUrl(`${data.stream_url}?t=${timestamp}`);
      }
    } catch (err) {
      setError(err.message || `Error ${webcamActive ? 'stopping' : 'starting'} webcam`);
      console.error('Webcam Error:', err);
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
          <Camera className="text-neonPink" />
          Webcam Object Detection
        </h2>

        <button
          onClick={toggleWebcam}
          disabled={loading}
          className={`px-6 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
            webcamActive
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-neonPink hover:bg-neonPink/80 text-dark'
          }`}
        >
          {loading ? 'Processing...' : webcamActive ? 'Turn Webcam OFF' : 'Turn Webcam ON'}
        </button>

        {webcamStreamUrl && (
          <div className="border-t border-gray-700 pt-4 mt-4">
            <h3 className="font-semibold mb-2 text-gray-300">
              Webcam Stream:
              <span
                className={`ml-2 px-2 py-1 rounded text-sm ${
                  webcamActive ? 'bg-green-800/50 text-green-300' : 'bg-red-800/50 text-red-300'
                }`}
              >
                {webcamActive ? 'Active' : 'Inactive'}
              </span>
            </h3>
            <img
              src={webcamStreamUrl}
              alt="Webcam stream with object detection"
              className="max-w-full h-auto rounded-lg border border-gray-700"
              onError={(e) => {
                console.error('Error loading webcam stream:', e);
                setError('Error loading webcam stream');
              }}
            />
            <p className="text-gray-400 mt-2 text-sm">
              {webcamActive ? 'Real-time object detection running' : 'Webcam is currently turned off'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WebcamDetection;