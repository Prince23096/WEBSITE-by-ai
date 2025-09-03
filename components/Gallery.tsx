
import React from 'react';
import DownloadIcon from './icons/DownloadIcon';
import { Design } from '../App';

interface GalleryProps {
  designs: Design[];
  onImageSelect: (design: Design) => void;
}

const Gallery: React.FC<GalleryProps> = ({ designs, onImageSelect }) => {
  if (designs.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
        Design History
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {designs.map((design, index) => (
          <div 
            key={index} 
            className="aspect-[3/4] bg-gray-800 rounded-lg overflow-hidden group relative transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-indigo-500/30 cursor-pointer"
            onClick={() => onImageSelect(design)}
          >
            <img 
              src={design.imageUrl} 
              alt={`Generated design ${index + 1}`} 
              className="w-full h-full object-cover" 
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-2">
                <p className="text-white font-bold text-sm text-center">View Details</p>
            </div>
            <a
              href={design.imageUrl}
              download={`Tinkal-Fashion-Designer-Design-${designs.length - index}.png`}
              className="absolute bottom-2 right-2 bg-gray-900/50 text-white p-2 rounded-full hover:bg-indigo-600/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300 opacity-0 group-hover:opacity-100"
              aria-label="Download design"
              title="Download Design"
              onClick={(e) => e.stopPropagation()} // Prevent modal from opening when download is clicked
            >
              <DownloadIcon className="h-5 w-5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
