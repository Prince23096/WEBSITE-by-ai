
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageDisplay from './components/ImageDisplay';
import Gallery from './components/Gallery';
import Modal from './components/Modal';
import { generateClothingDesign } from './services/geminiService';

export interface Design {
  imageUrl: string;
  prompt: string;
}

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [negativePrompt, setNegativePrompt] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [gallery, setGallery] = useState<Design[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);

  const handleGenerateDesign = useCallback(async () => {
    if (!prompt.trim() && !uploadedImage) {
      setError('Please enter a design description or upload an image.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateClothingDesign(prompt, negativePrompt, uploadedImage);
      setGeneratedImage(imageUrl);
      const newDesign = { imageUrl, prompt };
      setGallery(prevGallery => [newDesign, ...prevGallery]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate design. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, negativePrompt, uploadedImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="flex flex-col space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-100">Describe Your Vision</h2>
              <p className="mt-2 text-gray-400">Your vision, brought to life. Describe an idea, upload an image for inspiration, or combine both.</p>
            </div>
            <PromptForm
              prompt={prompt}
              setPrompt={setPrompt}
              negativePrompt={negativePrompt}
              setNegativePrompt={setNegativePrompt}
              uploadedImage={uploadedImage}
              setUploadedImage={setUploadedImage}
              onSubmit={handleGenerateDesign}
              isLoading={isLoading}
            />
          </div>

          <div className="flex flex-col space-y-6">
             <h2 className="text-2xl font-bold text-gray-100">Generated Design</h2>
            <ImageDisplay 
              imageUrl={generatedImage}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>

        <div className="mt-16">
          <Gallery 
            designs={gallery} 
            onImageSelect={setSelectedDesign} 
          />
        </div>
      </main>
      {selectedDesign && (
        <Modal 
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
        />
      )}
    </div>
  );
};

export default App;
