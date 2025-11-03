
import React, { useState, useEffect } from 'react';
import { Song } from '../types';

interface SongEditorProps {
  song: Song | 'new' | null;
  onSave: (song: Omit<Song, 'id'> & { id?: string }) => void;
  onCancel: () => void;
}

const SongEditor: React.FC<SongEditorProps> = ({ song, onSave, onCancel }) => {
  const [singer, setSinger] = useState('');
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (song && song !== 'new') {
      setSinger(song.singer);
      setTitle(song.title);
    } else {
      setSinger('');
      setTitle('');
    }
  }, [song]);

  if (!song) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (singer.trim() && title.trim()) {
      onSave({
        id: song !== 'new' ? song.id : undefined,
        singer: singer.trim(),
        title: title.trim(),
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {song === 'new' ? 'Aggiungi Canzone' : 'Modifica Canzone'}
            </h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="singer" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cantante</label>
              <input
                id="singer"
                type="text"
                value={singer}
                onChange={(e) => setSinger(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                placeholder="Nome del cantante"
                required
              />
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Titolo Canzone</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                placeholder="Titolo della canzone"
                required
              />
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-3 flex justify-end space-x-3 rounded-b-lg">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 transition-colors"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Salva
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SongEditor;
