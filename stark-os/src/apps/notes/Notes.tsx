'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Save, 
  FileText, 
  Calendar,
  Tag
} from 'lucide-react';
import { useCommandBus } from '@/contexts/CommandBusProvider';

interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export default function Notes() {
  const { broadcast, subscribe } = useCommandBus();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editForm, setEditForm] = useState({
    title: '',
    content: '',
    tags: '',
  });

  useEffect(() => {
    // Load notes from localStorage
    const savedNotes = localStorage.getItem('stark-notes');
    if (savedNotes) {
      try {
        const parsedNotes = JSON.parse(savedNotes);
        setNotes(parsedNotes);
        if (parsedNotes.length > 0) {
          setSelectedNote(parsedNotes[0]);
        }
      } catch (error) {
        console.error('Failed to parse saved notes:', error);
      }
    }

    // Subscribe to CommandBus messages
    const unsubscribe = subscribe('notes:create', (message) => {
      if (message.payload?.title && message.payload?.content) {
        createNote(message.payload.title, message.payload.content);
      }
    });

    return unsubscribe;
  }, [subscribe]);

  useEffect(() => {
    // Auto-save notes to localStorage
    localStorage.setItem('stark-notes', JSON.stringify(notes));
    
    // Broadcast notes update
    broadcast('notes:updated', { notes, count: notes.length }, 'notes');
  }, [notes, broadcast]);

  const createNote = (title: string = 'New Note', content: string = '') => {
    const newNote: Note = {
      id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title,
      content,
      tags: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setNotes(prev => [newNote, ...prev]);
    setSelectedNote(newNote);
    setIsEditing(true);
    setEditForm({
      title: newNote.title,
      content: newNote.content,
      tags: '',
    });
  };

  const updateNote = (noteId: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, ...updates, updatedAt: Date.now() }
        : note
    ));
    
    if (selectedNote?.id === noteId) {
      setSelectedNote(prev => prev ? { ...prev, ...updates, updatedAt: Date.now() } : null);
    }
  };

  const deleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
    
    if (selectedNote?.id === noteId) {
      const remainingNotes = notes.filter(note => note.id !== noteId);
      setSelectedNote(remainingNotes.length > 0 ? remainingNotes[0] : null);
    }
  };

  const handleEdit = () => {
    if (!selectedNote) return;
    
    setIsEditing(true);
    setEditForm({
      title: selectedNote.title,
      content: selectedNote.content,
      tags: selectedNote.tags.join(', '),
    });
  };

  const handleSave = () => {
    if (!selectedNote) return;

    const tagsArray = editForm.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    updateNote(selectedNote.id, {
      title: editForm.title || 'Untitled',
      content: editForm.content,
      tags: tagsArray,
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({
      title: '',
      content: '',
      tags: '',
    });
  };

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="h-full bg-gradient-to-br from-gray-900/50 to-black/50 text-white flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-white/10 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Notes</h2>
            <button
              onClick={() => createNote()}
              className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
              title="Create new note"
            >
              <Plus size={16} />
            </button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 transition-colors text-sm"
            />
          </div>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence>
            {filteredNotes.map((note) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${
                  selectedNote?.id === note.id ? 'bg-white/10' : ''
                }`}
                onClick={() => setSelectedNote(note)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-sm truncate flex-1">
                    {note.title}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(note.id);
                    }}
                    className="p-1 text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                
                <p className="text-xs text-gray-400 mb-2 line-clamp-2">
                  {note.content || 'No content'}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Calendar size={10} />
                    <span>{formatDate(note.updatedAt)}</span>
                  </span>
                  
                  {note.tags.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <Tag size={10} />
                      <span>{note.tags.length}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredNotes.length === 0 && (
            <div className="p-8 text-center text-gray-400">
              <FileText size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-sm">
                {searchQuery ? 'No notes found' : 'No notes yet'}
              </p>
              {!searchQuery && (
                <button
                  onClick={() => createNote()}
                  className="mt-2 text-blue-400 hover:text-blue-300 text-sm"
                >
                  Create your first note
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedNote ? (
          <>
            {/* Note Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                    className="text-xl font-semibold bg-transparent border-none outline-none focus:ring-0 text-white placeholder-gray-400 w-full"
                    placeholder="Note title..."
                  />
                ) : (
                  <h1 className="text-xl font-semibold">{selectedNote.title}</h1>
                )}
                
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                  <span className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>Updated {formatDate(selectedNote.updatedAt)}</span>
                  </span>
                  
                  {selectedNote.tags.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <Tag size={14} />
                      <div className="flex space-x-1">
                        {selectedNote.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-500/20 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleCancel}
                      className="px-3 py-1 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center space-x-1 px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-sm transition-colors"
                    >
                      <Save size={14} />
                      <span>Save</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleEdit}
                    className="flex items-center space-x-1 px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-sm transition-colors"
                  >
                    <Edit3 size={14} />
                    <span>Edit</span>
                  </button>
                )}
              </div>
            </div>

            {/* Note Content */}
            <div className="flex-1 p-4">
              {isEditing ? (
                <div className="space-y-4 h-full flex flex-col">
                  {/* Tags Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={editForm.tags}
                      onChange={(e) => setEditForm(prev => ({ ...prev, tags: e.target.value }))}
                      className="w-full px-3 py-2 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 transition-colors text-sm"
                      placeholder="tag1, tag2, tag3"
                    />
                  </div>
                  
                  {/* Content Editor */}
                  <div className="flex-1 flex flex-col">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Content (Markdown supported)
                    </label>
                    <textarea
                      value={editForm.content}
                      onChange={(e) => setEditForm(prev => ({ ...prev, content: e.target.value }))}
                      className="flex-1 p-3 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-blue-400 transition-colors resize-none font-mono text-sm"
                      placeholder="Start writing your note..."
                    />
                  </div>
                </div>
              ) : (
                <div className="h-full overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-sans text-gray-200 leading-relaxed">
                    {selectedNote.content || 'This note is empty. Click Edit to add content.'}
                  </pre>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <FileText size={64} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">Select a note to view</p>
              <p className="text-sm">Choose a note from the sidebar or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}