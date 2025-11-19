// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ErrorMessage from './components/ErrorMessage';
import ObjectDetection from './components/ObjectDetection';
import HandwritingRecognition from './components/HandwritingRecognition';
import VideoProcessing from './components/VideoProcessing';
import WebcamDetection from './components/WebcamDetection';
import LandingPage from './components/LandingPage';
import CustomCursor from './components/CustomCursor';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const componentProps = { loading, setLoading, error, setError };

  return (
    <div className="min-h-screen bg-dark">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/detection"
          element={
            <>
              <Navbar />
              <main className="max-w-4xl mx-auto px-4 pb-8">
                <CustomCursor />
                <ErrorMessage error={error} />
                <ObjectDetection {...componentProps} />
              </main>
            </>
          }
        />
        <Route
          path="/handwriting"
          element={
            <>
              <Navbar />
              <main className="max-w-4xl mx-auto px-4 pb-8">
                <CustomCursor />
                <ErrorMessage error={error} />
                <HandwritingRecognition {...componentProps} />
              </main>
            </>
          }
        />
        <Route
          path="/video"
          element={
            <>
              <Navbar />
              <main className="max-w-4xl mx-auto px-4 pb-8">
                <CustomCursor />
                <ErrorMessage error={error} />
                <VideoProcessing {...componentProps} />
              </main>
            </>
          }
        />
        <Route
          path="/webcam"
          element={
            <>
              <Navbar />
              <main className="max-w-4xl mx-auto px-4 pb-8">
                <CustomCursor />
                <ErrorMessage error={error} />
                <WebcamDetection {...componentProps} />
              </main>
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;