'use client';

import React, { useState, useRef, useEffect } from 'react';
import { WindowState } from './types';
import { useDesktop } from './DesktopContext';
import { APP_CONFIGS } from './apps';

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
}

export default function Window({ window, children }: WindowProps) {
  const {
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowPosition,
    updateWindowSize,
    focusedWindowId,
  } = useDesktop();

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const windowRef = useRef<HTMLDivElement>(null);
  const titleBarRef = useRef<HTMLDivElement>(null);

  const isFocused = focusedWindowId === window.id;
  const config = APP_CONFIGS[window.appId];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && !window.maximized) {
        const newX = e.clientX - dragStart.x;
        const newY = e.clientY - dragStart.y;
        const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;
        updateWindowPosition(
          window.id,
          Math.max(0, Math.min(newX, screenWidth - window.width)),
          Math.max(0, Math.min(newY, screenHeight - window.height - 50))
        );
      } else if (isResizing && !window.maximized) {
        const deltaX = e.clientX - resizeStart.x;
        const deltaY = e.clientY - resizeStart.y;
        updateWindowSize(
          window.id,
          resizeStart.width + deltaX,
          resizeStart.height + deltaY
        );
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart, resizeStart, window, updateWindowPosition, updateWindowSize]);

  const handleTitleBarMouseDown = (e: React.MouseEvent) => {
    if (e.detail === 2) {
      // Double-click to maximize/restore
      toggleMaximizeWindow(window.id);
      return;
    }
    focusWindow(window.id);
    if (!window.maximized) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - window.x,
        y: e.clientY - window.y,
      });
    }
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    focusWindow(window.id);
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: window.width,
      height: window.height,
    });
  };

  if (window.minimized) {
    return null;
  }

  return (
    <div
      ref={windowRef}
      className="window absolute rounded-lg shadow-2xl overflow-hidden"
      style={{
        left: `${window.x}px`,
        top: `${window.y}px`,
        width: `${window.width}px`,
        height: `${window.height}px`,
        zIndex: window.zIndex,
        border: isFocused ? '3px solid #4A90E2' : '3px solid #CCCCCC',
        backgroundColor: 'var(--color-window-bg)',
        transition: isDragging || isResizing ? 'none' : 'border-color 0.2s ease',
      }}
      onClick={() => focusWindow(window.id)}
    >
      {/* Title Bar */}
      <div
        ref={titleBarRef}
        className="title-bar flex items-center justify-between px-4 py-2 cursor-move"
        style={{
          backgroundColor: isFocused ? '#4A90E2' : '#CCCCCC',
          color: '#FFFFFF',
          fontWeight: 'bold',
          fontSize: '16px',
        }}
        onMouseDown={handleTitleBarMouseDown}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{config.icon}</span>
          <span>{window.title}</span>
        </div>
        <div className="flex gap-2">
          <button
            className="w-8 h-8 rounded hover:bg-white hover:bg-opacity-20 flex items-center justify-center text-lg"
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(window.id);
            }}
            title="Minimize"
          >
            −
          </button>
          <button
            className="w-8 h-8 rounded hover:bg-white hover:bg-opacity-20 flex items-center justify-center text-lg"
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeWindow(window.id);
            }}
            title={window.maximized ? 'Restore' : 'Maximize'}
          >
            {window.maximized ? '⤓' : '⤢'}
          </button>
          <button
            className="w-8 h-8 rounded hover:bg-red-500 flex items-center justify-center text-lg"
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(window.id);
            }}
            title="Close"
          >
            ×
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div
        className="window-content overflow-auto"
        style={{
          height: `${window.height - 40}px`,
          backgroundColor: '#FFFFFF',
        }}
      >
        {children}
      </div>

      {/* Resize Handle */}
      {!window.maximized && (
        <div
          className="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize"
          style={{
            background: 'linear-gradient(135deg, transparent 0%, transparent 40%, #888 40%, #888 60%, transparent 60%)',
          }}
          onMouseDown={handleResizeMouseDown}
        />
      )}
    </div>
  );
}

