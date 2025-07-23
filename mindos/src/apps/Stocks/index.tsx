'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Plus, 
  Star, 
  Bot, 
  BarChart3, 
  Send,
  Sparkles,
  EyeOff
} from 'lucide-react';
import { Stock, Watchlist } from '@/types';

// Mock stock data
const mockStocks: Stock[] = [
  { 
    symbol: 'AAPL', 
    name: 'Apple Inc.', 
    price: 189.50, 
    change: 2.34, 
    changePercent: 1.25, 
    high: 191.20, 
    low: 186.80, 
    volume: 45678900,
    marketCap: 2950000000000
  },
  { 
    symbol: 'MSFT', 
    name: 'Microsoft Corporation', 
    price: 342.75, 
    change: -1.82, 
    changePercent: -0.53, 
    high: 346.10, 
    low: 340.22, 
    volume: 23456789,
    marketCap: 2540000000000
  },
  { 
    symbol: 'GOOGL', 
    name: 'Alphabet Inc.', 
    price: 138.45, 
    change: 3.21, 
    changePercent: 2.37, 
    high: 139.80, 
    low: 135.90, 
    volume: 34567890,
    marketCap: 1750000000000
  },
  { 
    symbol: 'TSLA', 
    name: 'Tesla, Inc.', 
    price: 248.92, 
    change: -5.67, 
    changePercent: -2.23, 
    high: 256.40, 
    low: 246.11, 
    volume: 67890123,
    marketCap: 780000000000
  },
  { 
    symbol: 'NVDA', 
    name: 'NVIDIA Corporation', 
    price: 421.35, 
    change: 12.89, 
    changePercent: 3.16, 
    high: 425.70, 
    low: 408.22, 
    volume: 45123678,
    marketCap: 1040000000000
  }
];

const mockWatchlists: Watchlist[] = [
  { id: '1', name: 'My Watchlist', stocks: ['AAPL', 'MSFT', 'GOOGL'] },
  { id: '2', name: 'Tech Giants', stocks: ['AAPL', 'MSFT', 'GOOGL', 'NVDA'] },
  { id: '3', name: 'Growth Stocks', stocks: ['TSLA', 'NVDA'] }
];

interface RichardMessage {
  id: string;
  type: 'user' | 'richard';
  content: string;
  timestamp: Date;
  stocks?: string[];
}

export default function Stocks() {
  const [selectedStock, setSelectedStock] = useState<Stock>(mockStocks[0]);
  const [watchlists] = useState<Watchlist[]>(mockWatchlists);
  const [activeWatchlist, setActiveWatchlist] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M' | '1Y' | 'MAX'>('1D');
  const [showRichard, setShowRichard] = useState(false);
  const [richardMessages, setRichardMessages] = useState<RichardMessage[]>([
    {
      id: '1',
      type: 'richard',
      content: "Hello! I'm Richard Master, your AI stock assistant. I can help you analyze stocks, track trends, and make informed investment decisions. What would you like to know?",
      timestamp: new Date(),
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getWatchlistStocks = (watchlistId: string) => {
    const watchlist = watchlists.find(w => w.id === watchlistId);
    if (!watchlist) return [];
    return mockStocks.filter(stock => watchlist.stocks.includes(stock.symbol));
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatMarketCap = (cap: number) => {
    if (cap >= 1e12) return `$${(cap / 1e12).toFixed(2)}T`;
    if (cap >= 1e9) return `$${(cap / 1e9).toFixed(2)}B`;
    if (cap >= 1e6) return `$${(cap / 1e6).toFixed(2)}M`;
    return `$${cap.toFixed(0)}`;
  };

  const sendMessageToRichard = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: RichardMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setRichardMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate Richard's response
    setTimeout(() => {
      let response = '';
      const lowerMessage = message.toLowerCase();
      
      if (lowerMessage.includes('trending') || lowerMessage.includes('trend')) {
        response = "📈 Current trending stocks include NVDA (+3.16%), GOOGL (+2.37%), and AAPL (+1.25%). The tech sector is showing strong momentum today, particularly in AI and cloud computing stocks.";
      } else if (lowerMessage.includes('tsla') || lowerMessage.includes('tesla')) {
        response = "🚗 TSLA is down -2.23% today at $248.92. Recent factors affecting Tesla include production updates, delivery numbers, and EV market competition. The stock has support around $240 and resistance near $260.";
      } else if (lowerMessage.includes('aapl') || lowerMessage.includes('apple')) {
        response = "🍎 AAPL is performing well today, up +1.25% at $189.50. Strong fundamentals, consistent dividends, and innovative product pipeline make it a solid long-term hold. The stock is approaching its 52-week high.";
      } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('diversif')) {
        response = "💼 For a balanced portfolio, consider diversifying across sectors: 30% large-cap tech (AAPL, MSFT), 20% growth stocks (NVDA, GOOGL), 20% healthcare, 15% financials, 10% energy, and 5% cash. Always align with your risk tolerance!";
      } else if (lowerMessage.includes('buy') || lowerMessage.includes('should i')) {
        response = "⚠️ I can't provide specific buy/sell advice, but I can help you analyze fundamentals, technicals, and market trends. Consider factors like P/E ratio, revenue growth, market position, and your investment timeline. Always do your own research!";
      } else {
        response = "I'm analyzing the market data for you... Based on current trends, the market is showing mixed signals. Tech stocks are generally performing well, while some traditional sectors are experiencing volatility. Would you like me to analyze a specific stock or sector?";
      }

      const richardResponse: RichardMessage = {
        id: (Date.now() + 1).toString(),
        type: 'richard',
        content: response,
        timestamp: new Date()
      };

      setRichardMessages(prev => [...prev, richardResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const filteredStocks = mockStocks.filter(stock =>
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Stocks</h1>
            <div className="flex space-x-2">
              <motion.button
                className="p-2 rounded-lg bg-vision-blue text-white"
                onClick={() => setShowRichard(!showRichard)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bot className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-none outline-none focus:ring-2 focus:ring-vision-blue"
            />
          </div>
        </div>

        {/* Watchlists */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Watchlists</h3>
            <Plus className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-1">
            {watchlists.map((watchlist) => (
              <motion.button
                key={watchlist.id}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  activeWatchlist === watchlist.id 
                    ? 'bg-vision-blue/10 text-vision-blue' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setActiveWatchlist(watchlist.id)}
                whileHover={{ x: 2 }}
              >
                <span className="text-sm font-medium">{watchlist.name}</span>
                <span className="text-xs text-gray-500 ml-2">
                  {watchlist.stocks.length} stocks
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Stock List */}
        <div className="flex-1 overflow-y-auto">
          {(searchQuery ? filteredStocks : getWatchlistStocks(activeWatchlist)).map((stock) => (
            <motion.div
              key={stock.symbol}
              className={`p-4 border-b border-gray-200 dark:border-gray-700 cursor-pointer transition-colors ${
                selectedStock.symbol === stock.symbol 
                  ? 'bg-vision-blue/10' 
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              onClick={() => setSelectedStock(stock)}
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{stock.symbol}</h3>
                    <Star className="w-3 h-3 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {stock.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatPrice(stock.price)}</p>
                  <div className={`flex items-center text-sm ${
                    stock.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stock.change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                    <span>{stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Stock Header */}
        <div className="p-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl font-bold">{selectedStock.symbol}</h1>
                <span className="text-lg text-gray-600 dark:text-gray-400">{selectedStock.name}</span>
              </div>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-3xl font-bold">{formatPrice(selectedStock.price)}</span>
                <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  selectedStock.change >= 0 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }`}>
                  {selectedStock.change >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <motion.button
                className="px-4 py-2 bg-vision-blue text-white rounded-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Trade
              </motion.button>
              <motion.button
                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Star className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Timeframe Selector */}
          <div className="flex space-x-1 mt-4">
            {(['1D', '1W', '1M', '3M', '1Y', 'MAX'] as const).map((tf) => (
              <motion.button
                key={tf}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  timeframe === tf 
                    ? 'bg-vision-blue text-white' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => setTimeframe(tf)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tf}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chart Area */}
        <div className="flex-1 p-6">
          <div className="h-full bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Interactive Chart</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Real-time {selectedStock.symbol} price chart for {timeframe} timeframe
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="text-gray-600 dark:text-gray-400">High</div>
                    <div className="font-semibold">{formatPrice(selectedStock.high)}</div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="text-gray-600 dark:text-gray-400">Low</div>
                    <div className="font-semibold">{formatPrice(selectedStock.low)}</div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="text-gray-600 dark:text-gray-400">Volume</div>
                    <div className="font-semibold">{selectedStock.volume.toLocaleString()}</div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="text-gray-600 dark:text-gray-400">Market Cap</div>
                    <div className="font-semibold">{formatMarketCap(selectedStock.marketCap || 0)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Richard Master AI Assistant */}
      <AnimatePresence>
        {showRichard && (
          <motion.div
            className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 384, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Richard Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-vision-blue to-vision-purple rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Richard Master</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">AI Stock Assistant</p>
                  </div>
                </div>
                <motion.button
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setShowRichard(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <EyeOff className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {richardMessages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl ${
                    message.type === 'user' 
                      ? 'bg-vision-blue text-white' 
                      : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    {message.type === 'richard' && (
                      <div className="flex items-center space-x-2 mb-2">
                        <Sparkles className="w-3 h-3 text-vision-blue" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Richard</span>
                      </div>
                    )}
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Ask Richard about stocks..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessageToRichard(newMessage)}
                  className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border-none outline-none focus:ring-2 focus:ring-vision-blue"
                />
                <motion.button
                  className="p-2 bg-vision-blue text-white rounded-lg"
                  onClick={() => sendMessageToRichard(newMessage)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {['What\'s trending?', 'Analyze TSLA', 'Portfolio advice'].map((suggestion) => (
                  <motion.button
                    key={suggestion}
                    className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                    onClick={() => sendMessageToRichard(suggestion)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}