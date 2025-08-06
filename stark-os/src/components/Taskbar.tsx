'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useWindowManager } from '@/contexts/WindowManagerProvider';
import { appManifest } from '@/apps';

export function Taskbar() {
  const { windows, openWindow, focusWindow, minimizeWindow } = useWindowManager();

  const handleAppLaunch = (appId: string) => {
    // Check if app is already open
    const existingWindow = windows.find(w => w.appId === appId && !w.isMinimized);
    if (existingWindow) {
      focusWindow(existingWindow.id);
    } else {
      const appManifestEntry = appManifest.find(app => app.id === appId);
      openWindow(appId, appManifestEntry?.label);
    }
  };

  const getIconComponent = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent || Icons.Square;
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50"
    >
      <div className="flex items-center space-x-2 px-4 py-3 bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
        {/* App Launcher Icons */}
        <div className="flex items-center space-x-2">
          {appManifest.map((app) => {
            const IconComponent = getIconComponent(app.icon);
            const isActive = windows.some(w => w.appId === app.id && !w.isMinimized);
            
            return (
              <motion.button
                key={app.id}
                onClick={() => handleAppLaunch(app.id)}
                className={`relative p-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-white/20 shadow-lg'
                    : 'hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title={app.label}
              >
                <IconComponent 
                  size={20} 
                  className={`${isActive ? 'text-white' : 'text-white/80'}`} 
                />
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Window Indicators */}
        {windows.length > 0 && (
          <>
            <div className="w-px h-8 bg-white/20 mx-2"></div>
            <div className="flex items-center space-x-1">
              {windows.map((window) => {
                const appManifestEntry = appManifest.find(app => app.id === window.appId);
                const IconComponent = getIconComponent(appManifestEntry?.icon || 'Square');
                
                return (
                  <motion.button
                    key={window.id}
                    onClick={() => {
                      if (window.isMinimized) {
                        focusWindow(window.id);
                      } else {
                        minimizeWindow(window.id);
                      }
                    }}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      window.isMinimized
                        ? 'bg-white/10 opacity-60'
                        : 'bg-white/20'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={window.title}
                  >
                    <IconComponent 
                      size={16} 
                      className="text-white/80" 
                    />
                  </motion.button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}