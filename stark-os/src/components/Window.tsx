'use client';

import React, { Suspense, useState, useEffect } from 'react';
import Draggable from 'react-draggable';
import { ResizableBox } from 'react-resizable';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';
import { WindowState } from '@/types';
import { useWindowManager } from '@/contexts/WindowManagerProvider';
import { createLazyComponent, getAppById } from '@/apps';

interface WindowProps {
  window: WindowState;
}

interface WindowErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class WindowErrorBoundary extends React.Component<
  { children: React.ReactNode; windowId: string },
  WindowErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; windowId: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): WindowErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Window Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-white">
          <h3 className="text-lg font-semibold mb-2">Application Error</h3>
          <p className="text-sm text-gray-300 mb-4">Something went wrong loading this app.</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function WindowLoadingFallback() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      <span className="ml-3 text-white">Loading application...</span>
    </div>
  );
}

export function Window({ window }: WindowProps) {
  const {
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updateWindow,
  } = useWindowManager();

  const [isDragging, setIsDragging] = useState(false);

  const appManifest = getAppById(window.appId);
  
  if (!appManifest) {
    return null;
  }

  const AppComponent = createLazyComponent(appManifest);

  const handleDrag = (e: any, data: any) => {
    updateWindow(window.id, { x: data.x, y: data.y });
  };

  const handleResize = (e: any, { size }: any) => {
    updateWindow(window.id, { width: size.width, height: size.height });
  };

  const handleFocus = () => {
    focusWindow(window.id);
  };

  useEffect(() => {
    if (window.isLoading) {
      // Simulate app loading completion
      const timer = setTimeout(() => {
        updateWindow(window.id, { isLoading: false });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [window.isLoading, window.id, updateWindow]);

  if (window.isMinimized) {
    return null;
  }

  const windowStyle = window.isMaximized
    ? {
        x: 0,
        y: 0,
        width: '100vw',
        height: 'calc(100vh - 4rem)', // Account for taskbar
      }
    : {
        x: window.x,
        y: window.y,
        width: window.width,
        height: window.height,
      };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className="absolute"
        style={{
          left: windowStyle.x,
          top: windowStyle.y,
          zIndex: window.zIndex,
        }}
        onMouseDown={handleFocus}
      >
        {window.isMaximized ? (
          <div
            className="window-container"
            style={{ width: windowStyle.width, height: windowStyle.height }}
          >
            <WindowContent
              window={window}
              AppComponent={AppComponent}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => minimizeWindow(window.id)}
              onMaximize={() => maximizeWindow(window.id)}
              isDragging={isDragging}
              isMaximized={true}
            />
          </div>
        ) : (
          <Draggable
            handle=".window-header"
            position={{ x: 0, y: 0 }}
            onDrag={handleDrag}
            onStart={() => setIsDragging(true)}
            onStop={() => setIsDragging(false)}
          >
            <div>
              <ResizableBox
                width={window.width}
                height={window.height}
                onResize={handleResize}
                minConstraints={[300, 200]}
                maxConstraints={[window.width * 2, window.height * 2]}
                resizeHandles={['se', 'e', 's', 'sw', 'w']}
                className="relative"
              >
                <WindowContent
                  window={window}
                  AppComponent={AppComponent}
                  onClose={() => closeWindow(window.id)}
                  onMinimize={() => minimizeWindow(window.id)}
                  onMaximize={() => maximizeWindow(window.id)}
                  isDragging={isDragging}
                  isMaximized={false}
                />
              </ResizableBox>
            </div>
          </Draggable>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface WindowContentProps {
  window: WindowState;
  AppComponent: React.ComponentType;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  isDragging: boolean;
  isMaximized: boolean;
}

function WindowContent({
  window,
  AppComponent,
  onClose,
  onMinimize,
  onMaximize,
  isDragging,
  isMaximized,
}: WindowContentProps) {
  return (
    <div className="window-container h-full flex flex-col bg-black/20 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl">
      {/* Window Header */}
      <div className="window-header flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10 cursor-move">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-2">
            <button
              onClick={onClose}
              className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
            />
            <button
              onClick={onMinimize}
              className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors"
            />
            <button
              onClick={onMaximize}
              className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors"
            />
          </div>
          <h3 className="text-white text-sm font-medium truncate">
            {window.title}
          </h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onMinimize}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <Minus size={14} className="text-white" />
          </button>
          <button
            onClick={onMaximize}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            {isMaximized ? (
              <Minimize2 size={14} className="text-white" />
            ) : (
              <Maximize2 size={14} className="text-white" />
            )}
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded transition-colors"
          >
            <X size={14} className="text-white" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-hidden">
        <WindowErrorBoundary windowId={window.id}>
          <Suspense fallback={<WindowLoadingFallback />}>
            {window.isLoading ? (
              <WindowLoadingFallback />
            ) : (
              <AppComponent />
            )}
          </Suspense>
        </WindowErrorBoundary>
      </div>
    </div>
  );
}