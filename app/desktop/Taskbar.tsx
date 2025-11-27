'use client';

import React, { useState, useEffect } from 'react';
import { useDesktop } from './DesktopContext';
import StartMenu from './StartMenu';
import { APP_CONFIGS } from './apps';

export default function Taskbar() {
  const { windows, focusWindow, focusedWindowId } = useDesktop();
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const runningWindows = windows.filter((w) => !w.minimized && w.id);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  return (
    <>
      <div
        className="taskbar absolute bottom-0 left-0 right-0 h-16 flex items-center px-4 gap-2 shadow-2xl"
        style={{
          backgroundColor: 'var(--color-taskbar)',
          borderTop: '3px solid #1A252F',
        }}
      >
        {/* Start Button */}
        <button
          className="start-button px-6 py-3 rounded-lg font-bold text-white text-lg flex items-center gap-2 hover:bg-opacity-80"
          style={{
            backgroundColor: '#4A90E2',
          }}
          onClick={() => setShowStartMenu(!showStartMenu)}
        >
          <span className="text-2xl">🚀</span>
          <span>Start</span>
        </button>

        {/* Running Windows */}
        <div className="flex-1 flex gap-2 overflow-x-auto">
          {runningWindows.map((window) => {
            const config = APP_CONFIGS[window.appId];
            const isFocused = focusedWindowId === window.id;
            return (
              <button
                key={window.id}
                className="taskbar-window px-4 py-2 rounded-lg flex items-center gap-2 min-w-fit whitespace-nowrap"
                style={{
                  backgroundColor: isFocused ? '#4A90E2' : '#34495E',
                  color: '#FFFFFF',
                  fontWeight: isFocused ? 'bold' : 'normal',
                  border: isFocused ? '2px solid #FFD700' : '2px solid transparent',
                }}
                onClick={() => {
                  if (isFocused) {
                    // If already focused, minimize it
                    focusWindow(window.id);
                  } else {
                    focusWindow(window.id);
                  }
                }}
              >
                <span className="text-xl">{config.icon}</span>
                <span>{window.title}</span>
              </button>
            );
          })}
        </div>

        {/* System Tray */}
        <div
          className="system-tray px-4 py-2 rounded-lg flex items-center gap-2"
          style={{
            backgroundColor: '#1A252F',
            color: '#FFFFFF',
            fontWeight: 'bold',
            fontSize: '18px',
          }}
        >
          <span>🕐</span>
          <span>{formatTime(currentTime)}</span>
        </div>
      </div>

      {/* Start Menu */}
      {showStartMenu && (
        <StartMenu onClose={() => setShowStartMenu(false)} />
      )}
    </>
  );
}

