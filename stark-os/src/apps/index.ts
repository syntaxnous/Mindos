import { AppManifest } from '@/types';
import { lazy } from 'react';

// Centralized manifest - all apps are registered and loaded ONLY here
export const appManifest: AppManifest[] = [
  {
    id: 'settings',
    label: 'Settings',
    icon: 'Settings',
    component: () => import('@/apps/settings'),
    category: 'System',
    description: 'System settings and preferences'
  },
  {
    id: 'notes',
    label: 'Notes',
    icon: 'FileText',
    component: () => import('@/apps/notes'),
    category: 'Productivity',
    description: 'Simple markdown notes'
  }
];

// Dynamic component loader using React.lazy
export const createLazyComponent = (manifest: AppManifest) => {
  return lazy(manifest.component);
};

// Helper to get app by id
export const getAppById = (id: string): AppManifest | undefined => {
  return appManifest.find(app => app.id === id);
};

// Helper to get all apps by category
export const getAppsByCategory = (category: string): AppManifest[] => {
  return appManifest.filter(app => app.category === category);
};