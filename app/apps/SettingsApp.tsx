'use client';

import React from 'react';
import { useDesktop } from '../desktop/DesktopContext';
import { WeatherTheme } from '../desktop/types';

interface SettingsAppProps {
  windowId: string;
}

export default function SettingsApp({ windowId }: SettingsAppProps) {
  const { weather, setWeather } = useDesktop();

  const weatherOptions: { value: WeatherTheme; label: string; icon: string; description: string }[] = [
    { value: 'sunny', label: 'Sunny', icon: '☀️', description: 'Bright and warm!' },
    { value: 'snow', label: 'Snow', icon: '❄️', description: 'Snowflakes falling!' },
    { value: 'rain', label: 'Rain', icon: '🌧️', description: 'Rainy day fun!' },
  ];

  return (
    <div className="settings-app p-6 h-full flex flex-col">
      <h2 className="text-3xl font-bold mb-6 text-gray-800" style={{ color: '#2C3E50' }}>
        ⚙️ Settings
      </h2>

      <div className="flex-1">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Weather Effects</h3>
        <p className="text-gray-600 mb-6">Choose your favorite weather theme for the desktop!</p>

        <div className="grid grid-cols-1 gap-4">
          {weatherOptions.map((option) => (
            <button
              key={option.value}
              className={`weather-option p-6 rounded-xl border-4 transition-all cursor-pointer text-left ${
                weather === option.value
                  ? 'border-blue-500 bg-blue-50 scale-105'
                  : 'border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50'
              }`}
              onClick={() => setWeather(option.value)}
              style={{
                boxShadow: weather === option.value ? '0 4px 12px rgba(74, 144, 226, 0.3)' : '0 2px 6px rgba(0,0,0,0.1)',
              }}
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl">{option.icon}</span>
                <div className="flex-1">
                  <div className="text-2xl font-bold text-gray-800 mb-1">{option.label}</div>
                  <div className="text-gray-600">{option.description}</div>
                </div>
                {weather === option.value && (
                  <span className="text-3xl">✓</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 rounded-lg bg-yellow-50 border-2 border-yellow-200">
        <p className="text-sm text-gray-700">
          💡 <strong>Tip:</strong> The weather you choose will appear on your desktop background!
        </p>
      </div>
    </div>
  );
}

