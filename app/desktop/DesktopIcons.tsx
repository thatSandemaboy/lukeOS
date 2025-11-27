'use client';

import React, { useState } from 'react';
import { useDesktop } from './DesktopContext';
import { AVAILABLE_APPS } from './apps';

export default function DesktopIcons() {
  const { openWindow } = useDesktop();
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);

  const handleIconClick = (appId: string) => {
    setSelectedIcon(appId);
  };

  const handleIconDoubleClick = (appId: string) => {
    openWindow(appId as any);
    setSelectedIcon(null);
  };

  return (
    <div className="desktop-icons absolute inset-0 p-8 pointer-events-none">
      <div className="grid grid-cols-4 gap-8 max-w-4xl pointer-events-auto">
        {AVAILABLE_APPS.map((app) => (
          <div
            key={app.id}
            className="icon-container flex flex-col items-center cursor-pointer"
            onClick={() => handleIconClick(app.id)}
            onDoubleClick={() => handleIconDoubleClick(app.id)}
            style={{
              transform: selectedIcon === app.id ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.2s ease',
            }}
          >
            <div
              className="icon w-20 h-20 rounded-2xl flex items-center justify-center text-5xl shadow-lg mb-2"
              style={{
                backgroundColor: selectedIcon === app.id ? '#FFD700' : '#FFFFFF',
                border: selectedIcon === app.id ? '4px solid #FF6B9D' : '4px solid transparent',
              }}
            >
              {app.icon}
            </div>
            <span
              className="icon-label text-white text-sm font-bold text-center px-2 py-1 rounded"
              style={{
                backgroundColor: selectedIcon === app.id ? 'rgba(255, 107, 157, 0.8)' : 'rgba(0, 0, 0, 0.5)',
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              }}
            >
              {app.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

