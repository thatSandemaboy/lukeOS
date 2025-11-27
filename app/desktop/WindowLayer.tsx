'use client';

import React from 'react';
import { useDesktop } from './DesktopContext';
import Window from './Window';
import SettingsApp from '../apps/SettingsApp';
import NotepadApp from '../apps/NotepadApp';

export default function WindowLayer() {
  const { windows } = useDesktop();

  const renderAppContent = (window: any) => {
    switch (window.appId) {
      case 'settings':
        return <SettingsApp windowId={window.id} />;
      case 'notepad':
        return <NotepadApp windowId={window.id} />;
      default:
        return <div>Unknown app</div>;
    }
  };

  return (
    <>
      {windows.map((window) => (
        <Window key={window.id} window={window}>
          {renderAppContent(window)}
        </Window>
      ))}
    </>
  );
}

