export type AppId = 'settings' | 'notepad';

export interface AppConfig {
  id: AppId;
  name: string;
  icon: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth?: number;
  minHeight?: number;
}

export const APP_CONFIGS: Record<AppId, AppConfig> = {
  settings: {
    id: 'settings',
    name: 'Settings',
    icon: '⚙️',
    defaultWidth: 500,
    defaultHeight: 400,
    minWidth: 400,
    minHeight: 300,
  },
  notepad: {
    id: 'notepad',
    name: 'Notepad',
    icon: '📝',
    defaultWidth: 600,
    defaultHeight: 500,
    minWidth: 400,
    minHeight: 300,
  },
};

export const AVAILABLE_APPS: AppConfig[] = Object.values(APP_CONFIGS);

