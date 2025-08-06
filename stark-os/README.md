# STARK OS

A plugin-based, dynamic manifest Operating System UI built with React, Next.js, and TypeScript. Features VisionOS/MacOS-style glassmorphism design with production-ready window management and inter-app communication.

## ✨ Key Features

- **🔌 Plugin Architecture**: All applications are dynamically loaded via a centralized manifest
- **💬 Universal CommandBus**: Global communication system for inter-app messaging
- **🪟 Advanced Window Manager**: Draggable, resizable, and stackable windows with glassmorphism
- **🎨 VisionOS-Style UI**: Professional Apple-level polish with backdrop blur and transparency
- **⚡ Zero Core Coupling**: Adding/removing apps only requires editing the manifest
- **🛡️ Error Boundaries**: Robust error handling with app-level isolation
- **🔄 Hot-Reload Ready**: Future-proof for runtime plugin injection/removal

## 🏗️ Architecture

### Core Components

- **App Manifest** (`src/apps/index.ts`): Centralized registry of all applications
- **CommandBus** (`src/contexts/CommandBusProvider.tsx`): Universal communication system
- **WindowManager** (`src/contexts/WindowManagerProvider.tsx`): Window state and lifecycle management
- **Desktop** (`src/components/Desktop.tsx`): Main workspace environment
- **Window** (`src/components/Window.tsx`): Individual app window with controls
- **Taskbar** (`src/components/Taskbar.tsx`): App launcher and window indicators

### Application Structure

Each app follows this pattern:
```
src/apps/[app-name]/
├── index.ts          # Default export (manifest requirement)
└── [AppName].tsx     # Main app component
```

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000`

## 📱 Built-in Applications

### Settings App
- API key configuration
- Theme controls (Dark/Light/Auto)
- System preferences (volume, notifications)
- Persistent localStorage storage
- CommandBus integration for settings broadcast

### Notes App
- Markdown-based note editor
- CRUD operations with search/tagging
- Real-time auto-save
- CommandBus integration for cross-app note creation

## 🔧 Adding New Applications

1. **Create App Directory**:
   ```bash
   mkdir src/apps/my-app
   ```

2. **Create App Component**:
   ```typescript
   // src/apps/my-app/MyApp.tsx
   export default function MyApp() {
     return <div>My Application</div>;
   }
   ```

3. **Create Index Export**:
   ```typescript
   // src/apps/my-app/index.ts
   import MyApp from './MyApp';
   export default MyApp;
   ```

4. **Register in Manifest**:
   ```typescript
   // src/apps/index.ts
   export const appManifest: AppManifest[] = [
     // ... existing apps
     {
       id: 'my-app',
       label: 'My App',
       icon: 'Zap', // Lucide React icon name
       component: () => import('@/apps/my-app'),
       category: 'Productivity',
       description: 'My custom application'
     }
   ];
   ```

## 📡 CommandBus Usage

### Subscribe to Messages
```typescript
import { useCommandBus } from '@/contexts/CommandBusProvider';

const { subscribe, broadcast } = useCommandBus();

useEffect(() => {
  const unsubscribe = subscribe('my-event', (message) => {
    console.log('Received:', message.payload);
  });
  
  return unsubscribe;
}, [subscribe]);
```

### Send Messages
```typescript
// Broadcast to all apps
broadcast('user-action', { data: 'value' }, 'my-app');

// Direct message to specific app
direct('target-app', 'private-message', { secret: 'data' }, 'my-app');
```

## 🪟 Window Management

### Programmatic Window Control
```typescript
import { useWindowManager } from '@/contexts/WindowManagerProvider';

const { openWindow, closeWindow, focusWindow } = useWindowManager();

// Open app in new window
const windowId = openWindow('notes', 'My Notes Window');

// Focus existing window
focusWindow(windowId);

// Close window
closeWindow(windowId);
```

### Window Features
- **Draggable**: Click and drag window header
- **Resizable**: Drag window edges/corners
- **Stackable**: Automatic z-index management
- **Minimizable**: Hide to taskbar
- **Maximizable**: Full-screen mode
- **Error Boundaries**: Isolated app crashes

## 🎨 Design System

### Glassmorphism Theme
- **Backdrop Blur**: 20px blur with 180% saturation
- **Transparency**: rgba(17, 25, 40, 0.2) backgrounds
- **Borders**: 1px solid rgba(255, 255, 255, 0.125)
- **Shadows**: Multi-layered depth with inset highlights

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)
- **Text**: White with opacity variants

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Window Controls**: React Draggable + React Resizable
- **Icons**: Lucide React
- **State Management**: React Context + Local Storage

## 📦 Project Structure

```
stark-os/
├── src/
│   ├── app/                  # Next.js app router
│   ├── apps/                 # Application manifest & apps
│   │   ├── index.ts         # Central manifest
│   │   ├── settings/        # Settings app
│   │   └── notes/           # Notes app
│   ├── components/          # UI components
│   │   ├── Desktop.tsx      # Main desktop
│   │   ├── Window.tsx       # Window wrapper
│   │   └── Taskbar.tsx      # App launcher
│   ├── contexts/            # React contexts
│   │   ├── CommandBusProvider.tsx
│   │   └── WindowManagerProvider.tsx
│   └── types/               # TypeScript definitions
├── package.json
└── README.md
```

## 🔮 Future Enhancements

- **Plugin Hot-Loading**: Runtime app injection without restart
- **Workspace Management**: Multiple virtual desktops
- **App Store**: Built-in plugin marketplace
- **Theming System**: Dynamic theme switching
- **Persistence Layer**: Cloud sync for settings/data
- **Performance Monitoring**: App resource usage tracking
- **Security Sandbox**: Isolated app execution environments

## 📝 Development Notes

- **No Static Imports**: Core system never directly imports apps
- **Manifest-Driven**: All app loading goes through the manifest
- **Error Isolation**: Each app runs in its own error boundary
- **Production Ready**: Clean, extensible, and maintainable code
- **TypeScript Strict**: Full type safety throughout the system
- **Performance Optimized**: Lazy loading and code splitting

---

Built with ❤️ for the future of web-based operating systems.
