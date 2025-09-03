
import React from 'react';
import LoaderIcon from './icons/LoaderIcon';
import DownloadIcon from './icons/DownloadIcon';

interface ImageDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, isLoading, error }) => {

  return (
    <div className="w-full aspect-[3/4] bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center overflow-hidden transition-all duration-300 relative group">
      {isLoading && (
        <div className="flex flex-col items-center text-gray-400">
          <LoaderIcon className="h-12 w-12 animate-spin text-indigo-400" />
          <p className="mt-4 text-lg">Conjuring your design...</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="p-6 text-center text-red-400">
          <h3 className="font-bold">Generation Failed</h3>
          <p className="text-sm">{error}</p>
        </div>
      )}
      {!isLoading && !error && imageUrl && (
        <>
          <img
            src={imageUrl}
            alt="Generated clothing design"
            className="w-full h-full object-cover animate-fade-in"
          />
          <a
            href={imageUrl}
            download={`Tinkal-Fashion-Designer-${Date.now()}.png`}
            className="absolute bottom-4 right-4 bg-gray-900/50 text-white p-3 rounded-full hover:bg-indigo-600/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300 opacity-0 group-hover:opacity-100 transform group-hover:scale-100 scale-90"
            aria-label="Download design"
            title="Download Design"
          >
            <DownloadIcon className="h-6 w-6" />
          </a>
        </>
      )}
      {!isLoading && !error && !imageUrl && (
        <div className="text-center text-gray-500 p-6">
          <p className="text-lg font-medium">We will make you happy soon.</p>
        </div>
      )}
      <style>{`
        @keyframes fade-in {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ImageDisplay;