'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { App, Settings, Theme, WindowState, MagneticBarApp } from '@/types';

interface MindOSState {
  apps: App[];
  windows: WindowState[];
  activeWindow: string | null;
  settings: Settings;
  isSearchOpen: boolean;
  searchQuery: string;
  magneticBarApps: MagneticBarApp[];
  nextZIndex: number;
  isDragging: boolean;
  dragData: Record<string, unknown> | null;
}



const defaultTheme: Theme = {
  id: 'default',
  name: 'Default',
  mode: 'light',
  background: {
    type: 'gradient',
    value: 'gradient-1'
  },
  accentColor: '#007AFF'
};

const defaultSettings: Settings = {
  theme: defaultTheme,
  wallpaper: {
    type: 'gradient',
    value: 'gradient-1'
  },
  magneticBar: {
    position: 'left',
    size: 'medium',
    autoHide: false
  },
  animations: true,
  notifications: true,
  consciousNOS: {
    enabled: true,
    focusMode: 'off',
    constitution: ''
  }
};

const initialState: MindOSState = {
  apps: [],
  windows: [],
  activeWindow: null,
  settings: defaultSettings,
  isSearchOpen: false,
  searchQuery: '',
  magneticBarApps: [],
  nextZIndex: 1000,
  isDragging: false,
  dragData: null
};

// Add action to update magnetic bar apps
type MindOSAction =
  | { type: 'OPEN_APP'; appId: string; position?: { x: number; y: number } }
  | { type: 'CLOSE_APP'; appId: string }
  | { type: 'MINIMIZE_APP'; appId: string }
  | { type: 'MAXIMIZE_APP'; appId: string }
  | { type: 'FOCUS_APP'; appId: string }
  | { type: 'UPDATE_WINDOW'; appId: string; updates: Partial<WindowState> }
  | { type: 'SET_SETTINGS'; settings: Partial<Settings> }
  | { type: 'TOGGLE_SEARCH' }
  | { type: 'SET_SEARCH_QUERY'; query: string }
  | { type: 'START_DRAG'; data: Record<string, unknown> }
  | { type: 'END_DRAG' }
  | { type: 'SET_THEME'; theme: Theme }
  | { type: 'SET_MAGNETIC_BAR_APPS'; apps: MagneticBarApp[] };

function mindOSReducer(state: MindOSState, action: MindOSAction): MindOSState {
  switch (action.type) {
    case 'OPEN_APP': {
      const existingApp = state.apps.find(app => app.id === action.appId);
      
      if (existingApp) {
        return {
          ...state,
          apps: state.apps.map(app =>
            app.id === action.appId
              ? { ...app, isMinimized: false, zIndex: state.nextZIndex }
              : app
          ),
          activeWindow: action.appId,
          nextZIndex: state.nextZIndex + 1
        };
      }

      const magneticApp = state.magneticBarApps.find(app => app.id === action.appId);
      if (!magneticApp) return state;

      const position = action.position || {
        x: Math.random() * (window.innerWidth - 800) + 100,
        y: Math.random() * (window.innerHeight - 600) + 100
      };

      const newApp: App = {
        id: action.appId,
        name: magneticApp.name,
        icon: magneticApp.icon,
        component: magneticApp.component,
        isActive: true,
        position,
        size: { width: 800, height: 600 },
        isMinimized: false,
        isMaximized: false,
        zIndex: state.nextZIndex
      };

      return {
        ...state,
        apps: [...state.apps, newApp],
        activeWindow: action.appId,
        nextZIndex: state.nextZIndex + 1
      };
    }

    case 'CLOSE_APP':
      return {
        ...state,
        apps: state.apps.filter(app => app.id !== action.appId),
        activeWindow: state.activeWindow === action.appId ? null : state.activeWindow
      };

    case 'MINIMIZE_APP':
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.appId
            ? { ...app, isMinimized: true }
            : app
        ),
        activeWindow: state.activeWindow === action.appId ? null : state.activeWindow
      };

    case 'MAXIMIZE_APP':
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.appId
            ? {
                ...app,
                isMaximized: !app.isMaximized,
                position: app.isMaximized 
                  ? app.position 
                  : { x: 0, y: 0 },
                size: app.isMaximized 
                  ? app.size 
                  : { width: window.innerWidth, height: window.innerHeight }
              }
            : app
        )
      };

    case 'FOCUS_APP':
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.appId
            ? { ...app, zIndex: state.nextZIndex, isMinimized: false }
            : app
        ),
        activeWindow: action.appId,
        nextZIndex: state.nextZIndex + 1
      };

    case 'UPDATE_WINDOW':
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.appId
            ? { ...app, ...action.updates }
            : app
        )
      };

    case 'SET_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.settings }
      };

    case 'TOGGLE_SEARCH':
      return {
        ...state,
        isSearchOpen: !state.isSearchOpen,
        searchQuery: state.isSearchOpen ? '' : state.searchQuery
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.query
      };

    case 'START_DRAG':
      return {
        ...state,
        isDragging: true,
        dragData: action.data
      };

    case 'END_DRAG':
      return {
        ...state,
        isDragging: false,
        dragData: null
      };

    case 'SET_THEME':
      return {
        ...state,
        settings: {
          ...state.settings,
          theme: action.theme
        }
      };

    case 'SET_MAGNETIC_BAR_APPS':
      return {
        ...state,
        magneticBarApps: action.apps
      };

    default:
      return state;
  }
}

const MindOSContext = createContext<{
  state: MindOSState;
  dispatch: React.Dispatch<MindOSAction>;
} | null>(null);

export function MindOSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(mindOSReducer, initialState);

  // Apply theme changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;
      
      if (state.settings.theme.mode === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }

      // Apply wallpaper
      if (state.settings.wallpaper.type === 'gradient') {
        document.body.className = `${state.settings.wallpaper.value} transition-all duration-300`;
      }
    }
  }, [state.settings.theme.mode, state.settings.wallpaper]);

  // Load saved settings
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mindos-settings');
      if (saved) {
        try {
          const settings = JSON.parse(saved);
          dispatch({ type: 'SET_SETTINGS', settings });
        } catch (error) {
          console.error('Failed to load settings:', error);
        }
      }
    }
  }, []);

  // Save settings
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mindos-settings', JSON.stringify(state.settings));
    }
  }, [state.settings]);

  return (
    <MindOSContext.Provider value={{ state, dispatch }}>
      {children}
    </MindOSContext.Provider>
  );
}

export function useMindOS() {
  const context = useContext(MindOSContext);
  if (!context) {
    throw new Error('useMindOS must be used within a MindOSProvider');
  }
  return context;
}

// Helper hooks
export function useApp(appId: string) {
  const { state } = useMindOS();
  return state.apps.find(app => app.id === appId);
}

export function useActiveApp() {
  const { state } = useMindOS();
  return state.apps.find(app => app.id === state.activeWindow);
}