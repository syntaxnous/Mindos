# MindOS - AI-First VisionOS Operating System

A fully functional, AI-First, VisionOS-style operating system interface built with Next.js, TypeScript, and Framer Motion. MindOS provides a seamless, production-ready desktop experience with advanced window management, glassmorphism design, and integrated AI features.

## 🚀 Features

### Core System
- **VisionOS-Style Interface**: Beautiful glassmorphism design with depth, blur effects, and smooth animations
- **Advanced Window Management**: Draggable, resizable windows with snap-to-corner functionality
- **Magnetic Bar**: Always-visible app launcher with magnetic effects and smooth hover animations
- **Universal Search (⌘K)**: AI-powered search across all apps with keyboard navigation
- **Theme System**: Light/Dark/Auto themes with custom wallpaper support
- **ConsciousNOS**: AI-powered mindfulness and productivity features

### Fully Functional Apps

#### 📒 OmniNote
The ultimate note-taking app combining Apple Notes + Canva + Word + PowerPoint + Coding
- **Multiple Templates**: Blank notes, meeting notes, project plans, presentations, code documentation, logo design
- **Rich Text Editing**: Bold, italic, underline, lists, quotes, code blocks
- **AI Integration**: Content generation, layout suggestions, and auto-summarization
- **Export Options**: Markdown, PDF, Word formats
- **Smart Search**: Full-text search across all notes

#### 📈 Stocks
Apple Stocks clone with built-in AI assistant "Richard Master"
- **Real-time Data**: Stock prices, charts, and market information
- **Multiple Watchlists**: Organize stocks by category
- **Interactive Charts**: Multiple timeframes (1D, 1W, 1M, 3M, 1Y, MAX)
- **AI Assistant Richard Master**: 
  - Intelligent stock analysis
  - Market trend insights
  - Portfolio recommendations
  - Real-time chat interface
- **Trading Interface**: Buy/sell simulation

#### 🤖 Veltran
AI Agent Creator and Controller (Coming Soon)
- Build and customize AI agents
- Website browsing and data collection
- Social media management
- Automated task scheduling

#### 🏗 Emperia
3D Sandbox Builder (Coming Soon)
- 3D canvas for object assembly
- Modular parts system
- Vehicle, computer, and aircraft building
- Save/load projects

#### 🔮 Oracle
Karmic & Analytical Insights (Coming Soon)
- Astrology chart generation
- Birth data analysis
- Detailed personality insights
- Karma and life path guidance

#### 🎓 Akademia
Education Hub (Coming Soon)
- Course creation and management
- Interactive lessons
- AI tutor integration
- Progress tracking

#### 🎵 Music
VisionOS-Style Music Player (Coming Soon)
- Beautiful interface with blur effects
- AI-powered recommendations
- Playlist management
- Ambient controls

### Settings & Customization
- **Appearance**: Theme selection, wallpaper customization
- **System**: Animation controls, Magnetic Bar positioning
- **ConsciousNOS**: Focus modes, personal constitution editor
- **Notifications**: System alerts and AI suggestions

## 🛠 Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: TailwindCSS with custom VisionOS design system
- **Animations**: Framer Motion for smooth interactions
- **State Management**: React Context API with useReducer
- **Architecture**: Atomic design with components, apps, and context layers

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd mindos
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:3000`

### Building for Production
```bash
npm run build
npm start
```

## 🎮 Usage

### Getting Started
1. **Welcome Screen**: When you first open MindOS, you'll see the welcome screen with usage instructions
2. **Magnetic Bar**: Click any app icon in the left sidebar to launch applications
3. **Universal Search**: Press `⌘K` (Cmd+K) to open universal search
4. **Window Management**: Drag windows by their title bar, resize from edges/corners
5. **Settings**: Click the Settings icon to customize themes, wallpapers, and system preferences

### Keyboard Shortcuts
- `⌘K` / `Ctrl+K`: Open Universal Search
- `Escape`: Close Universal Search or minimize focus
- `Arrow Keys`: Navigate search results
- `Enter`: Open selected search result

### Window Operations
- **Drag**: Click and drag the title bar to move windows
- **Resize**: Drag from window edges or corners
- **Minimize**: Click yellow traffic light button
- **Maximize**: Click green traffic light button
- **Close**: Click red traffic light button

## 🏗 Architecture

### Project Structure
```
mindos/
├── src/
│   ├── app/                    # Next.js app router
│   ├── components/             # Core UI components
│   │   ├── Desktop.tsx         # Main desktop interface
│   │   ├── Window.tsx          # Window management
│   │   ├── MagneticBar.tsx     # App launcher
│   │   └── UniversalSearch.tsx # Search interface
│   ├── apps/                   # Individual applications
│   │   ├── OmniNote/          # Note-taking app
│   │   ├── Stocks/            # Stock tracking with AI
│   │   ├── Settings/          # System preferences
│   │   └── [other apps]/      # Additional applications
│   ├── context/               # React Context providers
│   │   └── MindOSContext.tsx  # Main system state
│   ├── types/                 # TypeScript definitions
│   └── styles/                # Global styles and themes
```

### State Management
- **MindOSContext**: Central state management for apps, windows, settings
- **Persistent Settings**: localStorage for user preferences
- **Window State**: Position, size, z-index management
- **Theme System**: Dynamic theme switching with CSS variables

### Design System
- **VisionOS Aesthetic**: Glassmorphism, depth, blur effects
- **Color Palette**: Vision Blue (#007AFF), Purple, Pink, Orange, Green
- **Typography**: SF Pro Display inspired fonts
- **Animations**: Spring-based transitions, magnetic effects

## 🔮 ConsciousNOS Features

MindOS includes ConsciousNOS, an AI-powered system for mindfulness and productivity:

### Focus Modes
- **Deep Work**: Minimize distractions, enable ambient sounds
- **Rest**: Gentle reminders for breaks and mindfulness
- **Creative**: Optimize environment for creative work

### Personal Constitution
- Define your personal operating principles
- AI-guided suggestions based on your values
- Integration with daily workflows

### Smart Notifications
- Intelligent break reminders
- Focus mode suggestions
- Productivity insights

## 🎨 Design Philosophy

MindOS follows Apple's VisionOS design principles:

1. **Spatial Computing**: Layered interface with depth and hierarchy
2. **Glassmorphism**: Translucent materials with blur effects
3. **Smooth Interactions**: Spring-based animations and magnetic effects
4. **Minimal Friction**: Intuitive gestures and keyboard shortcuts
5. **AI Integration**: Seamless AI assistance without disruption

## 🔧 Development

### Adding New Apps
1. Create app component in `src/apps/YourApp/`
2. Add to `magneticBarApps` in `MagneticBar.tsx`
3. Include necessary types in `src/types/index.ts`
4. Add app-specific state management if needed

### Customizing Themes
1. Add new gradients in `src/app/globals.css`
2. Update theme definitions in `src/apps/Settings/`
3. Extend color palette in `tailwind.config.ts`

### Contributing
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Apple for VisionOS design inspiration
- Framer Motion for smooth animations
- Tailwind CSS for the utility-first approach
- Lucide React for beautiful icons

---

**MindOS** - Where AI meets beautiful design in a seamless operating system experience.
