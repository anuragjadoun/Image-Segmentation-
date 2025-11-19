// src/components/VideoProcessing.jsx
import React, { useState, useRef } from 'react';
import { Video } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import CustomCursor from './CustomCursor';

const API_BASE_URL = 'http://localhost:5000';

const VideoProcessing = ({ loading, setLoading, error, setError }) => {
  const [videoStreamUrl, setVideoStreamUrl] = useState('');
  const videoInputRef = useRef(null);

  const handleUpload = async () => {
    const file = videoInputRef.current?.files?.[0];
    if (!file) {
      setError('Please select a video file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('video', file);

      const response = await fetch(`${API_BASE_URL}/api/upload_video`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setVideoStreamUrl(data.stream_url);
    } catch (err) {
      setError(err.message || 'Error processing video');
      console.error('Video Processing Error:', err);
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
          <Video className="text-neonPurple" />
          Video Processing
        </h2>

        <div className="mb-4">
          <div className="mb-4">
            <input
              type="file"
              ref={videoInputRef}
              accept="video/mp4,video/avi,video/quicktime"
              className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neonPurple/20 file:text-neonPurple hover:file:bg-neonPurple/30"
            />
          </div>
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-neonPurple text-dark px-6 py-2 rounded-lg hover:bg-neonPurple/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Processing...' : 'Process Video'}
          </button>
        </div>

        {videoStreamUrl && (
          <div className="border-t border-gray-700 pt-4">
            <h3 className="font-semibold mb-2 text-gray-300">Processed Video Stream:</h3>
            <video
              src={videoStreamUrl}
              controls
              autoPlay
              className="max-w-full h-auto rounded-lg border border-gray-700"
              onError={(e) => console.error('Error loading video:', e)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoProcessing;