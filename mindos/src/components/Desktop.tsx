'use client';

import React, { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useMindOS } from '@/context/MindOSContext';
import Window from '@/components/Window';
import MagneticBar from '@/components/MagneticBar';
import UniversalSearch from '@/components/UniversalSearch';

export default function Desktop() {
  const { state, dispatch } = useMindOS();

  // Handle global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command/Ctrl + K for Universal Search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        dispatch({ type: 'TOGGLE_SEARCH' });
      }

      // Escape to close search
      if (e.key === 'Escape' && state.isSearchOpen) {
        dispatch({ type: 'TOGGLE_SEARCH' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch, state.isSearchOpen]);

  // Set up magnetic bar apps
  useEffect(() => {
    const magneticBarApps = [
      { id: 'search', name: 'Universal Search', icon: 'Search', component: () => null },
      { id: 'settings', name: 'Settings', icon: 'Settings', component: () => null },
      { id: 'omninote', name: 'OmniNote', icon: 'FileText', component: () => null },
      { id: 'stocks', name: 'Stocks', icon: 'TrendingUp', component: () => null },
      { id: 'veltran', name: 'Veltran', icon: 'Bot', component: () => null },
      { id: 'emperia', name: 'Emperia', icon: 'Box', component: () => null },
      { id: 'oracle', name: 'Oracle', icon: 'Moon', component: () => null },
      { id: 'akademia', name: 'Akademia', icon: 'GraduationCap', component: () => null },
      { id: 'music', name: 'Music', icon: 'Music', component: () => null },
      { id: 'home', name: 'Home', icon: 'Home', component: () => null },
      { id: 'profile', name: 'Profile', icon: 'User', component: () => null },
    ];

    if (state.magneticBarApps.length === 0) {
      dispatch({ type: 'SET_MAGNETIC_BAR_APPS', apps: magneticBarApps });
    }
  }, [state.magneticBarApps.length, dispatch]);

  return (
    <div className={`
      min-h-screen relative overflow-hidden
      ${state.settings.wallpaper.value}
      transition-all duration-500
    `}>
      {/* Desktop Background Overlay */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

      {/* Windows */}
      <AnimatePresence>
        {state.apps.map((app) => {
          const AppComponent = app.component;
          return (
            <Window key={app.id} app={app}>
              <AppComponent />
            </Window>
          );
        })}
      </AnimatePresence>

      {/* Magnetic Bar */}
      <MagneticBar />

      {/* Universal Search */}
      <AnimatePresence>
        {state.isSearchOpen && <UniversalSearch />}
      </AnimatePresence>

      {/* Welcome Message (when no apps are open) */}
      {state.apps.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center glass p-8 rounded-3xl max-w-md">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-vision-blue to-vision-purple bg-clip-text text-transparent">
              Welcome to MindOS
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              Your AI-First VisionOS Experience
            </p>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>• Click any app in the Magnetic Bar to get started</p>
              <p>• Press <kbd className="px-2 py-1 bg-white/20 rounded">⌘ K</kbd> for Universal Search</p>
              <p>• Drag windows to arrange your workspace</p>
              <p>• Enjoy the seamless VisionOS experience</p>
            </div>
          </div>
        </div>
      )}

      {/* ConsciousNOS Notifications */}
      {state.settings.consciousNOS.enabled && state.settings.consciousNOS.focusMode !== 'off' && (
        <div className="fixed top-4 right-4 z-40 pointer-events-none">
          <div className="glass p-4 rounded-xl">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-vision-blue rounded-full animate-pulse" />
              <span className="text-sm font-medium">
                {state.settings.consciousNOS.focusMode === 'deep-work' && 'Deep Work Mode'}
                {state.settings.consciousNOS.focusMode === 'rest' && 'Rest Mode'}
                {state.settings.consciousNOS.focusMode === 'creative' && 'Creative Mode'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Performance Stats (Development) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 z-40 glass p-3 rounded-lg text-xs font-mono opacity-70">
          <div>Apps: {state.apps.length}</div>
          <div>Active: {state.activeWindow || 'None'}</div>
          <div>Theme: {state.settings.theme.mode}</div>
          <div>Z-Index: {state.nextZIndex}</div>
        </div>
      )}
    </div>
  );
}