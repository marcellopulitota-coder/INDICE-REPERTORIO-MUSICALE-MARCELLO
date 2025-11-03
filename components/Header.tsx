
import React from 'react';
import { SaveIcon, UploadIcon } from './icons';

interface HeaderProps {
  onLoadClick: () => void;
  onSaveClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoadClick, onSaveClick }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100">
          Marcello Pulito - Senior Singer - REPERTORIO
        </h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={onLoadClick}
            className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-3 rounded-lg shadow transition-colors duration-200"
            aria-label="Carica Dati"
          >
            <UploadIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Carica Dati</span>
          </button>
          <button
            onClick={onSaveClick}
            className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded-lg shadow transition-colors duration-200"
            aria-label="Salva Dati"
          >
            <SaveIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Salva Dati</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
