
import React from 'react';
import LoaderIcon from './icons/LoaderIcon';
import SparklesIcon from './icons/SparklesIcon';
import WandIcon from './icons/WandIcon';
import UploadIcon from './icons/UploadIcon';
import XIcon from './icons/XIcon';

interface PromptFormProps {
  prompt: string;
  setPrompt: React.Dispatch<React.SetStateAction<string>>;
  negativePrompt: string;
  setNegativePrompt: React.Dispatch<React.SetStateAction<string>>;
  uploadedImage: string | null;
  setUploadedImage: React.Dispatch<React.SetStateAction<string | null>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const styleModifiers = [
  'Avant-garde', 'Biomorphic', 'Deconstructed', 'Ethereal', 'Futuristic',
  'Steampunk', 'Afrofuturism', 'Solarpunk', 'Gothic', 'Minimalist',
  'Cybernetic', 'Art Deco', 'Organic', 'Crystalline', 'Volumetric',
  'Baroque Tech', 'Neo-Tribal', 'Aquatic', 'Cyberpunk Glam',
  'Bio-Mechanical', 'Celestial Punk'
];

// Data for the "Surprise Me" feature
const adjectives = ['Flowing', 'Structured', 'Asymmetrical', 'Bioluminescent', 'Geometric', 'Crystalline', 'Holographic', 'Oversized', 'Kinetic'];
const garments = ['gown', 'jacket', 'jumpsuit', 'trench coat', 'bodysuit', 'cloak', 'vest', 'trousers'];
const materials = ['liquid chrome', 'woven light', 'mycelium leather', 'programmable silk', 'recycled plastics', 'spider silk', 'carbon fiber', 'living fabric'];
const concepts = ['deep-sea life', 'galactic nebulae', 'ancient ruins', 'fractal patterns', 'origami art', 'urban decay', 'brutalist architecture'];


const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, negativePrompt, setNegativePrompt, onSubmit, isLoading, uploadedImage, setUploadedImage }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setUploadedImage(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleModifierClick = (modifier: string) => {
    setPrompt(prev => prev.trim() ? `${prev.trim()}, ${modifier.toLowerCase()}` : modifier);
  };

  const handleSurpriseMe = () => {
    const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomGarment = garments[Math.floor(Math.random() * garments.length)];
    const randomMaterial = materials[Math.floor(Math.random() * materials.length)];
    const randomConcept = concepts[Math.floor(Math.random() * concepts.length)];
    const newPrompt = `A ${randomAdjective} ${randomGarment} made from ${randomMaterial}, inspired by ${randomConcept}.`;
    setPrompt(newPrompt);
  };


  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-sm font-medium text-gray-400 mb-2 block">Use an Image as Inspiration (Optional)</label>
        {uploadedImage ? (
          <div className="relative group">
            <img src={uploadedImage} alt="Uploaded preview" className="w-full h-auto max-h-60 object-contain rounded-lg border-2 border-indigo-500" />
            <button
              type="button"
              onClick={() => setUploadedImage(null)}
              disabled={isLoading}
              className="absolute top-2 right-2 p-1.5 bg-gray-900/60 text-white rounded-full hover:bg-red-500/80 transition-all duration-200 opacity-0 group-hover:opacity-100 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Remove image"
              title="Remove image"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/png, image/jpeg, image/webp"
              className="hidden"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={triggerFileInput}
              disabled={isLoading}
              className="w-full flex flex-col items-center justify-center p-6 bg-gray-800/50 border-2 border-dashed border-gray-700 rounded-lg text-gray-400 hover:border-indigo-500 hover:text-indigo-400 transition-colors duration-300 disabled:cursor-not-allowed disabled:hover:border-gray-700 disabled:hover:text-gray-400"
            >
              <UploadIcon className="h-8 w-8 mb-2" />
              <span>Click to upload an image</span>
            </button>
          </>
        )}
      </div>
      
      <div className="relative">
        <label htmlFor="prompt-textarea" className="text-sm font-medium text-gray-400 mb-2 block">
          Describe Your Vision {uploadedImage && <span className="text-gray-500">(Optional, adds details to image)</span>}
        </label>
        <textarea
          id="prompt-textarea"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., a flowing evening gown made of starlight fabric with silver embroidery..."
          className="w-full h-40 p-4 pr-12 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 resize-none"
          disabled={isLoading}
          aria-label="Design Description"
        />
         <button
          type="button"
          onClick={handleSurpriseMe}
          disabled={isLoading}
          className="absolute top-10 right-3 p-2 text-gray-400 hover:text-indigo-400 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors duration-200"
          aria-label="Generate a random prompt"
          title="Surprise Me"
        >
          <WandIcon className="h-5 w-5" />
        </button>
      </div>

      <div>
        <label htmlFor="negative-prompt" className="text-sm font-medium text-gray-400 mb-2 block">Things to Avoid (Optional)</label>
        <input
          id="negative-prompt"
          type="text"
          value={negativePrompt}
          onChange={(e) => setNegativePrompt(e.target.value)}
          placeholder="e.g., zippers, buttons, the color red"
          className="w-full p-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
          disabled={isLoading}
          aria-label="Things to Avoid"
        />
      </div>
      
      <div>
        <label className="text-sm font-medium text-gray-400 mb-3 block">Add a Creative Twist</label>
        <div className="flex flex-wrap gap-2">
          {styleModifiers.map(modifier => (
            <button
              type="button"
              key={modifier}
              onClick={() => handleModifierClick(modifier)}
              disabled={isLoading}
              className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full hover:bg-indigo-500 hover:text-white transition-colors duration-200 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              + {modifier}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || (!prompt.trim() && !uploadedImage)}
        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300 transform active:scale-95"
      >
        {isLoading ? (
          <>
            <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon className="-ml-1 mr-3 h-5 w-5" />
            Create Design
          </>
        )}
      </button>
    </form>
  );
};

export default PromptForm;
