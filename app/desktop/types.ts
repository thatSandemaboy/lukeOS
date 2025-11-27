import { AppId } from './apps';

export type WeatherTheme = 'sunny' | 'snow' | 'rain';

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  appData?: Record<string, any>; // For app-specific state like notepad text
}

export interface DesktopState {
  windows: WindowState[];
  focusedWindowId: string | null;
  weather: WeatherTheme;
}

