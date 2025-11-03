import React from 'react';
import { ArrowLeftIcon } from './icons';

interface FileViewerProps {
  fileUrl: string;
  onClose: () => void;
}

const FileViewer: React.FC<FileViewerProps> = ({ fileUrl, onClose }) => {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-95 z-50 flex flex-col">
      <header className="bg-gray-800 shadow-md p-4 flex items-center justify-between text-white flex-shrink-0">
        <button
          onClick={onClose}
          className="flex items-center space-x-2 text-white hover:text-blue-300 transition-colors duration-200"
          aria-label="Chiudi visualizzatore"
        >
          <ArrowLeftIcon className="w-6 h-6" />
          <span className="text-lg font-semibold">Indietro</span>
        </button>
        <span className="text-lg font-light">Visualizzatore Spartito</span>
      </header>
      <div className="flex-grow w-full h-full p-2 md:p-4">
        <embed src={fileUrl} type="application/pdf" className="w-full h-full border-none rounded-lg" />
      </div>
    </div>
  );
};

export default FileViewer;
