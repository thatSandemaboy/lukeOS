'use client';

import React from 'react';
import { useDesktop } from './DesktopContext';
import { AVAILABLE_APPS } from './apps';

interface StartMenuProps {
  onClose: () => void;
}

export default function StartMenu({ onClose }: StartMenuProps) {
  const { openWindow } = useDesktop();

  const handleAppClick = (appId: string) => {
    openWindow(appId as any);
    onClose();
  };

  return (
    <div
      className="start-menu absolute bottom-20 left-4 w-80 rounded-lg shadow-2xl overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
        border: '4px solid #4A90E2',
        maxHeight: '70vh',
        overflowY: 'auto',
      }}
    >
      <div
        className="start-menu-header px-4 py-3"
        style={{
          backgroundColor: '#4A90E2',
          color: '#FFFFFF',
          fontWeight: 'bold',
          fontSize: '20px',
        }}
      >
        🚀 Apps
      </div>
      <div className="start-menu-content p-4">
        {AVAILABLE_APPS.map((app) => (
          <button
            key={app.id}
            className="app-item w-full flex items-center gap-4 p-4 rounded-lg mb-2 hover:bg-blue-100 cursor-pointer transition-colors"
            onClick={() => handleAppClick(app.id)}
          >
            <span className="text-4xl">{app.icon}</span>
            <div className="flex flex-col items-start">
              <span className="font-bold text-lg text-gray-800">{app.name}</span>
              <span className="text-sm text-gray-500">Click to open</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

