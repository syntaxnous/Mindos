export interface App {
  id: string;
  name: string;
  icon: string;
  component: React.ComponentType;
  isActive: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  data?: Record<string, unknown>;
}

export interface MagneticBarApp {
  id: string;
  name: string;
  icon: string;
  component: React.ComponentType;
  shortcut?: string;
}

export interface WindowState {
  id: string;
  isOpen: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export interface Theme {
  id: string;
  name: string;
  mode: 'light' | 'dark' | 'auto';
  background: {
    type: 'gradient' | 'image' | 'solid';
    value: string;
  };
  accentColor: string;
}

export interface Settings {
  theme: Theme;
  wallpaper: {
    type: 'gradient' | 'image';
    value: string;
  };
  magneticBar: {
    position: 'left' | 'right' | 'bottom';
    size: 'small' | 'medium' | 'large';
    autoHide: boolean;
  };
  animations: boolean;
  notifications: boolean;
  consciousNOS: {
    enabled: boolean;
    focusMode: 'off' | 'deep-work' | 'rest' | 'creative';
    constitution: string;
  };
}

// OmniNote Types
export interface Note {
  id: string;
  title: string;
  content: string;
  type: 'note' | 'document' | 'presentation' | 'code' | 'logo';
  template: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  metadata?: {
    wordCount?: number;
    slideCount?: number;
    language?: string;
  };
}

export interface NoteTemplate {
  id: string;
  name: string;
  type: 'note' | 'document' | 'presentation' | 'code' | 'logo';
  preview: string;
  content: string;
}

// Stocks Types
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: number;
  marketCap?: number;
}

export interface StockChart {
  symbol: string;
  timeframe: '1D' | '1W' | '1M' | '3M' | '1Y' | 'MAX';
  data: Array<{
    timestamp: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }>;
}

export interface Watchlist {
  id: string;
  name: string;
  stocks: string[];
}

// Veltran Types
export interface AIAgent {
  id: string;
  name: string;
  type: 'web-scraper' | 'social-media' | 'data-analyst' | 'content-creator';
  status: 'active' | 'inactive' | 'error';
  config: {
    schedule: string;
    targets: string[];
    actions: string[];
    filters: Record<string, unknown>;
  };
  lastRun: Date;
  stats: {
    tasksCompleted: number;
    successRate: number;
    dataCollected: number;
  };
}

export interface AgentLog {
  id: string;
  agentId: string;
  timestamp: Date;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  data?: Record<string, unknown>;
}

// Emperia Types
export interface EmperiaProject {
  id: string;
  name: string;
  description: string;
  scene: {
    objects: EmperiaObject[];
    camera: {
      position: [number, number, number];
      target: [number, number, number];
    };
    lighting: {
      ambient: number;
      directional: {
        intensity: number;
        position: [number, number, number];
      };
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface EmperiaObject {
  id: string;
  type: 'vehicle' | 'computer' | 'plane' | 'custom';
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  parts: EmperiaPart[];
  connectors: EmperiaConnector[];
}

export interface EmperiaPart {
  id: string;
  type: string;
  name: string;
  mesh: string;
  material: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

export interface EmperiaConnector {
  id: string;
  fromPart: string;
  toPart: string;
  type: 'snap' | 'weld' | 'bolt';
  position: [number, number, number];
}

// Oracle Types
export interface AstrologyChart {
  id: string;
  name: string;
  birthData: {
    date: Date;
    time: string;
    location: {
      latitude: number;
      longitude: number;
      city: string;
      country: string;
    };
  };
  chart: {
    planets: Record<string, { sign: string; house: number; degree: number }>;
    houses: Array<{ sign: string; degree: number }>;
    aspects: Array<{ planet1: string; planet2: string; type: string; degree: number }>;
  };
  analysis: {
    personality: string[];
    strengths: string[];
    challenges: string[];
    karma: string[];
    lifePath: string;
  };
  createdAt: Date;
}

// Akademia Types
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  lessons: Lesson[];
  progress: number;
  instructor: string;
  thumbnail: string;
  createdAt: Date;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  type: 'video' | 'text' | 'quiz' | 'assignment';
  duration: number;
  completed: boolean;
  notes: string;
  resources: Array<{
    title: string;
    url: string;
    type: 'pdf' | 'link' | 'video';
  }>;
}

export interface StudySession {
  id: string;
  courseId: string;
  lessonId: string;
  startTime: Date;
  endTime?: Date;
  notes: string;
  focusScore: number;
}

// Music Types
export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  genre: string;
  year: number;
  artwork: string;
  url: string;
  liked: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  tracks: string[];
  artwork: string;
  createdAt: Date;
  isPublic: boolean;
}

export interface MusicPlayer {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  shuffle: boolean;
  repeat: 'none' | 'track' | 'playlist';
  position: number;
  queue: Track[];
}

// Universal Search Types
export interface SearchResult {
  id: string;
  title: string;
  content: string;
  type: 'note' | 'stock' | 'course' | 'track' | 'agent' | 'project';
  app: string;
  relevance: number;
  metadata?: Record<string, unknown>;
}

// ConsciousNOS Types
export interface FocusMode {
  id: string;
  name: string;
  description: string;
  settings: {
    allowedApps: string[];
    blockNotifications: boolean;
    dimBackground: boolean;
    playAmbientSounds: boolean;
  };
}

export interface ConsciousNotification {
  id: string;
  type: 'focus-suggestion' | 'break-reminder' | 'mindfulness' | 'productivity';
  title: string;
  message: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high';
  actions?: Array<{
    label: string;
    action: string;
  }>;
}