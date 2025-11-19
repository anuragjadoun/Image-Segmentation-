// src/components/Navbar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Camera, Image as ImageIcon, Video, Eye } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import CustomCursor from './CustomCursor';

const Navbar = () => {
  const tabs = [
    { id: '/detection', label: 'Object Detection', icon: Eye },
    // { id: '/handwriting', label: 'Handwriting Recognition', icon: ImageIcon },
    {id: '/video', label: 'Video Processing', icon: Video },
    { id: '/webcam', label: 'Live Webcam', icon: Camera },
  ];

  return (
    <div className="relative text-white">
      <AnimatedBackground />
      <CustomCursor />
      <nav className=" p-4 mb-4 z-20 relative">
        <div class="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <NavLink to={"/"}>
            <h1 className="text-2xl font-bold mb-6 text-black neon-text-glow">Object Detection & Recognition Suite</h1></NavLink>
            <div className="flex gap-2 flex-wrap">
              {tabs.map(({ id, label, icon: Icon }) => (
                <NavLink
                  key={id}
                  to={id}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-neonPink text-dark neon-glow'
                        : 'bg-gray-800/80 text-neonCyan hover:bg-gray-700/80 hover:text-neonPink'
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;