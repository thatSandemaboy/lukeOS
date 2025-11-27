'use client';

import React, { useEffect, useState } from 'react';
import { useDesktop } from '../desktop/DesktopContext';

interface NotepadAppProps {
  windowId: string;
}

export default function NotepadApp({ windowId }: NotepadAppProps) {
  const { windows, updateWindowData } = useDesktop();
  const window = windows.find((w) => w.id === windowId);
  const [text, setText] = useState(window?.appData?.text || '');

  useEffect(() => {
    if (window?.appData?.text !== undefined && window.appData.text !== text) {
      setText(window.appData.text);
    }
  }, [window?.appData?.text]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    updateWindowData(windowId, { text: newText });
  };

  const handleSave = () => {
    // Fake save - just shows a message since we're not persisting
    alert('💾 Saved! (Note: Content will reset when you refresh the page)');
  };

  return (
    <div className="notepad-app h-full flex flex-col">
      {/* Toolbar */}
      <div
        className="toolbar px-4 py-2 flex items-center gap-2 border-b-2"
        style={{
          backgroundColor: '#F0F0F0',
          borderColor: '#CCCCCC',
        }}
      >
        <button
          className="save-button px-4 py-2 rounded-lg font-bold text-white hover:opacity-90"
          style={{
            backgroundColor: '#4A90E2',
          }}
          onClick={handleSave}
        >
          💾 Save
        </button>
        <span className="text-sm text-gray-600 ml-auto">
          {text.length} characters
        </span>
      </div>

      {/* Text Area */}
      <textarea
        className="text-area flex-1 w-full p-4 resize-none outline-none"
        style={{
          fontFamily: "'Comic Sans MS', 'Chalkboard SE', cursive",
          fontSize: '18px',
          lineHeight: '1.6',
          color: '#333333',
          backgroundColor: '#FFFFFF',
        }}
        placeholder="Start typing here... ✏️"
        value={text}
        onChange={handleTextChange}
      />

      {/* Footer */}
      <div
        className="footer px-4 py-2 text-xs text-gray-500 text-center"
        style={{
          backgroundColor: '#F9F9F9',
          borderTop: '1px solid #E0E0E0',
        }}
      >
        📝 Notepad - Write your thoughts and ideas!
      </div>
    </div>
  );
}

