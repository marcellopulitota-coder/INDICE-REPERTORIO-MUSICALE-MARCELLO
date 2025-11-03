import React, { useMemo } from 'react';
import { Song } from '../types';
import { PencilIcon } from './icons';

interface RepertoireListProps {
  repertoire: Song[];
  onEditSong: (song: Song) => void;
}

const RepertoireList: React.FC<RepertoireListProps> = ({ repertoire, onEditSong }) => {
  const songsBySinger = useMemo(() => {
    const grouped = repertoire.reduce((acc, song) => {
      const singer = song.singer.trim() || 'Sconosciuto';
      if (!acc[singer]) {
        acc[singer] = [];
      }
      acc[singer].push(song);
      return acc;
    }, {} as Record<string, Song[]>);
    
    // Sort singers alphabetically
    return Object.keys(grouped).sort().reduce(
      (obj, key) => { 
        obj[key] = grouped[key].sort((a,b) => a.title.localeCompare(b.title));
        return obj;
      }, 
      {} as Record<string, Song[]>
    );
  }, [repertoire]);

  if (repertoire.length === 0) {
    return (
      <div className="text-center py-12 px-4">
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">Nessuna canzone nel repertorio.</h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Clicca su "Carica Dati" per importare un file o su "Aggiungi Canzone" per iniziare.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* FIX: Refactored from Object.entries to Object.keys to avoid type inference issues where `songs` was inferred as `unknown`. */}
      {Object.keys(songsBySinger).map(singer => (
        <div key={singer} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <h2 className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-6 py-3 text-xl font-bold border-b border-gray-200 dark:border-gray-600">{singer}</h2>
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {songsBySinger[singer].map(song => (
              <li 
                key={song.id} 
                className="px-6 py-4 flex items-center justify-between"
              >
                <span className="text-lg text-gray-700 dark:text-gray-300 flex-grow">{song.title}</span>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button onClick={(e) => { e.stopPropagation(); onEditSong(song); }} className="p-2 text-yellow-500 hover:text-yellow-700 dark:hover:text-yellow-400 rounded-full hover:bg-yellow-100 dark:hover:bg-yellow-900/50 transition-all duration-200" title="Modifica">
                    <PencilIcon />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default RepertoireList;