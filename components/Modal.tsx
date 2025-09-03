
import React, { useEffect } from 'react';
import { Design } from '../App';
import DownloadIcon from './icons/DownloadIcon';
import XIcon from './icons/XIcon';

interface ModalProps {
  design: Design;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ design, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-details-heading"
    >
      <div
        className="bg-gray-900 border border-gray-700 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col lg:flex-row overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full lg:w-2/3 h-96 lg:h-auto bg-gray-800">
          <img
            src={design.imageUrl}
            alt="Enlarged view of the generated design"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="w-full lg:w-1/3 p-6 flex flex-col space-y-4 overflow-y-auto">
          <h2 id="design-details-heading" className="text-xl font-bold text-white">Design Details</h2>
          <div>
            <h3 className="text-sm font-semibold text-indigo-400 mb-2">Prompt</h3>
            <div className="text-gray-300 bg-gray-800/50 p-3 rounded-md text-sm leading-relaxed">
              {design.prompt ? (
                <p>{design.prompt}</p>
              ) : (
                <p className="italic text-gray-400">
                  This design was inspired by an uploaded image.
                </p>
              )}
            </div>
          </div>
          <div className="flex-grow" />
          <a
            href={design.imageUrl}
            download={`Tinkal-Fashion-Designer-${Date.now()}.png`}
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300"
            aria-label="Download design"
          >
            <DownloadIcon className="-ml-1 mr-3 h-5 w-5" />
            Download
          </a>
        </div>
      </div>
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200 p-2 bg-gray-900/50 rounded-full"
        aria-label="Close dialog"
      >
        <XIcon className="h-6 w-6" />
      </button>
      <style>{`
        @keyframes fade-in-fast {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in-fast { animation: fade-in-fast 0.2s ease-out forwards; }
        
        @keyframes slide-up {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Modal;
