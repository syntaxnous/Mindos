'use client';

import React from 'react';
import { useWindowManager } from '@/contexts/WindowManagerProvider';
import { Window } from './Window';

export function Desktop() {
  const { windows } = useWindowManager();

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Desktop Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.02"%3E%3Ccircle cx="30" cy="30" r="3"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
      </div>

      {/* Windows Layer */}
      <div className="relative z-10 h-full">
        {windows.map((window) => (
          <Window key={window.id} window={window} />
        ))}
      </div>
    </div>
  );
}