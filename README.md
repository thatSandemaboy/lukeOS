# LukeOS - Kids Web Desktop Environment

A playful, colorful web-based desktop environment designed for children. This interactive OS-like interface mimics a real operating system with draggable windows, a taskbar, desktop icons, and built-in apps.

## Why This Exists

LukeOS is a small product experiment around making computing feel approachable for a child: familiar desktop metaphors, large playful controls, built-in creative tools, and a lightweight app model that can grow over time.

## Portfolio Note

This repo is useful as a product/full-stack range signal. It shows interaction design, stateful UI, window management, and a personal product premise rather than a generic dashboard.

## Features

### Core Desktop Environment
- **Desktop with Icons**: Beautiful gradient wallpaper background with colorful, draggable app icons arranged in a grid
- **Window Manager**: Fully functional windows that can be:
  - Dragged by the title bar
  - Resized from the bottom-right corner
  - Minimized, maximized, and closed
  - Focused with proper z-index stacking
- **Taskbar**: Bottom taskbar featuring:
  - Start menu button that opens an app launcher
  - Running windows displayed as clickable buttons
  - System tray with live time display (updates every second)

### Built-in Apps

#### Settings App ⚙️
- Change weather effects for the desktop background
- Options: **Sunny** (animated sun), **Snow** (falling snowflakes), **Rain** (rain streaks)
- Weather effects are rendered globally on the desktop

#### Notepad App 📝
- Simple text editor with a kid-friendly interface
- Large, readable font (Comic Sans MS)
- Character counter
- Save button (shows confirmation message)
- **Note**: Content is stored in memory only and will reset when the page is refreshed

## Getting Started

### Prerequisites
- Node.js 18+ and npm installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Technical Details

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **State Management**: React Context API
- **No Persistence**: All data (notepad content, settings) is stored in memory and resets on page refresh

## Design Philosophy

This desktop environment is designed with children in mind:
- **Large hit targets** for buttons and icons
- **Bright, colorful palette** with playful fonts
- **Smooth animations** and transitions
- **Intuitive interactions** (double-click to open, drag to move)
- **Visual feedback** for focused windows and selected items

## Browser Compatibility

Optimized for desktop and laptop screens. The experience is designed primarily for larger screens, though it should work reasonably on tablets.

## Project Structure

```
app/
├── desktop/          # Core desktop components
│   ├── Desktop.tsx           # Main desktop container
│   ├── DesktopContext.tsx    # State management
│   ├── DesktopIcons.tsx      # Desktop icon grid
│   ├── Window.tsx            # Window component
│   ├── WindowLayer.tsx       # Window rendering layer
│   ├── Taskbar.tsx           # Taskbar component
│   ├── StartMenu.tsx         # Start menu/app launcher
│   ├── WeatherEffects.tsx    # Weather animations
│   ├── apps.ts               # App configuration
│   └── types.ts              # TypeScript types
├── apps/             # Built-in applications
│   ├── SettingsApp.tsx       # Settings application
│   └── NotepadApp.tsx        # Notepad application
├── globals.css       # Global styles
├── layout.tsx        # Root layout
└── page.tsx          # Main page
```

## Future Enhancements

The architecture is designed to easily add more apps. Simply:
1. Add a new app config to `app/desktop/apps.ts`
2. Create the app component in `app/apps/`
3. Add the rendering case in `app/desktop/WindowLayer.tsx`

## License

This project is created for educational and personal use.
