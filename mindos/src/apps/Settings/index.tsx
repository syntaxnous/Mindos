'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Monitor, 
  Moon, 
  Sun, 
  Upload, 
  Eye, 
  Bell, 
  Brain,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { useMindOS } from '@/context/MindOSContext';
import { Theme } from '@/types';

const gradients = [
  { id: 'gradient-1', name: 'Purple Dreams', class: 'gradient-1' },
  { id: 'gradient-2', name: 'Sunset Glow', class: 'gradient-2' },
  { id: 'gradient-3', name: 'Ocean Blue', class: 'gradient-3' },
  { id: 'gradient-4', name: 'Forest Green', class: 'gradient-4' },
  { id: 'gradient-5', name: 'Pink Sunrise', class: 'gradient-5' },
];

const themes = [
  { id: 'light', name: 'Light', icon: Sun },
  { id: 'dark', name: 'Dark', icon: Moon },
  { id: 'auto', name: 'Auto', icon: Monitor },
];

export default function Settings() {
  const { state, dispatch } = useMindOS();
  const [activeTab, setActiveTab] = useState('appearance');

  const tabs = [
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'system', name: 'System', icon: BarChart3 },
    { id: 'conscious', name: 'ConsciousNOS', icon: Brain },
    { id: 'notifications', name: 'Notifications', icon: Bell },
  ];

  const updateTheme = (mode: 'light' | 'dark' | 'auto') => {
    const newTheme: Theme = {
      ...state.settings.theme,
      mode
    };
    dispatch({ type: 'SET_THEME', theme: newTheme });
  };

  const updateWallpaper = (gradientId: string) => {
    dispatch({
      type: 'SET_SETTINGS',
      settings: {
        wallpaper: {
          type: 'gradient',
          value: gradientId
        }
      }
    });
  };

  const toggleSetting = (key: string, value: unknown) => {
    dispatch({
      type: 'SET_SETTINGS',
      settings: {
        [key]: value
      }
    });
  };

  const renderAppearanceTab = () => (
    <div className="space-y-8">
      {/* Theme Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Theme</h3>
        <div className="grid grid-cols-3 gap-4">
          {themes.map((theme) => {
            const Icon = theme.icon;
            const isActive = state.settings.theme.mode === theme.id;
            
            return (
              <motion.button
                key={theme.id}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isActive 
                    ? 'border-vision-blue bg-vision-blue/10' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
                onClick={() => updateTheme(theme.id as 'light' | 'dark' | 'auto')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className={`w-8 h-8 mx-auto mb-2 ${
                  isActive ? 'text-vision-blue' : 'text-gray-600 dark:text-gray-400'
                }`} />
                <p className={`font-medium ${
                  isActive ? 'text-vision-blue' : 'text-gray-900 dark:text-white'
                }`}>
                  {theme.name}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Wallpaper Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Wallpaper</h3>
        <div className="grid grid-cols-3 gap-4">
          {gradients.map((gradient) => {
            const isActive = state.settings.wallpaper.value === gradient.id;
            
            return (
              <motion.button
                key={gradient.id}
                className={`relative h-24 rounded-xl border-2 overflow-hidden ${
                  isActive 
                    ? 'border-vision-blue' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
                onClick={() => updateWallpaper(gradient.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={`w-full h-full ${gradient.class}`} />
                {isActive && (
                  <motion.div
                    className="absolute inset-0 bg-vision-blue/20 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Eye className="w-6 h-6 text-white" />
                  </motion.div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/50 text-white text-sm">
                  {gradient.name}
                </div>
              </motion.button>
            );
          })}
        </div>
        
        <motion.button
          className="mt-4 w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-vision-blue transition-colors"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <Upload className="w-6 h-6 mx-auto mb-2 text-gray-500" />
          <p className="text-gray-500">Upload Custom Wallpaper</p>
        </motion.button>
      </div>
    </div>
  );

  const renderSystemTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">Animations</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Enable smooth transitions and effects
          </p>
        </div>
        <motion.button
          className={`relative w-12 h-6 rounded-full transition-colors ${
            state.settings.animations ? 'bg-vision-blue' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          onClick={() => toggleSetting('animations', !state.settings.animations)}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"
            animate={{ x: state.settings.animations ? 26 : 2 }}
          />
        </motion.button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">Magnetic Bar Position</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Choose where to display the app bar
          </p>
        </div>
        <select
          value={state.settings.magneticBar.position}
          onChange={(e) => toggleSetting('magneticBar', {
            ...state.settings.magneticBar,
            position: e.target.value
          })}
          className="px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-none outline-none focus:ring-2 focus:ring-vision-blue"
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
          <option value="bottom">Bottom</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">Auto-hide Magnetic Bar</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Hide the bar when not in use
          </p>
        </div>
        <motion.button
          className={`relative w-12 h-6 rounded-full transition-colors ${
            state.settings.magneticBar.autoHide ? 'bg-vision-blue' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          onClick={() => toggleSetting('magneticBar', {
            ...state.settings.magneticBar,
            autoHide: !state.settings.magneticBar.autoHide
          })}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"
            animate={{ x: state.settings.magneticBar.autoHide ? 26 : 2 }}
          />
        </motion.button>
      </div>
    </div>
  );

  const renderConsciousTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">Enable ConsciousNOS</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            AI-powered mindfulness and productivity features
          </p>
        </div>
        <motion.button
          className={`relative w-12 h-6 rounded-full transition-colors ${
            state.settings.consciousNOS.enabled ? 'bg-vision-blue' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          onClick={() => toggleSetting('consciousNOS', {
            ...state.settings.consciousNOS,
            enabled: !state.settings.consciousNOS.enabled
          })}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"
            animate={{ x: state.settings.consciousNOS.enabled ? 26 : 2 }}
          />
        </motion.button>
      </div>

      {state.settings.consciousNOS.enabled && (
        <>
          <div>
            <h3 className="font-medium mb-3">Focus Mode</h3>
            <select
              value={state.settings.consciousNOS.focusMode}
              onChange={(e) => toggleSetting('consciousNOS', {
                ...state.settings.consciousNOS,
                focusMode: e.target.value
              })}
              className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-none outline-none focus:ring-2 focus:ring-vision-blue"
            >
              <option value="off">Off</option>
              <option value="deep-work">Deep Work</option>
              <option value="rest">Rest</option>
              <option value="creative">Creative</option>
            </select>
          </div>

          <div>
            <h3 className="font-medium mb-3">Personal Constitution</h3>
            <textarea
              value={state.settings.consciousNOS.constitution}
              onChange={(e) => toggleSetting('consciousNOS', {
                ...state.settings.consciousNOS,
                constitution: e.target.value
              })}
              placeholder="Define your personal operating principles..."
              className="w-full h-32 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-none outline-none focus:ring-2 focus:ring-vision-blue resize-none"
            />
          </div>
        </>
      )}
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">System Notifications</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Receive alerts and updates from MindOS
          </p>
        </div>
        <motion.button
          className={`relative w-12 h-6 rounded-full transition-colors ${
            state.settings.notifications ? 'bg-vision-blue' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          onClick={() => toggleSetting('notifications', !state.settings.notifications)}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute top-1 w-4 h-4 bg-white rounded-full transition-transform"
            animate={{ x: state.settings.notifications ? 26 : 2 }}
          />
        </motion.button>
      </div>

      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
        <div className="flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
              ConsciousNOS Suggestions
            </h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              Get intelligent suggestions about focus modes, break reminders, and productivity insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'appearance':
        return renderAppearanceTab();
      case 'system':
        return renderSystemTab();
      case 'conscious':
        return renderConsciousTab();
      case 'notifications':
        return renderNotificationsTab();
      default:
        return renderAppearanceTab();
    }
  };

  return (
    <div className="h-full flex bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-semibold">Settings</h1>
        </div>
        <div className="p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-vision-blue/10 text-vision-blue' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-2xl">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
}