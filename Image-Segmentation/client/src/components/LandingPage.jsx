// src/components/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Image as ImageIcon, Video, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import CustomCursor from './CustomCursor';
import AnimatedBackground from './AnimatedBackground';

const LandingPage = () => {
  const features = [
    {
      title: 'Object Detection',
      description: 'Detect and identify objects in images with high accuracy using advanced AI.',
      icon: Eye,
      route: '/detection',
      color: 'bg-neonPink',
    },
    // {
    //   title: 'Handwriting Recognition',
    //   description: 'Convert handwritten notes to digital text.',
    //   icon: ImageIcon,
    //   route: '/handwriting',
    //   color: 'bg-neonCyan',
    // },
    {
      title: 'Video Processing',
      description: 'Analyze and process videos for real-time object detection.',
      icon: Video,
      route: '/video',
      color: 'bg-neonPurple',
    },
    {
      title: 'Live Webcam Detection',
      description: 'Perform real-time object detection using your webcam.',
      icon: Camera,
      route: '/webcam',
      color: 'bg-neonPink',
    },
  ];

  return (
    <div className="min-h-screen text-white relative">
      <AnimatedBackground />
      <CustomCursor />
      <section className="py-20 px-4 bg-transparent relative z-10 pointer-events-none">
        <div className="max-w-6xl mx-auto text-center pointer-events-auto">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white neon-text-glow"
          >
            Object Detection using Image Segmentation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Unleash the power of AI with CNN object detection, handwriting recognition, and more.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/detection"
              className="inline-block bg-neonCyan text-dark px-8 py-3 rounded-full font-semibold hover:bg-neonPink neon-glow transition-colors"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
      <section className="py-16 px-4 bg-transparent relative z-10 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neonCyan neon-text-glow">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ title, description, icon: Icon, route, color }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className=" rounded-lg p-6 hover:neon-glow transition-all duration-300 hover:shadow-custom-red"
              >
                <div className={`${color} p-3 rounded-full inline-flex mb-4 animate-pulse-neon `}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-neonPink">{title}</h3>
                <p className="text-gray-400 mb-4">{description}</p>
                <Link
                  to={route}
                  className="text-neonCyan font-medium hover:text-neonPink transition-colors"
                >
                  Try it now →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <footer className="py-8 px-4 bg-transparent relative z-10 pointer-events-none text-center">
        <p className="text-gray-400 pointer-events-auto">
          © 2025 Object Detection & Recognition Suite. Developed By Shubham.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;