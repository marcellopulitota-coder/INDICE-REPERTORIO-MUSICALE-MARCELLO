import React, { useState, useRef, useCallback } from 'react';
import { Song } from './types';
import Header from './components/Header';
import RepertoireList from './components/RepertoireList';
import SongEditor from './components/SongEditor';
import { PlusIcon } from './components/icons';

const App: React.FC = () => {
  const [repertoire, setRepertoire] = useState<Song[]>([]);
  const [editingSong, setEditingSong] = useState<Song | 'new' | null>(null);

  const repertoireInputRef = useRef<HTMLInputElement>(null);

  const handleLoadRepertoireClick = () => {
    repertoireInputRef.current?.click();
  };

  const handleLoadRepertoireFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const data = JSON.parse(content);
          if (Array.isArray(data)) {
            // Basic validation for song objects
            const isValid = data.every(item => item.id && item.singer && item.title);
            if (isValid) {
              setRepertoire(data);
            } else {
              alert("Il file JSON non ha il formato corretto.");
            }
          } else {
             alert("Il file JSON non è un array.");
          }
        } catch (error) {
          alert("Errore durante la lettura del file. Assicurati che sia un file JSON valido.");
          console.error("Failed to parse JSON", error);
        }
      };
      reader.readAsText(file);
    }
    // Reset file input value to allow loading the same file again
    event.target.value = '';
  };
  
  const handleSaveRepertoire = () => {
    if(repertoire.length === 0) {
        alert("Il repertorio è vuoto. Aggiungi almeno una canzone prima di salvare.");
        return;
    }
    const dataStr = JSON.stringify(repertoire, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'REPERTORIO.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveSong = (songData: Omit<Song, 'id'> & { id?: string }) => {
    if (songData.id) { // Editing existing song
      setRepertoire(repertoire.map(s => s.id === songData.id ? { ...s, ...songData } : s));
    } else { // Adding new song
      setRepertoire([...repertoire, { ...songData, id: crypto.randomUUID() }]);
    }
    setEditingSong(null);
  };
  

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header 
        onLoadClick={handleLoadRepertoireClick}
        onSaveClick={handleSaveRepertoire}
      />
      <main className="container mx-auto max-w-4xl pb-24">
        <RepertoireList 
            repertoire={repertoire} 
            onEditSong={setEditingSong} 
        />
        <SongEditor 
            song={editingSong} 
            onSave={handleSaveSong} 
            onCancel={() => setEditingSong(null)} 
        />
      </main>

      {/* Hidden file inputs */}
      <input type="file" accept=".json" ref={repertoireInputRef} onChange={handleLoadRepertoireFile} style={{ display: 'none' }} />
      
      {/* Floating Action Button */}
      {!editingSong && (
        <button
          onClick={() => setEditingSong('new')}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 transition-transform transform hover:scale-110"
          aria-label="Aggiungi Nuova Canzone"
        >
          <PlusIcon className="w-8 h-8"/>
        </button>
      )}

    </div>
  );
};

export default App;