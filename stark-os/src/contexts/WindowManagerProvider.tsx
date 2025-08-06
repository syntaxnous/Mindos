'use client';

import React, { createContext, useContext, useCallback, useState } from 'react';
import { WindowState } from '@/types';

interface WindowManagerContext {
  windows: WindowState[];
  openWindow: (appId: string, title?: string) => string;
  closeWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  updateWindow: (windowId: string, updates: Partial<WindowState>) => void;
  getHighestZIndex: () => number;
}

const WindowManagerContextObject = createContext<WindowManagerContext | null>(null);

interface WindowManagerProviderProps {
  children: React.ReactNode;
}

export function WindowManagerProvider({ children }: WindowManagerProviderProps) {
  const [windows, setWindows] = useState<WindowState[]>([]);

  const getHighestZIndex = useCallback(() => {
    return Math.max(0, ...windows.map(w => w.zIndex));
  }, [windows]);

  const generateWindowId = () => `window_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const openWindow = useCallback((appId: string, title?: string): string => {
    const windowId = generateWindowId();
    const newWindow: WindowState = {
      id: windowId,
      appId,
      title: title || appId,
      x: 100 + (windows.length * 50),
      y: 100 + (windows.length * 50),
      width: 800,
      height: 600,
      isMinimized: false,
      isMaximized: false,
      zIndex: getHighestZIndex() + 1,
      isLoading: true,
    };

    setWindows(prev => [...prev, newWindow]);
    return windowId;
  }, [windows.length, getHighestZIndex]);

  const closeWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.filter(w => w.id !== windowId));
  }, []);

  const minimizeWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, isMinimized: true } : w
    ));
  }, []);

  const maximizeWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { 
        ...w, 
        isMaximized: !w.isMaximized,
        isMinimized: false 
      } : w
    ));
  }, []);

  const restoreWindow = useCallback((windowId: string) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { 
        ...w, 
        isMinimized: false, 
        isMaximized: false 
      } : w
    ));
  }, []);

  const focusWindow = useCallback((windowId: string) => {
    const highestZ = getHighestZIndex();
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { 
        ...w, 
        zIndex: highestZ + 1,
        isMinimized: false 
      } : w
    ));
  }, [getHighestZIndex]);

  const updateWindow = useCallback((windowId: string, updates: Partial<WindowState>) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, ...updates } : w
    ));
  }, []);

  const contextValue: WindowManagerContext = {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    focusWindow,
    updateWindow,
    getHighestZIndex,
  };

  return (
    <WindowManagerContextObject.Provider value={contextValue}>
      {children}
    </WindowManagerContextObject.Provider>
  );
}

export function useWindowManager(): WindowManagerContext {
  const context = useContext(WindowManagerContextObject);
  if (!context) {
    throw new Error('useWindowManager must be used within a WindowManagerProvider');
  }
  return context;
}