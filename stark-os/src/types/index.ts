import { ComponentType } from 'react';

export interface AppManifest {
  id: string;
  label: string;
  icon: string;
  component: () => Promise<{ default: ComponentType<any> }>;
  category?: string;
  description?: string;
}

export interface WindowState {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  isLoading: boolean;
}

export interface CommandMessage {
  type: string;
  payload?: any;
  sender?: string;
  recipient?: string;
  timestamp: number;
}

export interface CommandHandler {
  (message: CommandMessage): void | Promise<void>;
}

export interface CommandBusContext {
  send: (message: CommandMessage) => void;
  broadcast: (type: string, payload?: any, sender?: string) => void;
  subscribe: (type: string, handler: CommandHandler) => () => void;
  direct: (recipient: string, type: string, payload?: any, sender?: string) => void;
}