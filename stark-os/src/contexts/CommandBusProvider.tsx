'use client';

import React, { createContext, useContext, useCallback, useRef } from 'react';
import { CommandBusContext, CommandMessage, CommandHandler } from '@/types';

const CommandBusContextObject = createContext<CommandBusContext | null>(null);

interface CommandBusProviderProps {
  children: React.ReactNode;
}

export function CommandBusProvider({ children }: CommandBusProviderProps) {
  const handlersRef = useRef<Map<string, Set<CommandHandler>>>(new Map());

  const send = useCallback((message: CommandMessage) => {
    const handlers = handlersRef.current.get(message.type);
    if (handlers) {
      handlers.forEach(handler => {
        try {
          handler(message);
        } catch (error) {
          console.error('CommandBus handler error:', error);
        }
      });
    }
  }, []);

  const broadcast = useCallback((type: string, payload?: any, sender?: string) => {
    const message: CommandMessage = {
      type,
      payload,
      sender,
      timestamp: Date.now(),
    };
    send(message);
  }, [send]);

  const direct = useCallback((recipient: string, type: string, payload?: any, sender?: string) => {
    const message: CommandMessage = {
      type,
      payload,
      sender,
      recipient,
      timestamp: Date.now(),
    };
    send(message);
  }, [send]);

  const subscribe = useCallback((type: string, handler: CommandHandler) => {
    if (!handlersRef.current.has(type)) {
      handlersRef.current.set(type, new Set());
    }
    
    const handlers = handlersRef.current.get(type)!;
    handlers.add(handler);
    
    // Return unsubscribe function
    return () => {
      handlers.delete(handler);
      if (handlers.size === 0) {
        handlersRef.current.delete(type);
      }
    };
  }, []);

  const contextValue: CommandBusContext = {
    send,
    broadcast,
    subscribe,
    direct,
  };

  return (
    <CommandBusContextObject.Provider value={contextValue}>
      {children}
    </CommandBusContextObject.Provider>
  );
}

export function useCommandBus(): CommandBusContext {
  const context = useContext(CommandBusContextObject);
  if (!context) {
    throw new Error('useCommandBus must be used within a CommandBusProvider');
  }
  return context;
}