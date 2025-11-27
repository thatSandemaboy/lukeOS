'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { WindowState, WeatherTheme } from './types';
import { AppId, APP_CONFIGS } from './apps';

interface DesktopContextValue {
  windows: WindowState[];
  focusedWindowId: string | null;
  weather: WeatherTheme;
  openWindow: (appId: AppId) => void;
  closeWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  toggleMaximizeWindow: (windowId: string) => void;
  updateWindowPosition: (windowId: string, x: number, y: number) => void;
  updateWindowSize: (windowId: string, width: number, height: number) => void;
  updateWindowData: (windowId: string, data: Record<string, any>) => void;
  setWeather: (weather: WeatherTheme) => void;
  maxZIndex: number;
}

const DesktopContext = createContext<DesktopContextValue | undefined>(undefined);

export function DesktopProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [focusedWindowId, setFocusedWindowId] = useState<string | null>(null);
  const [weather, setWeather] = useState<WeatherTheme>('sunny');
  const maxZIndexRef = useRef(1000);

  const getNextZIndex = useCallback(() => {
    maxZIndexRef.current += 1;
    return maxZIndexRef.current;
  }, []);

  const openWindow = useCallback((appId: AppId) => {
    const config = APP_CONFIGS[appId];
    const windowId = `${appId}-${Date.now()}`;
    const newZIndex = getNextZIndex();

    const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
    const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;
    const newWindow: WindowState = {
      id: windowId,
      appId,
      title: config.name,
      x: Math.max(50, (screenWidth - config.defaultWidth) / 2),
      y: Math.max(50, (screenHeight - config.defaultHeight) / 2),
      width: config.defaultWidth,
      height: config.defaultHeight,
      zIndex: newZIndex,
      minimized: false,
      maximized: false,
      appData: {},
    };

    setWindows((prev) => [...prev, newWindow]);
    setFocusedWindowId(windowId);
  }, [getNextZIndex]);

  const closeWindow = useCallback((windowId: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== windowId));
    setFocusedWindowId((prev) => (prev === windowId ? null : prev));
  }, []);

  const focusWindow = useCallback((windowId: string) => {
    const newZIndex = getNextZIndex();
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, zIndex: newZIndex, minimized: false } : w
      )
    );
    setFocusedWindowId(windowId);
  }, [getNextZIndex]);

  const minimizeWindow = useCallback((windowId: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, minimized: true } : w))
    );
    setFocusedWindowId((prev) => (prev === windowId ? null : prev));
  }, []);

  const toggleMaximizeWindow = useCallback((windowId: string) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;
        const maximized = !w.maximized;
        const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;
        return {
          ...w,
          maximized,
          x: maximized ? 0 : Math.max(50, (screenWidth - w.width) / 2),
          y: maximized ? 0 : Math.max(50, (screenHeight - w.height) / 2),
          width: maximized ? screenWidth : APP_CONFIGS[w.appId].defaultWidth,
          height: maximized ? screenHeight : APP_CONFIGS[w.appId].defaultHeight,
        };
      })
    );
  }, []);

  const updateWindowPosition = useCallback((windowId: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, x, y } : w))
    );
  }, []);

  const updateWindowSize = useCallback((windowId: string, width: number, height: number) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;
        const config = APP_CONFIGS[w.appId];
        const minWidth = config.minWidth || 200;
        const minHeight = config.minHeight || 200;
        return {
          ...w,
          width: Math.max(minWidth, width),
          height: Math.max(minHeight, height),
        };
      })
    );
  }, []);

  const updateWindowData = useCallback((windowId: string, data: Record<string, any>) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, appData: { ...w.appData, ...data } } : w
      )
    );
  }, []);

  return (
    <DesktopContext.Provider
      value={{
        windows,
        focusedWindowId,
        weather,
        openWindow,
        closeWindow,
        focusWindow,
        minimizeWindow,
        toggleMaximizeWindow,
        updateWindowPosition,
        updateWindowSize,
        updateWindowData,
        setWeather,
        maxZIndex: maxZIndexRef.current,
      }}
    >
      {children}
    </DesktopContext.Provider>
  );
}

export function useDesktop() {
  const context = useContext(DesktopContext);
  if (context === undefined) {
    throw new Error('useDesktop must be used within a DesktopProvider');
  }
  return context;
}

