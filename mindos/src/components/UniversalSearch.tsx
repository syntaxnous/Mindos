'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Sparkles, Clock, FileText, TrendingUp, Music, GraduationCap } from 'lucide-react';
import { useMindOS } from '@/context/MindOSContext';
import { SearchResult } from '@/types';

// Mock search results for demonstration
const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    title: 'Project Planning Notes',
    content: 'Comprehensive notes on project planning methodologies and frameworks...',
    type: 'note',
    app: 'OmniNote',
    relevance: 0.95,
    metadata: { created: '2024-01-15' }
  },
  {
    id: '2',
    title: 'AAPL Stock Analysis',
    content: 'Apple Inc. stock performance analysis with quarterly projections...',
    type: 'stock',
    app: 'Stocks',
    relevance: 0.89,
    metadata: { symbol: 'AAPL', price: 189.50 }
  },
  {
    id: '3',
    title: 'React Development Course',
    content: 'Advanced React development patterns and best practices course...',
    type: 'course',
    app: 'Akademia',
    relevance: 0.82,
    metadata: { progress: 65, duration: '12 hours' }
  },
  {
    id: '4',
    title: 'Ambient Focus Playlist',
    content: 'Curated ambient music playlist for deep work and concentration...',
    type: 'track',
    app: 'Music',
    relevance: 0.76,
    metadata: { duration: '2:45:30', tracks: 23 }
  }
];

const recentSearches = [
  'AI agent automation',
  'Stock market trends',
  'JavaScript tutorials',
  'Focus mode settings'
];

const quickActions = [
  { icon: FileText, label: 'Create Note', action: 'create-note' },
  { icon: TrendingUp, label: 'Check Stocks', action: 'open-stocks' },
  { icon: Music, label: 'Play Music', action: 'play-music' },
  { icon: GraduationCap, label: 'Study Session', action: 'start-study' }
];

export default function UniversalSearch() {
  const { state, dispatch } = useMindOS();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when search opens
  useEffect(() => {
    if (state.isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [state.isSearchOpen]);

  const handleResultClick = (result: SearchResult) => {
    // Open the corresponding app
    const appId = result.app.toLowerCase().replace(' ', '');
    dispatch({ type: 'OPEN_APP', appId });
    dispatch({ type: 'TOGGLE_SEARCH' });
  };

  // Simulate search
  useEffect(() => {
    if (query.length > 0) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        const filteredResults = mockSearchResults.filter(result =>
          result.title.toLowerCase().includes(query.toLowerCase()) ||
          result.content.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filteredResults);
        setIsLoading(false);
        setSelectedIndex(0);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setResults([]);
      setSelectedIndex(0);
    }
  }, [query]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!state.isSearchOpen) return;

      switch (e.key) {
        case 'Escape':
          dispatch({ type: 'TOGGLE_SEARCH' });
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (results[selectedIndex]) {
            handleResultClick(results[selectedIndex]);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [state.isSearchOpen, results, selectedIndex, dispatch, handleResultClick]);

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'create-note':
        dispatch({ type: 'OPEN_APP', appId: 'omninote' });
        break;
      case 'open-stocks':
        dispatch({ type: 'OPEN_APP', appId: 'stocks' });
        break;
      case 'play-music':
        dispatch({ type: 'OPEN_APP', appId: 'music' });
        break;
      case 'start-study':
        dispatch({ type: 'OPEN_APP', appId: 'akademia' });
        break;
    }
    dispatch({ type: 'TOGGLE_SEARCH' });
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'note':
        return FileText;
      case 'stock':
        return TrendingUp;
      case 'course':
        return GraduationCap;
      case 'track':
        return Music;
      default:
        return FileText;
    }
  };

  if (!state.isSearchOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center pt-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => dispatch({ type: 'TOGGLE_SEARCH' })}
      />

      {/* Search Container */}
      <motion.div
        className="relative w-full max-w-2xl mx-4 vision-window overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: -50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {/* Search Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-vision-blue/10">
              <Search className="w-6 h-6 text-vision-blue" />
            </div>
            <div className="flex-1">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search everything in MindOS..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full text-xl bg-transparent border-none outline-none placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
              <kbd className="px-2 py-1 bg-white/10 rounded">⌘</kbd>
              <kbd className="px-2 py-1 bg-white/10 rounded">K</kbd>
            </div>
          </div>

          {/* Search Stats */}
          {query && (
            <motion.div
              className="mt-3 flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="flex items-center space-x-1">
                <Sparkles className="w-4 h-4" />
                <span>AI-powered search</span>
              </span>
              <span>{results.length} results found</span>
              {isLoading && <span>Searching...</span>}
            </motion.div>
          )}
        </div>

        {/* Search Content */}
        <div className="max-h-96 overflow-y-auto">
          {query === '' ? (
            // Empty State - Quick Actions & Recent
            <div className="p-6">
              {/* Quick Actions */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => (
                    <motion.button
                      key={action.action}
                      className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                      onClick={() => handleQuickAction(action.action)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center space-x-3">
                        <action.icon className="w-5 h-5 text-vision-blue" />
                        <span className="text-sm font-medium">{action.label}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Recent Searches */}
              <div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                  Recent Searches
                </h3>
                <div className="space-y-2">
                  {recentSearches.map((search, index) => (
                    <motion.button
                      key={index}
                      className="w-full p-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                      onClick={() => setQuery(search)}
                      whileHover={{ x: 4 }}
                    >
                      <div className="flex items-center space-x-3">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">{search}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Search Results
            <div className="p-6">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <motion.div
                    className="w-6 h-6 border-2 border-vision-blue border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-2">
                  {results.map((result, index) => {
                    const Icon = getResultIcon(result.type);
                    const isSelected = index === selectedIndex;

                    return (
                      <motion.div
                        key={result.id}
                        className={`
                          p-4 rounded-xl cursor-pointer transition-all duration-200
                          ${isSelected ? 'bg-vision-blue/10 border border-vision-blue/20' : 'hover:bg-white/5'}
                        `}
                        onClick={() => handleResultClick(result)}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`
                            p-2 rounded-lg
                            ${isSelected ? 'bg-vision-blue text-white' : 'bg-white/10'}
                          `}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-medium truncate">
                                {result.title}
                              </h4>
                              <span className="text-xs text-gray-500 ml-2">
                                {result.app}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                              {result.content}
                            </p>
                            {result.metadata && (
                              <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                                {Object.entries(result.metadata).map(([key, value]) => (
                                  <span key={key}>
                                    {key}: {String(value)}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-400" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No results found</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Try adjusting your search terms or browse quick actions above
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded">↑↓</kbd>
              <span>Navigate</span>
            </div>
            <div className="flex items-center space-x-1">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded">⏎</kbd>
              <span>Open</span>
            </div>
            <div className="flex items-center space-x-1">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded">Esc</kbd>
              <span>Close</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Sparkles className="w-3 h-3" />
            <span>Powered by MindOS AI</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}