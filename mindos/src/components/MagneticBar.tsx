'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Settings, 
  FileText, 
  TrendingUp, 
  Bot, 
  Box, 
  Moon, 
  GraduationCap, 
  Music, 
  Home, 
  User 
} from 'lucide-react';
import { useMindOS } from '@/context/MindOSContext';
import { MagneticBarApp } from '@/types';

// Import app components (we'll create these)
import OmniNote from '@/apps/OmniNote';
import Stocks from '@/apps/Stocks';
import Veltran from '@/apps/Veltran';
import Emperia from '@/apps/Emperia';
import Oracle from '@/apps/Oracle';
import Akademia from '@/apps/Akademia';
import MusicApp from '@/apps/Music';
import UniversalSearch from '@/components/UniversalSearch';
import SettingsApp from '@/apps/Settings';

const magneticBarApps: MagneticBarApp[] = [
  { id: 'search', name: 'Universal Search', icon: 'Search', component: UniversalSearch },
  { id: 'settings', name: 'Settings', icon: 'Settings', component: SettingsApp },
  { id: 'omninote', name: 'OmniNote', icon: 'FileText', component: OmniNote },
  { id: 'stocks', name: 'Stocks', icon: 'TrendingUp', component: Stocks },
  { id: 'veltran', name: 'Veltran', icon: 'Bot', component: Veltran },
  { id: 'emperia', name: 'Emperia', icon: 'Box', component: Emperia },
  { id: 'oracle', name: 'Oracle', icon: 'Moon', component: Oracle },
  { id: 'akademia', name: 'Akademia', icon: 'GraduationCap', component: Akademia },
  { id: 'music', name: 'Music', icon: 'Music', component: MusicApp },
  { id: 'home', name: 'Home', icon: 'Home', component: () => <div>Home</div> },
  { id: 'profile', name: 'Profile', icon: 'User', component: () => <div>Profile</div> },
];

const iconComponents = {
  Search,
  Settings,
  FileText,
  TrendingUp,
  Bot,
  Box,
  Moon,
  GraduationCap,
  Music,
  Home,
  User,
};

export default function MagneticBar() {
  const { state, dispatch } = useMindOS();
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Initialize magnetic bar apps
  useEffect(() => {
    if (state.magneticBarApps.length === 0) {
      dispatch({ 
        type: 'SET_MAGNETIC_BAR_APPS', 
        apps: magneticBarApps 
      });
    }
  }, [state.magneticBarApps.length, dispatch]);

  const handleAppClick = (appId: string) => {
    if (appId === 'search') {
      dispatch({ type: 'TOGGLE_SEARCH' });
    } else {
      dispatch({ type: 'OPEN_APP', appId });
    }
  };

  const getIconComponent = (iconName: string) => {
    return iconComponents[iconName as keyof typeof iconComponents] || Home;
  };

  const isAppActive = (appId: string) => {
    return state.apps.some(app => app.id === appId && !app.isMinimized);
  };

  const getAppScale = (appId: string, index: number) => {
    if (!hoveredApp) return 1;
    
    const hoveredIndex = state.magneticBarApps.findIndex(app => app.id === hoveredApp);
    const distance = Math.abs(index - hoveredIndex);
    
    if (distance === 0) return 1.4;
    if (distance === 1) return 1.2;
    if (distance === 2) return 1.1;
    return 1;
  };

  const barPosition = state.settings.magneticBar.position;
  const isVertical = barPosition === 'left' || barPosition === 'right';

  const barClasses = `
    fixed magnetic-bar z-50 p-3 transition-all duration-300
    ${isVertical ? 'flex-col' : 'flex-row'}
    ${barPosition === 'left' ? 'left-4 top-1/2 -translate-y-1/2' : ''}
    ${barPosition === 'right' ? 'right-4 top-1/2 -translate-y-1/2' : ''}
    ${barPosition === 'bottom' ? 'bottom-4 left-1/2 -translate-x-1/2' : ''}
  `;

  return (
    <>
      <motion.div
        className={`flex ${barClasses}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onMouseMove={(e) => setMousePosition({ x: e.clientX, y: e.clientY })}
      >
        {state.magneticBarApps.map((app, index) => {
          const IconComponent = getIconComponent(app.icon);
          const isActive = isAppActive(app.id);
          const scale = getAppScale(app.id, index);

          return (
            <motion.div
              key={app.id}
              className={`
                relative group cursor-pointer p-2 rounded-xl transition-all duration-200
                ${isActive ? 'bg-vision-blue/20' : 'hover:bg-white/10'}
                ${isVertical ? 'mb-2' : 'mr-2'}
              `}
              style={{ scale }}
              onMouseEnter={() => setHoveredApp(app.id)}
              onMouseLeave={() => setHoveredApp(null)}
              onClick={() => handleAppClick(app.id)}
              whileHover={{ 
                y: isVertical ? 0 : -5,
                x: isVertical ? (barPosition === 'left' ? 5 : -5) : 0,
                transition: { type: 'spring', damping: 20, stiffness: 400 }
              }}
              whileTap={{ scale: 0.9 }}
            >
              {/* App Icon */}
              <motion.div
                className={`
                  w-12 h-12 flex items-center justify-center rounded-xl
                  ${isActive ? 'bg-vision-blue text-white' : 'text-gray-700 dark:text-gray-300'}
                  transition-all duration-200
                `}
                whileHover={{
                  backgroundColor: isActive ? '#007AFF' : 'rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 8px 24px rgba(0, 122, 255, 0.3)'
                }}
              >
                <IconComponent className="w-6 h-6" />
              </motion.div>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  className={`
                    absolute bg-vision-blue rounded-full
                    ${isVertical ? 'w-1 h-8 -left-1 top-1/2 -translate-y-1/2' : 'w-8 h-1 -bottom-1 left-1/2 -translate-x-1/2'}
                  `}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                />
              )}

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredApp === app.id && (
                  <motion.div
                    className={`
                      absolute glass px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap
                      text-gray-900 dark:text-white pointer-events-none z-10
                      ${isVertical 
                        ? (barPosition === 'left' ? 'left-full ml-2' : 'right-full mr-2')
                        : 'bottom-full mb-2 left-1/2 -translate-x-1/2'
                      }
                    `}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    {app.name}
                    
                    {/* Tooltip Arrow */}
                    <div
                      className={`
                        absolute w-2 h-2 bg-white/10 border border-white/20 rotate-45
                        ${isVertical 
                          ? (barPosition === 'left' ? '-left-1 top-1/2 -translate-y-1/2' : '-right-1 top-1/2 -translate-y-1/2')
                          : 'top-full -translate-x-1/2 left-1/2 -mt-1'
                        }
                      `}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Magnetic Effect Indicator */}
      {hoveredApp && (
        <motion.div
          className="fixed w-4 h-4 bg-vision-blue/30 rounded-full pointer-events-none z-40"
          style={{
            left: mousePosition.x - 8,
            top: mousePosition.y - 8,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.1 }}
        />
      )}
    </>
  );
}