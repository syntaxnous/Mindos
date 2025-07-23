'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { MoreHorizontal } from 'lucide-react';
import { useMindOS } from '@/context/MindOSContext';
import { App } from '@/types';

interface WindowProps {
  app: App;
  children: React.ReactNode;
}

export default function Window({ app, children }: WindowProps) {
  const { dispatch } = useMindOS();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string>('');
  const windowRef = useRef<HTMLDivElement>(null);

  const handleDragStart = () => {
    setIsDragging(true);
    dispatch({ type: 'FOCUS_APP', appId: app.id });
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    const newPosition = {
      x: Math.max(0, Math.min(window.innerWidth - app.size.width, app.position.x + info.offset.x)),
      y: Math.max(0, Math.min(window.innerHeight - app.size.height, app.position.y + info.offset.y))
    };

    dispatch({
      type: 'UPDATE_WINDOW',
      appId: app.id,
      updates: { position: newPosition }
    });
  };

  const handleResizeStart = (direction: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    dispatch({ type: 'FOCUS_APP', appId: app.id });
  };

  const handleClose = () => {
    dispatch({ type: 'CLOSE_APP', appId: app.id });
  };

  const handleMinimize = () => {
    dispatch({ type: 'MINIMIZE_APP', appId: app.id });
  };

  const handleMaximize = () => {
    dispatch({ type: 'MAXIMIZE_APP', appId: app.id });
  };

  const handleFocus = () => {
    dispatch({ type: 'FOCUS_APP', appId: app.id });
  };

  // Handle resize
  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!windowRef.current) return;

      const rect = windowRef.current.getBoundingClientRect();
      const newSize = { ...app.size };
      const newPosition = { ...app.position };

      if (resizeDirection.includes('right')) {
        newSize.width = Math.max(300, e.clientX - rect.left);
      }
      if (resizeDirection.includes('left')) {
        const newWidth = Math.max(300, rect.right - e.clientX);
        newSize.width = newWidth;
        newPosition.x = Math.min(app.position.x, rect.right - 300);
      }
      if (resizeDirection.includes('bottom')) {
        newSize.height = Math.max(200, e.clientY - rect.top);
      }
      if (resizeDirection.includes('top')) {
        const newHeight = Math.max(200, rect.bottom - e.clientY);
        newSize.height = newHeight;
        newPosition.y = Math.min(app.position.y, rect.bottom - 200);
      }

      dispatch({
        type: 'UPDATE_WINDOW',
        appId: app.id,
        updates: { size: newSize, position: newPosition }
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      setResizeDirection('');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, resizeDirection, app, dispatch]);

  if (app.isMinimized) return null;

  return (
    <motion.div
      ref={windowRef}
      className={`
        fixed vision-window overflow-hidden select-none
        ${isDragging ? 'cursor-grabbing' : 'cursor-default'}
        ${isResizing ? 'pointer-events-none' : ''}
      `}
      style={{
        left: app.position.x,
        top: app.position.y,
        width: app.size.width,
        height: app.size.height,
        zIndex: app.zIndex,
      }}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      onMouseDown={handleFocus}
      whileHover={{ 
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
        scale: 1.01
      }}
    >
      {/* Window Header */}
      <motion.div
        className="h-12 bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-white/10 flex items-center justify-between px-4 cursor-grab active:cursor-grabbing"
        drag
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
      >
        {/* Traffic Lights */}
        <div className="flex items-center space-x-2">
          <motion.button
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
            onClick={handleClose}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
          <motion.button
            className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors"
            onClick={handleMinimize}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
          <motion.button
            className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors"
            onClick={handleMaximize}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        </div>

        {/* Window Title */}
        <div className="flex-1 text-center">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white">
            {app.name}
          </h3>
        </div>

        {/* Window Controls */}
        <div className="flex items-center space-x-2">
          <motion.button
            className="p-1 rounded-md hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <MoreHorizontal className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </motion.button>
        </div>
      </motion.div>

      {/* Window Content */}
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 overflow-auto">
          {children}
        </div>
      </div>

      {/* Resize Handles */}
      {!app.isMaximized && (
        <>
          {/* Corner Handles */}
          <div
            className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize"
            onMouseDown={handleResizeStart('top-left')}
          />
          <div
            className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize"
            onMouseDown={handleResizeStart('top-right')}
          />
          <div
            className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize"
            onMouseDown={handleResizeStart('bottom-left')}
          />
          <div
            className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize"
            onMouseDown={handleResizeStart('bottom-right')}
          />

          {/* Edge Handles */}
          <div
            className="absolute top-0 left-3 right-3 h-1 cursor-n-resize"
            onMouseDown={handleResizeStart('top')}
          />
          <div
            className="absolute bottom-0 left-3 right-3 h-1 cursor-s-resize"
            onMouseDown={handleResizeStart('bottom')}
          />
          <div
            className="absolute left-0 top-3 bottom-3 w-1 cursor-w-resize"
            onMouseDown={handleResizeStart('left')}
          />
          <div
            className="absolute right-0 top-3 bottom-3 w-1 cursor-e-resize"
            onMouseDown={handleResizeStart('right')}
          />
        </>
      )}

      {/* Resize Indicator */}
      {isResizing && (
        <motion.div
          className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 text-white text-xs rounded"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {app.size.width} × {app.size.height}
        </motion.div>
      )}
    </motion.div>
  );
}