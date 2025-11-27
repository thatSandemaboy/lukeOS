'use client';

import React from 'react';
import { DesktopProvider } from './DesktopContext';
import DesktopIcons from './DesktopIcons';
import WindowLayer from './WindowLayer';
import Taskbar from './Taskbar';
import WeatherEffects from './WeatherEffects';

export default function Desktop() {
  return (
    <DesktopProvider>
      <div className="desktop relative w-screen h-screen overflow-hidden">
        {/* Wallpaper Background */}
        <div className="wallpaper absolute inset-0 bg-gradient-to-b from-blue-300 via-blue-200 to-green-200" />
        
        {/* Weather Effects Overlay */}
        <WeatherEffects />
        
        {/* Desktop Icons */}
        <DesktopIcons />
        
        {/* Window Layer */}
        <WindowLayer />
        
        {/* Taskbar */}
        <Taskbar />
      </div>
    </DesktopProvider>
  );
}

