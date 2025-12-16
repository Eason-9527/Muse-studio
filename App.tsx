import React, { useState } from 'react';
import Layout from './components/Layout';
import ImageUploader from './components/ImageUploader';
import ResultCard from './components/ResultCard';
import { STYLES } from './constants';
import { GeneratedImageResult } from './types';
import { generateStyledImage } from './services/geminiService';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [results, setResults] = useState<GeneratedImageResult[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageSelected = (base64: string) => {
    setUploadedImage(base64);
    // Reset previous results
    setResults([]);
  };

  const handleGenerate = async () => {
    if (!uploadedImage) return;

    setIsGenerating(true);
    
    // Initialize results with loading state
    const initialResults: GeneratedImageResult[] = STYLES.map(style => ({
      styleId: style.id,
      status: 'loading'
    }));
    setResults(initialResults);

    // Fire requests for all styles
    STYLES.forEach(async (style) => {
      try {
        const imageUrl = await generateStyledImage(uploadedImage, style.prompt);
        
        setResults(prev => prev.map(r => 
          r.styleId === style.id 
            ? { ...r, status: 'success', imageUrl } 
            : r
        ));
      } catch (error) {
        console.error(`Failed to generate ${style.id}:`, error);
        setResults(prev => prev.map(r => 
          r.styleId === style.id 
            ? { ...r, status: 'error', error: 'Failed to generate image. Please try again.' } 
            : r
        ));
      }
    });

    // We don't wait for all to finish to set isGenerating to false entirely, 
    // but for UI UX it's better to keep a global "active" state or just rely on individual loaders.
    // Here we'll just allow the user to interact while things load.
    setIsGenerating(false);
  };

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const allFinished = results.length > 0 && results.every(r => r.status === 'success' || r.status === 'error');
  const progress = results.filter(r => r.status === 'success' || r.status === 'error').length;
  const total = STYLES.length;

  return (
    <Layout>
      <div className="flex flex-col items-center">
        
        <div className="text-center mb-10 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Transform Your <span className="text-studio-accent">Portrait</span>
          </h2>
          <p className="text-gray-400">
            Upload a single photo and watch our AI professionally restyle it into 6 unique artistic themes instantly.
          </p>
        </div>

        <ImageUploader 
          onImageSelected={handleImageSelected} 
          disabled={results.some(r => r.status === 'loading')}
        />

        {uploadedImage && results.length === 0 && (
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="group relative px-8 py-4 bg-studio-accent text-studio-900 font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)] mb-16"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.576-2.576l.813-2.846A.75.75 0 019 4.5zM6.97 15.03a.75.75 0 011.06 0l1.908 1.908a.75.75 0 11-1.06 1.06l-1.908-1.908a.75.75 0 010-1.06zm9.193 9.193a.75.75 0 011.06 0l1.061 1.061a.75.75 0 11-1.06 1.061l-1.061-1.06a.75.75 0 010-1.061z" clipRule="evenodd" />
                <path d="M16.19 10.5l2.965-2.965a.75.75 0 111.06 1.06l-2.965 2.965a.75.75 0 11-1.06-1.06z" />
              </svg>
              Generate Photos
            </span>
          </button>
        )}

        {results.length > 0 && (
          <div className="w-full animate-fade-in pb-20">
            <div className="flex items-center justify-between mb-6 px-2">
              <h3 className="text-xl font-serif text-white">
                Studio Results 
                {!allFinished && <span className="text-sm font-sans text-studio-accent ml-3 animate-pulse">Processing ({progress}/{total})...</span>}
              </h3>
              {allFinished && (
                <button 
                  onClick={() => setResults([])} 
                  className="text-sm text-gray-400 hover:text-white underline underline-offset-4"
                >
                  Start Over
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {STYLES.map((style) => (
                <ResultCard
                  key={style.id}
                  styleDef={style}
                  result={results.find(r => r.styleId === style.id)}
                  onDownload={downloadImage}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;